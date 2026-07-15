import { Helmet } from 'react-helmet-async';
import { Link, useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { universitiesAPI } from '../../services/api';
import { FiMapPin, FiExternalLink } from 'react-icons/fi';

const UniversityDetail = () => {
  const { slug } = useParams();
  const [uni, setUni] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    universitiesAPI.getBySlug(slug)
      .then(r => setUni(r.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) return <div className="min-h-screen flex items-center justify-center"><div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-600"></div></div>;
  if (!uni) return <div className="min-h-screen flex items-center justify-center"><p className="text-xl text-gray-600">University not found</p></div>;

  return (
    <>
      <Helmet>
        <title>{uni.name} - Study Cyprus Consultancy</title>
        <meta name="description" content={uni.description?.substring(0, 160)} />
      </Helmet>

      <section className="bg-gradient-to-r from-primary-800 to-primary-600 text-white py-20">
        <div className="container-custom mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{uni.name}</h1>
          <div className="flex items-center gap-2 text-gray-200"><FiMapPin /> {uni.city}, Cyprus</div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-2">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">About</h2>
              <p className="text-gray-600 leading-relaxed mb-6">{uni.description}</p>

              {uni.programs && (
                <div className="mb-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-3">Programs Offered</h3>
                  <p className="text-gray-600">{uni.programs}</p>
                </div>
              )}

              {uni.eligibility && (
                <div className="mb-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-3">Eligibility</h3>
                  <p className="text-gray-600">{uni.eligibility}</p>
                </div>
              )}

              {uni.scholarships && (
                <div className="mb-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-3">Scholarships</h3>
                  <p className="text-gray-600">{uni.scholarships}</p>
                </div>
              )}
            </div>

            <div>
              <div className="card p-6 sticky top-24">
                <h3 className="text-lg font-bold text-gray-800 mb-4">Quick Info</h3>
                <div className="space-y-3">
                  {uni.tuition_fees && <div><p className="text-sm text-gray-500">Tuition Fees</p><p className="font-semibold text-gray-800">{uni.tuition_fees}</p></div>}
                  {uni.ranking && <div><p className="text-sm text-gray-500">Ranking</p><p className="font-semibold text-gray-800">{uni.ranking}</p></div>}
                  {uni.established_year && <div><p className="text-sm text-gray-500">Established</p><p className="font-semibold text-gray-800">{uni.established_year}</p></div>}
                  {uni.city && <div><p className="text-sm text-gray-500">City</p><p className="font-semibold text-gray-800">{uni.city}</p></div>}
                </div>
                {uni.website && (
                  <a href={uni.website} target="_blank" rel="noopener noreferrer" className="mt-4 btn-outline flex items-center justify-center gap-2 text-sm">
                    Visit Website <FiExternalLink />
                  </a>
                )}
                <Link to="/study-in-cyprus#apply" className="mt-3 btn-primary flex items-center justify-center text-sm">Apply Now</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default UniversityDetail;
