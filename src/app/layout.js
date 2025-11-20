import "./globals.css";
import { AuthProvider } from "@/lib/auth-context";
import { CurrencyProvider } from "@/lib/currency-context";
import ClientLayout from "@/components/ClientLayout";

export const metadata = {
  title: "Premium Expense Tracker",
  description: "Sophisticated financial tracking for the modern professional",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Playfair+Display:wght@400;600;700&display=swap" rel="stylesheet" />
      </head>
      <body>
        <div className="container">
          <AuthProvider>
            <CurrencyProvider>
              <ClientLayout>
                {children}
              </ClientLayout>
            </CurrencyProvider>
          </AuthProvider>
        </div>
      </body>
    </html>
  );
}
