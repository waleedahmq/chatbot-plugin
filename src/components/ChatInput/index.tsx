import React from 'react';

interface ChatInputProps {
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  query: string;
  setQuery: React.Dispatch<React.SetStateAction<string>>;
  disabled?: boolean;
}

export default function ChatInput({
  onSubmit,
  query,
  setQuery,
  disabled,
}: ChatInputProps) {
  return (
    <form
      onSubmit={onSubmit}
      className='flex flex-row border-t-2 justify-center items-center gap-3 px-1 py-1'
    >
      <input
        type='text'
        placeholder={'Type a reply...'}
        className='w-full px-2 outline-hidden text-[16px]! border-none z-30'
        value={query}
        onChange={e => setQuery(e.target.value)}
      />
      <div className='w-12 h-12 flex justify-center items-center'>
        <button
          type='submit'
          disabled={disabled}
          className='rounded-full transition duration-[0.3s] cursor-pointer bg-no-repeat text-center bg-primary text-white w-9 h-9'
        >
          &#62;
        </button>
      </div>
    </form>
  );
}
