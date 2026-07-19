import "bootstrap/dist/css/bootstrap.min.css";
import "./globals.scss";
import SiteWrapper from '@/components/SiteWrapper/SiteWrapper';

export const metadata = {
  title: "Giveon - Charity Next.js",
  description: "Support those in need and make impact",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>
        <SiteWrapper>
          {children}
        </SiteWrapper>
      </body>
    </html>
  );
}
