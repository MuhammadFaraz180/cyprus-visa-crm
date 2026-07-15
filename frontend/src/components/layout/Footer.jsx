import { Link } from 'react-router-dom';
import { FiPhone, FiMail, FiMapPin, FiFacebook, FiInstagram, FiLinkedin, FiYoutube } from 'react-icons/fi';
import { useSettings } from '../../contexts/SettingsContext';

const Footer = () => {
  const { settings } = useSettings();

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container-custom mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">SC</span>
              </div>
              <span className="text-xl font-bold text-white">{settings.company_name || 'Study Cyprus'}</span>
            </div>
            <p className="text-sm leading-relaxed mb-4">
              Your trusted partner for studying in Cyprus. We provide expert guidance for admissions, visa processing, and more.
            </p>
            <div className="flex space-x-3">
              {settings.facebook_url && <a href={settings.facebook_url} target="_blank" rel="noopener noreferrer" className="w-9 h-9 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary-600 transition"><FiFacebook /></a>}
              {settings.instagram_url && <a href={settings.instagram_url} target="_blank" rel="noopener noreferrer" className="w-9 h-9 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary-600 transition"><FiInstagram /></a>}
              {settings.linkedin_url && <a href={settings.linkedin_url} target="_blank" rel="noopener noreferrer" className="w-9 h-9 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary-600 transition"><FiLinkedin /></a>}
              {settings.youtube_url && <a href={settings.youtube_url} target="_blank" rel="noopener noreferrer" className="w-9 h-9 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary-600 transition"><FiYoutube /></a>}
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/about" className="hover:text-primary-400 transition">About Us</Link></li>
              <li><Link to="/services" className="hover:text-primary-400 transition">Services</Link></li>
              <li><Link to="/study-in-cyprus" className="hover:text-primary-400 transition">Study in Cyprus</Link></li>
              <li><Link to="/universities" className="hover:text-primary-400 transition">Universities</Link></li>
              <li><Link to="/admission-process" className="hover:text-primary-400 transition">Admission Process</Link></li>
              <li><Link to="/blog" className="hover:text-primary-400 transition">Blog</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Services</h3>
            <ul className="space-y-2 text-sm">
              <li>Student Visa Counseling</li>
              <li>University Admissions</li>
              <li>Visa Documentation</li>
              <li>Pre-Departure Briefing</li>
              <li>Accommodation Assistance</li>
              <li>Airport Pickup</li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start space-x-3">
                <FiMapPin className="mt-1 flex-shrink-0" />
                <span>{settings.company_address}</span>
              </li>
              <li className="flex items-center space-x-3">
                <FiPhone className="flex-shrink-0" />
                <a href={`tel:${settings.company_phone}`} className="hover:text-primary-400 transition">{settings.company_phone}</a>
              </li>
              <li className="flex items-center space-x-3">
                <FiMail className="flex-shrink-0" />
                <a href={`mailto:${settings.company_email}`} className="hover:text-primary-400 transition">{settings.company_email}</a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-800">
        <div className="container-custom mx-auto px-4 py-6 flex flex-col md:flex-row justify-between items-center text-sm">
          <p>{settings.footer_text || `© ${new Date().getFullYear()} ${settings.company_name}. All rights reserved.`}</p>
          <div className="flex space-x-4 mt-3 md:mt-0">
            <Link to="/privacy-policy" className="hover:text-primary-400 transition">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-primary-400 transition">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
