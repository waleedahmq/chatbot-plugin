import React from 'react';

//hooks
import { useAppSelector } from '../../hooks';

// components
import ChatHeader from '../ChatHeader';
import ChatMessages from '../ChatMessages';
import ChatInput from '../ChatInput';

// utils
import { classNames } from '../../helpers';

interface ChatWindowProps {
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  query: string;
  setQuery: React.Dispatch<React.SetStateAction<string>>;
  messages: any[];
  messagesEndRef: React.RefObject<HTMLDivElement>;
  loadingMore: boolean;
  isInitiatingChat: boolean;
}

export default function ChatWindow({
  onSubmit,
  query,
  setQuery,
  messages,
  messagesEndRef,
  loadingMore,
  isInitiatingChat,
}: ChatWindowProps) {
  const { chatBotPopupVisible, chatbotResponseLoading, chatBotPopupMaximize } =
    useAppSelector(state => state?.chat || {});

  return (
    <div
      className={classNames(
        'flex flex-col justify-between h-[100svh] w-screen transition-all duration-300 ease-in-out bg-white border rounded-lg shadow-lg',
        !chatBotPopupVisible && 'hidden',
        !chatBotPopupMaximize
          ? 'md:w-96 md:h-[30rem]'
          : 'md:w-[720px] 2xl:h-[40rem] md:h-[30rem]',
      )}
    >
      <ChatHeader />
      <ChatMessages
        loadingMore={loadingMore}
        messages={messages}
        messagesEndRef={messagesEndRef}
      />
      <ChatInput
        query={query}
        setQuery={setQuery}
        onSubmit={onSubmit}
        disabled={
          chatbotResponseLoading || loadingMore || !query || isInitiatingChat
        }
      />
    </div>
  );
}
