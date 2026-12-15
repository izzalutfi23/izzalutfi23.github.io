const Testimonials = () => {
  return (
    <div className="dizme_tm_section">
      <div className="dizme_tm_testimonials">
        <div className="dizme_tm_main_title" data-align="center">
          <span>My Philosophy</span>
          <h3>More Than Just Writing Code</h3>
        </div>
        <div className="list_wrapper">
          <div className="total">
            <div className="in">
              <div className="philosophy">
                <div className="icon">
                  <img className="svg" src="/frontend/img/svg/testimonials/quote.svg" alt="" />
                </div>
                <div className="text">
                  <p>Great software isn't just about making things work. It's about solving the right problems, creating meaningful experiences, and building solutions that make a difference.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="brush_1 wow fadeInRight" data-wow-duration="1s"><img src="/frontend/img/brushes/testimonials/1.png" alt="" /></div>
      </div>
    </div>
  );
};

export default Testimonials;
