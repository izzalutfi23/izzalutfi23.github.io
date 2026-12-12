import { useEffect, useState } from "react";

const testimonials = [
  {
    quote: "Technology is not just about machines, software, or applications. It's about the impact we create to help others.",
    author: "Satya Nadella",
    role: "CEO Microsoft",
    image: "/frontend/img/quotes/nadella.jpg",
  },
  {
    quote: "The biggest risk is not taking any risk. In a world that is changing quickly, the only strategy that is guaranteed to fail is not taking risks.",
    author: "Mark Zuckerberg",
    role: "CEO Meta",
    image: "/frontend/img/quotes/mark.jpeg",
  },
  {
    quote: "We always overestimate the change that will occur in the next two years and underestimate the change that will occur in the next ten. Don't let yourself be lulled into inaction.",
    author: "Bill Gates",
    role: "Founder Microsoft",
    image: "/frontend/img/quotes/gates.jpeg",
  },
];

const Testimonials = () => {
  const [active, setActive] = useState(0);

  // Autoplay ringan, dijeda saat tab tidak aktif
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const id = window.setInterval(() => {
      if (!document.hidden) {
        setActive((i) => (i + 1) % testimonials.length);
      }
    }, 6000);

    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="dizme_tm_section">
      <div className="dizme_tm_testimonials">
        <div className="dizme_tm_main_title" data-align="center">
          <span>Quotes</span>
          <h3>Inspirational Quotes</h3>
          <p>Get inspired by these insightful quotes from remarkable individuals</p>
        </div>
        <div className="list_wrapper">
          <div className="total">
            <div className="in">
              {/* Semua quote ditumpuk di satu grid cell: tinggi wadah = quote terpanjang,
                  jadi tidak ada layout shift saat berganti quote. */}
              <ul className="quote_list">
                {testimonials.map((t, i) => (
                  <li key={t.author} className={i === active ? "active" : undefined} aria-hidden={i !== active}>
                    <div className="icon">
                      <img className="svg" src="/frontend/img/svg/testimonials/quote.svg" alt="" />
                    </div>
                    <div className="text">
                      <p>{t.quote}</p>
                    </div>
                    <div className="short">
                      <div className="image">
                        <div className="main" style={{ backgroundImage: `url(${t.image})` }}></div>
                      </div>
                      <div className="detail">
                        <h3>{t.author}</h3>
                        <span>{t.role}</span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="quote_dots">
                {testimonials.map((t, i) => (
                  <button
                    key={t.author}
                    type="button"
                    className={`quote_dot${i === active ? " active" : ""}`}
                    onClick={() => setActive(i)}
                    aria-label={`Quote dari ${t.author}`}
                    aria-pressed={i === active}
                  />
                ))}
              </div>
            </div>
            <div className="left_details">
              <div className="det_image one wow fadeIn" data-wow-duration="1s" style={{ backgroundImage: "url(/frontend/img/quotes/gates.jpeg)" }}></div>
              <div className="det_image two wow fadeIn" data-wow-duration="1s" data-wow-delay="0.2s" style={{ backgroundImage: "url(/frontend/img/quotes/mark.jpeg)" }}></div>
              <div className="det_image three wow fadeIn" data-wow-duration="1s" data-wow-delay="0.4s" style={{ backgroundImage: "url(/frontend/img/quotes/gates.jpeg)" }}></div>
              <div className="det_image four wow fadeIn" data-wow-duration="1s" data-wow-delay="0.6s" style={{ backgroundImage: "url(/frontend/img/quotes/nadella.jpg)" }}></div>
              <span className="circle green animPulse"></span>
              <span className="circle yellow animPulse"></span>
              <span className="circle border animPulse"></span>
            </div>
            <div className="right_details">
              <div className="det_image one wow fadeIn" data-wow-duration="1s" style={{ backgroundImage: "url(/frontend/img/quotes/mark.jpeg)" }}></div>
              <div className="det_image two wow fadeIn" data-wow-duration="1s" data-wow-delay="0.2s" style={{ backgroundImage: "url(/frontend/img/quotes/gates.jpeg)" }}></div>
              <div className="det_image three wow fadeIn" data-wow-duration="1s" data-wow-delay="0.4s" style={{ backgroundImage: "url(/frontend/img/quotes/nadella.jpg)" }}></div>
              <span className="circle yellow animPulse"></span>
              <span className="circle purple animPulse"></span>
              <span className="circle border animPulse"></span>
            </div>
          </div>
        </div>
        <div className="brush_1 wow fadeInRight" data-wow-duration="1s"><img src="/frontend/img/brushes/testimonials/1.png" alt="" /></div>
      </div>
    </div>
  );
};

export default Testimonials;
