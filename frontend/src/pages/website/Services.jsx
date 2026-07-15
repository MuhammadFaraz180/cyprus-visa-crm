import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { FiBookOpen, FiFileText, FiHome, FiUser, FiMap, FiHeadphones } from 'react-icons/fi';

const Services = () => {
  const services = [
    { icon: <FiBookOpen className="h-8 w-8" />, title: 'University Admissions', desc: 'We help you get admission to top Cypriot universities with our strong network and partnerships. Our counselors guide you in choosing the right program.' },
    { icon: <FiFileText className="h-8 w-8" />, title: 'Visa Processing', desc: 'Complete visa documentation and processing assistance. We ensure your application is error-free and has the highest chance of approval.' },
    { icon: <FiUser className="h-8 w-8" />, title: 'Career Counseling', desc: 'Personalized career counseling to help you choose the right university and program based on your academic background and career goals.' },
    { icon: <FiHome className="h-8 w-8" />, title: 'Accommodation Help', desc: 'Assistance in finding safe and affordable accommodation near your university. We help with both on-campus and off-campus housing.' },
    { icon: <FiMap className="h-8 w-8" />, title: 'Pre-Departure Briefing', desc: 'Comprehensive pre-departure orientation covering everything you need to know about living and studying in Cyprus.' },
    { icon: <FiHeadphones className="h-8 w-8" />, title: 'Post-Arrival Support', desc: 'We do not abandon you after you land. Our team in Cyprus provides continued support throughout your studies.' },
  ];

  return (
    <>
      <Helmet>
        <title>Our Services - Study Cyprus Consultancy</title>
        <meta name="description" content="Explore our comprehensive range of services for students planning to study in Cyprus." />
      </Helmet>

      <section className="bg-gradient-to-r from-primary-800 to-primary-600 text-white py-20">
        <div className="container-custom mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Services</h1>
          <p className="text-lg text-gray-200 max-w-2xl mx-auto">Comprehensive support for your journey to study in Cyprus</p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((s, i) => (
              <div key={i} className="card p-8 hover:-translate-y-1">
                <div className="w-16 h-16 bg-primary-100 rounded-xl flex items-center justify-center text-primary-600 mb-6">{s.icon}</div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">{s.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-primary-800 text-white text-center">
        <div className="container-custom mx-auto">
          <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-gray-200 mb-8">Contact us today for a free consultation about studying in Cyprus.</p>
          <Link to="/contact" className="btn-secondary">Get Free Consultation</Link>
        </div>
      </section>
    </>
  );
};

export default Services;
