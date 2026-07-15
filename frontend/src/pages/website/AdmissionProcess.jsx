import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { FiCheck, FiArrowRight } from 'react-icons/fi';

const AdmissionProcess = () => {
  const steps = [
    { num: 1, title: 'Free Consultation', desc: 'Contact us for a free consultation. Our experts will understand your profile and recommend the best university and program.', details: ['Profile assessment', 'University recommendation', 'Program selection', 'Career guidance'] },
    { num: 2, title: 'University Application', desc: 'We prepare and submit your application to the selected university with all required documents.', details: ['Document preparation', 'Application form filling', 'Statement of purpose', 'Recommendation letters'] },
    { num: 3, title: 'Admission Letter', desc: 'Receive your official admission letter from the university. We ensure all conditions are met.', details: ['Admission confirmation', 'Fee structure review', 'Scholarship application', 'Enrollment confirmation'] },
    { num: 4, title: 'Visa Documentation', desc: 'Complete preparation of all visa documents required by the Cyprus embassy.', details: ['Financial documents', 'Health insurance', 'Accommodation proof', 'Police clearance'] },
    { num: 5, title: 'Visa Application', desc: 'Submit your visa application and attend the interview with our complete guidance.', details: ['Application submission', 'Interview preparation', 'Embassy liaison', 'Follow-up tracking'] },
    { num: 6, title: 'Pre-Departure', desc: 'Pre-departure briefing and travel arrangements to ensure a smooth transition.', details: ['Travel arrangements', 'Airport pickup', 'SIM card assistance', 'Bank account setup'] },
  ];

  return (
    <>
      <Helmet>
        <title>Admission Process - Study Cyprus Consultancy</title>
        <meta name="description" content="Step-by-step admission process for studying in Cyprus." />
      </Helmet>

      <section className="bg-gradient-to-r from-primary-800 to-primary-600 text-white py-20">
        <div className="container-custom mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Admission Process</h1>
          <p className="text-lg text-gray-200 max-w-2xl mx-auto">Simple and straightforward process to start your journey in Cyprus</p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom mx-auto">
          <div className="space-y-12">
            {steps.map((s, i) => (
              <div key={i} className={`grid md:grid-cols-2 gap-8 items-center ${i % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
                <div className={i % 2 === 1 ? 'md:order-2' : ''}>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-primary-600 text-white rounded-full flex items-center justify-center text-lg font-bold">{s.num}</div>
                    <h3 className="text-2xl font-bold text-gray-800">{s.title}</h3>
                  </div>
                  <p className="text-gray-600 leading-relaxed mb-4">{s.desc}</p>
                </div>
                <div className={`card p-6 ${i % 2 === 1 ? 'md:order-1' : ''}`}>
                  <h4 className="font-semibold text-gray-800 mb-3">What's included:</h4>
                  <ul className="space-y-2">
                    {s.details.map((d, j) => (
                      <li key={j} className="flex items-center gap-2 text-gray-600 text-sm">
                        <FiCheck className="h-4 w-4 text-primary-600" /> {d}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-primary-800 text-white text-center">
        <div className="container-custom mx-auto">
          <h2 className="text-3xl font-bold mb-4">Start Your Admission Today</h2>
          <p className="text-gray-200 mb-8">Contact us now and take the first step towards your dream education in Cyprus.</p>
          <Link to="/study-in-cyprus#apply" className="btn-secondary">Apply Now</Link>
        </div>
      </section>
    </>
  );
};

export default AdmissionProcess;
