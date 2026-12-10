export function GET() {
  return Response.json({status: 'ok', service: 'finflo'}, {headers: {'Cache-Control': 'no-store'}});
}
