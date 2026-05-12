/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_EQUIPMENT_API?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
