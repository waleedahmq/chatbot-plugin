import dayjs from 'dayjs';
import { ClassValue, clsx } from 'clsx';
import { twMerge } from "tailwind-merge";

import { AnyObject, MessageInterface } from './types';
import { QuoteTypeEnums } from './enums';
import { globalRegex } from './regex';

export function classNames(...classes: ClassValue[]) {
  return twMerge(clsx(classes));
}

export const generateId = (length = 10) => {
  return Math.random().toString(36).substring(2, length);
};

export const createMsg = ({
  text,
  type = 'text',
  isBot = false,
  timestamp,
}: MessageInterface) => {
  return {
    id: generateId(12),
    text: text,
    timestamp: timestamp || dayjs().format(),
    type,
    isBot,
  };
};

export const delay = (ms: number) =>
  new Promise(resolve => setTimeout(resolve, ms));

export const formatChatMsgs = (messagesHistory: any) => {
  return messagesHistory
    .map((msg: any) => {
      return createMsg({
        isBot: msg.role === 'USER' ? false : true,
        text: msg.msg,
        timestamp: msg.created_at,
      } as MessageInterface);
    })
    .sort((a: any, b: any) => dayjs(a.timestamp).diff(dayjs(b.timestamp)));
};

export function getQuoteTypeId(pathname = '') {
  const quoteType = pathname?.split('/')[1]?.split('-')[0]?.toUpperCase();
  let quoteTypeId = QuoteTypeEnums[quoteType as any];
  if (pathname.startsWith('/redirect')) {
    quoteTypeId = pathname?.split('/')[2];
  }
  return Number(quoteTypeId);
}

export const strToBool = (str: string) => {
  const sanitizedStr = str?.replace(globalRegex?.removeQuotes, '$1') || 'false';
  return JSON.parse(sanitizedStr);
};

export function populateUrlParams(endpoint: string, endpointData: AnyObject) {
  let newEndpoint = endpoint;
  if (
    endpointData && // to make sure its not falsy
    typeof endpointData === 'object' && // make sure its object.
    !Array.isArray(endpointData) // make sure its not array
  ) {
    Object.keys(endpointData).forEach(key => {
      newEndpoint = newEndpoint.replace(`:${key}`, endpointData[key]);
    });
  }
  return newEndpoint;
}
