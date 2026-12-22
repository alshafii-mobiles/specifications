interface ImportMetaEnv {
  readonly API_URL?: string;
  readonly API_BASE?: string;

  readonly SITE_URL?: string;
  readonly SITE_BASE?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
