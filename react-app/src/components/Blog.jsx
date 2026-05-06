import { blogPosts } from '../data.js';
import './Blog.css';

export default function Blog() {
  const [featured, ...rest] = blogPosts;

  return (
    <section id="blog" className="blog-section">
      <div className="section-inner">
        <div className="section-header">
          <div>
            <div className="section-tag">Journal</div>
            <h2 className="section-title">Stories from the <em>Table</em></h2>
          </div>
          <p className="section-subtitle">
            Long-form food journalism, chef profiles, and cultural essays from our writers in the field.
          </p>
        </div>

        <div className="blog-layout">
          {/* Featured post */}
          <article className="blog-featured">
            <div className="blog-feat-img">
              <span className="blog-emoji">{featured.image}</span>
              <div className="blog-feat-overlay">
                <span className="blog-category">{featured.category}</span>
              </div>
            </div>
            <div className="blog-feat-content">
              <div className="blog-meta">
                <span className="blog-date">{featured.date}</span>
                <span className="blog-dot">·</span>
                <span className="blog-read">{featured.readTime} read</span>
              </div>
              <h3 className="blog-feat-title">{featured.title}</h3>
              <p className="blog-excerpt">{featured.excerpt}</p>
              <div className="blog-footer">
                <div className="blog-author">
                  <div className="author-avatar">{featured.author.split(' ').map(n => n[0]).join('')}</div>
                  <span>{featured.author}</span>
                </div>
                <button className="btn-outline blog-read-btn">Read Article →</button>
              </div>
            </div>
          </article>

          {/* Side posts */}
          <div className="blog-side">
            {rest.map((post, i) => (
              <article key={post.id} className="blog-card" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="blog-card-img">
                  <span className="blog-card-emoji">{post.image}</span>
                  <span className="blog-category">{post.category}</span>
                </div>
                <div className="blog-card-body">
                  <div className="blog-meta">
                    <span className="blog-date">{post.date}</span>
                    <span className="blog-dot">·</span>
                    <span className="blog-read">{post.readTime} read</span>
                  </div>
                  <h3 className="blog-card-title">{post.title}</h3>
                  <p className="blog-card-excerpt">{post.excerpt}</p>
                  <div className="blog-card-footer">
                    <div className="blog-author small">
                      <div className="author-avatar small">{post.author.split(' ').map(n => n[0]).join('')}</div>
                      <span>{post.author}</span>
                    </div>
                    <button className="blog-arrow">→</button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="blog-more-cta">
          <p>32 more stories in our archive</p>
          <button className="btn-outline">Browse All Articles</button>
        </div>
      </div>
    </section>
  );
}
