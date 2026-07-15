import { createContext, useContext, useState, useEffect } from 'react';
import { settingsAPI } from '../services/api';

const SettingsContext = createContext(null);

export const SettingsProvider = ({ children }) => {
  const [settings, setSettings] = useState({
    company_name: 'Study Cyprus Consultancy',
    company_phone: '+357123456789',
    company_whatsapp: '+357123456789',
    company_email: 'info@studycyprus.com',
    company_address: 'Nicosia, Cyprus',
    company_website: 'https://studycyprus.com',
    company_logo: '/uploads/logo.png',
    hero_title: 'Study in Cyprus - Your Gateway to European Education',
    hero_subtitle: 'Get expert guidance for Cyprus student visa. Top universities, affordable fees, and a world-class education awaits you.',
    theme_primary_color: '#1e40af',
    theme_secondary_color: '#f59e0b',
    facebook_url: '#',
    instagram_url: '#',
    linkedin_url: '#',
    youtube_url: '#',
  });

  useEffect(() => {
    settingsAPI.get()
      .then(res => setSettings(prev => ({ ...prev, ...res.data })))
      .catch(() => {});
  }, []);

  return (
    <SettingsContext.Provider value={{ settings, setSettings }}>
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = () => {
  const context = useContext(SettingsContext);
  if (!context) throw new Error('useSettings must be used within SettingsProvider');
  return context;
};
