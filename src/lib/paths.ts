/** English at the site root, Hebrew under /he/. */
export function langPaths() {
  return [
    { params: { lang: undefined }, props: { lang: 'en' as const } },
    { params: { lang: 'he' }, props: { lang: 'he' as const } },
  ];
}
