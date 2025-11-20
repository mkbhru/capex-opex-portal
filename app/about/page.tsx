"use client";

import { Sparkles, Database, Shield, Zap, Brain, Bot } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      {/* Header */}
      <div className="text-center mb-12">
        <div className="flex items-center justify-center gap-3 mb-4">
          <img
            src="/mecon.png"
            alt="MECON Limited"
            className="w-16 h-16 rounded-xl object-contain"
          />
          <h1 className="text-4xl font-bold text-gray-900">MECGPT</h1>
        </div>
        <p className="text-xl text-gray-600 mb-2">
          A RAI Solution by MECON Limited
        </p>
        <p className="text-lg text-gray-500">
          Retrieval-Augmented Intelligence for Next-Generation Systems
        </p>
      </div>

      {/* What is MECGPT */}
      <div className="bg-white border border-gray-200 rounded-lg p-8 mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">What is MECGPT?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          MECGPT is an advanced RAI RAG platform developed by MECON Limited that leverages
          Retrieval Augumentation Generation technology to create intelligent, context-aware conversational agents.
          Built on a foundation of Responsible-Artificial Intelligence (RAI), MECGPT combines the
          power of large language models with domain-specific knowledge retrieval to deliver
          accurate, reliable, and contextually relevant responses.
        </p>
        <p className="text-gray-700 leading-relaxed">
          Whether you're building customer support bots, knowledge assistants, or
          specialized AI agents, MECGPT by MECON Limited provides the infrastructure and
          intelligence you need to create powerful conversational experiences.
        </p>
      </div>

      {/* RAI Architecture */}
      <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-8 mb-8">
        <div className="flex items-center gap-2 mb-4">
          <Brain className="w-6 h-6 text-blue-600" />
          <h2 className="text-2xl font-bold text-gray-900">RAI Architecture</h2>
        </div>
        <p className="text-gray-700 leading-relaxed mb-6">
          Responsible Retrieval-Augmented Generation (RRAG) is the core technology behind MECGPT.
          Unlike traditional chatbots that rely solely on pre-trained knowledge, RAI
          combines real-time information retrieval with advanced AI reasoning to provide
          more accurate and up-to-date responses.
        </p>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-lg border border-blue-100">
            <Database className="w-8 h-8 text-blue-600 mb-3" />
            <h3 className="font-semibold text-gray-900 mb-2">Vector Database</h3>
            <p className="text-sm text-gray-600">
              Documents are embedded into high-dimensional vectors using Google's Gemini API,
              enabling semantic similarity search.
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg border border-blue-100">
            <Zap className="w-8 h-8 text-blue-600 mb-3" />
            <h3 className="font-semibold text-gray-900 mb-2">Smart Retrieval</h3>
            <p className="text-sm text-gray-600">
              Queries are matched against your document knowledge base using pgvector
              cosine similarity for lightning-fast retrieval.
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg border border-blue-100">
            <Sparkles className="w-8 h-8 text-blue-600 mb-3" />
            <h3 className="font-semibold text-gray-900 mb-2">AI Generation</h3>
            <p className="text-sm text-gray-600">
              Retrieved context is fed to Private LLM(llama 3.1) Flash to generate accurate,
              contextually relevant responses.
            </p>
          </div>
        </div>
      </div>

      {/* Key Features */}
      <div className="bg-white border border-gray-200 rounded-lg p-8 mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Key Features</h2>
        <div className="space-y-4">
          <div className="flex gap-4">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <Shield className="w-5 h-5 text-blue-600" />
              </div>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-1">Secure & Private</h3>
              <p className="text-gray-600">
                Your documents and conversations are stored securely with user-level
                isolation and JWT-based authentication.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <Bot className="w-5 h-5 text-blue-600" />
              </div>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-1">PDF Document Processing</h3>
              <p className="text-gray-600">
                Upload PDF documents and MECGPT automatically extracts, chunks, and
                indexes content for semantic search.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-blue-600" />
              </div>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-1">Powered by Google Gemini</h3>
              <p className="text-gray-600">
                Leverages Gemini's text-embedding-004 for embeddings and Gemini 2.5 Flash
                for intelligent response generation.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <Zap className="w-5 h-5 text-blue-600" />
              </div>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-1">API-First Design</h3>
              <p className="text-gray-600">
                Each chatbot gets its own API key for easy integration into your
                applications, websites, or services.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Demo Videos */}
      <div className="mt-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Demo Videos</h2>
        <p className="text-center text-gray-600 mb-8">
          Watch MECGPT in action with these demonstration videos
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Demo 1 */}
          <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
            <video
              controls
              className="w-full aspect-video bg-gray-900"
              preload="metadata"
            >
              <source src="/demo-videos/demo1-intelligent-document-querying-system.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
            <div className="p-4">
              <h3 className="font-semibold text-gray-900 mb-2">Intelligent Document Querying System</h3>
              <p className="text-sm text-gray-600">
                Demonstration of MECGPT&apos;s intelligent document querying capabilities
              </p>
            </div>
          </div>

          {/* Demo 2 */}
          <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
            <video
              controls
              className="w-full aspect-video bg-gray-900"
              preload="metadata"
            >
              <source src="/demo-videos/demo2-capex-opex-mgt-portal.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
            <div className="p-4">
              <h3 className="font-semibold text-gray-900 mb-2">Capex/Opex Management Portal</h3>
              <p className="text-sm text-gray-600">
                Managing capital and operational expenditure with MECGPT
              </p>
            </div>
          </div>

          {/* Demo 3 */}
          <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
            <video
              controls
              className="w-full aspect-video bg-gray-900"
              preload="metadata"
            >
              <source src="/demo-videos/demo3-askPDP-using-MECGPT-responsibleAI-RAG-architecture.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
            <div className="p-4">
              <h3 className="font-semibold text-gray-900 mb-2">AskPDP with MECGPT RAI+RAG</h3>
              <p className="text-sm text-gray-600">
                Using MECGPT&apos;s Responsible AI and RAG architecture to query PDP documents
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Core Architecture Section */}
      <div className="mt-12 bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4 text-center">
          Core Architecture: Responsible AI + RAG
        </h2>
        <p className="text-center text-gray-700 mb-8 max-w-3xl mx-auto">
          MECGPT is built on a powerful combination of <strong>Responsible AI (RAI)</strong> principles
          and <strong>Retrieval-Augmented Generation (RAG)</strong> architecture. This unique approach ensures
          accurate, ethical, and contextually relevant responses while maintaining transparency and accountability.
        </p>

        {/* Architecture Diagram */}
        <div className="bg-white rounded-lg p-6 shadow-sm mb-6">
          <img
            src="/architecture/mecgpt-architecture-latest.png"
            alt="MECGPT Architecture - Responsible AI + RAG"
            className="w-full h-auto rounded-lg"
          />
        </div>

        {/* Architecture Explanation */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Responsible AI */}
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <Shield className="w-5 h-5 text-blue-600" />
              Responsible AI (RAI)
            </h3>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex gap-2">
                <span className="text-blue-600 flex-shrink-0">•</span>
                <span><strong>Ethical AI:</strong> Ensures fairness, transparency, and accountability in all AI operations by continuous monitoring and human-centric accountability</span>
              </li>
              <li className="flex gap-2">
                <span className="text-blue-600 flex-shrink-0">•</span>
                <span><strong>Data Privacy:</strong> All of the organization data is completely secured in the in-house database of choice</span>
              </li>
              <li className="flex gap-2">
                <span className="text-blue-600 flex-shrink-0">•</span>
                <span><strong>Bias Mitigation:</strong> Continuous monitoring and retraining by reinforcement learning reduces algorithmic bias</span>
              </li>
              <li className="flex gap-2">
                <span className="text-blue-600 flex-shrink-0">•</span>
                <span><strong>Explainability:</strong> Provides clear reasoning for AI-generated responses using tools prometheus and jaeger</span>
              </li>
            </ul>
          </div>

          {/* RAG Architecture */}
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <Database className="w-5 h-5 text-blue-600" />
              RAG Architecture
            </h3>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex gap-2">
                <span className="text-blue-600 flex-shrink-0">•</span>
                <span><strong>Vector Database:</strong> Stores document embeddings using pgvector for semantic search</span>
              </li>
              <li className="flex gap-2">
                <span className="text-blue-600 flex-shrink-0">•</span>
                <span><strong>Smart Retrieval:</strong> Finds most relevant document chunks using cosine similarity</span>
              </li>
              <li className="flex gap-2">
                <span className="text-blue-600 flex-shrink-0">•</span>
                <span><strong>Context Enhancement:</strong> Augments queries with retrieved knowledge</span>
              </li>
              <li className="flex gap-2">
                <span className="text-blue-600 flex-shrink-0">•</span>
                <span><strong>AI Generation:</strong> Uses Google Gemini 2.5 Flash for accurate responses</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Key Benefits */}
        <div className="mt-6 bg-blue-600 text-white rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-3 text-center">core driver - RAI + RAG</h3>
          <div className="grid md:grid-cols-3 gap-4 text-sm">
            <div className="text-center">
              <div className="text-2xl font-bold mb-1">🎯</div>
              <p className="font-semibold mb-1">Accuracy</p>
              <p className="text-blue-100">Responses strictly based and refrenced from specific domain documents</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold mb-1">🛡️</div>
              <p className="font-semibold mb-1">Trust</p>
              <p className="text-blue-100">The responsible MECGPT architecture ensure enhanced security considering vulnerable edge-cases</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold mb-1">⚡</div>
              <p className="font-semibold mb-1">Performance</p>
              <p className="text-blue-100">Fast semantic search with optimized retrieval from VECTOR DB(pgvector)</p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer CTA */}
      <div className="text-center mt-12 p-8 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg text-white">
        <h2 className="text-2xl font-bold mb-3">Ready to Get Started?</h2>
        <p className="mb-6 text-blue-100">
          Create your first MECGPT bot API endpoints and experience the power of RAI + RAG architecture by MECON Limited
        </p>
        <button
          onClick={() => window.location.href = "/chatbots/create"}
          className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-3 rounded-lg font-semibold transition-colors"
        >
          Create Respnsible AI APIs
        </button>
      </div>
    </div>
  );
}
