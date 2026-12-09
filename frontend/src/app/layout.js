import "./globals.css";
import { AuthProvider } from "@/features/auth/context/AuthContext";
import ToastProvider from "@/components/ui/ToastProvider";

export const metadata = {
  title: "Mini Chat — conversations, made simpler",
  description: "A quieter space for your team to chat, share ideas, and stay in sync.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ToastProvider>
          <AuthProvider>{children}</AuthProvider>
        </ToastProvider>
      </body>
    </html>
  );
}
