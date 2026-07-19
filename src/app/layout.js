import "bootstrap/dist/css/bootstrap.min.css";
import "./globals.scss";
import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp/FloatingWhatsApp';

export const metadata = {
  title: "Giveon - Charity Next.js",
  description: "Support those in need and make impact",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>
        <Header />
        {children}
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
