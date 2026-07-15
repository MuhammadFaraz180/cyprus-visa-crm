import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { FiCheck, FiArrowRight } from 'react-icons/fi';
import LeadForm from '../../components/forms/LeadForm';

const StudyCyprus = () => {
  return (
    <>
      <Helmet>
        <title>Study in Cyprus - Complete Guide</title>
        <meta name="description" content="Complete guide to studying in Cyprus. Learn about visa requirements, tuition fees, living costs, and more." />
      </Helmet>

      <section className="bg-gradient-to-r from-primary-800 to-primary-600 text-white py-20">
        <div className="container-custom mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Study in Cyprus</h1>
          <p className="text-lg text-gray-200 max-w-2xl mx-auto">Your complete guide to studying in Cyprus - European education at affordable costs</p>
        </div>
      </section>

      {/* Why Study in Cyprus */}
      <section className="section-padding">
        <div className="container-custom mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-6">Why Study in Cyprus?</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Cyprus has emerged as one of the most popular study destinations for international students. With its world-class universities, affordable tuition fees, and beautiful Mediterranean climate, Cyprus offers an ideal environment for academic and personal growth.
              </p>
              <p className="text-gray-600 leading-relaxed mb-6">
                As an EU member state, degrees from Cypriot universities are recognized across Europe and globally, opening doors to incredible career opportunities.
              </p>
              <ul className="space-y-2">
                {['EU-recognized degrees', 'English-taught programs', 'Affordable tuition', 'Safe environment', 'Work while studying', 'Post-study work options'].map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-gray-700"><FiCheck className="h-5 w-5 text-green-500" /> {item}</li>
                ))}
              </ul>
            </div>
            <div className="bg-gradient-to-br from-primary-50 to-accent-50 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-gray-800 mb-6">Quick Facts</h3>
              <div className="space-y-4">
                {[
                  { label: 'Capital', value: 'Nicosia' },
                  { label: 'Language', value: 'Greek, English widely spoken' },
                  { label: 'Currency', value: 'Euro (EUR)' },
                  { label: 'Popular Intakes', value: 'September, February' },
                  { label: 'Work Rights', value: '20 hrs/week during studies' },
                  { label: 'Visa Success Rate', value: '95%+' },
                  { label: 'Living Cost', value: '€600-900/month' },
                ].map((f, i) => (
                  <div key={i} className="flex justify-between py-2 border-b border-gray-200">
                    <span className="font-medium text-gray-700">{f.label}</span>
                    <span className="text-gray-600">{f.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Visa Requirements */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Student Visa Requirements</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-xl font-bold text-gray-800 mb-4">Required Documents</h3>
              <ul className="space-y-3">
                {[
                  'Valid passport (minimum 6 months validity)',
                  'University admission letter',
                  'Proof of financial means (bank statements)',
                  'Health insurance certificate',
                  'Accommodation proof in Cyprus',
                  'English proficiency certificate (IELTS/TOEFL)',
                  'Academic transcripts and certificates',
                  'Passport-size photographs',
                  'Police clearance certificate',
                  'Completed visa application form',
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <FiCheck className="h-5 w-5 text-primary-600 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-600">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-800 mb-4">Eligibility Criteria</h3>
              <ul className="space-y-3">
                {[
                  'High school diploma or equivalent for Bachelor\'s',
                  'Bachelor\'s degree for Master\'s programs',
                  'Master\'s degree for PhD programs',
                  'Minimum 50-60% marks in previous qualification',
                  'IELTS 5.5+ or equivalent English proficiency',
                  'Age: 18 years or above',
                  'Sufficient funds to cover tuition and living expenses',
                  'Good health and no criminal record',
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <FiCheck className="h-5 w-5 text-primary-600 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-600">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Tuition & Living Costs */}
      <section className="section-padding">
        <div className="container-custom mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Tuition Fees & Living Costs</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="card p-8">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Tuition Fees (Per Year)</h3>
              <div className="space-y-3">
                {[
                  { program: 'Bachelor\'s Programs', fee: '€4,000 - €12,000' },
                  { program: 'Master\'s Programs', fee: '€6,000 - €18,000' },
                  { program: 'PhD Programs', fee: '€5,000 - €15,000' },
                  { program: 'Medical Programs', fee: '€12,000 - €20,000' },
                ].map((t, i) => (
                  <div key={i} className="flex justify-between py-2 border-b">
                    <span className="font-medium text-gray-700">{t.program}</span>
                    <span className="text-primary-600 font-semibold">{t.fee}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="card p-8">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Monthly Living Costs</h3>
              <div className="space-y-3">
                {[
                  { item: 'Accommodation', cost: '€250 - €500' },
                  { item: 'Food & Groceries', cost: '€150 - €250' },
                  { item: 'Transportation', cost: '€40 - €80' },
                  { item: 'Health Insurance', cost: '€50 - €100' },
                  { item: 'Utilities & Internet', cost: '€50 - €100' },
                  { item: 'Personal Expenses', cost: '€100 - €200' },
                ].map((c, i) => (
                  <div key={i} className="flex justify-between py-2 border-b">
                    <span className="font-medium text-gray-700">{c.item}</span>
                    <span className="text-primary-600 font-semibold">{c.cost}</span>
                  </div>
                ))}
                <div className="flex justify-between py-3 font-bold text-lg">
                  <span>Total Estimated</span>
                  <span className="text-primary-600">€600 - €900/month</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Working & Living */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: 'Part-Time Work', content: 'International students can work up to 20 hours per week during studies. During semester breaks, you can work full-time. This helps cover living expenses.' },
              { title: 'Health Insurance', content: 'All international students must have health insurance. Many universities offer affordable health insurance plans. Public healthcare is also available.' },
              { title: 'Accommodation', content: 'Options include university dormitories, shared apartments, and private studios. University housing is the most affordable option, starting from €200/month.' },
              { title: 'Transportation', content: 'Cyprus has a good bus system. Many students also use bicycles. Monthly bus passes cost around €40. Inter-city buses connect all major cities.' },
              { title: 'Popular Cities', content: 'Nicosia (capital), Limassol, Larnaca, Paphos, and Famagusta are popular student cities with major universities and vibrant student life.' },
              { title: 'Scholarships', content: 'Many Cypriot universities offer merit-based scholarships covering 20-50% of tuition fees. Some also offer need-based financial aid.' },
            ].map((item, i) => (
              <div key={i} className="card p-6">
                <h3 className="text-lg font-bold text-gray-800 mb-3">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.content}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Apply Form */}
      <section id="apply" className="section-padding">
        <div className="container-custom mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold text-gray-800 text-center mb-8">Apply Now - Study in Cyprus</h2>
          <LeadForm />
        </div>
      </section>
    </>
  );
};

export default StudyCyprus;
