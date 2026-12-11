import { StartupTeam } from "./StartupTeam";
import React, { useEffect, useState, useRef } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { Header, Footer, Motion } from "./ui";
import {
  Home,
  Products,
  Product,
  Platform,
  Problem,
  Solutions,
  Results,
  Pricing,
  Company,
  Trust,
  Resources,
  Article,
  Intake,
  SignIn,
  Legal,
  NotFound,
} from "./pages";
import { meta, modules, articles } from "./data";
import "./styles.css";
import { Intro } from "./Intro";
function App() {
  const [motion, setMotion] = useState(
    () => !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const location = useLocation();
  const previousRoute = useRef(location.pathname);
  useEffect(() => {
    const q = window.matchMedia("(prefers-reduced-motion: reduce)");
    const changed = () => setMotion(!q.matches);
    q.addEventListener("change", changed);
    return () => q.removeEventListener("change", changed);
  }, []);
  useEffect(() => {
    const pathname = location.pathname.replace(/\/+$/, "") || "/";
    let title = meta[pathname]?.[0] ?? "MeterFall";
    let description =
      meta[pathname]?.[1] ?? "Explore MeterFall's cost and quality review workspace.";
    const product = modules.find(
      (m) => pathname === "/products/" + m.slug,
    );
    const article = articles.find(
      (a) => pathname === "/resources/" + a.slug,
    );
    if (product) {
      title = product.name;
      description = product.description;
    }
    if (article) {
      title = article.title;
      description = article.summary;
    }
    if (pathname.startsWith("/legal/"))
      title = pathname.endsWith("privacy")
        ? "Privacy notice"
        : "Preview terms";
    if (previousRoute.current !== location.pathname) {
      document.getElementById("main")?.focus({ preventScroll: true });
      previousRoute.current = location.pathname;
    }
    document.title = title + " — MeterFall";
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", description);
    document
      .querySelector('meta[property="og:title"]')
      ?.setAttribute("content", document.title);
    document
      .querySelector('meta[property="og:description"]')
      ?.setAttribute("content", description);
  }, [location.pathname]);
  return (
    <div className={motion ? "" : "motion-reduced"}>
      <Header motion={motion} onMotion={() => setMotion(!motion)} />
      <Motion enabled={motion} />
      <main id="main" className="route-focus" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home motion={motion} />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:slug" element={<Product />} />
          <Route path="/platform" element={<Platform />} />
          <Route path="/problem" element={<Problem />} />
          <Route path="/solutions" element={<Solutions />} />
          <Route path="/results" element={<Results />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/request-demo" element={<Intake />} />
          <Route path="/contact" element={<Intake contact />} />
          <Route path="/company" element={<Company />} />
          <Route path="/team" element={<StartupTeam full />} />
          <Route path="/trust" element={<Trust />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/resources/:slug" element={<Article />} />
          <Route path="/sign-in" element={<SignIn />} />
          <Route path="/legal/:kind" element={<Legal />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <Intro />
    </div>
  );
}
createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
);
