/** Old bookmarks and links in published articles may still include a language prefix. */
export function stripLanguagePrefix(path: string) {
  return path.replace(/^\/(?:en|es|fr|de|pt|ar|hi|tl)(?=\/|$)/i, '') || '/';
}
