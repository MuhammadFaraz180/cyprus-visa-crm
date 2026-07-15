import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { universitiesAPI } from '../../services/api';
import { FiMapPin, FiArrowRight } from 'react-icons/fi';

const Universities = () => {
  const [universities, setUniversities] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    universitiesAPI.getAll({ limit: 20 })
      .then(r => setUniversities(r.data.universities))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <Helmet>
        <title>Universities in Cyprus - Study Cyprus Consultancy</title>
        <meta name="description" content="Explore top universities in Cyprus. Find the best university for your education." />
      </Helmet>

      <section className="bg-gradient-to-r from-primary-800 to-primary-600 text-white py-20">
        <div className="container-custom mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Universities in Cyprus</h1>
          <p className="text-lg text-gray-200">Discover top-ranked universities offering world-class education</p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom mx-auto">
          {loading ? (
            <div className="text-center py-12"><div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-600 mx-auto"></div></div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {universities.map((u) => (
                <div key={u.id} className="card overflow-hidden hover:-translate-y-1">
                  <div className="h-48 bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center">
                    <span className="text-5xl font-bold text-white/20">{u.name.charAt(0)}</span>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-800 mb-2">{u.name}</h3>
                    <div className="flex items-center gap-2 text-gray-500 text-sm mb-3"><FiMapPin /> {u.city}, Cyprus</div>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">{u.description}</p>
                    {u.programs && <p className="text-sm text-gray-500 mb-2"><strong>Programs:</strong> {u.programs}</p>}
                    {u.tuition_fees && <p className="text-sm text-gray-500 mb-4"><strong>Fees:</strong> {u.tuition_fees}</p>}
                    <Link to={`/universities/${u.slug}`} className="text-primary-600 font-semibold text-sm flex items-center gap-1 hover:gap-2 transition-all">
                      View Details <FiArrowRight className="h-4 w-4" />
                    </Link>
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

export default Universities;
