import { Helmet } from 'react-helmet-async';
import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { blogsAPI } from '../../services/api';
import { FiCalendar, FiArrowLeft } from 'react-icons/fi';

const BlogDetail = () => {
  const { slug } = useParams();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    blogsAPI.getBySlug(slug)
      .then(r => setBlog(r.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) return <div className="min-h-screen flex items-center justify-center"><div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-600"></div></div>;
  if (!blog) return <div className="min-h-screen flex items-center justify-center"><p className="text-xl text-gray-600">Blog post not found</p></div>;

  return (
    <>
      <Helmet>
        <title>{blog.seo_title || blog.title} - Study Cyprus Blog</title>
        <meta name="description" content={blog.meta_description || blog.excerpt} />
      </Helmet>

      <section className="bg-gradient-to-r from-primary-800 to-primary-600 text-white py-16">
        <div className="container-custom mx-auto px-4">
          <Link to="/blog" className="inline-flex items-center gap-2 text-gray-200 hover:text-white mb-4 text-sm"><FiArrowLeft /> Back to Blog</Link>
          <h1 className="text-3xl md:text-4xl font-bold mb-4">{blog.title}</h1>
          <div className="flex items-center gap-2 text-gray-200 text-sm">
            <FiCalendar />
            {new Date(blog.created_at).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
            {blog.views && <span>· {blog.views} views</span>}
          </div>
        </div>
      </section>

      <article className="section-padding">
        <div className="container-custom mx-auto max-w-3xl">
          {blog.featured_image && (
            <img src={blog.featured_image} alt={blog.title} className="w-full h-64 md:h-96 object-cover rounded-xl mb-8" />
          )}
          <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed" dangerouslySetInnerHTML={{ __html: blog.content }} />
        </div>
      </article>
    </>
  );
};

export default BlogDetail;
