import { paths, type Lang } from './site';
import { catalog } from './products';
export function routes() {
  return (['tr', 'en'] as Lang[]).flatMap((lang) =>
    [...paths, ...catalog(lang).map((p) => p.path)].map((path) => ({
      lang,
      path,
      url: (lang === 'en' ? '/en/' : '/') + path,
    })),
  );
}
