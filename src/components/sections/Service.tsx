import TiltEffect from "../ui/TiltEffect";

const Service = () => {
  const services = [
    {
      icon: 'anchor.svg',
      brush: '1.png',
      title: 'Software Architecture & Design',
      description: 'Designing structured, scalable, and maintainable software solutions tailored to business needs.'
    },
    {
      icon: 'physics.svg',
      brush: '2.png',
      title: 'Requirement Analysis',
      description: 'Understanding business goals, analyzing requirements, and translating ideas into actionable technical solutions.'
    },
    {
      icon: 'contact.svg',
      brush: '3.png',
      title: 'Software Development',
      description: 'Building functional, efficient, and user-friendly applications using modern technologies and best practices.'
    },
    {
      icon: 'web.svg',
      brush: '4.png',
      title: 'Project Management',
      description: 'Managing development workflows, coordinating tasks, and ensuring projects are delivered efficiently.'
    }
  ];

  return (
    <div className="dizme_tm_section" id="service">
      <div className="dizme_tm_services">
        <div className="container">
          <div className="dizme_tm_main_title" data-align="center">
            <span>Services</span>
            <h3>How I Bring Ideas to Life</h3>
            <p>From planning to deployment, I help transform business requirements into reliable digital products through thoughtful engineering and effective collaboration.</p>
          </div>
          <div className="service_list">
            <ul>
              {services.map((service, index) => (
                <li
                  key={index}
                  className={`wow fadeIn${index % 2 === 0 ? 'Left' : 'Right'}`}
                  data-wow-duration="1s"
                  data-wow-delay={index % 2 === 1 ? '0.2s' : '0s'}
                >
                  <TiltEffect className="list_inner">
                    <span className="icon">
                      <img className="svg" src={`/frontend/img/svg/service/${service.icon}`} alt="" loading="lazy" decoding="async" />
                      <img className="back" src={`/frontend/img/brushes/service/dark/${service.brush}`} alt="" loading="lazy" decoding="async" />
                    </span>
                    <div className="title">
                      <h3>{service.title}</h3>
                    </div>
                    <div className="text">
                      <p>{service.description}</p>
                    </div>
                  </TiltEffect>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="brush_1 wow fadeInLeft" data-wow-duration="1s"><img src="/frontend/img/brushes/service/5.png" alt="" /></div>
        <div className="brush_2 wow zoomIn" data-wow-duration="1s"><img src="/frontend/img/brushes/service/6.png" alt="" /></div>
      </div>
    </div>
  );
};

export default Service;
