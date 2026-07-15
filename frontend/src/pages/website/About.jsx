import { Helmet } from 'react-helmet-async';
import { FiTarget, FiEye, FiHeart, FiUsers, FiCheck } from 'react-icons/fi';
import { useSettings } from '../../contexts/SettingsContext';

const About = () => {
  const { settings } = useSettings();
  const values = [
    { icon: <FiTarget className="h-6 w-6" />, title: 'Our Mission', desc: 'To provide world-class education consulting services and help students achieve their dream of studying in Cyprus.' },
    { icon: <FiEye className="h-6 w-6" />, title: 'Our Vision', desc: 'To be the most trusted education consultancy for Cyprus student visas globally.' },
    { icon: <FiHeart className="h-6 w-6" />, title: 'Our Values', desc: 'Integrity, transparency, student-first approach, and commitment to excellence in everything we do.' },
  ];

  return (
    <>
      <Helmet>
        <title>About Us - Study Cyprus Consultancy</title>
        <meta name="description" content="Learn about our consultancy and our mission to help students study in Cyprus." />
      </Helmet>

      <section className="bg-gradient-to-r from-primary-800 to-primary-600 text-white py-20">
        <div className="container-custom mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About Us</h1>
          <p className="text-lg text-gray-200 max-w-2xl mx-auto">Your trusted partner for studying in Cyprus</p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-6">{settings.about_title || 'About Study Cyprus Consultancy'}</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                {settings.about_content || 'We are a leading consultancy firm specializing in Cyprus student visa services. With years of experience, we have helped thousands of students achieve their dream of studying in Cyprus.'}
              </p>
              <p className="text-gray-600 leading-relaxed mb-6">
                Our team of experienced counselors provides personalized guidance to every student. From university selection to visa processing, we handle the entire process with utmost care and professionalism.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-primary-50 rounded-lg">
                  <div className="text-3xl font-bold text-primary-600">500+</div>
                  <div className="text-gray-600 text-sm">Students Placed</div>
                </div>
                <div className="text-center p-4 bg-primary-50 rounded-lg">
                  <div className="text-3xl font-bold text-primary-600">50+</div>
                  <div className="text-gray-600 text-sm">Partner Universities</div>
                </div>
                <div className="text-center p-4 bg-primary-50 rounded-lg">
                  <div className="text-3xl font-bold text-primary-600">98%</div>
                  <div className="text-gray-600 text-sm">Visa Success Rate</div>
                </div>
                <div className="text-center p-4 bg-primary-50 rounded-lg">
                  <div className="text-3xl font-bold text-primary-600">10+</div>
                  <div className="text-gray-600 text-sm">Years Experience</div>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-primary-100 to-primary-50 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-gray-800 mb-6">Why Students Choose Us</h3>
              <ul className="space-y-3">
                {[
                  'Free initial consultation',
                  'University admission assistance',
                  'Complete visa documentation',
                  'Scholarship guidance',
                  'Pre-departure orientation',
                  'Airport pickup & accommodation',
                  'Post-arrival support',
                  '24/7 student helpline',
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-700">
                    <FiCheck className="h-5 w-5 text-primary-600 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-gray-50">
        <div className="container-custom mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Our Core Values</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((v, i) => (
              <div key={i} className="card p-8 text-center">
                <div className="w-14 h-14 bg-primary-100 rounded-full flex items-center justify-center text-primary-600 mx-auto mb-4">{v.icon}</div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">{v.title}</h3>
                <p className="text-gray-600 text-sm">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
