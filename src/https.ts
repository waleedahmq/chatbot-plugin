import { FetchStreamInterface, HttpConfigType } from "./types";
import { ALFREDGPT_API_ENDPOINTS } from "./constants";
import { ALFREDGPT_HTTP } from "./axios";
import { populateUrlParams } from "./helpers";

export const API_SERVER_ALFREDGPT = import.meta.env.VITE_API_SERVER_ALFREDGPT;

const server = (endpoint: string) => {
  if (ALFREDGPT_API_ENDPOINTS.includes(endpoint)) {
    return ALFREDGPT_HTTP;
  }

  return ALFREDGPT_HTTP;
};

export const postReq = <T = any, B = any>(
  endpoint: string,
  body?: B,
  config?: HttpConfigType,
) => {
  const http = server(endpoint);
  const ep = config?.endpoint
    ? populateUrlParams(endpoint, config.endpoint)
    : endpoint;

  return http.post<T>(ep, { ...body }, config?.axios);
};

export const fetchStreamReq = async ({
  endpoint,
  body,
  onData,
  onError,
  onDone,
}: FetchStreamInterface) => {
  try {
    const res = await fetch(API_SERVER_ALFREDGPT + endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });

    const reader = res?.body?.getReader();

    // if status is not 200 then throw error and stop the stream
    if (res.status !== 200) {
      throw new Error('Invalid status code');
    }

    const streamReader = async (): Promise<void> => {
      if (reader) {
        const { done, value }: { done: boolean; value?: Uint8Array } =
          await reader?.read();

        if (done) {
          onDone && onDone();
          return;
        }

        const response: string = new TextDecoder().decode(
          value ?? new Uint8Array(),
        );
        onData(response);
        return streamReader();
      }
    };

    return await streamReader();
  } catch (error) {
    const iaError = JSON.stringify({
      source: 'InstantAlfred',
      error: error,
    });
    // Sentry.captureException(iaError);
    onError(error);
  }
};
