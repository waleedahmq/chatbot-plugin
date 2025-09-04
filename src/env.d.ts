/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_CHATBOT_API_URL: string;
  readonly VITE_CHATBOT_KEY: string;
  // add more keys here
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
