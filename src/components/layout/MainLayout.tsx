import { useEffect, useState, type ReactNode } from "react";
import { useLocation } from "react-router-dom";
import Header from "./Header";
import MobileMenu from "./MobileMenu";
import Footer from "./Footer";

interface MainLayoutProps {
  children: ReactNode;
}

const SECTION_IDS = ["home", "about", "portfolio", "service", "contact"];

const MainLayout = ({ children }: MainLayoutProps) => {
  const location = useLocation();
  const isPortfolioOrBlog =
    location.pathname === "/portfolio" || location.pathname === "/blog";
  const [activeSection, setActiveSection] = useState("home");

  // Scroll ke section untuk link berbentuk "/#about" (pengganti jQuery anchor)
  useEffect(() => {
    const hash = location.hash.replace("#", "");
    if (!hash) return;

    const el = document.getElementById(hash);
    if (el) {
      // Tunggu satu frame supaya layout halaman sudah selesai dirender
      requestAnimationFrame(() => el.scrollIntoView({ behavior: "smooth", block: "start" }));
    }
  }, [location.hash, location.pathname]);

  // Sorot menu sesuai section yang sedang terlihat
  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const offset = window.scrollY + window.innerHeight * 0.35;
        let current = "home";
        for (const id of SECTION_IDS) {
          const el = document.getElementById(id);
          if (el && el.offsetTop <= offset) current = id;
        }
        setActiveSection(current);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, [location.pathname]);

  useEffect(() => {
    const line = document.querySelector<HTMLElement>(".progressbar .line");

    const onScroll = () => {
      const winScroll = window.scrollY;
      const height = document.documentElement.scrollHeight - window.innerHeight;
      const menu = document.querySelector(".dizme_tm_header");
      const progress = document.querySelector(".progressbar");
      const inside = winScroll >= 100;

      menu?.classList.toggle("animate", inside);
      progress?.classList.toggle("animate", inside);

      // Progress bar terisi sesuai posisi scroll
      if (line) {
        line.style.height = `${Math.min(100, (winScroll / Math.max(1, height)) * 100)}%`;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // CTA "to top" pada progress bar
    const progressLink = document.querySelector<HTMLAnchorElement>(".progressbar a");
    const onToTop = (e: Event) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
    progressLink?.addEventListener("click", onToTop);

    return () => {
      window.removeEventListener("scroll", onScroll);
      progressLink?.removeEventListener("click", onToTop);
    };
  }, [location.pathname]);

  // Cursor khusus (hanya perangkat dengan mouse)
  useEffect(() => {
    const canHover =
      window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!canHover) return;

    const inner = document.querySelector<HTMLElement>(".cursor-inner");
    const outer = document.querySelector<HTMLElement>(".cursor-outer");
    if (!inner || !outer) return;

    const onMove = (e: MouseEvent) => {
      const transform = `translate(${e.clientX}px, ${e.clientY}px)`;
      inner.style.transform = transform;
      outer.style.transform = transform;
    };
    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest("a, button, .cursor-pointer, input, textarea")) {
        inner.classList.add("cursor-hover");
        outer.classList.add("cursor-hover");
      }
    };
    const onOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest("a, button, .cursor-pointer, input, textarea")) {
        inner.classList.remove("cursor-hover");
        outer.classList.remove("cursor-hover");
      }
    };

    inner.style.visibility = "visible";
    outer.style.visibility = "visible";
    window.addEventListener("mousemove", onMove, { passive: true });
    document.body.addEventListener("mouseover", onOver);
    document.body.addEventListener("mouseout", onOut);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.body.removeEventListener("mouseover", onOver);
      document.body.removeEventListener("mouseout", onOut);
    };
  }, []);

  return (
    <>
      {/* Main Wrapper */}
      <div className="dizme_tm_all_wrap" data-magic-cursor="show">
        {/* Mobile Menu */}
        <MobileMenu activeSection={isPortfolioOrBlog ? "portfolio" : activeSection} />

        {/* Header */}
        <Header activeSection={isPortfolioOrBlog ? "portfolio" : activeSection} />

        {/* Content */}
        {children}

        {/* Footer with Contact Section */}
        <Footer />

        {/* Mouse Cursor */}
        <div className="mouse-cursor cursor-outer"></div>
        <div className="mouse-cursor cursor-inner"></div>

        {/* Progress Bar */}
        <div className="progressbar">
          <a href="#">
            <span className="text">To Top</span>
          </a>
          <span className="line"></span>
        </div>
      </div>
    </>
  );
};

export default MainLayout;
