const Skills = () => {
  return (
    <div className="dizme_tm_section">
      <div className="dizme_tm_skills">
        <div className="container">
          <div className="wrapper">
            <div className="left">
              <div className="dizme_tm_main_title wow fadeInUp" data-wow-duration="1s" data-align="left">
                <span>Technology &amp; Expertise</span>
                <h3>Always Learning, Always Building</h3>
                <p>Technology evolves, and so do I. I continuously explore new tools, improve my technical skills, and adapt to modern development practices to build better solutions.</p>
              </div>
              <div className="dizme_tm_partners" style={{ marginTop: '21px' }}>
                <div className="partners_inner">
                  <ul>
                    <li className="wow fadeIn" data-wow-duration="1s">
                      <div className="list_inner">
                        <img src="/frontend/img/skill/bootstrap.png" alt="" />
                        <a className="dizme_tm_full_link" href="#"></a>
                      </div>
                    </li>
                    <li className="wow fadeIn" data-wow-duration="1s" data-wow-delay="0.2s">
                      <div className="list_inner">
                        <img src="/frontend/img/skill/js.png" alt="" />
                        <a className="dizme_tm_full_link" href="#"></a>
                      </div>
                    </li>
                    <li className="wow fadeIn" data-wow-duration="1s" data-wow-delay="0.6s">
                      <div className="list_inner">
                        <img src="/frontend/img/skill/vue.png" alt="" />
                        <a className="dizme_tm_full_link" href="#"></a>
                      </div>
                    </li>
                    <li className="wow fadeIn" data-wow-duration="1s">
                      <div className="list_inner">
                        <img src="/frontend/img/skill/laravel.png" alt="" />
                        <a className="dizme_tm_full_link" href="#"></a>
                      </div>
                    </li>
                    <li className="wow fadeIn" data-wow-duration="1s" data-wow-delay="0.2s">
                      <div className="list_inner">
                        <img src="/frontend/img/skill/mysql.png" alt="" />
                        <a className="dizme_tm_full_link" href="#"></a>
                      </div>
                    </li>
                    <li className="wow fadeIn" data-wow-duration="1s" data-wow-delay="0.6s">
                      <div className="list_inner">
                        <img src="/frontend/img/skill/wordpress.png" alt="" />
                        <a className="dizme_tm_full_link" href="#"></a>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="right">
              <img src="/frontend/img/about/workspace.webp" alt="Developer workspace with a laptop and warm desk lamp" width={691} height={681} loading="lazy" decoding="async" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Skills;
