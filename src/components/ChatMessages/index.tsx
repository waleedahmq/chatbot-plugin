import React from 'react';

// icons
import { BiLoader } from 'react-icons/bi';

// hooks
import { useAppSelector } from '../../hooks';

// components
import MessageRow from '../MessageRow';

// utils
import { classNames, createMsg } from '../../helpers';
import { MessageInterface } from '../../types';

interface ChatMessagesProps {
  messages: MessageInterface[];
  messagesEndRef: React.RefObject<HTMLDivElement>;
  loadingMore?: boolean;
}

export default function ChatMessages({
  messages,
  messagesEndRef,
  loadingMore,
}: ChatMessagesProps) {
  const chatbotResponseLoading = useAppSelector(
    state => state.chat?.chatbotResponseLoading ?? false,
  );
  return (
    <div
      id='messages-container'
      className={classNames(
        'whitespace-nowrap overflow-y-auto justify-end md:justify-between px-3 py-2 mb-auto instant-chat',
      )}
    >
      {loadingMore && (
        <div className='flex flex-row items-center space-x-2 py-3 justify-center'>
          <BiLoader className='animate-spin mr-3 w-5 h-5 text-gray-500' />
        </div>
      )}

      {messages.map((message: MessageInterface) => (
        <div key={message.id} className='mb-2'>
          <MessageRow {...message} />
        </div>
      ))}
      {chatbotResponseLoading && (
        <div key={'loading'} className='mb-2'>
          <MessageRow
            {...createMsg({
              text: 'Loading...',
              id: 'loading',
              isBot: true,
              type: 'loading',
            })}
          />
        </div>
      )}
      <div ref={messagesEndRef} />
    </div>
  );
}
