import "./globals.css";
import Footer from "./components/Footer"; 

export const metadata = {
  title: "SEDA Landing",
  description: "SEDA – Nurturing Entrepreneurship @SUT",
};

export default function RootLayout({ children }) {
  return (
    <html lang="th">
      <body className="app-body">
        <div className="page-root">
          <div className="page-wrapper">{children}</div>
          
          <Footer />
        </div>
      </body>
    </html>
  );
}
