//hooks
import { useAppDispatch, useAppSelector } from '../../hooks';
import {
  setChatbotPopupVisible,
  setChatbotResponseCount,
} from '../../redux/chat';

import BaseImage from '../BaseImage';

export default function ChatIcon() {
  const dispatch = useAppDispatch();

  const { chatBotPopupVisible, chatbotResponseLoading, chatbotResponseCount } =
    useAppSelector(state => state?.chat || {});

  const toggleChat = () => {
    dispatch(setChatbotResponseCount(0));
    dispatch(setChatbotPopupVisible(!chatBotPopupVisible));
  };

  return (
    <>
      {!chatBotPopupVisible && (
        <div className='relative cursor-pointer' onClick={toggleChat}>
          <BaseImage
            src={'/assets/img/others/instant-alfred-logo.png'}
            alt={'Alfred'}
            width={90}
            height={90}
            className='object-contain'
            priority
          />
          <div>
            {chatbotResponseLoading && (
              <div className='w-6 h-6 top-1 right-2 absolute rounded-full bg-primary-red'>
                <p className='flex justify-center items-center text-2xl -mt-2.5 font-bold text-white'>
                  <span className='animate-typing1 text-white'>.</span>
                  <span className='animate-typing2 text-primary-animation2'>
                    .
                  </span>
                  <span className='animate-typing3 text-primary-animation3'>
                    {' '}
                    .
                  </span>
                </p>
              </div>
            )}
            {!chatbotResponseLoading && chatbotResponseCount !== 0 && (
              <div className='w-6 h-6 top-1 right-2 absolute rounded-full bg-primary-red'>
                <p className='flex justify-center items-center text-sm mt-0.5 font-semibold text-white'>
                  {chatbotResponseCount}
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
