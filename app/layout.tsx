import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Робота онлайн для дівчат — відеочат | Подати заявку",
  description: "Гнучкий графік, високий дохід та повна безпека. Працюй дистанційно у сфері відеоспілкування. Виплати щотижня.",
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: "Робота онлайн для дівчат — відеочат",
    description: "Гнучкий графік, високий дохід та повна безпека. Дистанційно.",
    type: "website"
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uk">
      <body>{children}</body>
    </html>
  );
}
