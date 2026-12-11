declare interface Env {
  readonly NODE_ENV: string;
  readonly NG_APP_VERSION?: string;
}

declare interface ImportMeta {
  readonly env: Env;
}
