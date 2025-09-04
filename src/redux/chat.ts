import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface ChatbotState {
  chatbotResponseLoading: boolean;
  chatbotResponseCount: number;
  chatBotPopupVisible: boolean;
  chatBotPopupMaximize: boolean;
}

const CHATBOT_INITIAL_STATE: ChatbotState = {
  chatbotResponseLoading: false,
  chatbotResponseCount: 0,
  chatBotPopupVisible: false,
  chatBotPopupMaximize: false,
};

const chatbotSlice = createSlice({
  name: 'chatbot',
  initialState: CHATBOT_INITIAL_STATE,
  reducers: {
    setChatbotResponseLoading(state, action: PayloadAction<boolean>) {
      state.chatbotResponseLoading = action.payload;
    },
    setChatbotResponseCount(state, action: PayloadAction<number>) {
      state.chatbotResponseCount = action.payload;
    },
    setChatbotPopupVisible(state, action: PayloadAction<boolean>) {
      state.chatBotPopupVisible = action.payload;
    },
    setChatbotPopupMaximize(state, action: PayloadAction<boolean>) {
      state.chatBotPopupMaximize = action.payload;
    },
  },
});

export const {
  setChatbotResponseLoading,
  setChatbotResponseCount,
  setChatbotPopupVisible,
  setChatbotPopupMaximize,
} = chatbotSlice.actions;

export default chatbotSlice.reducer;
