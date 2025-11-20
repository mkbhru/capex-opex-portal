"use client";

import { useEffect, useState, useRef } from "react";
import { useRouter, useParams } from "next/navigation";
import { api, type Chatbot, type Document as ChatbotDocument, type ChatMessage } from "@/lib/api";
import {
  ArrowLeft,
  Bot,
  FileText,
  Upload,
  Trash2,
  Key,
  Copy,
  Check,
  Send,
  Loader,
  Settings,
  Eye,
} from "lucide-react";

// Simple markdown-like formatting component
function FormattedMessage({ content }: { content: string }) {
  // Helper function to parse bold text **text**
  const parseBold = (text: string) => {
    const parts = text.split(/(\*\*.*?\*\*)/);
    return parts.map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={i} className="font-semibold">{part.slice(2, -2)}</strong>;
      }
      return <span key={i}>{part}</span>;
    });
  };

  const formatText = (text: string) => {
    const lines = text.split('\n');
    return lines.map((line, idx) => {
      // Handle bullet points with * or -
      if (line.trim().startsWith('*') || line.trim().startsWith('-')) {
        const bulletContent = line.trim().substring(1).trim();
        return (
          <div key={idx} className="flex gap-2 ml-4 mb-1">
            <span className="text-blue-600 flex-shrink-0">•</span>
            <span className="flex-1">{parseBold(bulletContent)}</span>
          </div>
        );
      }

      // Handle regular lines with bold text
      return line.trim() ? (
        <div key={idx} className="mb-1">{parseBold(line)}</div>
      ) : (
        <div key={idx} className="mb-1">&nbsp;</div>
      );
    });
  };

  return <div className="text-sm">{formatText(content)}</div>;
}

export default function ChatbotDetailPage() {
  const router = useRouter();
  const params = useParams();
  const chatbotId = parseInt(params.id as string);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [chatbot, setChatbot] = useState<Chatbot | null>(null);
  const [documents, setDocuments] = useState<ChatbotDocument[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [copied, setCopied] = useState(false);

  // Chat state
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputMessage, setInputMessage] = useState("");
  const [chatLoading, setChatLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);

  useEffect(() => {
    if (chatbotId) {
      loadChatbot();
      loadDocuments();
    }
  }, [chatbotId]);

  // Poll for document processing progress
  useEffect(() => {
    const unprocessedDocs = documents.filter((d) => !d.processed);
    if (unprocessedDocs.length === 0) return;

    const interval = setInterval(async () => {
      for (const doc of unprocessedDocs) {
        try {
          const updated = await api.getDocumentProgress(chatbotId, doc.id);
          setDocuments((prev) => prev.map((d) => (d.id === doc.id ? updated : d)));
        } catch (err) {
          console.error("Failed to fetch progress:", err);
        }
      }
    }, 2000); // Poll every 2 seconds

    return () => clearInterval(interval);
  }, [documents, chatbotId]);

  const loadChatbot = async () => {
    try {
      setLoading(true);
      const data = await api.getChatbot(chatbotId);
      setChatbot(data);
    } catch (err: any) {
      setError(err.message || "Failed to load chatbot");
    } finally {
      setLoading(false);
    }
  };

  const loadDocuments = async () => {
    try {
      const docs = await api.getDocuments(chatbotId);
      setDocuments(docs);
    } catch (err: any) {
      console.error("Failed to load documents:", err);
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.name.endsWith(".pdf")) {
      alert("Please upload a PDF file");
      return;
    }

    setUploading(true);
    try {
      await api.uploadDocument(chatbotId, file);
      await loadDocuments();
      await loadChatbot(); // Refresh document count
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    } catch (err: any) {
      alert(err.message || "Failed to upload document");
    } finally {
      setUploading(false);
    }
  };

  const handleDeleteDocument = async (docId: number) => {
    if (!confirm("Are you sure you want to delete this document?")) return;

    try {
      await api.deleteDocument(chatbotId, docId);
      await loadDocuments();
      await loadChatbot();
    } catch (err: any) {
      alert(err.message || "Failed to delete document");
    }
  };

  const handleViewDocument = (docId: number) => {
    const url = api.getDocumentViewUrl(chatbotId, docId);
    window.open(url, "_blank");
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim() || !chatbot) return;

    const userMessage: ChatMessage = {
      role: "user",
      content: inputMessage,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputMessage("");
    setChatLoading(true);

    try {
      const response = await api.chat(chatbot.api_key, {
        message: inputMessage,
        session_id: sessionId || undefined,
      });

      if (!sessionId) {
        setSessionId(response.session_id);
      }

      const assistantMessage: ChatMessage = {
        role: "assistant",
        content: response.response,
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (err: any) {
      alert(err.message || "Failed to send message");
    } finally {
      setChatLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error || !chatbot) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-700">
          {error || "Chatbot not found"}
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      <button
        onClick={() => router.push("/")}
        className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Chatbots
      </button>

      {/* Header */}
      <div className="mb-8">
        <div className="flex items-start gap-4 mb-4">
          <div className="bg-blue-100 p-4 rounded-lg">
            <Bot className="w-8 h-8 text-blue-600" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-3xl font-bold text-gray-900">{chatbot.name}</h1>
              <span className="px-3 py-1 bg-blue-600 text-white text-xs font-semibold rounded-full">
                powered by MECGPT
              </span>
            </div>
            {chatbot.description && (
              <p className="text-gray-600 mt-2">{chatbot.description}</p>
            )}
            <p className="text-sm text-blue-600 mt-1">RAI Solution • Retrieval-Augmented Intelligence</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Column */}
        <div className="space-y-6">
          {/* API Key */}
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <div className="flex items-center gap-2 mb-4">
              <Key className="w-5 h-5 text-gray-700" />
              <h2 className="text-lg font-semibold text-gray-900">API Key</h2>
            </div>
            <div className="bg-gray-50 rounded-lg p-4 mb-2">
              <code className="text-sm text-gray-800 break-all">
                {chatbot.api_key}
              </code>
            </div>
            <button
              onClick={() => copyToClipboard(chatbot.api_key)}
              className="flex items-center gap-2 text-sm text-blue-600 hover:text-blue-700"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  Copy API Key
                </>
              )}
            </button>
          </div>

          {/* Documents */}
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-gray-700" />
                <h2 className="text-lg font-semibold text-gray-900">
                  Documents ({documents.length})
                </h2>
              </div>
              <button
                onClick={() => fileInputRef.current?.click()}
                disabled={uploading}
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
              >
                <Upload className="w-4 h-4" />
                {uploading ? "Uploading..." : "Upload PDF"}
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf"
                onChange={handleFileUpload}
                className="hidden"
              />
            </div>

            {documents.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <FileText className="w-12 h-12 mx-auto mb-2 text-gray-400" />
                <p className="text-sm">No documents uploaded yet</p>
              </div>
            ) : (
              <div className="space-y-2">
                {documents.map((doc) => (
                  <div
                    key={doc.id}
                    className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                  >
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">
                        {doc.filename}
                      </p>
                      <div className="flex items-center gap-2 text-xs text-gray-500 mt-1">
                        <span>
                          {(doc.file_size! / 1024).toFixed(1)} KB
                        </span>
                        <span>•</span>
                        {doc.processed ? (
                          <span className="text-green-600">Processed</span>
                        ) : (
                          <div className="flex flex-col gap-1 flex-1">
                            <span className="text-yellow-600">
                              Processing... {doc.processing_progress || 0}%
                            </span>
                            {doc.processing_status && (
                              <span className="text-xs text-gray-400">
                                {doc.processing_status}
                              </span>
                            )}
                            {doc.total_chunks && doc.total_chunks > 0 && (
                              <div className="w-full bg-gray-200 rounded-full h-1.5 mt-1">
                                <div
                                  className="bg-blue-600 h-1.5 rounded-full transition-all duration-300"
                                  style={{ width: `${doc.processing_progress || 0}%` }}
                                />
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleViewDocument(doc.id)}
                        className="text-blue-600 hover:text-blue-700 p-1"
                        title="View PDF"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteDocument(doc.id)}
                        className="text-red-600 hover:text-red-700 p-1"
                        title="Delete document"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Configuration */}
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <div className="flex items-center gap-2 mb-4">
              <Settings className="w-5 h-5 text-gray-700" />
              <h2 className="text-lg font-semibold text-gray-900">Configuration</h2>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Temperature:</span>
                <span className="font-medium">{chatbot.config?.temperature || 0.7}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Max Tokens:</span>
                <span className="font-medium">{chatbot.config?.max_tokens || 2048}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Top P:</span>
                <span className="font-medium">{chatbot.config?.top_p || 0.9}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Top K:</span>
                <span className="font-medium">{chatbot.config?.top_k || 40}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Chat Interface */}
        <div className="bg-white border border-gray-200 rounded-lg p-6 flex flex-col h-[600px]">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Test Your Chatbot
          </h2>

          <div className="flex-1 overflow-y-auto mb-4 space-y-4">
            {messages.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <Bot className="w-12 h-12 mx-auto mb-2 text-gray-400" />
                <p className="text-sm">Start a conversation with your chatbot</p>
              </div>
            ) : (
              messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${
                    msg.role === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[80%] rounded-lg px-4 py-2 ${
                      msg.role === "user"
                        ? "bg-blue-600 text-white"
                        : "bg-gray-100 text-gray-900"
                    }`}
                  >
                    {msg.role === "user" ? (
                      <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                    ) : (
                      <FormattedMessage content={msg.content} />
                    )}
                  </div>
                </div>
              ))
            )}
            {chatLoading && (
              <div className="flex justify-start">
                <div className="bg-gray-100 rounded-lg px-4 py-2">
                  <Loader className="w-5 h-5 animate-spin text-gray-600" />
                </div>
              </div>
            )}
          </div>

          <div className="flex gap-2">
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && handleSendMessage()}
              placeholder="Type your message..."
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              disabled={chatLoading}
            />
            <button
              type="button"
              onClick={handleSendMessage}
              disabled={chatLoading || !inputMessage.trim()}
              className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white p-2 rounded-lg transition-colors"
              aria-label="Send message"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
