import { Toaster } from "react-hot-toast";
import { Inter } from "next/font/google";
import "./globals.css";

import Navbar from "../components/shared/Navbar";
import Footer from "../components/shared/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata = {
  title: "CaterPro | Professional Catering Service",
  description:
    "Delicious food and professional catering for your special events.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen flex flex-col font-sans antialiased">
        <Toaster position="top-right" reverseOrder={false} />
        <Navbar />

        <main className="flex-1">
          {children}
        </main>

        {/* Footer পরে প্রয়োজন অনুযায়ী চালু করবে */}
        {/* <Footer /> */}
      </body>
    </html>
  );
}
