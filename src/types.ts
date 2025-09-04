export interface MessageInterface {
  id?: string;
  isBot?: true | false;
  text: string;
  type?: 'text' | 'loading' | 'loadingMore';
  timestamp?: string;
}

export interface GlobalRegexInterface {
  uaePhoneNumber: RegExp;
  onlyNumbers: RegExp;
  numbersAndQuestMark: RegExp;
  validUaeMobileNumber: RegExp;
  validNumericValues: RegExp;
  validPercentageValues: RegExp;
  domainRegex: RegExp;
  alphaNumeric: RegExp;
  onlyAlphabets: RegExp;
  replaceOtherThanAlphabets: RegExp;
  markDownPatterns: RegExp[];
  validGoogleCalendarUrl: RegExp;
  hospitalAndClinicStrProcessRegex: (keyword: string) => RegExp;
  pathnameDynamicSegment: RegExp;
  removeTrailingSlash: RegExp;
  fullname: RegExp;
  removeQuotes: RegExp;
  fileControlChars: RegExp;
  fileInvalidChars: RegExp;
  multipleSpaces: RegExp;
  multipleUnderscores: RegExp;
}

export interface AnyObject {
  [key: string]: any
};

export interface FetchStreamInterface {
  endpoint: string;
  body: any;
  onData: (data: string) => void;
  onDone?: () => void;
  onError: (error: any) => void;
}

export interface HttpConfigType {
  axios?: any;
  endpoint?: AnyObject;
  searchParams?: AnyObject;
}

export interface ChatMessage {
  sender: "user" | "bot";
  text: string;
}

export interface ChatbotConfig {
  mount?: "auto" | "manual";
  floating?: boolean;
  endpoints: {
    chatEndpoint: string;
    historyEndpoint?: string;
    quoteUid?: string;
  };
  headers?: Record<string, string>;
  username?: string;
}
