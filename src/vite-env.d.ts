/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_AZURE_CLIENT_ID: string;
  readonly VITE_AZURE_TENANT_ID: string;
  readonly VITE_AZURE_REDIRECT_URI?: string;
  readonly VITE_AZURE_MANAGER_ROLE?: string;
  readonly VITE_AZURE_LEAD_ROLE?: string;
  readonly VITE_MANAGER_EMAILS?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
