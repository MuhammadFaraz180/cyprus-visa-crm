import { Helmet } from 'react-helmet-async';

const Terms = () => (
  <>
    <Helmet><title>Terms & Conditions - Study Cyprus Consultancy</title></Helmet>
    <section className="bg-gradient-to-r from-primary-800 to-primary-600 text-white py-20">
      <div className="container-custom mx-auto px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Terms & Conditions</h1>
      </div>
    </section>
    <section className="section-padding">
      <div className="container-custom mx-auto max-w-4xl prose prose-lg">
        <h2>1. Acceptance of Terms</h2>
        <p>By using our services and website, you agree to these terms and conditions. Please read them carefully before proceeding.</p>
        <h2>2. Our Services</h2>
        <p>We provide educational consultancy services for students seeking admission to universities in Cyprus. Our services include university selection, application assistance, and visa guidance.</p>
        <h2>3. Application Process</h2>
        <p>Submitting an application through our website does not guarantee admission or visa approval. Final decisions rest with the respective universities and immigration authorities.</p>
        <h2>4. Fees and Payments</h2>
        <p>Our consultancy fees are separate from university tuition fees. All fees will be communicated clearly before any payment is required.</p>
        <h2>5. Limitation of Liability</h2>
        <p>We strive to provide accurate information but cannot guarantee admission outcomes or visa approvals. We are not liable for decisions made by universities or immigration authorities.</p>
        <h2>6. Intellectual Property</h2>
        <p>All content on this website, including text, images, and logos, is the property of Study Cyprus Consultancy and is protected by copyright laws.</p>
        <h2>7. Governing Law</h2>
        <p>These terms are governed by and construed in accordance with applicable laws.</p>
      </div>
    </section>
  </>
);

export default Terms;
