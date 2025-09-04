import { memo } from 'react';

//third party imports
import dayjs from 'dayjs';
import Markdown from 'marked-react';

//Components
import BaseImage from '../BaseImage';
import MessageLoading from '../MessageLoading';

//utils
import { MessageInterface } from '../../types';
import { classNames } from '../../helpers';

const MessageRow = memo(
  ({ id, text, isBot = false, type = 'text', timestamp }: MessageInterface) => {
    const messageClass = classNames(
      'flex flex-row items-center space-x-2 mb-2',
      isBot ? 'justify-start ' : 'justify-end',
    );

    const messageContentClass = classNames(
      'p-2 rounded-md text-sm break-words max-w-[75%]! flex flex-col gap-3',
      isBot
        ? 'bg-primary-botBG text-primary-botText'
        : 'bg-primary  text-white',
      'whitespace-pre-wrap overflow-visible',
    );

    const timestampElement = (
      <span className='self-end text-xs text-neutral-400'>
        {dayjs(timestamp).format('HH:mm')}
      </span>
    );

    const botImageElement = (
      <div className='relative self-start w-7 h-7 rounded-full bg-white p-1 shadow-sm inline-flex border-primary border'>
        <BaseImage
          src={'/assets/img/alfred/withHeadphones.png'}
          alt='Alfred'
          title='Alfred'
          fill
          className='object-contain rounded-full p-1'
        />
      </div>
    );

    const messageContentElement = () => {
      return (
        <div className={messageContentClass}>
          {type === 'loading' && <MessageLoading />}
          {type === 'text' && (
            <Markdown openLinksInNewTab={false}>{text}</Markdown>
          )}
        </div>
      );
    };

    return (
      <div key={id} className={messageClass}>
        {!isBot && timestampElement}
        {isBot && botImageElement}
        {messageContentElement()}
        {isBot && type === 'text' && timestampElement}
      </div>
    );
  },
);

MessageRow.displayName = 'MessageRow';
export default MessageRow;
