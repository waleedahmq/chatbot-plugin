// icons
import { FiMaximize2, FiMinimize2, FiMinus } from 'react-icons/fi';

//next imports
import BaseImage from '../BaseImage';

// hooks
import { useAppDispatch, useAppSelector } from '../../hooks';
import {
  setChatbotPopupMaximize,
  setChatbotPopupVisible,
  setChatbotResponseCount,
} from '../../redux/chat';

export default function ChatHeader() {
  const dispatch = useAppDispatch();
  const { chatBotPopupMaximize, chatBotPopupVisible } = useAppSelector(
    state => state?.chat || {},
  );

  const toggleChat = () => {
    dispatch(setChatbotResponseCount(0));
    dispatch(setChatbotPopupVisible(!chatBotPopupVisible));
  };

  return (
    <div className='flex items-center rounded-tl-lg rounded-tr-lg justify-between px-3 py-2 border-b border-primary-light bg-[#EDF5F9]'>
      <div className='flex items-center'>
        <div className='relative w-8 h-8 rounded-full p-1 shadow-sm inline-flex bg-white'>
          <BaseImage
            src={'/assets/img/alfred/withHeadphones.png'}
            alt='Alfred'
            title='Alfred'
            fill
            className='object-contain rounded-full p-1'
          />
        </div>
        <p className='italic font-bold text-primary ml-1'>InstantAlfred</p>
        <sup className='font-semibold text-[0.6rem] ml-1'>TM</sup>
      </div>
      <div className='flex'>
        <div
          onClick={toggleChat}
          className='rounded-md hover:bg-primary-light px-2 py-1 hover:bg-primary-dark cursor-pointer transition-colors duration-300 ease-in-out h-8 w-8 flex items-center justify-center'
        >
          <FiMinus />
        </div>
        <div
          onClick={() => {
            dispatch(setChatbotPopupMaximize(!chatBotPopupMaximize));
          }}
          className='rounded-md hidden md:flex hover:bg-primary-light px-2 py-1 hover:bg-primary-dark cursor-pointer transition-colors duration-300 ease-in-out h-8 w-8 items-center justify-center'
        >
          {chatBotPopupMaximize ? <FiMinimize2 /> : <FiMaximize2 />}
        </div>
      </div>
    </div>
  );
}
