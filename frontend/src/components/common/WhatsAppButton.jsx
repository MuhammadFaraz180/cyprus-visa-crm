import { FiMessageCircle } from 'react-icons/fi';
import { useSettings } from '../../contexts/SettingsContext';

const WhatsAppButton = () => {
  const { settings } = useSettings();
  const phone = settings.company_whatsapp || '+357123456789';
  const message = encodeURIComponent('Hello! I am interested in studying in Cyprus. Please provide more information.');

  return (
    <a
      href={`https://wa.me/${phone.replace(/[^0-9]/g, '')}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 bg-green-500 text-white w-14 h-14 rounded-full flex items-center justify-center shadow-lg hover:bg-green-600 transition-all duration-300 z-50 hover:scale-110"
      aria-label="Chat on WhatsApp"
    >
      <FiMessageCircle className="h-7 w-7" />
    </a>
  );
};

export default WhatsAppButton;
