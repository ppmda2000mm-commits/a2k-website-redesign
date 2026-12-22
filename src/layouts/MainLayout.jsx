import Header from "../components/layout/Header.jsx";
import Footer from "../components/layout/Footer.jsx";

export default function MainLayout({ children }) {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">{children}</main>
      <Footer />
    </>
  );
}
