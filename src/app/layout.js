import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "M Sai Kumar | Senior Full Stack Developer (MERN & React Native)",
  description:
    "Senior Full Stack Developer with 7 years of experience in React.js, Node.js, MongoDB, Redis, RabbitMQ, and React Native. Built scalable cloud telephony and AI analytics platforms.",
  openGraph: {
    title: "M Sai Kumar | Senior Full Stack Developer",
    description:
      "7+ years building production web & mobile platforms on React.js, Node.js, MongoDB, RabbitMQ, and React Native.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} min-h-screen bg-slate-950 text-slate-100 antialiased`}>
        {children}
      </body>
    </html>
  );
}
