import { useState } from "react";

// Social links data
const MAP_EMBED_URL =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d506749.9288059784!2d110.56454259076399!3d-7.127867693899684!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e70babb25fc5b4b%3A0x3027a76e352baf0!2sKabupaten%20Grobogan%2C%20Jawa%20Tengah!5e0!3m2!1sid!2sid!4v1791943779110!5m2!1sid!2sid";

const socialLinks = [
  {
    name: "GitHub",
    url: "https://github.com/izzalutfi23",
    icon: "icon-github-1",
    gradient: "linear-gradient(135deg, #333 0%, #000 100%)",
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/muhammad-izza-lutfi-1a048b1ba",
    icon: "icon-linkedin-1",
    gradient: "linear-gradient(135deg, #0077b5 0%, #00a0dc 100%)",
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/izzalutfi045",
    icon: "icon-instagram-1",
    gradient:
      "linear-gradient(135deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)",
  },
];

const Footer = () => {
  const [mapLoaded, setMapLoaded] = useState(false);
  const whatsappNumber = "6285210539260";
  const whatsappMessage = encodeURIComponent(
    "Halo! Saya menemukan portfolio Anda dan tertarik untuk bekerja sama.",
  );
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  return (
    <>
      <div className="dizme_tm_section" id="contact">
        <div className="dizme_tm_contact">
          <div className="container">
            {/* Elegant Header */}
            <div className="contact_header">
              <div className="header_accent">
                <span className="accent_line"></span>
                <span className="accent_dot"></span>
                <span className="accent_line"></span>
              </div>
              <span className="header_tag">Get in Touch</span>
              <h2>
                Let's Create Something
                <br />
                <span>Extraordinary</span>
              </h2>
              <p>Have an idea? Let's transform it into reality together.</p>
            </div>

            {/* Availability Banner */}
            {/* <div className="availability_banner">
              <div className="banner_inner">
                <div className="banner_left">
                  <div
                    className={`status_dot ${isOnline ? "online" : "offline"}`}
                  >
                    <span className="pulse_ring"></span>
                  </div>
                  <div className="banner_text">
                    <h4>
                      {isOnline ? "Currently Available" : "Currently Offline"}
                    </h4>
                    <p>
                      {isOnline
                        ? "Ready to take new projects"
                        : "Will respond soon"}
                    </p>
                  </div>
                </div>
                <div className="banner_right">
                  <span className="time_label">WIB</span>
                  <span className="time_value">
                    {wibTime.toLocaleTimeString("id-ID", {
                      hour: "2-digit",
                      minute: "2-digit",
                      hour12: false,
                      timeZone: "Asia/Jakarta",
                    })}
                  </span>
                </div>
              </div>
            </div> */}

            {/* Main Contact Cards */}
            <div className="contact_grid">
              {/* WhatsApp - Featured */}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact_card featured whatsapp"
              >
                <div className="card_bg_pattern"></div>
                <div className="card_gradient_border"></div>
                <div className="card_content">
                  <div className="card_icon">
                    <i className="icon-chat"></i>
                    <div className="icon_glow"></div>
                  </div>
                  <div className="card_label">Recommended</div>
                  <h3>WhatsApp</h3>
                  <span className="card_value">+62 852 1053 9260</span>
                  <p>Get instant response, usually within minutes</p>
                  <div className="card_action">
                    <span>Start Chat</span>
                    <i className="icon-right-open"></i>
                  </div>
                </div>
              </a>

              {/* Email */}
              <a
                href="mailto:izzalutfi045@gmail.com"
                className="contact_card email"
              >
                <div className="card_bg_pattern"></div>
                <div className="card_gradient_border"></div>
                <div className="card_content">
                  <div className="card_icon">
                    <i className="icon-mail-1"></i>
                  </div>
                  <div className="card_label">Professional</div>
                  <h3>Email</h3>
                  <span className="card_value">izzalutfi045@gmail.com</span>
                  <p>For formal inquiries and detailed discussions</p>
                  <div className="card_action">
                    <span>Send Email</span>
                    <i className="icon-right-open"></i>
                  </div>
                </div>
              </a>

              {/* Location */}
              <div className="contact_card location">
                <div className="card_bg_pattern"></div>
                <div className="card_gradient_border"></div>
                <div className="card_content">
                  <div className="card_icon">
                    <i className="icon-location"></i>
                  </div>
                  <div className="card_label">Base Location</div>
                  <h3>Location</h3>
                  <span className="card_value">Grobogan, Jawa Tengah</span>
                  <p>Open for remote collaboration worldwide</p>
                  <div className="card_action">
                    <span>View Map</span>
                    <i className="icon-right-open"></i>
                  </div>
                </div>
              </div>
            </div>

            {/* Elegant Divider */}
            <div className="elegant_divider">
              <span className="divider_line"></span>
              <div className="divider_center">
                <i className="icon-star"></i>
              </div>
              <span className="divider_line"></span>
            </div>

            {/* Social Links */}
            <div className="social_section">
              <h4>Follow My Journey</h4>
              <div className="social_links">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social_link"
                    style={{ background: social.gradient }}
                  >
                    <i className={social.icon}></i>
                    <span className="social_tooltip">{social.name}</span>
                  </a>
                ))}
              </div>
              {/* <p className="social_note">See my latest projects and updates</p> */}
            </div>

            {/* Map Section */}
            <div className="map_container">
              {/* <div className="map_header">
                <i className="icon-location"></i>
                <h4>Find Me in Grobogan</h4>
              </div> */}
              <div className="map_frame">
                {/* Peta dimuat hanya setelah diklik: hemat ~1.5MB JS Google Maps saat load awal */}
                {mapLoaded ? (
                  <iframe
                    src={MAP_EMBED_URL}
                    title="Lokasi Grobogan, Jawa Tengah"
                    width="100%"
                    height="350"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                  ></iframe>
                ) : (
                  <button
                    type="button"
                    className="map_placeholder"
                    onClick={() => setMapLoaded(true)}
                    aria-label="Tampilkan peta lokasi di Google Maps"
                  >
                    <i className="icon-location"></i>
                    <span>Grobogan, Jawa Tengah</span>
                    <small>Klik untuk menampilkan peta</small>
                  </button>
                )}
                <div className="map_vignette"></div>
              </div>
            </div>
          </div>

          {/* Background Elements */}
          <div className="bg_elements">
            <div className="bg_glow glow_1"></div>
            <div className="bg_glow glow_2"></div>
            <div className="bg_grid_pattern"></div>
          </div>

          <div className="brush_1">
            <img src="/frontend/img/brushes/contact/1.png" alt="" />
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="dizme_tm_section">
        <div className="dizme_tm_copyright">
          <div className="container">
            <div className="inner">
              <div className="left">
                <p>
                  Crafted with{" "}
                  <span className="heart">
                    <i className="icon-heart"></i>
                  </span>{" "}
                  by{" "}
                  <a href="https://izzalutfi.com" target="_blank">
                    Muhammad Izza Lutfi
                  </a>
                </p>
              </div>
              <div className="right">
                <ul>
                  <li>
                    <a href="#">Terms</a>
                  </li>
                  <li>
                    <a href="#">Privacy</a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating WhatsApp */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="float_wa"
      >
        <i className="icon-chat"></i>
        <span className="float_tooltip">Chat via WhatsApp</span>
        <span className="float_ring"></span>
      </a>
    </>
  );
};

export default Footer;
