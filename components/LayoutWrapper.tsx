"use client";

import { usePathname } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import Navbar from "./Navbar";
import ProtectedRoute from "./ProtectedRoute";
import AskMECGPT from "./AskMECGPT";

export default function LayoutWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const { loading } = useAuth();
  const isLoginPage = pathname === "/login";
  const isAboutPage = pathname === "/about";

  // Public pages (login, about) - no navbar, no protection
  if (isLoginPage) {
    return <>{children}</>;
  }

  // About page - show navbar but no protection
  if (isAboutPage) {
    return (
      <>
        <Navbar />
        <main className="pt-16 min-h-screen bg-gray-50">
          {children}
        </main>
        <AskMECGPT />
      </>
    );
  }

  // Show loading state for protected pages
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-gray-600">Loading...</div>
      </div>
    );
  }

  // Protected pages - require authentication
  return (
    <ProtectedRoute>
      <Navbar />
      <main className="pt-16 min-h-screen bg-gray-50">
        {children}
      </main>
      <AskMECGPT />
    </ProtectedRoute>
  );
}
