
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

import { useEffect } from "react";

// Pages
import Home from "./pages/Home.jsx";
import AboutPage from "./pages/AboutPage.jsx";

// Layout
import InnerLayout from "./layouts/InnerLayout.jsx";

import HomeDecorPage from "./pages/HomeDecorPage.jsx";

import GiftingPage from "./pages/GiftingPage.jsx";
import CorporatePage from "./pages/CorporatePage.jsx";
import WeddingsPage from "./pages/WeddingsPage.jsx";

// Components
import Footer from "./components/Footer.jsx";

/* =========================================
   SCROLL TO TOP
========================================= */

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });

    const pageName = pathname
      .split("/")
      .filter(Boolean)
      .join(" ")
      .replace(/-/g, " ")
      .replace(/\b\w/g, (char) => char.toUpperCase());

    document.title = pageName
      ? `${pageName} | Sayli Creations`
      : "Sayli Creations";

  }, [pathname]);

  return null;
}

/* =========================================
   TEMPORARY PAGE COMPONENT
========================================= */

function PlaceholderPage({ title }) {
  return (
    <main className="min-h-[400px] flex items-center justify-center px-5">

      <h1 className="text-4xl font-heading text-brand-green text-center">
        {title}
      </h1>

    </main>
  );
}

/* =========================================
   MAIN APP COMPONENT
========================================= */

export default function App() {
  return (
    <BrowserRouter>

      <ScrollToTop />

      <div className="min-h-screen flex flex-col">

        <div className="flex-1">

          <Routes>

            {/* =================================
                HOME PAGE
                Transparent Header
            ================================= */}

            <Route
              path="/"
              element={<Home />}
            />

            {/* =================================
                ALL INNER PAGES
                White Slanted Header
            ================================= */}

            <Route element={<InnerLayout />}>

              {/* About Us */}

              <Route
                path="/about"
                element={<AboutPage />}
              />

              <Route
                path="/about-us"
                element={<AboutPage />}
              />

              {/* Home Decor */}

             <Route
  path="/home-decor"
  element={<HomeDecorPage />}
/>
              {/* Gifting */}

              <Route
  path="/gifting"
  element={<GiftingPage />}
/>

              {/* Diwali Gifts */}

              <Route
                path="/diwali-gifts"
                element={
                  <PlaceholderPage title="Diwali Gifts" />
                }
              />

              {/* Brands */}

              <Route
                path="/brands"
                element={
                  <PlaceholderPage title="Brands" />
                }
              />

              {/* Corporate */}

              <Route
                path="/corporate"
                element={<CorporatePage />}
              />

              {/* Catalogue */}

              <Route
                path="/catalogue"
                element={
                  <PlaceholderPage title="Catalogue" />
                }
              />

              {/* Weddings */}

              <Route
                path="/weddings"
                element={<WeddingsPage />}
              />

              {/* Contact Us */}

              <Route
                path="/contact"
                element={
                  <PlaceholderPage title="Contact Us" />
                }
              />

              <Route
                path="/contact-us"
                element={
                  <PlaceholderPage title="Contact Us" />
                }
              />

              {/* Blog */}

              <Route
                path="/blog"
                element={
                  <PlaceholderPage title="Blog" />
                }
              />

              {/* Media */}

              <Route
                path="/media"
                element={
                  <PlaceholderPage title="Media" />
                }
              />

              {/* Franchise Enquiry */}

              <Route
                path="/franchise-enquiry"
                element={
                  <PlaceholderPage title="Franchise Enquiry" />
                }
              />

              {/* Terms and Conditions */}

              <Route
                path="/terms-and-conditions"
                element={
                  <PlaceholderPage title="Terms & Conditions" />
                }
              />

              {/* Shipping Policy */}

              <Route
                path="/shipping-policy"
                element={
                  <PlaceholderPage title="Shipping Policy" />
                }
              />

              {/* Return Policy */}

              <Route
                path="/return-policy"
                element={
                  <PlaceholderPage title="Return Policy" />
                }
              />

              {/* Refund and Cancellation Policy */}

              <Route
                path="/refund-and-cancellation-policy"
                element={
                  <PlaceholderPage title="Refund & Cancellation Policy" />
                }
              />

              {/* Privacy Policy */}

              <Route
                path="/privacy-policy"
                element={
                  <PlaceholderPage title="Privacy Policy" />
                }
              />

              {/* 404 Page */}

              <Route
                path="*"
                element={
                  <PlaceholderPage title="404 - Page Not Found" />
                }
              />

            </Route>

          </Routes>

        </div>

        {/* =================================
            COMMON FOOTER FOR ALL PAGES
        ================================= */}

        <Footer />

      </div>

    </BrowserRouter>
  );
}
