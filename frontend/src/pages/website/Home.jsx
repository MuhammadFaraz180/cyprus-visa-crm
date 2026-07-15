import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiCheck, FiGlobe, FiShield, FiBookOpen, FiUsers, FiAward, FiDollarSign, FiClock, FiMapPin } from 'react-icons/fi';
import { useEffect, useState } from 'react';
import { universitiesAPI, testimonialsAPI } from '../../services/api';
import LeadForm from '../../components/forms/LeadForm';
import { useSettings } from '../../contexts/SettingsContext';

const Home = () => {
  const { settings } = useSettings();
  const [universities, setUniversities] = useState([]);
  const [testimonials, setTestimonials] = useState([]);

  useEffect(() => {
    universitiesAPI.getFeatured().then(r => setUniversities(r.data)).catch(() => {});
    testimonialsAPI.getActive().then(r => setTestimonials(r.data)).catch(() => {});
  }, []);

  const benefits = [
    { icon: <FiGlobe className="h-6 w-6" />, title: 'European Education', desc: 'Globally recognized degrees from top Cypriot universities' },
    { icon: <FiDollarSign className="h-6 w-6" />, title: 'Affordable Fees', desc: 'Tuition fees starting from €4,000/year with low living costs' },
    { icon: <FiShield className="h-6 w-6" />, title: 'Safe Country', desc: 'One of the safest countries in Europe with low crime rates' },
    { icon: <FiBookOpen className="h-6 w-6" />, title: 'English Programs', desc: 'Wide range of programs taught entirely in English' },
    { icon: <FiUsers className="h-6 w-6" />, title: 'Diverse Community', desc: 'Students from 100+ countries studying together' },
    { icon: <FiAward className="h-6 w-6" />, title: 'Quality Assurance', desc: 'Universities accredited by leading global bodies' },
  ];

  const steps = [
    { num: '01', title: 'Free Consultation', desc: 'Get personalized guidance about studying in Cyprus' },
    { num: '02', title: 'Choose University', desc: 'Select the best university and program for your goals' },
    { num: '03', title: 'Application', desc: 'We handle your complete application process' },
    { num: '04', title: 'Visa Processing', desc: 'Expert assistance with your student visa' },
    { num: '05', title: 'Travel & Settle', desc: 'Pre-departure briefing and arrival assistance' },
  ];

  const faqs = [
    { q: 'Why should I study in Cyprus?', a: 'Cyprus offers globally recognized degrees, affordable tuition, safe environment, English-taught programs, and a gateway to Europe.' },
    { q: 'What are the visa requirements?', a: 'Valid passport, university admission letter, proof of funds, health insurance, and clean criminal record.' },
    { q: 'Can I work while studying?', a: 'Yes, international students can work up to 20 hours per week during studies and full-time during breaks.' },
    { q: 'What is the average cost of living?', a: 'Monthly living costs range from €600 to €900 including accommodation, food, and transportation.' },
    { q: 'Are scholarships available?', a: 'Yes, many Cypriot universities offer merit-based scholarships covering 20-50% of tuition fees.' },
  ];

  return (
    <>
      <Helmet>
        <title>{settings.meta_title || 'Study in Cyprus - Student Visa Consultancy'}</title>
        <meta name="description" content={settings.meta_description || 'Get expert guidance for Cyprus student visa.'} />
      </Helmet>

      {/* Hero */}
      <section className="relative bg-gradient-to-br from-primary-900 via-primary-800 to-primary-700 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="container-custom mx-auto px-4 py-24 md:py-32 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block bg-accent-500 text-white text-sm font-semibold px-4 py-1 rounded-full mb-4 animate-pulse">
                Admissions Open 2025/2026
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                {settings.hero_title || 'Study in Cyprus - Your Gateway to European Education'}
              </h1>
              <p className="text-lg text-gray-200 mb-8 leading-relaxed">
                {settings.hero_subtitle || 'Get expert guidance for Cyprus student visa. Top universities, affordable fees, and a world-class education awaits you.'}
              </p>
              <div className="flex flex-wrap gap-4">
                <a href="#apply" className="btn-secondary flex items-center gap-2">
                  Apply Now <FiArrowRight className="h-4 w-4" />
                </a>
                <Link to="/contact" className="btn-outline border-white text-white hover:bg-white hover:text-primary-800 flex items-center gap-2">
                  Free Consultation
                </Link>
              </div>
              <div className="mt-8 flex items-center gap-8 text-sm text-gray-300">
                <div className="flex items-center gap-2"><FiCheck className="text-green-400" /> 100% Visa Assistance</div>
                <div className="flex items-center gap-2"><FiCheck className="text-green-400" /> Free Counseling</div>
                <div className="flex items-center gap-2"><FiCheck className="text-green-400" /> 500+ Students Placed</div>
              </div>
            </div>
            <div className="hidden md:block">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
                <LeadForm compact />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Why Choose Us</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">We are the leading consultancy for Cyprus student visas with years of experience and thousands of successful placements.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((b, i) => (
              <div key={i} className="card p-6 hover:-translate-y-1">
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center text-primary-600 mb-4">{b.icon}</div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">{b.title}</h3>
                <p className="text-gray-600 text-sm">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Admission Process */}
      <section className="section-padding">
        <div className="container-custom mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Admission Process</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Simple 5-step process to start your journey in Cyprus</p>
          </div>
          <div className="grid md:grid-cols-5 gap-4">
            {steps.map((s, i) => (
              <div key={i} className="text-center relative">
                <div className="w-14 h-14 bg-primary-600 text-white rounded-full flex items-center justify-center text-lg font-bold mx-auto mb-4">{s.num}</div>
                <h4 className="font-semibold text-gray-800 mb-1">{s.title}</h4>
                <p className="text-gray-500 text-sm">{s.desc}</p>
                {i < steps.length - 1 && <div className="hidden md:block absolute top-7 left-[60%] w-[80%] border-t-2 border-dashed border-primary-300"></div>}
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <a href="#apply" className="btn-primary">Start Your Application</a>
          </div>
        </div>
      </section>

      {/* Featured Universities */}
      {universities.length > 0 && (
        <section className="section-padding bg-gray-50">
          <div className="container-custom mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Featured Universities</h2>
              <p className="text-gray-600">Top-ranked universities in Cyprus with world-class education</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {universities.map((u) => (
                <div key={u.id} className="card overflow-hidden">
                  <div className="h-48 bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center">
                    <span className="text-4xl font-bold text-white/20">{u.name.charAt(0)}</span>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-800 mb-2">{u.name}</h3>
                    <div className="flex items-center gap-2 text-gray-500 text-sm mb-3">
                      <FiMapPin /> {u.city}, Cyprus
                    </div>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">{u.description}</p>
                    <div className="text-sm text-gray-500 mb-4">
                      <p><strong>Tuition:</strong> {u.tuition_fees}</p>
                    </div>
                    <Link to={`/universities/${u.slug}`} className="text-primary-600 font-semibold text-sm flex items-center gap-1 hover:gap-2 transition-all">
                      Learn More <FiArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
            <div className="text-center mt-8">
              <Link to="/universities" className="btn-outline">View All Universities</Link>
            </div>
          </div>
        </section>
      )}

      {/* Testimonials */}
      {testimonials.length > 0 && (
        <section className="section-padding">
          <div className="container-custom mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Student Testimonials</h2>
              <p className="text-gray-600">Hear from our students who are now studying in Cyprus</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {testimonials.slice(0, 3).map((t) => (
                <div key={t.id} className="card p-6">
                  <div className="flex items-center gap-1 mb-3">
                    {[...Array(t.rating)].map((_, i) => <FiAward key={i} className="h-4 w-4 text-yellow-500" />)}
                  </div>
                  <p className="text-gray-600 text-sm mb-4 italic">"{t.testimonial}"</p>
                  <div>
                    <p className="font-semibold text-gray-800">{t.student_name}</p>
                    <p className="text-gray-500 text-sm">{t.university}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQs */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom mx-auto max-w-3xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Frequently Asked Questions</h2>
          </div>
          <div className="space-y-4">
            {faqs.map((f, i) => (
              <details key={i} className="card p-6 group">
                <summary className="font-semibold text-gray-800 cursor-pointer list-none flex justify-between items-center">
                  {f.q}
                  <FiArrowRight className="h-5 w-5 transform group-open:rotate-90 transition" />
                </summary>
                <p className="text-gray-600 mt-4 text-sm leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/faqs" className="text-primary-600 font-semibold">View All FAQs →</Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-primary-800 text-white text-center">
        <div className="container-custom mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Start Your Journey?</h2>
          <p className="text-gray-200 mb-8 max-w-xl mx-auto">Get free expert guidance on studying in Cyprus. Our team is here to help you every step of the way.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="#apply" className="btn-secondary">Apply Now</a>
            <Link to="/contact" className="btn-outline border-white text-white hover:bg-white hover:text-primary-800">Free Consultation</Link>
          </div>
        </div>
      </section>

      {/* Apply Form Section */}
      <section id="apply" className="section-padding">
        <div className="container-custom mx-auto max-w-3xl">
          <LeadForm />
        </div>
      </section>
    </>
  );
};

export default Home;
