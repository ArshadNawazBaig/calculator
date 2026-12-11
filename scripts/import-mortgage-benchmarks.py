"""Refresh US mortgage benchmarks from Census, FHFA and Zillow Research aggregates.

Run python3 scripts/import-mortgage-benchmarks.py. An optional directory caches the
raw public downloads between runs. Only the two normalized JSON files are published.
"""
import argparse
import csv
import io
import json
import shutil
import tempfile
import urllib.request
import zipfile
from collections import defaultdict
from decimal import Decimal, ROUND_HALF_UP
from pathlib import Path

ACS_YEAR = 2024
RATE_YEAR = 2025
SALE_MONTH = "2026-09-30"
SALE_URL = "https://files.zillowstatic.com/research/public_csvs/median_sale_price/State_median_sale_price_uc_sfrcondo_month.csv"
RATE_SERIES = "AVE_INTRATE"
RATE_MARKET = "Conventional Market (Home Purchase)"
ROOT = Path(__file__).resolve().parents[1] / "src" / "data"
CENSUS = "https://www2.census.gov"
TABLES = f"{CENSUS}/programs-surveys/acs/summary_file/{ACS_YEAR}/table-based-SF/data/5YRData"
GAZETTEER = f"{CENSUS}/geo/docs/maps-data/data/gazetteer/{ACS_YEAR}_Gazetteer/{ACS_YEAR}_Gaz_counties_national.zip"
FHFA = "https://www.fhfa.gov/document/d/nmdb/nmdb-new-mortgage-statistics-states-annual.zip"


def download(cache, name, url):
    path = cache / name
    if not path.exists():
        request = urllib.request.Request(url, headers={"User-Agent": "Finflo mortgage benchmark importer"})
        with urllib.request.urlopen(request, timeout=120) as response, tempfile.NamedTemporaryFile(dir=cache, delete=False) as temp:
            shutil.copyfileobj(response, temp)
        Path(temp.name).replace(path)
    return path


def table(cache, table_id, column):
    name = table_id.lower()
    path = download(cache, f"acsdt5y{ACS_YEAR}-{name}.dat", f"{TABLES}/acsdt5y{ACS_YEAR}-{name}.dat")
    values = {}
    with path.open(encoding="utf-8-sig") as source:
        for row in csv.DictReader(source, delimiter="|"):
            geo = row["GEO_ID"]
            if geo.startswith(("0400000US", "0500000US")):
                value = int(row[f"{table_id}_E{column}"])
                values[geo[9:]] = value if value >= 0 else None
    return values


def mortgage_rates(cache):
    rates = {}
    with zipfile.ZipFile(download(cache, f"nmdb-state-{RATE_YEAR}.zip", FHFA)) as archive:
        with archive.open("nmdb-new-mortgage-statistics-states-annual.csv") as source:
            for r in csv.DictReader(io.TextIOWrapper(source, encoding="utf-8-sig")):
                if (r["SERIESID"] == RATE_SERIES and r["MARKET"] == RATE_MARKET and
                        r["YEAR"] == str(RATE_YEAR) and r["SUPPRESSED"] == "0" and r["GEOID"] != "DC"):
                    code = r["GEOID"]
                    rate = float(r["VALUE1"])
                    if code in rates or not 0 < rate < 30:
                        raise ValueError(f"Unexpected mortgage rate for {code}: {rate}")
                    rates[code] = (r["GEONAME"], rate)
    if len(rates) != 50:
        raise ValueError(f"Expected exactly 50 complete state rates, found {len(rates)}")
    return rates


def sale_price_examples(cache):
    path = download(cache, f"state-median-sales-{SALE_MONTH}.csv", SALE_URL)
    prices = {}
    with path.open(encoding="utf-8-sig") as source:
        for row in csv.DictReader(source):
            name = row["RegionName"]
            if row["RegionType"] != "state" or name == "District of Columbia":
                continue
            if name in prices or not row[SALE_MONTH]:
                raise ValueError(f"Incomplete sale-price series for {name}")
            prices[name] = int(Decimal(row[SALE_MONTH]).quantize(Decimal("1E3"), rounding=ROUND_HALF_UP))
    if len(prices) != 50 or min(prices.values()) <= 0:
        raise ValueError("Expected a positive sale-price benchmark for all 50 states")
    return prices


def build(cache):
    values = table(cache, "B25077", "001")
    taxes = table(cache, "B25103", "001")
    owners = table(cache, "B25003", "002")
    rates = mortgage_rates(cache)
    sale_prices = sale_price_examples(cache)
    counties = defaultdict(list)
    states = {}
    with zipfile.ZipFile(download(cache, f"gaz-counties-{ACS_YEAR}.zip", GAZETTEER)) as gaz:
        with gaz.open(f"{ACS_YEAR}_Gaz_counties_national.txt") as source:
            for row in csv.DictReader(io.TextIOWrapper(source, encoding="utf-8-sig"), delimiter="\t"):
                code, fips = row["USPS"], row["GEOID"]
                if code not in rates:
                    continue
                name, rate = rates[code]
                state_id = fips[:2]
                states[code] = dict(code=code, name=name, homeValue=values[state_id],
                                    annualTax=taxes[state_id], interestRate=rate, medianSalePrice=sale_prices[name])
                counties[code].append(dict(fips=fips, name=row["NAME"], homeValue=values[fips],
                                           annualTax=taxes[fips], ownerHouseholds=owners[fips]))
    expected = {geo for geo in values if len(geo) == 5 and geo[:2] not in {"11", "72"}}
    actual = [county["fips"] for group in counties.values() for county in group]
    if len(states) != 50 or set(actual) != expected or len(actual) != len(expected):
        raise ValueError("State or county coverage differs between the source releases")
    if not all(s["homeValue"] and 199 < s["annualTax"] < 10001 for s in states.values()):
        raise ValueError("A state benchmark needs review")
    snapshot = dict(saleMonth=SALE_MONTH, acsYear=ACS_YEAR, rateYear=RATE_YEAR, rateMarket=RATE_MARKET, rateSeries=RATE_SERIES,
                    states=sorted(states.values(), key=lambda s: s["name"]))
    (ROOT / "mortgage-states.json").write_text(json.dumps(snapshot, indent=2) + "\n")
    # One record per line makes a refreshed county easy to review in Git.
    groups = []
    for code, rows in sorted(counties.items()):
        ordered = sorted(rows, key=lambda r: (-(r["ownerHouseholds"] or 0), r["fips"]))
        groups.append(f'  "{code}": [\n' + ",\n".join("    " + json.dumps(r, ensure_ascii=False) for r in ordered) + "\n  ]")
    (ROOT / "mortgage-counties.json").write_text("{\n" + ",\n".join(groups) + "\n}\n", encoding="utf-8")
    print(f"Imported {len(states)} states and {len(actual)} counties and county equivalents.")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("cache", nargs="?", type=Path)
    args = parser.parse_args()
    with tempfile.TemporaryDirectory() as directory:
        cache = args.cache or Path(directory)
        cache.mkdir(parents=True, exist_ok=True)
        build(cache)
