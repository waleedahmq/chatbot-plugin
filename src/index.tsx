import './index.css';  // Tailwind styles
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";

import { store } from "./redux/store";

import ChatWidget from "./ChatWidget";

declare global {
  interface Window {
    initChatbot: (containerId: string, quoteUid: string, quoteTypeId: number) => void;
  }
}

window.initChatbot = (containerId: string, quoteUid: string, quoteTypeId: number) => {
  const container = document.getElementById(containerId);
  if (!container) {
    console.error(`Chatbot container #${containerId} not found`);
    return;
  }

  createRoot(container).render(
    <Provider store={store}>
      {quoteUid && quoteTypeId ? <ChatWidget quoteUid={quoteUid} quoteTypeId={quoteTypeId} /> : <></>}
    </Provider>
  );
};
