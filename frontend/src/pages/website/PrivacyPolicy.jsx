import { Helmet } from 'react-helmet-async';

const PrivacyPolicy = () => (
  <>
    <Helmet><title>Privacy Policy - Study Cyprus Consultancy</title></Helmet>
    <section className="bg-gradient-to-r from-primary-800 to-primary-600 text-white py-20">
      <div className="container-custom mx-auto px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Privacy Policy</h1>
      </div>
    </section>
    <section className="section-padding">
      <div className="container-custom mx-auto max-w-4xl prose prose-lg">
        <h2>1. Information We Collect</h2>
        <p>We collect personal information such as your name, email, phone number, educational background, and other details you provide through our application forms.</p>
        <h2>2. How We Use Your Information</h2>
        <p>We use your information to process your application, communicate with you about study opportunities in Cyprus, and provide you with relevant educational guidance.</p>
        <h2>3. Data Protection</h2>
        <p>We implement appropriate security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.</p>
        <h2>4. Third-Party Sharing</h2>
        <p>We may share your information with partner universities in Cyprus for admission purposes. We do not sell your personal information to third parties.</p>
        <h2>5. Cookies</h2>
        <p>Our website uses cookies to improve your browsing experience. You can control cookie settings through your browser preferences.</p>
        <h2>6. Your Rights</h2>
        <p>You have the right to access, correct, or delete your personal data. Contact us at our email address to exercise these rights.</p>
        <h2>7. Changes to This Policy</h2>
        <p>We may update this privacy policy from time to time. Changes will be posted on this page with an updated revision date.</p>
        <h2>8. Contact Us</h2>
        <p>If you have any questions about this privacy policy, please contact us through our contact page.</p>
      </div>
    </section>
  </>
);

export default PrivacyPolicy;
