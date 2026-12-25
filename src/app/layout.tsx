import "./globals.css";
import Interactions from "@/components/shared/Interactions";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="fa" dir="rtl"><head>
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=block" />
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@400;500;600;700;800&display=swap" />
  </head><body>{children}<Interactions /></body></html>);
}
