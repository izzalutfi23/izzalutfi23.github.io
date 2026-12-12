import { useState } from "react";
import { Link } from "react-router-dom";
import portfolioData from "../../data/portfolio.json";

interface PortfolioItem {
  id: string;
  title: string;
  slug: string;
  category: string;
  description: string;
  image: string;
  images: string[];
  date: string;
  created_at: string;
}

const Portfolio = () => {
  const [selectedPortfolio, setSelectedPortfolio] =
    useState<PortfolioItem | null>(null);
  const portfolios = portfolioData.slice(0, 3) as PortfolioItem[]; // Show only 3 on home page

  const openModal = (portfolio: PortfolioItem) => {
    setSelectedPortfolio(portfolio);
  };

  const closeModal = () => {
    setSelectedPortfolio(null);
  };

  // Fix image paths
  const fixImagePath = (path: string) => {
    return path;
  };

  return (
    <>
      <div className="dizme_tm_section" id="portfolio">
        <div className="dizme_tm_news">
          <div className="container">
            <div className="dizme_tm_main_title" data-align="center">
              <span>Portfolio</span>
              <h3>My Amazing Works</h3>
              <p>
                Explore a captivating world of innovation and creativity through
                my Portfolio. Witness transformative projects that exemplify my
                dedication to crafting elegant software solutions
              </p>
            </div>
            <div className="news_list">
              <ul>
                {portfolios.map((portfolio) => (
                  <li
                    key={portfolio.id}
                    className="wow fadeInUp"
                    data-wow-duration="1s"
                  >
                    <div className="list_inner">
                      <div className="image">
                        <div
                          className="main"
                          style={{ backgroundImage: `url(${fixImagePath(portfolio.image)})` }}
                        ></div>
                        <a
                          className="dizme_tm_full_link"
                          href="#"
                          onClick={(e) => {
                            e.preventDefault();
                            openModal(portfolio);
                          }}
                        ></a>
                      </div>
                      <div className="details">
                        <span className="category">
                          <a href="#">{portfolio.category}</a>
                        </span>
                        <div style={{ height: "60px", overflow: "hidden" }}>
                          <h3 className="title">
                            <a
                              href="#"
                              onClick={(e) => {
                                e.preventDefault();
                                openModal(portfolio);
                              }}
                            >
                              {portfolio.title}
                            </a>
                          </h3>
                        </div>
                        <p>
                          {portfolio.description
                            .replace(/<[^>]*>/g, "")
                            .substring(0, 60)}
                          ...
                        </p>
                      </div>
                      {/* Detail modal dirender saat dibuka (di bawah),
                          supaya ~130 screenshot tidak ikut diunduh di halaman utama */}
                    </div>
                  </li>
                ))}
              </ul>
              <div className="dizme_tm_button_port">
                <Link to="/portfolio">
                  <span>See More</span>
                </Link>
              </div>
            </div>
          </div>
          <div className="brush_1 wow zoomIn" data-wow-duration="1s">
            <img src="/frontend/img/brushes/portfolio/1.png" alt="" />
          </div>
          <div className="brush_2 wow fadeInRight" data-wow-duration="1s">
            <img src="/frontend/img/brushes/portfolio/2.png" alt="" />
          </div>
        </div>
      </div>

      {/* Modal - rendered outside section for proper z-index */}
      {selectedPortfolio && (
        <div className="dizme_tm_modalbox opened" style={{ zIndex: 9999 }}>
          <div className="box_inner">
            <div className="close" onClick={closeModal}>
              <a href="#" onClick={(e) => e.preventDefault()}>
                <i className="icon-cancel"></i>
              </a>
            </div>
            <div className="description_wrap">
              <div className="news_popup_informations">
                <div className="image">
                  <div
                    className="main"
                    style={{ backgroundImage: `url(${fixImagePath(selectedPortfolio.image)})` }}
                  ></div>
                </div>
                <div className="details">
                  <h3>{selectedPortfolio.title}</h3>
                  <span>
                    <a href="#">{selectedPortfolio.category}</a>
                  </span>
                </div>
                <div className="text">
                  <div
                    dangerouslySetInnerHTML={{
                      __html: selectedPortfolio.description,
                    }}
                  />
                </div>
                {/* Image Grid */}
                {selectedPortfolio.images.length > 0 && (
                  <div className="portfolio_preview">
                    <h4 className="portfolio_preview_title">Preview Result</h4>
                    <div className="portfolio_preview_grid">
                      {selectedPortfolio.images.map((img, index) => (
                        <a
                          key={index}
                          className="portfolio_preview_item"
                          href={fixImagePath(img)}
                          target="_blank"
                          rel="noopener noreferrer"
                          title={`${selectedPortfolio.title} - Preview ${index + 1}`}
                        >
                          <img
                            alt={`${selectedPortfolio.title} preview ${index + 1}`}
                            src={fixImagePath(img)}
                            loading="lazy"
                            decoding="async"
                          />
                        </a>
                      ))}
                    </div>
                  </div>
                )}
                {/* End Image Grid */}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Portfolio;
