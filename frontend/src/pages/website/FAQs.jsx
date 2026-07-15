import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';

const FAQs = () => {
  const faqs = [
    { category: 'General', items: [
      { q: 'Why should I study in Cyprus?', a: 'Cyprus offers globally recognized EU degrees, affordable tuition fees, English-taught programs, safe environment, work opportunities while studying, and a beautiful Mediterranean lifestyle.' },
      { q: 'Is Cyprus part of the European Union?', a: 'Yes, Cyprus has been an EU member state since 2004. This means degrees from Cypriot universities are recognized across Europe and many other countries worldwide.' },
      { q: 'What language are programs taught in?', a: 'Most programs at Cypriot universities are taught in English. Some programs may be taught in Greek, but English-taught options are widely available.' },
    ]},
    { category: 'Admissions', items: [
      { q: 'What are the admission requirements?', a: 'Requirements vary by program, but generally include a high school diploma (for Bachelor\'s), bachelor\'s degree (for Master\'s), English proficiency proof (IELTS 5.5+), and relevant academic transcripts.' },
      { q: 'When is the application deadline?', a: 'Cyprus universities typically have two main intakes: Fall (September) and Spring (February). We recommend applying 3-6 months before the intake date.' },
      { q: 'Can I get admission without IELTS?', a: 'Some universities may accept other English proficiency tests like TOEFL, PTE, or Duolingo. Some may also offer their own English placement test.' },
      { q: 'Is there an age limit for admission?', a: 'There is generally no strict age limit, but most students are between 18-35 years old. Mature students are also welcome to apply.' },
    ]},
    { category: 'Visa', items: [
      { q: 'How long does the visa process take?', a: 'The student visa process typically takes 4-8 weeks. We recommend applying as early as possible to avoid delays.' },
      { q: 'What is the visa success rate for Cyprus?', a: 'With proper documentation and our expert guidance, the visa success rate is over 95%.' },
      { q: 'Do I need to visit the embassy?', a: 'Depending on your nationality, you may need to attend an interview at the Cyprus embassy or consulate in your country.' },
    ]},
    { category: 'Living in Cyprus', items: [
      { q: 'What is the cost of living in Cyprus?', a: 'Monthly living costs range from €600 to €900, including accommodation (€250-500), food (€150-250), transportation (€40-80), and other expenses.' },
      { q: 'Can I work while studying?', a: 'Yes, international students can work up to 20 hours per week during the academic year and full-time during scheduled breaks.' },
      { q: 'Is Cyprus safe for students?', a: 'Cyprus is one of the safest countries in Europe with very low crime rates. It is an ideal destination for international students.' },
      { q: 'What about health insurance?', a: 'All international students must have health insurance. Many universities offer affordable health insurance plans as part of the enrollment process.' },
      { q: 'Is accommodation provided by universities?', a: 'Many Cypriot universities offer on-campus dormitories. Off-campus options include shared apartments, private studios, and homestays.' },
    ]},
    { category: 'Financial', items: [
      { q: 'What are the tuition fees?', a: 'Tuition fees range from €4,000 to €18,000 per year depending on the university and program. Medical programs may cost up to €20,000 per year.' },
      { q: 'Are scholarships available?', a: 'Yes, many Cypriot universities offer merit-based scholarships covering 20-50% of tuition fees. We help students identify and apply for available scholarships.' },
      { q: 'How much bank balance do I need to show?', a: 'You typically need to show proof of funds covering at least one year of tuition fees plus living expenses (approximately €10,000-15,000).' },
    ]},
  ];

  return (
    <>
      <Helmet>
        <title>Frequently Asked Questions - Study Cyprus Consultancy</title>
        <meta name="description" content="Get answers to frequently asked questions about studying in Cyprus." />
      </Helmet>

      <section className="bg-gradient-to-r from-primary-800 to-primary-600 text-white py-20">
        <div className="container-custom mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Frequently Asked Questions</h1>
          <p className="text-lg text-gray-200">Find answers to common questions about studying in Cyprus</p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom mx-auto max-w-4xl">
          {faqs.map((section, si) => (
            <div key={si} className="mb-10">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">{section.category}</h2>
              <div className="space-y-3">
                {section.items.map((f, i) => (
                  <details key={i} className="card p-5 group">
                    <summary className="font-medium text-gray-800 cursor-pointer list-none">{f.q}</summary>
                    <p className="text-gray-600 mt-3 text-sm leading-relaxed">{f.a}</p>
                  </details>
                ))}
              </div>
            </div>
          ))}
          <div className="text-center mt-12">
            <p className="text-gray-600 mb-4">Still have questions?</p>
            <Link to="/contact" className="btn-primary">Contact Us</Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default FAQs;
