import type { Logger } from "../logger/logger";
import ky, { type Options } from "ky";

interface CreateInstanceOptions extends Options {
  logger: Logger;
}

const BACKEND_API_URL = import.meta.env.VITE_BACKEND_API_URL;
const createApiInstanse = (options?: CreateInstanceOptions | undefined) => {
  return ky.create({
    ...options,
    hooks: {
      beforeRequest: [
        ({ request }) => {
          const logRow = `METHOD:${request.method} URL:${request.url} `;
          options?.logger.log(logRow);
        },
      ],
    },
  });
};

export const apiBaseHttp = createApiInstanse({
  baseUrl: BACKEND_API_URL,
  logger: console,
});
