export const LANGS = {
  en: { name: "English" },
};

export const DEFAULT = "en";
export const KEYS = Object.keys(LANGS);
export const RTLS = new Set(["ar", "fa", "ur", "he"]);

export const route = (lang: string = DEFAULT, path: string = "/") => {
  const clean = path.replace(/^\/+/, ""); // remove leading slashes
  return lang !== DEFAULT ? `/${lang}/${clean}` : `/${clean}`;
};
