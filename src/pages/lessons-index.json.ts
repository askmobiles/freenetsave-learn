// Search list for the subject pages: every lesson, built from the grade pages themselves.
import { searchIndex } from '../lib/nav';
export function GET() {
  return new Response(JSON.stringify(searchIndex()), { headers: { 'Content-Type': 'application/json' } });
}
