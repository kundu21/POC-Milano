import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ToastContainer } from "react-toastify";


const roboto = Roboto({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-roboto",
});

export const metadata: Metadata = {
  title: "Best Clothes",
  description: "Best place to find the best clothes",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${roboto.variable} antialiased`}
      >
        <div className="p-4 pb-0 sm:px-0">
          <div className="w-full border-b border-gray-200">
            <div className="mx-auto sm:max-w-xl md:max-w-2xl lg:max-w-3xl xl:max-w-7xl">
              <Navbar />
            </div>
          </div>
          {children}
          <Footer />
        </div>
        <ToastContainer position="bottom-right"/>
      </body>
    </html>
  );
}
