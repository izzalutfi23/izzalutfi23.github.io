import { Link, useNavigate } from "react-router-dom";

interface HeaderProps {
  activeSection: string;
}

const Header = ({ activeSection }: HeaderProps) => {
  const navigate = useNavigate();
  const navItems = [
    { label: "Home", href: "/", section: "home" },
    { label: "About", href: "/#about", section: "about" },
    { label: "Projects", href: "/#portfolio", section: "portfolio" },
    { label: "Services", href: "/#service", section: "service" },
    // { label: "Blog", href: "/#blog" },
    { label: "Contact", href: "/#contact", section: "contact" },
  ];

  return (
    <div className="dizme_tm_header">
      <div className="container">
        <div className="inner">
          <div className="logo">
            <Link to="/">
              <img src="/frontend/img/logo/logoq.webp" alt="ItsZa logo" width={1822} height={609} fetchPriority="high" />
            </Link>
          </div>
          <div className="menu">
            <ul className="anchor_nav">
              {navItems.map((item) => (
                <li
                  key={item.href}
                  className={activeSection === item.section ? "current" : ""}
                >
                  <Link
                    to={item.href}
                    onClick={(e) => {
                      // "Home" saat sudah di beranda: gulir ke atas, bukan no-op
                      if (item.section === "home") {
                        e.preventDefault();
                        window.scrollTo({ top: 0, behavior: "smooth" });
                        navigate("/");
                      }
                    }}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li className="download_cv">
                <a
                  href="/cv/Muhammad_Izza_Lutfi.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ pointerEvents: 'auto', cursor: 'pointer' }}
                >
                  <span>Download CV</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
