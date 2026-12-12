import { useState, useEffect } from 'react';
import blogData from '../data/blog.json';

interface BlogItem {
  id: string;
  title: string;
  slug: string;
  category: string;
  description: string;
  image: string;
  date: string;
  created_at: string;
}

const BlogPage = () => {
  const [selectedBlog, setSelectedBlog] = useState<BlogItem | null>(null);
  const blogs = blogData as BlogItem[];

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'Blog | Muhammad Izza Lutfi';
  }, []);

  const openModal = (blog: BlogItem) => setSelectedBlog(blog);
  const closeModal = () => setSelectedBlog(null);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  };

  return (
    <div className="dizme_tm_section" id="blog">
      <div className="dizme_tm_news">
        <div className="container">
          <div className="dizme_tm_main_title" data-align="center">
            <span>From My Blog</span>
            <h3>Our Recent Updates, Blog, Tips, Tricks &amp; More</h3>
          </div>
          <div className="news_list">
            <ul>
              {blogs.map((blog) => (
                <li key={blog.id} className="wow fadeInUp" data-wow-duration="1s">
                  <div className="list_inner">
                    <div className="image">
                      <div className="main" style={{ backgroundImage: `url(${blog.image})` }}></div>
                      <a className="dizme_tm_full_link" href="#" onClick={(e) => { e.preventDefault(); openModal(blog); }}></a>
                    </div>
                    <div className="details">
                      <span className="category"><a href="#">{blog.category}</a></span>
                      <div style={{ height: "60px", overflow: "hidden" }}>
                        <h3 className="title"><a href="#" onClick={(e) => { e.preventDefault(); openModal(blog); }}>{blog.title}</a></h3>
                      </div>
                      <p>{formatDate(blog.date)}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="brush_1 wow zoomIn" data-wow-duration="1s"><img src="/frontend/img/brushes/news/1.png" alt="" /></div>
        <div className="brush_2 wow zoomIn" data-wow-duration="1s"><img src="/frontend/img/brushes/news/2.png" alt="" /></div>
      </div>

      {/* Modal */}
      {selectedBlog && (
        <div className="dizme_tm_modalbox opened" style={{ zIndex: 9999 }}>
          <div className="box_inner">
            <div className="close" onClick={closeModal}>
              <a href="#" onClick={(e) => e.preventDefault()}><i className="icon-cancel"></i></a>
            </div>
            <div className="description_wrap">
              <div className="news_popup_informations">
                <div className="image">
                  <div className="main" style={{ backgroundImage: `url(${selectedBlog.image})` }}></div>
                </div>
                <div className="details">
                  <h3>{selectedBlog.title}</h3>
                  <span><a href="#">{selectedBlog.category}</a></span>
                  <span className="date">{formatDate(selectedBlog.date)}</span>
                </div>
                <div className="text">
                  <div dangerouslySetInnerHTML={{ __html: selectedBlog.description }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BlogPage;
