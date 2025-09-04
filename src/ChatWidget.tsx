import { useState, useRef, useEffect, useCallback } from 'react';
import dayjs from 'dayjs';

// components
import ChatWindow from './components/ChatWindow';
import ChatIcon from './components/ChatIcon';

import {
  usePathname,
  useRouter,
  useSearchParams,
} from './hooks';
import { useAppDispatch, useAppSelector } from './hooks';

// redux actions
import {
  setChatbotPopupVisible,
  setChatbotResponseCount,
  setChatbotResponseLoading,
} from './redux/chat';

// constants
import { InstantAlfredResponseTypes, QuoteTypeEnums, QuoteTypeStringEnums } from './enums';
import {
  ASK_ALFRED_BIKE,
  ASK_ALFRED_BIKE_HISTORY,
  ASK_ALFRED_CAR,
  ASK_ALFRED_CAR_HISTORY,
  ASK_ALFRED_HEALTH,
  ASK_ALFRED_HEALTH_HISTORY,
  ASK_ALFRED_HOME,
  ASK_ALFRED_HOME_HISTORY,
  ASK_ALFRED_TRAVEL,
  ASK_ALFRED_TRAVEL_HISTORY,
  NEXT_MSG_WAIT_TIME,
} from './constants';

// types
import { MessageInterface } from './types';

// api
import { fetchStreamReq, postReq } from './https';

// utils
import {
  classNames,
  createMsg,
  delay,
  formatChatMsgs,
  strToBool,
} from './helpers';

const buildQueryString = (obj: any) => {
  const queryString = Object.keys(obj)
    .filter(
      key => obj[key] !== '' && obj[key] !== undefined && obj[key] !== null,
    )
    .map(
      (key: string) =>
        `${encodeURIComponent(key)}=${encodeURIComponent(obj[key])}`,
    )
    .join('&');

  return queryString;
};

interface ChatWidgetProps {
  quoteUid: string;
  quoteTypeId: number;
}

const ChatWidget = ({ quoteUid, quoteTypeId }: ChatWidgetProps) => {
  // states
  const [messages, setMessages] = useState<MessageInterface[]>([]);
  const [hasMore, setHasMore] = useState(true);
  const [query, setQuery] = useState('');
  const [chatPage, setChatPage] = useState(1);
  const [loadingMore, setLoadingMore] = useState(false);
  const [initInitialChat, setInitInitialChat] = useState(false);
  // hooks
  const router = useRouter();
  const pathname = usePathname() || '';
  const searchParams = useSearchParams();
  const searchParamsObj = searchParams
    ? Object.fromEntries(searchParams.entries())
    : {};

  const quoteType = QuoteTypeEnums[quoteTypeId] as keyof typeof QuoteTypeEnums;
  const openIA = searchParamsObj.IA;

  const dispatch = useAppDispatch();
  // selectors
  const { chatBotPopupVisible, chatbotResponseLoading, chatbotResponseCount } =
    useAppSelector(state => state?.chat || {}) as any;

  const userName = useAppSelector((state: any) => {
    if (quoteType === QuoteTypeStringEnums.CAR) {
      return state?.car?.quoteState?.quoteData?.firstName;
    }
    if (quoteType === QuoteTypeStringEnums.HEALTH) {
      return state?.health?.quoteState?.quoteData?.quote?.firstName;
    }
    if (quoteType === QuoteTypeStringEnums.TRAVEL) {
      return state?.travel?.quoteState?.quoteData?.quotes?.firstName;
    }
    if (quoteType === QuoteTypeStringEnums.BIKE) {
      return state?.bike?.quoteState?.quoteData?.firstName;
    }
    if (quoteType === QuoteTypeStringEnums.HOME) {
      return state?.home?.quoteState?.quoteData?.firstName;
    }
    return '';
  }) as string;

  //refs
  const messagesEndRef = useRef<any>(null);
  const chatBotPopupVisibleRef = useRef(chatBotPopupVisible);
  const chatbotResponseCountRef = useRef(chatbotResponseCount);

  const scrollToBottom = () => {
    if (!loadingMore)
      (messagesEndRef.current as HTMLElement | null)?.scrollIntoView({
        behavior: 'smooth',
      });
  };

  const handleSetChatbotResponseCount = () => {
    dispatch(
      setChatbotResponseCount(
        chatBotPopupVisibleRef.current
          ? 0
          : chatbotResponseCountRef.current + 1,
      ),
    );
  };

  const getEndpoints = () => {
    switch (quoteType) {
      case QuoteTypeStringEnums.CAR:
        return [ASK_ALFRED_CAR, ASK_ALFRED_CAR_HISTORY];
      case QuoteTypeStringEnums.HEALTH:
        return [ASK_ALFRED_HEALTH, ASK_ALFRED_HEALTH_HISTORY];
      case QuoteTypeStringEnums.TRAVEL:
        return [ASK_ALFRED_TRAVEL, ASK_ALFRED_TRAVEL_HISTORY];
      case QuoteTypeStringEnums.BIKE:
        return [ASK_ALFRED_BIKE, ASK_ALFRED_BIKE_HISTORY];
      case QuoteTypeStringEnums.HOME:
        return [ASK_ALFRED_HOME, ASK_ALFRED_HOME_HISTORY];
      default:
        return ['', ''];
    }
  };

  const attachMessageToTop = (firstDate: string | undefined) => {
    setMessages(prevMessages => [
      ...getInitialMessages(firstDate),
      ...prevMessages,
    ]);
    setHasMore(false);
  };

  const fetchMoreHistory = async () => {
    if (loadingMore || chatbotResponseLoading || !hasMore) return;
    setLoadingMore(true);
    const [, historyEndpoint] = getEndpoints();

    const res = await postReq(
      historyEndpoint,
      {
        page_size: 10,
        page_number: chatPage,
        format: InstantAlfredResponseTypes.MARKDOWN,
        channel: 'website',
      },
      { endpoint: { quoteUid } },
    );
    const formattedMessages = formatChatMsgs(res.data.chats);
    if (
      !formattedMessages.length &&
      res.data.total_chats === messages.length &&
      messages.length > 0
    )
      attachMessageToTop(
        dayjs(
          dayjs(messages[0]?.timestamp || new Date())
            .subtract(2, 'minute')
            .toDate(),
        ).format(),
      );
    setMessages(prevMessages => [...formattedMessages, ...prevMessages]);
    setChatPage(chatPage + 1);
    setLoadingMore(false);
  };

  const fetchHistory = async () => {
    try {
      const [, historyEndpoint] = getEndpoints();

      setMessages([]);
      setLoadingMore(true);
      const res = await postReq(
        historyEndpoint,
        {
          page_size: 10,
          page_number: chatPage,
          format: InstantAlfredResponseTypes.MARKDOWN,
          channel: 'website',
        },
        { endpoint: { quoteUid } },
      );
      const formattedMessages = formatChatMsgs(res.data.chats);
      setInitInitialChat(res.data.total_chats === 0);
      setMessages(prevMessages => [...prevMessages, ...formattedMessages]);
      setChatPage(chatPage + 1);
      if (res.data.total_chats > 0 && res.data.total_chats < 10)
        attachMessageToTop(
          dayjs(
            dayjs(formattedMessages[0]?.timestamp || new Date())
              .subtract(2, 'minute')
              .toDate(),
          ).format(),
        );
    } catch (error) {
      console.error('error: ', error);
    } finally {
      setLoadingMore(false);
      scrollToBottom();
    }
  };

  const getInitialMessages = useCallback(
    (timestamp?: string | undefined) => [
      createMsg({
        text: `Hi ${userName || 'User'}!`,
        isBot: true,
        timestamp,
      }),
      createMsg({
        text: `I'm here to make your insurance purchase easier.`,
        isBot: true,
        timestamp,
      }),
      createMsg({ text: `Ask me anything.`, isBot: true, timestamp }),
    ],
    [userName],
  );

  const updateChat = async (msg: MessageInterface) => {
    dispatch(setChatbotResponseLoading(true));
    await delay(NEXT_MSG_WAIT_TIME);
    dispatch(setChatbotResponseLoading(false));
    setMessages(prevMessages => [...prevMessages, msg]);
    handleSetChatbotResponseCount();
    await delay(NEXT_MSG_WAIT_TIME);
  };

  const populateInitialChat = async () => {
    const [msg1, msg2, msg3] = getInitialMessages();
    await updateChat(msg1);
    await updateChat(msg2);
    await updateChat(msg3);
    setInitInitialChat(false);
  };

  const onSubmit = async (e: { preventDefault: () => void }) => {
    try {
      e.preventDefault();
      if (query.trim() === '' || chatbotResponseLoading || loadingMore) return;
      const [chatEndpoint] = getEndpoints();

      dispatch(setChatbotResponseLoading(true));
      const newMessage = createMsg({ text: query });
      setMessages([...messages, newMessage]);
      setQuery('');

      await fetchStreamReq({
        endpoint: chatEndpoint + quoteUid,
        body: {
          query: query,
          format: InstantAlfredResponseTypes.MARKDOWN,
          stream: true,
          channel: 'website',
        },
        onData: (data: string) => {
          if (typeof data === 'string') {
            setMessages(prevMessages => [
              ...prevMessages,
              createMsg({ text: data, isBot: true }),
            ]);
          } else {
            const iaError = JSON.stringify({
              source: 'InstantAlfred',
              error: data,
            });
            // Sentry.captureMessage(iaError);
            setMessages(prevMessages => [
              ...prevMessages,
              createMsg({
                text: 'Sorry, I am unable to process your request at the moment. Please try again later.',
                isBot: true,
              }),
            ]);
          }
          handleSetChatbotResponseCount();
        },
        onError: (error: string) => {
          setMessages(prevMessages => [
            ...prevMessages,
            createMsg({
              text: 'Sorry, I am unable to process your request at the moment. Please try again later.',
              isBot: true,
            }),
          ]);
          const iaError = JSON.stringify({
            source: 'InstantAlfred',
            error: error,
          });
          // Sentry.captureException(iaError);
          handleSetChatbotResponseCount();
        },
      });

      dispatch(setChatbotResponseLoading(false));
    } catch (error) {
      const iaError = JSON.stringify({
        source: 'InstantAlfred',
        error: error,
      });
      // Sentry.captureException(iaError);
    }
  };

  useEffect(() => {
    chatBotPopupVisibleRef.current = chatBotPopupVisible;
    chatbotResponseCountRef.current = chatbotResponseCount;
  }, [chatbotResponseCount, chatBotPopupVisible]);

  useEffect(() => {
    chatBotPopupVisible && scrollToBottom();
  }, [messages.length, chatBotPopupVisible]);

  useEffect(() => {
    if (quoteUid && quoteType) {
      fetchHistory();
      dispatch(setChatbotResponseCount(0));
    }
  }, [quoteUid, quoteType]);

  useEffect(() => {
    const chatContainer = document.querySelector('#messages-container');
    const handleScroll = () => {
      if (chatContainer && chatBotPopupVisible && chatContainer.scrollTop === 0)
        fetchMoreHistory();
    };
    if (chatContainer && chatBotPopupVisible)
      chatContainer.addEventListener('scroll', handleScroll);
    return () => {
      if (chatContainer)
        chatContainer.removeEventListener('scroll', handleScroll);
    };
  }, [chatBotPopupVisible, loadingMore, chatbotResponseLoading]);

  useEffect(() => {
    if (initInitialChat) populateInitialChat();
  }, [initInitialChat]);

  useEffect(() => {
    if (strToBool(openIA as string)) {
      dispatch(setChatbotPopupVisible(true));
      // remove IA query from url
      const routerQuery = searchParamsObj;
      delete routerQuery.quoteUid;
      delete routerQuery.IA;

      router.replace(
        `${pathname}${buildQueryString(routerQuery).length
          ? '?' + buildQueryString(routerQuery)
          : ''
        }`,
      );
    }
  }, [openIA]);

  return (
    <div
      className={classNames(
        'fixed bottom-0 right-0 md:bottom-8 md:right-8',
        chatBotPopupVisible ? 'z-60' : 'z-10', // using this to make sure chat is always on top of the others when visible
      )}
    >
      <ChatWindow
        query={query}
        setQuery={setQuery}
        onSubmit={onSubmit}
        messages={messages}
        loadingMore={loadingMore}
        messagesEndRef={messagesEndRef}
        isInitiatingChat={initInitialChat}
      />
      <ChatIcon />
    </div>
  );
};

export default ChatWidget;
