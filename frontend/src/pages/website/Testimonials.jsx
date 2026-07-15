import { Helmet } from 'react-helmet-async';
import { useEffect, useState } from 'react';
import { testimonialsAPI } from '../../services/api';
import { FiAward } from 'react-icons/fi';

const Testimonials = () => {
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    testimonialsAPI.getActive()
      .then(r => setTestimonials(r.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <Helmet>
        <title>Student Testimonials - Study Cyprus Consultancy</title>
        <meta name="description" content="Read what our students say about studying in Cyprus." />
      </Helmet>

      <section className="bg-gradient-to-r from-primary-800 to-primary-600 text-white py-20">
        <div className="container-custom mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Student Testimonials</h1>
          <p className="text-lg text-gray-200">Hear from our students who are now studying in Cyprus</p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom mx-auto">
          {loading ? (
            <div className="text-center py-12"><div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-600 mx-auto"></div></div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {testimonials.map((t) => (
                <div key={t.id} className="card p-8">
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(t.rating)].map((_, i) => <FiAward key={i} className="h-5 w-5 text-yellow-500" />)}
                  </div>
                  <p className="text-gray-600 italic mb-6 leading-relaxed">"{t.testimonial}"</p>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center text-primary-600 font-bold text-lg">
                      {t.student_name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-800">{t.student_name}</p>
                      <p className="text-gray-500 text-sm">{t.university}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default Testimonials;
