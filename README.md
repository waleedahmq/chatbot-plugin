# Chatbot Widget

A customizable React chatbot widget that can be embedded into web applications for insurance-related inquiries. The widget supports multiple insurance product types including car, bike, health, travel, and home insurance.

## Overview

This chatbot widget is designed to be integrated into insurance marketplace applications. It provides an interactive chat interface where users can ask questions about insurance products and receive AI-powered responses. The widget is built with React, TypeScript, and uses Redux for state management.

## Features

- Real-time chat interface with AI-powered responses
- Support for multiple insurance product types (car, bike, health, travel, home)
- Expandable/collapsible chat window
- Markdown rendering for rich text responses
- Chat history persistence
- Streaming API responses
- Responsive design (mobile and desktop friendly)

## Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Redux Toolkit** - State management
- **Tailwind CSS** - Styling
- **Vite** - Build tool
- **Axios** - HTTP client
- **dayjs** - Date formatting
- **marked-react** - Markdown rendering

## Installation

```bash
# Clone the repository
git clone [repository-url]

# Navigate to the project directory
cd chatbot-widget

# Install dependencies
npm install
```

## Environment Variables

The widget requires the following environment variables:

- `VITE_API_SERVER_ALFREDGPT` - URL of the API server for the chatbot

## Development

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Start with host access (for network access)
npm start
```

## Usage

The chatbot widget can be integrated into any HTML page by including the built JavaScript and CSS files, and initializing the widget with the required parameters.

### Basic Integration

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Your Application</title>
  <!-- Load the chatbot stylesheet -->
  <link rel="stylesheet" href="https://ia-chatbot-plugin.vercel.app/style.css">
</head>
<body>
  <!-- Container for the chatbot -->
  <!-- Id must be passed as a parameter to load chatbot under this div -->
  <div id="chatbot-container"></div>

  <!-- Load the chatbot script -->
  <script type="module" src="https://ia-chatbot-plugin.vercel.app/chatbot-widget.js"></script>

  <!-- Initialize the chatbot -->
  <script>
    window.addEventListener('load', () => {
      if (window.initChatbot) {
        // Parameters: containerId: chatbot-container, quoteUid: P33TQUCN, quoteTypeId: 3
        window.initChatbot('chatbot-container', 'YOUR_QUOTE_UID', YOUR_QUOTE_TYPE_ID);
      }
    });
  </script>
</body>
</html>
```

### Parameters

- `containerId` - ID of the HTML element where the chatbot will be rendered
- `quoteUid` - Unique identifier for the insurance quote
- `quoteTypeId` - Type of insurance product (1 for car, 2 for home, 3 for health, etc.)

## Quote Type IDs

The widget supports different insurance products identified by their type IDs:

- `1` - Car Insurance
- `2` - Home Insurance
- `3` - Health Insurance
- `6` - Bike Insurance
- `8` - Travel Insurance

## Project Structure

```
chatbot-widget/
├── public/                 # Static assets
│   └── assets/
│       └── img/            # Images used in the widget
├── src/
│   ├── components/         # React components
│   │   ├── BaseImage/      # Image component
│   │   ├── ChatHeader/     # Chat window header
│   │   ├── ChatIcon/       # Chat toggle icon
│   │   ├── ChatInput/      # User input component
│   │   ├── ChatMessages/   # Message display area
│   │   ├── ChatWindow/     # Main chat container
│   │   ├── MessageLoading/ # Loading indicator
│   │   └── MessageRow/     # Individual message component
│   ├── redux/              # Redux store and slices
│   │   ├── chat.ts         # Chat state management
│   │   └── store.ts        # Redux store configuration
│   ├── axios.ts            # Axios configuration
│   ├── Chatbot.tsx         # Main chatbot component
│   ├── ChatWidget.tsx      # Widget wrapper component
│   ├── constants.ts        # Application constants
│   ├── enums.ts            # Enumerations
│   ├── helpers.ts          # Utility functions
│   ├── hooks.ts            # Custom React hooks
│   ├── https.ts            # HTTP request handlers
│   ├── index.css           # Global styles
│   ├── index.tsx           # Entry point
│   ├── regex.ts            # Regular expressions
│   └── types.ts            # TypeScript type definitions
├── index.html              # HTML template
├── package.json            # Project dependencies
├── tsconfig.json           # TypeScript configuration
├── vite.config.ts          # Vite configuration
└── tailwind.config.js      # Tailwind CSS configuration
```
