import {mkdir, readFile, rename, writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {locales, type Dictionary} from '../src/lib/i18n/config';
import {getDictionary, sharedMessages} from '../src/lib/i18n/dictionaries';
import {getContentDictionary, calculatorMessages} from '../src/lib/i18n/content';
import type {CategoryId} from '../src/lib/site';
import runtimeKeys from '../src/data/locales/runtime-keys.json';

const output = fileURLToPath(new URL('../src/generated/locale-messages/', import.meta.url));

async function writeMessages(file: string, messages: Dictionary) {
  const source = JSON.stringify(messages);
  // Preserve timestamps for unchanged chunks during incremental builds.
  const previous = await readFile(file, 'utf8').catch((error: NodeJS.ErrnoException) => {
    if (error.code !== 'ENOENT') throw error;
  });
  if (previous === source) return;
  const temporary = `${file}.${process.pid}.tmp`;
  await writeFile(temporary, source);
  await rename(temporary, file);
}

async function prepare() {
  for (const locale of locales) {
    if (locale === 'en') continue;
    const directory = join(output, locale);
    await mkdir(directory, {recursive: true});
    const ui = await getDictionary(locale);
    await writeMessages(join(directory, 'shared.json'), sharedMessages(ui));
    const messages = await getContentDictionary(locale);
    for (const category of Object.keys(runtimeKeys) as CategoryId[]) {
      await writeMessages(join(directory, `${category}.json`), calculatorMessages(messages, {category}));
    }
  }
}

prepare().catch(error => { console.error(error); process.exitCode = 1; });
