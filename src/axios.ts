import axios from 'axios';

export const API_SERVER_ALFREDGPT = import.meta.env.VITE_API_SERVER_ALFREDGPT;

const defaultConfig = {
  headers: {
    'Content-Type': 'application/json',
  },
};

const config_ALFREDGPT = {
  baseURL: API_SERVER_ALFREDGPT,
  headers: {
    ...defaultConfig.headers,
  },
};

export const ALFREDGPT_HTTP = axios.create(config_ALFREDGPT);
