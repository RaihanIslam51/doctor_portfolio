import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Dr. Alexander Wright, MD, FACC | Senior Consultant Cardiologist",
  description: "Official portfolio and patient booking site for Dr. Alexander Wright, Senior Consultant Cardiologist & Specialist Physician in Dhaka, Bangladesh. Book in-person and telehealth consultations.",
  keywords: ["Doctor Portfolio", "Cardiologist Dhaka", "Dr Alexander Wright", "Heart Specialist Bangladesh", "Internal Medicine Dhaka", "Preventive Cardiology", "Telehealth Appointment Bangladesh"],
  authors: [{ name: "Dr. Alexander Wright, MD" }],
  openGraph: {
    title: "Dr. Alexander Wright, MD, FACC - Senior Consultant Cardiologist",
    description: "Compassionate cardiovascular and internal medical care. Book an appointment online.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.className} scroll-smooth`} suppressHydrationWarning>
      <body className="bg-white text-[#111827] antialiased selection:bg-[#0F766E]/10 selection:text-[#0F766E]" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
