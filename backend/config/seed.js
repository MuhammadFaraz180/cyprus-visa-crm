const bcrypt = require('bcryptjs');
const pool = require('./database');

const seedData = async () => {
  const connection = await pool.getConnection();
  try {
    const [existingAdmins] = await connection.query('SELECT COUNT(*) as count FROM admins');
    if (existingAdmins[0].count === 0) {
      const hashedPassword = await bcrypt.hash('admin123', 10);
      await connection.query(
        'INSERT INTO admins (name, email, password, role) VALUES (?, ?, ?, ?)',
        ['Super Admin', 'admin@studycyprus.com', hashedPassword, 'super_admin']
      );
      console.log('Default admin created: admin@studycyprus.com / admin123');
    }

    const [existingSettings] = await connection.query('SELECT COUNT(*) as count FROM settings');
    if (existingSettings[0].count === 0) {
      const defaultSettings = [
        ['company_name', 'Study Cyprus Consultancy', 'text'],
        ['company_phone', '+357123456789', 'text'],
        ['company_whatsapp', '+357123456789', 'text'],
        ['company_email', 'info@studycyprus.com', 'text'],
        ['company_address', 'Nicosia, Cyprus', 'text'],
        ['company_website', 'https://studycyprus.com', 'text'],
        ['company_logo', '/uploads/logo.png', 'image'],
        ['hero_title', 'Study in Cyprus - Your Gateway to European Education', 'textarea'],
        ['hero_subtitle', 'Get expert guidance for Cyprus student visa. Top universities, affordable fees, and a world-class education awaits you.', 'textarea'],
        ['hero_image', '/uploads/hero.jpg', 'image'],
        ['theme_primary_color', '#1e40af', 'text'],
        ['theme_secondary_color', '#f59e0b', 'text'],
        ['about_title', 'About Study Cyprus Consultancy', 'textarea'],
        ['about_content', 'We are a leading consultancy firm specializing in Cyprus student visa services. With years of experience, we have helped thousands of students achieve their dream of studying in Cyprus.', 'textarea'],
        ['footer_text', '© 2024 Study Cyprus Consultancy. All rights reserved.', 'textarea'],
        ['meta_title', 'Study in Cyprus - Student Visa Consultancy', 'text'],
        ['meta_description', 'Get expert guidance for Cyprus student visa. Top universities, affordable fees, and a world-class education awaits you.', 'textarea'],
        ['facebook_url', 'https://facebook.com/yourcompany', 'text'],
        ['instagram_url', 'https://instagram.com/yourcompany', 'text'],
        ['linkedin_url', 'https://linkedin.com/company/yourcompany', 'text'],
        ['youtube_url', 'https://youtube.com/yourcompany', 'text'],
      ];
      for (const [key, value, type] of defaultSettings) {
        await connection.query(
          'INSERT INTO settings (setting_key, setting_value, setting_type) VALUES (?, ?, ?)',
          [key, value, type]
        );
      }
      console.log('Default settings created!');
    }

    const [existingTestimonials] = await connection.query('SELECT COUNT(*) as count FROM testimonials');
    if (existingTestimonials[0].count === 0) {
      const testimonials = [
        { name: 'Ahmed Hassan', university: 'University of Nicosia', text: 'Excellent service! They helped me get admission to University of Nicosia. The entire visa process was smooth and hassle-free.', rating: 5 },
        { name: 'Priya Sharma', university: 'European University Cyprus', text: 'I am very grateful to Study Cyprus Consultancy. They guided me through every step of the admission and visa process.', rating: 5 },
        { name: 'Mohammed Al-Rashid', university: 'Cyprus International University', text: 'Professional team with deep knowledge of Cyprus education system. Highly recommended for anyone wanting to study in Cyprus.', rating: 5 },
        { name: 'Fatima Khan', university: 'Near East University', text: 'The best consultancy for Cyprus student visa. They handled my case very professionally and I got my visa in just 3 weeks.', rating: 5 },
        { name: 'John Smith', university: 'University of Cyprus', text: 'Outstanding experience from start to finish. The team was very supportive and answered all my queries promptly.', rating: 4 },
      ];
      for (const t of testimonials) {
        await connection.query(
          'INSERT INTO testimonials (student_name, university, testimonial, rating, is_featured) VALUES (?, ?, ?, ?, ?)',
          [t.name, t.university, t.text, t.rating, 1]
        );
      }
      console.log('Testimonials seeded!');
    }

    const [existingUniversities] = await connection.query('SELECT COUNT(*) as count FROM universities');
    if (existingUniversities[0].count === 0) {
      const universities = [
        {
          name: 'University of Nicosia',
          slug: 'university-of-nicosia',
          description: 'The University of Nicosia is the largest university in Cyprus, offering a wide range of programs in various fields.',
          city: 'Nicosia',
          programs: 'Computer Science, Business Administration, Medicine, Engineering, Law',
          tuition_fees: '€8,000 - €18,000 per year',
          eligibility: 'High school diploma, English proficiency (IELTS 6.0+)',
          ranking: 'Top 800 globally',
          established_year: '1980'
        },
        {
          name: 'European University Cyprus',
          slug: 'european-university-cyprus',
          description: 'European University Cyprus is a leading private university offering internationally recognized degrees.',
          city: 'Nicosia',
          programs: 'Medicine, Dentistry, Business, Education, Arts',
          tuition_fees: '€9,000 - €20,000 per year',
          eligibility: 'High school diploma, English proficiency (IELTS 5.5+)',
          ranking: 'Top 1000 globally',
          established_year: '1961'
        },
        {
          name: 'Cyprus International University',
          slug: 'cyprus-international-university',
          description: 'CIU is known for its diverse student community and quality education with modern facilities.',
          city: 'Nicosia',
          programs: 'Engineering, Health Sciences, Business, Communication',
          tuition_fees: '€6,000 - €15,000 per year',
          eligibility: 'High school diploma, English proficiency',
          ranking: 'Top 1200 globally',
          established_year: '1997'
        },
        {
          name: 'Near East University',
          slug: 'near-east-university',
          description: 'Near East University is one of the largest universities in Cyprus with state-of-the-art facilities.',
          city: 'Nicosia',
          programs: 'Medicine, Engineering, Architecture, Arts, Sciences',
          tuition_fees: '€5,000 - €16,000 per year',
          eligibility: 'High school diploma, English proficiency',
          ranking: 'Top 1000 globally',
          established_year: '1988'
        },
        {
          name: 'University of Cyprus',
          slug: 'university-of-cyprus',
          description: 'The University of Cyprus is the leading public university with a strong research focus.',
          city: 'Nicosia',
          programs: 'Sciences, Engineering, Humanities, Social Sciences, Economics',
          tuition_fees: '€4,000 - €12,000 per year',
          eligibility: 'High school diploma, English proficiency (IELTS 6.0+)',
          ranking: 'Top 500 globally',
          established_year: '1989'
        },
        {
          name: 'Cyprus University of Technology',
          slug: 'cyprus-university-of-technology',
          description: 'CUT focuses on technology, engineering, and applied sciences with a modern approach.',
          city: 'Limassol',
          programs: 'Technology, Engineering, Health Sciences, Management',
          tuition_fees: '€5,000 - €14,000 per year',
          eligibility: 'High school diploma, English proficiency',
          ranking: 'Top 800 globally',
          established_year: '2004'
        }
      ];
      for (const u of universities) {
        await connection.query(
          'INSERT INTO universities (name, slug, description, city, programs, tuition_fees, eligibility, ranking, established_year, is_featured) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
          [u.name, u.slug, u.description, u.city, u.programs, u.tuition_fees, u.eligibility, u.ranking, u.established_year, 1]
        );
      }
      console.log('Universities seeded!');
    }

    console.log('Seeding completed!');
  } catch (error) {
    console.error('Error seeding data:', error);
    throw error;
  } finally {
    connection.release();
  }
};

module.exports = seedData;
