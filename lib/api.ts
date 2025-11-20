const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

// ==================== Interfaces ====================

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  username: string;
  full_name: string;
  password: string;
}

export interface User {
  id: number;
  email: string;
  username: string;
  full_name: string;
  is_active: boolean;
  created_at: string;
  updated_at?: string;
}

export interface AuthResponse {
  access_token: string;
  token_type: string;
}

export interface ChatbotConfig {
  temperature?: number;
  max_tokens?: number;
  top_p?: number;
  top_k?: number;
}

export interface Chatbot {
  id: number;
  name: string;
  description?: string;
  user_id: number;
  api_key: string;
  config?: ChatbotConfig;
  created_at: string;
  updated_at?: string;
  document_count?: number;
}

export interface ChatbotCreate {
  name: string;
  description?: string;
  config?: ChatbotConfig;
}

export interface ChatbotUpdate {
  name?: string;
  description?: string;
  config?: ChatbotConfig;
}

export interface Document {
  id: number;
  chatbot_id: number;
  filename: string;
  file_path: string;
  file_size?: number;
  processed: boolean;
  processing_error?: string;
  upload_date: string;

  // Progress tracking fields
  processing_progress?: number;
  processing_status?: string;
  total_chunks?: number;
  processed_chunks?: number;
}

export interface DocumentUploadResponse {
  id: number;
  filename: string;
  file_size: number;
  processed: boolean;
  message: string;

  // Progress tracking fields
  processing_progress?: number;
  processing_status?: string;
}

export interface ChatMessage {
  role: "user" | "assistant" | "system";
  content: string;
  created_at?: string;
}

export interface ChatRequest {
  message: string;
  session_id?: string;
}

export interface ChatResponse {
  session_id: string;
  response: string;
  context_used?: string[];
  created_at: string;
}

// ==================== API Client ====================

class ApiClient {
  private baseURL: string;

  constructor() {
    this.baseURL = API_URL;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${this.baseURL}${endpoint}`;
    const token = typeof window !== "undefined" ? localStorage.getItem("access_token") : null;

    const headers: Record<string, string> = {
      ...(options.body instanceof FormData ? {} : { "Content-Type": "application/json" }),
      ...(options.headers as Record<string, string>),
    };

    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }

    const response = await fetch(url, {
      ...options,
      headers,
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({
        detail: "An error occurred",
      }));
      throw new Error(error.detail || `HTTP error! status: ${response.status}`);
    }

    // Handle 204 No Content
    if (response.status === 204) {
      return {} as T;
    }

    return response.json();
  }

  // ==================== Auth Endpoints ====================

  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    return this.request<AuthResponse>("/api/auth/login", {
      method: "POST",
      body: JSON.stringify(credentials),
    });
  }

  async register(data: RegisterData): Promise<User> {
    return this.request<User>("/api/auth/register", {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  async getCurrentUser(): Promise<User> {
    return this.request<User>("/api/auth/me");
  }

  // ==================== Chatbot Endpoints ====================

  async getChatbots(): Promise<Chatbot[]> {
    return this.request<Chatbot[]>("/api/chatbots/");
  }

  async getChatbot(chatbotId: number): Promise<Chatbot> {
    return this.request<Chatbot>(`/api/chatbots/${chatbotId}`);
  }

  async createChatbot(data: ChatbotCreate): Promise<Chatbot> {
    return this.request<Chatbot>("/api/chatbots/", {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  async updateChatbot(chatbotId: number, data: ChatbotUpdate): Promise<Chatbot> {
    return this.request<Chatbot>(`/api/chatbots/${chatbotId}`, {
      method: "PUT",
      body: JSON.stringify(data),
    });
  }

  async deleteChatbot(chatbotId: number): Promise<void> {
    return this.request<void>(`/api/chatbots/${chatbotId}`, {
      method: "DELETE",
    });
  }

  async regenerateApiKey(chatbotId: number): Promise<Chatbot> {
    return this.request<Chatbot>(`/api/chatbots/${chatbotId}/regenerate-api-key`, {
      method: "POST",
    });
  }

  // ==================== Document Endpoints ====================

  async uploadDocument(chatbotId: number, file: File): Promise<DocumentUploadResponse> {
    const formData = new FormData();
    formData.append("file", file);

    return this.request<DocumentUploadResponse>(`/api/chatbots/${chatbotId}/upload`, {
      method: "POST",
      body: formData,
    });
  }

  async getDocuments(chatbotId: number): Promise<Document[]> {
    return this.request<Document[]>(`/api/chatbots/${chatbotId}/documents`);
  }

  async deleteDocument(chatbotId: number, documentId: number): Promise<void> {
    return this.request<void>(`/api/chatbots/${chatbotId}/documents/${documentId}`, {
      method: "DELETE",
    });
  }

  getDocumentViewUrl(chatbotId: number, documentId: number): string {
    const token = localStorage.getItem("access_token");
    return `${this.baseURL}/api/chatbots/${chatbotId}/documents/${documentId}/view?token=${token}`;
  }

  async getDocumentProgress(chatbotId: number, documentId: number): Promise<Document> {
    return this.request<Document>(`/api/chatbots/${chatbotId}/documents/${documentId}/progress`);
  }

  // ==================== Chat Endpoints (Public - requires API key) ====================

  async chat(apiKey: string, request: ChatRequest): Promise<ChatResponse> {
    const url = `${this.baseURL}/api/chat`;
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-API-Key": apiKey,
      },
      body: JSON.stringify(request),
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({
        detail: "An error occurred",
      }));
      throw new Error(error.detail || `HTTP error! status: ${response.status}`);
    }

    return response.json();
  }
}

export const api = new ApiClient();
