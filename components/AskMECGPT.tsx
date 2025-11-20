"use client";

import { useState, useRef, useEffect } from "react";
import { Bot, X, Send, Minimize2, Maximize2 } from "lucide-react";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const MECGPT_RESPONSES = {
  greeting: [
    "Hello! I'm askMECGPT, your guide to the MECGPT platform. How can I help you today?",
    "Hi there! I'm here to help you learn about MECGPT and how to use this platform.",
    "Greetings! I'm askMECGPT, ready to answer your questions about MECGPT and this website.",
  ],

  whatIsMECGPT: `MECGPT is a next-generation chatbot builder platform developed by MECON Limited, powered by RAI (Retrieval-Augmented Intelligence) architecture. It enables you to create intelligent chatbots that leverage document-based knowledge retrieval combined with Google's Gemini AI for accurate, context-aware responses.

Key features:
• Upload PDF documents to build knowledge bases
• Create multiple chatbots with custom configurations
• Get API keys for each chatbot to integrate anywhere
• Powered by Google Gemini AI and pgvector for semantic search`,

  whatIsRAI: `RAI stands for Retrieval-Augmented Intelligence. It's the core technology behind MECGPT that combines:

1. **Vector Database**: Documents are converted into embeddings using Gemini's text-embedding-004
2. **Smart Retrieval**: Queries are matched against your knowledge base using semantic similarity
3. **AI Generation**: Retrieved context is fed to Gemini 2.5 Flash to generate accurate, contextual responses

This architecture ensures your chatbots provide accurate answers based on your specific documents.`,

  howToCreate: `To create a chatbot on MECGPT:

1. Click the "Create Chatbot" button on the home page
2. Enter a name and description for your chatbot
3. Configure AI parameters (temperature, max tokens)
4. Click "Create Chatbot"
5. Upload PDF documents to build your knowledge base
6. Test your chatbot using the built-in chat interface
7. Copy the API key to integrate your chatbot anywhere!`,

  howToUpload: `To upload documents to your chatbot:

1. Go to your chatbot's detail page
2. Click the "Upload PDF" button in the Documents section
3. Select a PDF file from your computer
4. The document will be processed in the background
5. Once processing is complete, your chatbot can answer questions based on that document

You can upload multiple PDFs to create a comprehensive knowledge base.`,

  whatModel: `I'm powered by MECGPT with RAI (Retrieval-Augmented Intelligence) architecture. However, as the platform assistant, I use simple rule-based responses to help you navigate and understand MECGPT.

The chatbots YOU create on this platform are powered by Google's Gemini 2.5 Flash model combined with semantic search using pgvector.`,

  features: `MECGPT offers these key features:

• **Multiple Chatbots**: Create unlimited chatbots for different purposes
• **PDF Knowledge Base**: Upload PDFs and let AI understand the content
• **RAI Architecture**: Retrieval-Augmented Intelligence for accurate responses
• **API Integration**: Get unique API keys for each chatbot
• **Custom Configuration**: Control temperature, response length, and more
• **Conversation History**: Track all interactions with your chatbots
• **Secure & Private**: Your documents and data are isolated and protected`,

  apiUsage: `Each chatbot you create gets a unique API key that you can use to integrate it into your applications.

API Endpoint: POST /api/chat

Example:
\`\`\`
curl -X POST http://localhost:8000/api/chat \\
  -H "Content-Type: application/json" \\
  -H "X-API-Key: your_chatbot_api_key" \\
  -d '{"message": "Your question here"}'
\`\`\`

You can find your chatbot's API key on the chatbot detail page.`,

  offTopic: "I'm askMECGPT, and I'm only here to help with MECGPT-related questions and guide you through using this platform. For other topics, please use one of the chatbots you create on MECGPT!",

  default: `I can help you with:

• What is MECGPT and RAI architecture
• How to create and manage chatbots
• How to upload and manage documents
• How to use the API
• Understanding platform features

What would you like to know?`,
};

export default function AskMECGPT() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Hi! I'm askMECGPT, your guide to MECGPT by MECON Limited. Ask me anything about MECGPT, RAI architecture, or how to use this platform!",
    },
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const getResponse = (userMessage: string): string => {
    const msg = userMessage.toLowerCase().trim();

    // Greetings
    if (/(^|\s)(hi|hello|hey|greetings|good morning|good afternoon|good evening)($|\s|!|\?)/i.test(msg)) {
      return MECGPT_RESPONSES.greeting[Math.floor(Math.random() * MECGPT_RESPONSES.greeting.length)];
    }

    // What is MECGPT
    if (/(what is|tell me about|explain) mecgpt/i.test(msg) || msg === "mecgpt" || /^what.*mecgpt/i.test(msg)) {
      return MECGPT_RESPONSES.whatIsMECGPT;
    }

    // What is RAI
    if (/(what is|tell me about|explain) rai/i.test(msg) || /rai architecture/i.test(msg) || /retrieval.augmented/i.test(msg)) {
      return MECGPT_RESPONSES.whatIsRAI;
    }

    // How to create chatbot
    if (/(how to|how do i|how can i).*(create|make|build).*chatbot/i.test(msg) || /create.*chatbot/i.test(msg)) {
      return MECGPT_RESPONSES.howToCreate;
    }

    // How to upload documents
    if (/(how to|how do i|how can i).*(upload|add).*document/i.test(msg) || /(upload|add).*pdf/i.test(msg)) {
      return MECGPT_RESPONSES.howToUpload;
    }

    // What model/technology
    if (/(what|which).*(model|ai|technology|llm)/i.test(msg) || /based on/i.test(msg) || /powered by/i.test(msg)) {
      return MECGPT_RESPONSES.whatModel;
    }

    // Features
    if (/(what|tell me).*(feature|capability|can.*do)/i.test(msg) || /^features/i.test(msg)) {
      return MECGPT_RESPONSES.features;
    }

    // API usage
    if (/(how to|how do i|how can i).*api/i.test(msg) || /api.*key/i.test(msg) || /integrate/i.test(msg)) {
      return MECGPT_RESPONSES.apiUsage;
    }

    // Help/What can you do
    if (/(help|what can you|what do you)/i.test(msg) || msg === "?" || /^help$/i.test(msg)) {
      return MECGPT_RESPONSES.default;
    }

    // Check if it's clearly off-topic (sports, weather, politics, etc.)
    if (/(weather|sport|football|cricket|movie|film|recipe|cooking|game|music|song|politics|news|stock|crypto|bitcoin)/i.test(msg)) {
      return MECGPT_RESPONSES.offTopic;
    }

    // Questions that don't seem MECGPT-related
    if (/(who is|who was|what is the capital|when did|where is|how old)/i.test(msg) && !/mecgpt|rai|chatbot|platform/i.test(msg)) {
      return MECGPT_RESPONSES.offTopic;
    }

    // Default response
    return MECGPT_RESPONSES.default;
  };

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;

    const userMessage: Message = {
      role: "user",
      content: inputMessage,
    };

    const assistantMessage: Message = {
      role: "assistant",
      content: getResponse(inputMessage),
    };

    setMessages((prev) => [...prev, userMessage, assistantMessage]);
    setInputMessage("");
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-full shadow-lg transition-all hover:scale-110 z-50 flex items-center gap-2"
        aria-label="Open askMECGPT"
      >
        <Bot className="w-6 h-6" />
        <span className="text-sm font-medium pr-1">askMECGPT</span>
      </button>
    );
  }

  return (
    <div
      className={`fixed bottom-6 right-6 bg-white rounded-lg shadow-2xl border border-gray-200 z-50 transition-all ${
        isMinimized ? "w-80" : "w-96"
      }`}
    >
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-4 rounded-t-lg flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-white p-1.5 rounded-lg">
            <Bot className="w-5 h-5 text-blue-600" />
          </div>
          <div>
            <h3 className="font-semibold text-sm">askMECGPT</h3>
            <p className="text-xs text-blue-100">MECON Limited</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsMinimized(!isMinimized)}
            className="hover:bg-blue-500 p-1.5 rounded transition-colors"
            aria-label={isMinimized ? "Maximize" : "Minimize"}
          >
            {isMinimized ? (
              <Maximize2 className="w-4 h-4" />
            ) : (
              <Minimize2 className="w-4 h-4" />
            )}
          </button>
          <button
            onClick={() => setIsOpen(false)}
            className="hover:bg-blue-500 p-1.5 rounded transition-colors"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Messages */}
      {!isMinimized && (
        <>
          <div className="h-96 overflow-y-auto p-4 space-y-4 bg-gray-50">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex ${
                  message.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[80%] rounded-lg px-4 py-2 ${
                    message.role === "user"
                      ? "bg-blue-600 text-white"
                      : "bg-white border border-gray-200 text-gray-900"
                  }`}
                >
                  <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 border-t border-gray-200 bg-white rounded-b-lg">
            <div className="flex gap-2">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask about MECGPT..."
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              />
              <button
                onClick={handleSendMessage}
                disabled={!inputMessage.trim()}
                className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white p-2 rounded-lg transition-colors"
                aria-label="Send message"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
