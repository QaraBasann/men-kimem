import { Fraunces, Manrope } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";

const fraunces = Fraunces({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-fraunces",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata = {
  title: "Mən Kiməm? — IT sahə seçimi",
  description:
    "AI ilə söhbət et, özünü tanı, sənə uyğun IT istiqamətini tap: Frontend, Backend, Data Science, DevOps, Cybersecurity və daha çox.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="az" className={`${fraunces.variable} ${manrope.variable}`}>
      <body className="font-body min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex flex-col">{children}</main>
        <footer className="border-t border-night-line/60 py-6 text-center text-xs text-ink-faint font-body">
          Mən Kiməm? — IT sahəndə yönünü tap. Pulsuzdur, hər kəs üçün açıqdır.
        </footer>
      </body>
    </html>
  );
}
