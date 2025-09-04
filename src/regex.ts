import { GlobalRegexInterface } from "./types";

export const globalRegex: GlobalRegexInterface = {
  uaePhoneNumber: /^(?:00971|0)?(?:50|51|52|55|56|2|3|4|6|7|9)\d{7}$/,
  onlyNumbers: /^[0-9]*$/,
  onlyAlphabets: /^[a-zA-Z\s]*$/,
  replaceOtherThanAlphabets: /[^a-zA-Z\s]/g,
  numbersAndQuestMark: /^[\d\?]*$/,
  validUaeMobileNumber: /^\+\*{10}\d{2}$|^\+\d{12}$/,
  validNumericValues: /\d+/g,
  validPercentageValues: /(\d+(\.\d+)?)%/g,
  domainRegex: /^(?:https?:\/\/)?(?:[^@\n]+@)?(?:www\.)?([^:\/\n?]+)/gi,
  alphaNumeric: /^[a-zA-Z0-9]*$/,
  validGoogleCalendarUrl: /^https:\/\/calendar\.app\.google\/[a-zA-Z0-9_-]+$/,
  markDownPatterns: [
    /^#{1,6}\s/, // headers
    /\*\*(.*?)\*\*/, // bold text
    /_(.*?)_/, // italic text
    /`{1,3}[^`](.*?)`{1,3}/, // inline code or code blocks
    /\[(.*?)\]\((.*?)\)/, // links
    /^>\s/, // blockquotes
    /^-\s|\*\s|\+\s/, // unordered lists
    /^\d+\.\s/, // ordered lists
    /\|.*\|/, // tables
  ],
  hospitalAndClinicStrProcessRegex: (keyword: string) =>
    new RegExp(`[\\s]*${keyword}[\\s\\S]*`, 'i'),

  pathnameDynamicSegment: /\/([^/]+-insurance)\/quote\/([^/]+)(\/.*)?/,
  removeTrailingSlash: /\/$/,
  fullname: /^[a-zA-Z]+(?:\s+[a-zA-Z]+)+$/,
  removeQuotes: /^'(.*)'$/,
  // File name sanitization patterns
  fileControlChars: /[\u0000-\u001F\u007F\u00A0]/g,
  fileInvalidChars: /[^\p{L}\p{N}\s\-_\.]/gu,
  multipleSpaces: /\s+/g,
  multipleUnderscores: /_+/g,
  // previous ===>> /^(?:\+971|00971|0)(?:2|3|4|6|7|9|50|51|52|55|56)[0-9]{7}$/,
};