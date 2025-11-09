import React, { useState, useEffect } from 'react';
import {
  Menu,
  X,
  ChevronRight,
  Phone,
  Mail,
  MapPin,
  Leaf,
  Users,
  Award,
  BookOpen,
  Calendar,
  ArrowRight,
  Download,
  FileText,
  Bell,
  Search,
  ExternalLink,
  Printer,
  Share2,
  Globe
} from 'lucide-react';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [fontSize, setFontSize] = useState(16);
  const [language, setLanguage] = useState('english');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // All content in both languages
  const content = {
    english: {
      nav: {
        home: 'Home',
        about: 'About Us',
        services: 'Services',
        programs: 'Programs',
        gallery: 'Gallery',
        publications: 'Publications',
        team: 'Team',
        contact: 'Contact Us'
      },
      hero: {
        tagline: 'Empowering Farmers Since 2004',
        title: 'I.C.A.R Krishi Vigyan Kendra',
        subtitle: 'Vijayapura',
        description:
          'A premier agricultural knowledge and resource center dedicated to revolutionizing farming practices through cutting-edge research and farmer empowerment.',
        btnServices: 'Our Services',
        btnContact: 'Contact Us'
      },
      stats: {
        farmers: 'Farmers Trained',
        programs: 'Programs Conducted',
        awards: 'Awards & Recognition',
        publications: 'Publications'
      },
      about: {
        title: 'About KVK Vijayapura',
        subtitle: 'Leading Agricultural Extension Services in North Karnataka',
        mission: 'Our Mission',
        missionText:
          'Established in 2004 under the aegis of Indian Council of Agricultural Research (ICAR), Ministry of Agriculture & Farmers Welfare, Government of India. Located at RARS, Hittnahalli Farm on Solapur-Bangalore Highway No.50, 10 km from Vijayapura city.',
        vision: 'Our Vision',
        visionText:
          'To serve as a knowledge and resource center for agricultural technology assessment, refinement, and demonstration of latest technologies to bridge the gap between potential and actual yields.',
        objectives: 'Key Objectives',
        obj1: 'Conduct on-farm testing to identify technology constraints',
        obj2: 'Organize training programs for farmers and extension personnel',
        obj3: 'Front line demonstrations on various crops and enterprises',
        obj4: 'Work as resource and knowledge center for agriculture'
      },
      services: {
        title: 'Our Services',
        subtitle: 'Comprehensive Agricultural Extension Services',
        training: 'Training Programs',
        trainingDesc:
          'Vocational training courses for farmers, rural youth, and extension functionaries on latest agricultural technologies and practices.',
        demo: 'Front Line Demonstrations',
        demoDesc:
          'Field demonstrations on farmers fields to showcase the production potential of latest crop varieties and technologies.',
        testing: 'On-Farm Testing',
        testingDesc:
          'Assessment and refinement of agricultural technologies in farmers fields before large-scale demonstrations.',
        advisory: 'Advisory Services',
        advisoryDesc:
          'Expert guidance on crop planning, soil health management, pest management, and weather-based agro-advisories.',
        women: 'Farm Women Programs',
        womenDesc:
          'Special training and development programs focused on empowerment of farm women through agriculture and allied activities.',
        technology: 'Technology Dissemination',
        technologyDesc:
          'Rapid dissemination of agricultural technologies through various extension methods and farmer-to-farmer knowledge transfer.'
      },
      programs: {
        title: 'Major Programs',
        subtitle: 'Ongoing Training and Extension Activities',
        program1: 'Sustainable Agriculture Training',
        program1Desc:
          'Comprehensive training on organic farming methods, integrated nutrient management, water conservation techniques.',
        program2: 'Digital Agriculture Initiative',
        program2Desc:
          'Training on precision farming technologies, use of mobile applications for crop monitoring and market information.',
        program3: 'Women Farmer Empowerment',
        program3Desc:
          'Skill development programs for farm women in agriculture and allied sectors including entrepreneurship.',
        program4: 'Youth in Agriculture',
        program4Desc:
          'Attracting youth in agriculture through skill training, agri-business development and market linkages.',
        duration: 'Duration',
        participants: 'Participants',
        status1: 'Ongoing',
        status2: 'Registration Open',
        status3: 'Upcoming',
        status4: 'Planning',
        viewDetails: 'View Details'
      },
      gallery: {
        title: 'Photo Gallery',
        subtitle: 'Activities and Events at KVK Vijayapura',
        viewAll: 'View All Photos',
        img1: 'Field Training',
        img2: 'Crop Demonstration',
        img3: 'Organic Farming',
        img4: 'Technology Demo',
        img5: 'Women Farmers',
        img6: 'Youth Program',
        img7: 'Soil Testing',
        img8: 'Harvest Season'
      },
      publications: {
        title: 'Publications & Downloads',
        subtitle: 'Technical Bulletins, Manuals, and Extension Literature',
        pub1: 'Integrated Pest Management Guidelines',
        pub2: 'Organic Farming Handbook',
        pub3: 'Water Management Techniques',
        pub4: 'Crop Calendar 2025',
        pub5: 'Soil Health Card Manual',
        pub6: 'Post-Harvest Management Guide',
        year: 'Year',
        size: 'Size',
        downloads: 'Downloads',
        downloadBtn: 'Download PDF'
      },
      team: {
        title: 'Our Team',
        subtitle: 'Subject Matter Specialists and Staff',
        member1: 'Dr. Rajesh Kumar',
        pos1: 'Programme Coordinator',
        member2: 'Dr. Priya Sharma',
        pos2: 'SMS (Agronomy)',
        member3: 'Dr. Anil Patil',
        pos3: 'SMS (Horticulture)',
        member4: 'Dr. Sunita Reddy',
        pos4: 'SMS (Plant Protection)',
        member5: 'Mr. Vijay Singh',
        pos5: 'SMS (Agricultural Engineering)',
        member6: 'Ms. Lakshmi Naik',
        pos6: 'SMS (Home Science)'
      },
      contact: {
        title: 'Contact Information',
        subtitle: 'Get in Touch with Us',
        address: 'Postal Address',
        addressText:
          'I.C.A.R-Krishi Vigyan Kendra\nRARS, Hittnahalli Farm\nSolapur-Bangalore Highway No.50\nVijayapura - 586101\nKarnataka, India',
        phone: 'Phone Numbers',
        phoneText:
          'Office: +91-8352-XXXXXX\nProgramme Coordinator: +91-XXXXX-XXXXX\nHelpline: +91-XXXXX-XXXXX\nToll Free: 1800-XXX-XXXX',
        email: 'Email Addresses',
        emailText:
          'Official: kvkvijayapura@icar.gov.in\nProgramme Coordinator: pc.kvkvijayapura@icar.gov.in\nGeneral Queries: info@kvkvijayapura.org',
        hours: 'Office Hours',
        monday: 'Monday - Friday:',
        saturday: 'Saturday:',
        sunday: 'Sunday & Holidays:',
        closed: 'Closed',
        send: 'Send Your Query',
        name: 'Full Name',
        emailLabel: 'Email Address',
        phoneLabel: 'Phone Number',
        subject: 'Subject',
        message: 'Message',
        submit: 'Submit Query',
        mandatory:
          '* All fields are mandatory. We typically respond within 2-3 working days.',
        namePlaceholder: 'Enter your full name',
        emailPlaceholder: 'Enter your email',
        phonePlaceholder: 'Enter your phone number',
        subjectPlaceholder: 'Subject of your query',
        messagePlaceholder: 'Write your message here...',
        successMsg:
          'Thank you for contacting us! We will respond to your query within 2-3 working days.'
      },
      footer: {
        about:
          'A premier agricultural extension institution under Indian Council of Agricultural Research (ICAR), Ministry of Agriculture & Farmers Welfare, Government of India.',
        recognition: 'Government of India Recognized Institution',
        quickLinks: 'Quick Links',
        importantLinks: 'Important Links',
        ministry: 'Ministry of Agriculture',
        rti: 'RTI Act',
        citizen: 'Citizen Charter',
        copyright:
          'I.C.A.R-Krishi Vigyan Kendra, Vijayapura. All rights reserved.',
        privacy: 'Privacy Policy',
        terms: 'Terms & Conditions',
        disclaimer: 'Disclaimer',
        sitemap: 'Sitemap',
        updated: 'Last Updated: November 08, 2025 | Visitors: 1,234,567'
      },
      news: {
        update1:
          '📢 New training program on Organic Farming starts from December 2025',
        update2: '🌾 Registration open for Kisan Mela 2025',
        update3: '💧 Water conservation workshop scheduled for next month'
      }
    },
    kannada: {
      nav: {
        home: 'ಮುಖಪುಟ',
        about: 'ನಮ್ಮ ಬಗ್ಗೆ',
        services: 'ಸೇವೆಗಳು',
        programs: 'ಕಾರ್ಯಕ್ರಮಗಳು',
        gallery: 'ಗ್ಯಾಲರಿ',
        publications: 'ಪ್ರಕಟಣೆಗಳು',
        team: 'ನಮ್ಮ ತಂಡ',
        contact: 'ಸಂಪರ್ಕಿಸಿ'
      },
      hero: {
        tagline: '2004 ರಿಂದ ರೈತರನ್ನು ಸಬಲೀಕರಿಸುತ್ತಿದೆ',
        title: 'ಐ.ಸಿ.ಎ.ಆರ್ ಕೃಷಿ ವಿಜ್ಞಾನ ಕೇಂದ್ರ',
        subtitle: 'ವಿಜಯಪುರ',
        description:
          'ಅತ್ಯಾಧುನಿಕ ಸಂಶೋಧನೆ ಮತ್ತು ರೈತರ ಸಬಲೀಕರಣದ ಮೂಲಕ ಕೃಷಿ ಪದ್ಧತಿಗಳನ್ನು ಕ್ರಾಂತಿಗೊಳಿಸಲು ಮೀಸಲಾದ ಪ್ರಮುಖ ಕೃಷಿ ಜ್ಞಾನ ಮತ್ತು ಸಂಪನ್ಮೂಲ ಕೇಂದ್ರ.',
        btnServices: 'ನಮ್ಮ ಸೇವೆಗಳು',
        btnContact: 'ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ'
      },
      stats: {
        farmers: 'ತರಬೇತಿ ಪಡೆದ ರೈತರು',
        programs: 'ನಡೆಸಿದ ಕಾರ್ಯಕ್ರಮಗಳು',
        awards: 'ಪ್ರಶಸ್ತಿಗಳು ಮತ್ತು ಮನ್ನಣೆ',
        publications: 'ಪ್ರಕಟಣೆಗಳು'
      },
      about: {
        title: 'ಕೆವಿಕೆ ವಿಜಯಪುರದ ಬಗ್ಗೆ',
        subtitle: 'ಉತ್ತರ ಕರ್ನಾಟಕದಲ್ಲಿ ಪ್ರಮುಖ ಕೃಷಿ ವಿಸ್ತರಣಾ ಸೇವೆಗಳು',
        mission: 'ನಮ್ಮ ಉದ್ದೇಶ',
        missionText:
          'ಭಾರತ ಸರ್ಕಾರದ ಕೃಷಿ ಮತ್ತು ರೈತ ಕಲ್ಯಾಣ ಸಚಿವಾಲಯದ ಭಾರತೀಯ ಕೃಷಿ ಸಂಶೋಧನಾ ಮಂಡಳಿಯ (ಐಸಿಎಆರ್) ಆಶ್ರಯದಲ್ಲಿ 2004 ರಲ್ಲಿ ಸ್ಥಾಪಿಸಲಾಗಿದೆ. ಸೋಲಾಪುರ-ಬೆಂಗಳೂರು ಹೆದ್ದಾರಿ ಸಂಖ್ಯೆ 50 ರಲ್ಲಿ ಆರ್‌ಎಆರ್‌ಎಸ್, ಹಿಟ್ಟನಹಳ್ಳಿ ಫಾರ್ಮ್‌ನಲ್ಲಿದೆ.',
        vision: 'ನಮ್ಮ ದೃಷ್ಟಿಕೋನ',
        visionText:
          'ಸಂಭಾವ್ಯ ಮತ್ತು ನಿಜವಾದ ಇಳುವರಿ ನಡುವಿನ ಅಂತರವನ್ನು ಕಡಿಮೆ ಮಾಡಲು ಇತ್ತೀಚಿನ ತಂತ್ರಜ್ಞಾನಗಳ ಮೌಲ್ಯಮಾಪನ, ಪರಿಷ್ಕರಣೆ ಮತ್ತು ಪ್ರದರ್ಶನಕ್ಕಾಗಿ ಜ್ಞಾನ ಮತ್ತು ಸಂಪನ್ಮೂಲ ಕೇಂದ್ರವಾಗಿ ಕಾರ್ಯನಿರ್ವಹಿಸುವುದು.',
        objectives: 'ಪ್ರಮುಖ ಉದ್ದೇಶಗಳು',
        obj1:
          'ತಂತ್ರಜ್ಞಾನ ನಿರ್ಬಂಧಗಳನ್ನು ಗುರುತಿಸಲು ಕೃಷಿಭೂಮಿಯಲ್ಲಿ ಪರೀಕ್ಷೆ ನಡೆಸುವುದು',
        obj2:
          'ರೈತರು ಮತ್ತು ವಿಸ್ತರಣಾ ಸಿಬ್ಬಂದಿಗಾಗಿ ತರಬೇತಿ ಕಾರ್ಯಕ್ರಮಗಳನ್ನು ಆಯೋಜಿಸುವುದು',
        obj3: 'ವಿವಿಧ ಬೆಳೆಗಳು ಮತ್ತು ಉದ್ಯಮಗಳ ಮೇಲೆ ಮುಂಚೂಣಿ ಪ್ರದರ್ಶನಗಳು',
        obj4: 'ಕೃಷಿಗಾಗಿ ಸಂಪನ್ಮೂಲ ಮತ್ತು ಜ್ಞಾನ ಕೇಂದ್ರವಾಗಿ ಕಾರ್ಯನಿರ್ವಹಿಸುವುದು'
      },
      services: {
        title: 'ನಮ್ಮ ಸೇವೆಗಳು',
        subtitle: 'ಸಮಗ್ರ ಕೃಷಿ ವಿಸ್ತರಣಾ ಸೇವೆಗಳು',
        training: 'ತರಬೇತಿ ಕಾರ್ಯಕ್ರಮಗಳು',
        trainingDesc:
          'ಇತ್ತೀಚಿನ ಕೃಷಿ ತಂತ್ರಜ್ಞಾನಗಳು ಮತ್ತು ಪದ್ಧತಿಗಳ ಕುರಿತು ರೈತರು, ಗ್ರಾಮೀಣ ಯುವಕರು ಮತ್ತು ವಿಸ್ತರಣಾ ಕಾರ್ಯಕರ್ತರಿಗೆ ವೃತ್ತಿಪರ ತರಬೇತಿ ಕೋರ್ಸ್‌ಗಳು.',
        demo: 'ಮುಂಚೂಣಿ ಪ್ರದರ್ಶನಗಳು',
        demoDesc:
          'ಇತ್ತೀಚಿನ ಬೆಳೆ ಪ್ರಭೇದಗಳು ಮತ್ತು ತಂತ್ರವಿಧಿಗಳು ಉತ್ಪಾದನಾ ಸಾಮರ್ಥ್ಯವನ್ನು ಪ್ರದರ್ಶಿಸಲು ರೈತರ ಹೊಲಗಳಲ್ಲಿ ಕ್ಷೇತ್ರ ಪ್ರದರ್ಶನಗಳು.',
        testing: 'ಕೃಷಿಭೂಮಿ ಪರೀಕ್ಷೆ',
        testingDesc:
          'ದೊಡ್ಡ ಪ್ರಮಾಣದ ಪ್ರದರ್ಶನಗಳ ಮೊದಲು ರೈತರ ಹೊಲಗಳಲ್ಲಿ ಕೃಷಿ ತಂತ್ರಜ್ಞಾನಗಳ ಮೌಲ್ಯಮಾಪನ ಮತ್ತು ಪರಿಷ್ಕರಣೆ.',
        advisory: 'ಸಲಹಾ ಸೇವೆಗಳು',
        advisoryDesc:
          'ಬೆಳೆ ಯೋಜನೆ, ಮಣ್ಣಿನ ಆರೋಗ್ಯ ನಿರ್ವಹಣೆ, ಕೀಟ ನಿರ್ವಹಣೆ ಮತ್ತು ಹವಾಮಾನ-ಆಧಾರಿತ ಕೃಷಿ-ಸಲಹೆಗಳ ಬಗ್ಗೆ ತಜ್ಞರ ಮಾರ್ಗದರ್ಶನ.',
        women: 'ಮಹಿಳಾ ರೈತರ ಕಾರ್ಯಕ್ರಮಗಳು',
        womenDesc:
          'ಕೃಷಿ ಮತ್ತು ಸಂಬಂಧಿತ ಚಟುವಟಿಕೆಗಳ ಮೂಲಕ ಕೃಷಿ ಮಹಿಳೆಯರ ಸಬಲೀಕರಣದ ಮೇಲೆ ಕೇಂದ್ರೀಕೃತವಾದ ವಿಶೇಷ ತರಬೇತಿ ಮತ್ತು ಅಭಿವೃದ್ಧಿ ಕಾರ್ಯಕ್ರಮಗಳು.',
        technology: 'ತಂತ್ರಜ್ಞಾನ ಪ್ರಸರಣ',
        technologyDesc:
          'ವಿವಿಧ ವಿಸ್ತರಣಾ ವಿಧಾನಗಳು ಮತ್ತು ರೈತರಿಂದ ರೈತರಿಗೆ ಜ್ಞಾನ ವರ್ಗಾವಣೆಯ ಮೂಲಕ ಕೃಷಿ ತಂತ್ರಜ್ಞಾನಗಳ ತ್ವರಿತ ಪ್ರಸರಣ.'
      },
      programs: {
        title: 'ಪ್ರಮುಖ ಕಾರ್ಯಕ್ರಮಗಳು',
        subtitle: 'ನಡೆಯುತ್ತಿರುವ ತರಬೇತಿ ಮತ್ತು ವಿಸ್ತರಣಾ ಚಟುವಟಿಕೆಗಳು',
        program1: 'ಸುಸ್ಥಿರ ಕೃಷಿ ತರಬೇತಿ',
        program1Desc:
          'ಸಾವಯವ ಕೃಷಿ ವಿಧಾನಗಳು, ಸಮಗ್ರ ಪೋಷಕಾಂಶ ನಿರ್ವಹಣೆ, ನೀರಿನ ಸಂರಕ್ಷಣಾ ತಂತ್ರಗಳ ಸಮಗ್ರ ತರಬೇತಿ.',
        program2: 'ಡಿಜಿಟಲ್ ಕೃಷಿ ಉಪಕ್ರಮ',
        program2Desc:
          'ನಿಖರ ಕೃಷಿ ತಂತ್ರಜ್ಞಾನಗಳು, ಬೆಳೆ ಮೇಲ್ವಿಚಾರಣೆ ಮತ್ತು ಮಾರುಕಟ್ಟೆ ಮಾಹಿತಿಗಾಗಿ ಮೊಬೈಲ್ ಅಪ್ಲಿಕೇಶನ್‌ಗಳ ಬಳಕೆ.',
        program3: 'ಮಹಿಳಾ ರೈತರ ಸಬಲೀಕರಣ',
        program3Desc:
          'ಉದ್ಯಮಶೀಲತೆ ಸೇರಿದಂತೆ ಕೃಷಿ ಮತ್ತು ಸಂಬಂಧಿತ ವಲಯಗಳಲ್ಲಿ ಕೃಷಿ ಮಹಿಳೆಯರಿಗೆ ಕೌಶಲ್ಯ ಅಭಿವೃದ್ಧಿ.',
        program4: 'ಕೃಷಿಯಲ್ಲಿ ಯುವಕರು',
        program4Desc:
          'ಕೌಶಲ್ಯ ತರಬೇತಿ, ಕೃಷಿ-ವ್ಯಾಪಾರ ಅಭಿವೃದ್ಧಿ ಮತ್ತು ಮಾರುಕಟ್ಟೆ ಸಂಪರ್ಕಗಳ ಮೂಲಕ ಯುವಕರನ್ನು ಆಕರ್ಷಿಸುವುದು.',
        duration: 'ಅವಧಿ',
        participants: 'ಭಾಗವಹಿಸುವವರು',
        status1: 'ನಡೆಯುತ್ತಿದೆ',
        status2: 'ನೋಂದಣಿ ತೆರೆದಿದೆ',
        status3: 'ಮುಂಬರುವ',
        status4: 'ಯೋಜನೆ',
        viewDetails: 'ವಿವರಗಳನ್ನು ನೋಡಿ'
      },
      gallery: {
        title: 'ಫೋಟೋ ಗ್ಯಾಲರಿ',
        subtitle: 'ಕೆವಿಕೆ ವಿಜಯಪುರದಲ್ಲಿ ಚಟುವಟಿಕೆಗಳು ಮತ್ತು ಕಾರ್ಯಕ್ರಮಗಳು',
        viewAll: 'ಎಲ್ಲಾ ಫೋಟೋಗಳನ್ನು ನೋಡಿ',
        img1: 'ಕ್ಷೇತ್ರ ತರಬೇತಿ',
        img2: 'ಬೆಳೆ ಪ್ರದರ್ಶನ',
        img3: 'ಸಾವಯವ ಕೃಷಿ',
        img4: 'ತಂತ್ರಜ್ಞಾನ ಪ್ರದರ್ಶನ',
        img5: 'ಮಹಿಳಾ ರೈತರು',
        img6: 'ಯುವ ಕಾರ್ಯಕ್ರಮ',
        img7: 'ಮಣ್ಣು ಪರೀಕ್ಷೆ',
        img8: 'ಕೊಯ್ಲು ಋತು'
      },
      publications: {
        title: 'ಪ್ರಕಟಣೆಗಳು ಮತ್ತು ಡೌನ್‌ಲೋಡ್‌ಗಳು',
        subtitle: 'ತಾಂತ್ರಿಕ ಬುಲೆಟಿನ್‌ಗಳು, ಕೈಪಿಡಿಗಳು ಮತ್ತು ವಿಸ್ತರಣಾ ಸಾಹಿತ್ಯ',
        pub1: 'ಸಮಗ್ರ ಕೀಟ ನಿರ್ವಹಣಾ ಮಾರ್ಗಸೂಚಿಗಳು',
        pub2: 'ಸಾವಯವ ಕೃಷಿ ಕೈಪಿಡಿ',
        pub3: 'ನೀರು ನಿರ್ವಹಣಾ ತಂತ್ರಗಳು',
        pub4: 'ಬೆಳೆ ಕ್ಯಾಲೆಂಡರ್ 2025',
        pub5: 'ಮಣ್ಣು ಆರೋಗ್ಯ ಕಾರ್ಡ್ ಕೈಪಿಡಿ',
        pub6: 'ಕೊಯ್ಲು ನಂತರದ ನಿರ್ವಹಣಾ ಮಾರ್ಗದರ್ಶಿ',
        year: 'ವರ್ಷ',
        size: 'ಗಾತ್ರ',
        downloads: 'ಡೌನ್‌ಲೋಡ್‌ಗಳು',
        downloadBtn: 'PDF ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ'
      },
      team: {
        title: 'ನಮ್ಮ ತಂಡ',
        subtitle: 'ವಿಷಯ ತಜ್ಞರು ಮತ್ತು ಸಿಬ್ಬಂದಿ',
        member1: 'ಡಾ. ರಾಜേഷ് ಕುಮಾರ್',
        pos1: 'ಕಾರ್ಯಕ್ರಮ ಸಂಯೋಜಕ',
        member2: 'ಡಾ. ಪ್ರಿಯಾ ಶರ್ಮಾ',
        pos2: 'ಎಸ್‌ಎಮ್‌ಎಸ್ (ಕೃಷಿ)',
        member3: 'ಡಾ. ಅನಿಲ್ ಪಾಟೀಲ್',
        pos3: 'ಎಸ್‌ಎಮ್‌ಎಸ್ (ತೋಟಗಾರಿಕೆ)',
        member4: 'ಡಾ. ಸುನೀತಾ ರೆಡ್ಡಿ',
        pos4: 'ಎಸ್‌ಎಮ್‌ಎಸ್ (ಸಸ್ಯ ರಕ್ಷಣೆ)',
        member5: 'ಶ್ರೀ ವಿಜಯ್ ಸಿಂಗ್',
        pos5: 'ಎಸ್‌ಎಮ್‌ಎಸ್ (ಕೃಷಿ ಎಂಜಿನಿಯರಿಂಗ್)',
        member6: 'ಶ್ರೀಮತಿ ಲಕ್ಷ್ಮೀ ನಾಯಕ್',
        pos6: 'ಎಸ್‌ಎಮ್‌ಎಸ್ (ಗೃಹ ವಿಜ್ಞಾನ)'
      },
      contact: {
        title: 'ಸಂಪರ್ಕ ಮಾಹಿತಿ',
        subtitle: 'ನಮ್ಮೊಂದಿಗೆ ಸಂಪರ್ಕದಲ್ಲಿರಿ',
        address: 'ಅಂಚೆ ವಿಳಾಸ',
        addressText:
          'ಐ.ಸಿ.ಎ.ಆರ್-ಕೃಷಿ ವಿಜ್ಞಾನ ಕೇಂದ್ರ\nಆರ್‌ಎಆರ್‌ಎಸ್, ಹಿಟ್ಟನಹಳ್ಳಿ ಫಾರ್ಮ್\nಸೋಲಾಪುರ-ಬೆಂಗಳೂರು ಹೆದ್ದಾರಿ ಸಂ. 50\nವಿಜಯಪುರ - 586101\nಕರ್ನಾಟಕ, ಭಾರತ',
        phone: 'ದೂರವಾಣಿ ಸಂಖ್ಯೆಗಳು',
        phoneText:
          'ಕಚೇರಿ: +91-8352-XXXXXX\nಕಾರ್ಯಕ್ರಮ ಸಂಯೋಜಕ: +91-XXXXX-XXXXX\nಸಹಾಯವಾಣಿ: +91-XXXXX-XXXXX\nಟೋಲ್ ಫ್ರೀ: 1800-XXX-XXXX',
        email: 'ಇಮೇಲ್ ವಿಳಾಸಗಳು',
        emailText:
          'ಅಧಿಕೃತ: kvkvijayapura@icar.gov.in\nಕಾರ್ಯಕ್ರಮ ಸಂಯೋಜಕ: pc.kvkvijayapura@icar.gov.in\nಸಾಮಾನ್ಯ ಪ್ರಶ್ನೆಗಳು: info@kvkvijayapura.org',
        hours: 'ಕಛೇರಿ ಸಮಯ',
        monday: 'ಸೋಮವಾರ - ಶುಕ್ರವಾರ:',
        saturday: 'ಶನಿವಾರ:',
        sunday: 'ಭಾನುವಾರ ಮತ್ತು ರಜಾದಿನಗಳು:',
        closed: 'ಮುಚ್ಚಲಾಗಿದೆ',
        send: 'ನಿಮ್ಮ ಪ್ರಶ್ನೆಯನ್ನು ಕಳುಹಿಸಿ',
        name: 'ಪೂರ್ಣ ಹೆಸರು',
        emailLabel: 'ಇಮೇಲ್ ವಿಳಾಸ',
        phoneLabel: 'ದೂರವಾಣಿ ಸಂಖ್ಯೆ',
        subject: 'ವಿಷಯ',
        message: 'ಸಂದೇಶ',
        submit: 'ಪ್ರಶ್ನೆಯನ್ನು ಸಲ್ಲಿಸಿ',
        mandatory:
          '* ಎಲ್ಲಾ ಕ್ಷೇತ್ರಗಳು ಕಡ್ಡಾಯವಾಗಿದೆ. ನಾವು ಸಾಮಾನ್ಯವಾಗಿ 2-3 ಕೆಲಸದ ದಿನಗಳಲ್ಲಿ ಪ್ರತಿಕ್ರಿಯಿಸುತ್ತೇವೆ.',
        namePlaceholder: 'ನಿಮ್ಮ ಪೂರ್ಣ ಹೆಸರನ್ನು ನಮೂದಿಸಿ',
        emailPlaceholder: 'ನಿಮ್ಮ ಇಮೇಲ್ ನಮೂದಿಸಿ',
        phonePlaceholder: 'ನಿಮ್ಮ ದೂರವಾಣಿ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ',
        subjectPlaceholder: 'ನಿಮ್ಮ ಪ್ರಶ್ನೆಯ ವಿಷಯ',
        messagePlaceholder: 'ನಿಮ್ಮ ಸಂದೇಶವನ್ನು ಇಲ್ಲಿ ಬರೆಯಿರಿ...',
        successMsg:
          'ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿದ್ದಕ್ಕಾಗಿ ಧನ್ಯವಾದಗಳು! ನಾವು 2-3 ಕೆಲಸದ ದಿನಗಳಲ್ಲಿ ನಿಮ್ಮ ಪ್ರಶ್ನೆಗೆ ಪ್ರತಿಕ್ರಿಯಿಸುತ್ತೇವೆ.'
      },
      footer: {
        about:
          'ಭಾರತ ಸರ್ಕಾರದ ಕೃಷಿ ಮತ್ತು ರೈತ ಕಲ್ಯಾಣ ಸಚಿವಾಲಯದ ಭಾರತೀಯ ಕೃಷಿ ಸಂಶೋಧನಾ ಮಂಡಳಿಯ (ಐಸಿಎಆರ್) ಅಡಿಯಲ್ಲಿ ಪ್ರಮುಖ ಕೃಷಿ ವಿಸ್ತರಣಾ ಸಂಸ್ಥೆ.',
        recognition: 'ಭಾರತ ಸರ್ಕಾರದ ಮನ್ನಣೆ ಪಡೆದ ಸಂಸ್ಥೆ',
        quickLinks: 'ತ್ವರಿತ ಲಿಂಕ್‌ಗಳು',
        importantLinks: 'ಪ್ರಮುಖ ಲಿಂಕ್‌ಗಳು',
        ministry: 'ಕೃಷಿ ಸಚಿವಾಲಯ',
        rti: 'ಆರ್‌ಟಿಐ ಕಾಯಿದೆ',
        citizen: 'ನಾಗರಿಕ ಚಾರ್ಟರ್',
        copyright:
          'ಐ.ಸಿ.ಎ.ಆರ್-ಕೃಷಿ ವಿಜ್ಞಾನ ಕೇಂದ್ರ, ವಿಜಯಪುರ. ಎಲ್ಲಾ ಹಕ್ಕುಗಳನ್ನು ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ.',
        privacy: 'ಗೌಪ್ಯತಾ ನೀತಿ',
        terms: 'ನಿಯಮಗಳು ಮತ್ತು ಷರತ್ತುಗಳು',
        disclaimer: 'ಹೊಣೆಗಾರಿಕೆ ನಿರಾಕರಣೆ',
        sitemap: 'ಸೈಟ್‌ಮ್ಯಾಪ್',
        updated: 'ಕೊನೆಯ ನವೀಕರಣ: ನವೆಂಬರ್ 08, 2025 | ಭೇಟಿದಾರರು: 1,234,567'
      },
      news: {
        update1:
          '📢 ಸಾವಯವ ಕೃಷಿಯ ಹೊಸ ತರಬೇತಿ ಕಾರ್ಯಕ್ರಮ ಡಿಸೆಂಬರ್ 2025 ರಿಂದ ಪ್ರಾರಂಭವಾಗುತ್ತದೆ',
        update2: '🌾 ಕಿಸಾನ್ ಮೇಳ 2025 ಗೆ ನೋಂದಣಿ ತೆರೆದಿದೆ',
        update3: '💧 ನೀರಿನ ಸಂರಕ್ಷಣಾ ಕಾರ್ಯಾಗಾರ ಮುಂದಿನ ತಿಂಗಳು ನಿಗದಿಯಾಗಿದೆ'
      }
    }
  };

  const t = content[language];

  const navItems = [
    { name: t.nav.home, href: '#home' },
    { name: t.nav.about, href: '#about' },
    { name: t.nav.services, href: '#services' },
    { name: t.nav.programs, href: '#programs' },
    { name: t.nav.gallery, href: '#gallery' },
    { name: t.nav.publications, href: '#publications' },
    { name: t.nav.team, href: '#team' },
    { name: t.nav.contact, href: '#contact' }
  ];

  // color map for safe Tailwind classes
  const colorMap = {
    green: { bg: 'bg-green-100', text: 'text-green-600' },
    emerald: { bg: 'bg-emerald-100', text: 'text-emerald-600' },
    lime: { bg: 'bg-lime-100', text: 'text-lime-600' },
    teal: { bg: 'bg-teal-100', text: 'text-teal-600' }
  };

  return (
    <div className="min-h-screen bg-gray-50" style={{ fontSize: `${fontSize}px` }}>
      {/* Top Header Bar - Indian Flag Colors */}
      <div className="bg-gradient-to-r from-orange-600 via-white to-green-600 h-1"></div>

      {/* Accessibility Bar */}
      <div className="bg-gray-100 border-b border-gray-300">
        <div className="max-w-7xl mx-auto px-4 py-2">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setFontSize(Math.max(14, fontSize - 2))}
                className="text-gray-700 hover:text-green-600 font-medium"
                aria-label="Decrease font size"
              >
                A-
              </button>
              <button
                onClick={() => setFontSize(16)}
                className="text-gray-700 hover:text-green-600 font-medium"
                aria-label="Reset font size"
              >
                A
              </button>
              <button
                onClick={() => setFontSize(Math.min(20, fontSize + 2))}
                className="text-gray-700 hover:text-green-600 font-medium"
                aria-label="Increase font size"
              >
                A+
              </button>
              <span className="text-gray-400">|</span>
              <button
                onClick={() => setLanguage(language === 'english' ? 'kannada' : 'english')}
                className="flex items-center space-x-1 text-gray-700 hover:text-green-600 font-medium"
                aria-label="Toggle language"
              >
                <Globe className="h-4 w-4" />
                <span>{language === 'english' ? 'ಕನ್ನಡ' : 'English'}</span>
              </button>
            </div>
            <div className="flex items-center space-x-4">
              <button className="text-gray-700 hover:text-green-600" aria-label="Print">
                <Printer className="h-4 w-4" />
              </button>
              <button className="text-gray-700 hover:text-green-600" aria-label="Share">
                <Share2 className="h-4 w-4" />
              </button>
              <a href="#" className="text-gray-700 hover:text-green-600">
                Screen Reader
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="bg-white border-b-4 border-green-600 shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              {/* Green Agriculture Emblem */}
              <div className="flex-shrink-0">
                <div className="w-16 h-16 bg-gradient-to-br from-green-600 to-green-800 rounded-full flex items-center justify-center shadow-lg">
                  <Leaf className="h-10 w-10 text-yellow-300" />
                </div>
              </div>
              {/* Title */}
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-green-800 leading-tight">
                  {language === 'english' ? 'I.C.A.R-Krishi Vigyan Kendra' : 'ಐ.ಸಿ.ಎ.ಆರ್-ಕೃಷಿ ವಿಜ್ಞಾನ ಕೇಂದ್ರ'}
                </h1>
                <p className="text-lg text-gray-700 font-medium">
                  {language === 'english' ? 'Vijayapura, Karnataka' : 'ವಿಜಯಪುರ, ಕರ್ನಾಟಕ'}
                </p>
                <p className="text-sm text-gray-600">
                  {language === 'english' ? 'Indian Council of Agricultural Research' : 'ಭಾರತೀಯ ಕೃಷಿ ಸಂಶೋಧನಾ ಮಂಡಳಿ'}
                </p>
              </div>
            </div>
            {/* ICAR Logo */}
            <div className="hidden md:block">
              <div className="text-right">
                <div className="w-20 h-20 bg-gradient-to-br from-green-700 to-green-900 rounded-full flex items-center justify-center mb-2 shadow-lg">
                  <Award className="h-12 w-12 text-yellow-400" />
                </div>
                <p className="text-xs text-gray-600 font-semibold">{language === 'english' ? 'Government of India' : 'ಭಾರತ ಸರ್ಕಾರ'}</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Bar */}
      <nav className={`sticky top-0 z-50 bg-gradient-to-r from-green-700 to-green-900 shadow-lg transition-all ${scrolled ? 'shadow-xl' : ''}`}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-14">
            <div className="hidden lg:flex items-center space-x-1">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="px-4 py-3 text-white hover:bg-green-600 transition-all duration-200 font-medium text-sm border-r border-green-600 last:border-r-0"
                >
                  {item.name}
                </a>
              ))}
            </div>
            <div className="hidden lg:flex items-center">
              <div className="relative">
                <input
                  type="text"
                  placeholder={language === 'english' ? 'Search...' : 'ಹುಡುಕಿ...'}
                  className="pl-10 pr-4 py-2 rounded-md border-2 border-white focus:outline-none focus:border-yellow-400 text-sm"
                />
                <Search className="h-5 w-5 text-gray-400 absolute left-3 top-2.5" />
              </div>
            </div>
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="lg:hidden text-white p-2" aria-label="Toggle menu">
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden bg-green-800 border-t border-green-600">
            <div className="px-4 py-4 space-y-2">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="block px-4 py-3 text-white hover:bg-green-600 rounded transition-all"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </a>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Breaking News Ticker */}
      <div className="bg-gradient-to-r from-green-600 to-green-700 text-white py-2">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 bg-yellow-400 text-green-800 px-3 py-1 rounded font-bold text-sm">
              <Bell className="h-4 w-4" />
              <span>{language === 'english' ? 'UPDATES' : 'ಅಪ್‌ಡೇಟ್‌ಗಳು'}</span>
            </div>
            <div className="flex-1 overflow-hidden">
              <div className="animate-marquee whitespace-nowrap">
                <span className="mx-8">{t.news.update1}</span>
                <span className="mx-8">{t.news.update2}</span>
                <span className="mx-8">{t.news.update3}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Banner */}
      <section id="home" className="relative">
        <div className="bg-gradient-to-r from-green-700 via-green-600 to-green-800 text-white py-16 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <div className="inline-block px-4 py-2 bg-yellow-400 text-green-900 rounded font-semibold text-sm">🌾 {t.hero.tagline}</div>
                <h1 className="text-4xl md:text-5xl font-bold leading-tight">
                  {t.hero.title}
                  <br />
                  <span className="text-yellow-300">{t.hero.subtitle}</span>
                </h1>
                <p className="text-xl text-green-100 leading-relaxed">{t.hero.description}</p>
                <div className="flex flex-wrap gap-4">
                  <a href="#services" className="px-8 py-4 bg-yellow-400 text-green-900 rounded hover:bg-yellow-300 transition-all font-semibold flex items-center space-x-2">
                    <span>{t.hero.btnServices}</span>
                    <ArrowRight className="h-5 w-5" />
                  </a>
                  <a href="#contact" className="px-8 py-4 bg-white text-green-800 rounded hover:bg-gray-100 transition-all font-semibold">{t.hero.btnContact}</a>
                </div>
              </div>
              <div className="relative">
                <div className="bg-white p-2 rounded-lg shadow-2xl">
                  <img
                    src="https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=1200&h=800&fit=crop"
                    alt="Agriculture"
                    className="rounded-lg w-full h-80 object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="py-8 bg-white border-t-4 border-green-500">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: Users, number: '10,000+', label: t.stats.farmers, color: 'green' },
              { icon: BookOpen, number: '500+', label: t.stats.programs, color: 'emerald' },
              { icon: Award, number: '25+', label: t.stats.awards, color: 'lime' },
              { icon: FileText, number: '100+', label: t.stats.publications, color: 'teal' }
            ].map((stat, idx) => {
              const c = colorMap[stat.color] || colorMap.green;
              const Icon = stat.icon;
              return (
                <div key={idx} className="text-center p-6 bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-200 rounded-lg hover:border-green-500 hover:shadow-lg transition-all">
                  <div className={`${c.bg} inline-block p-4 rounded-full mb-4`}>
                    <Icon className={`h-8 w-8 ${c.text}`} />
                  </div>
                  <p className="text-3xl font-bold text-green-800 mb-2">{stat.number}</p>
                  <p className="text-gray-600 font-medium text-sm">{stat.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-green-800 mb-4 border-l-8 border-yellow-400 pl-4">{t.about.title}</h2>
            <p className="text-gray-600 text-lg">{t.about.subtitle}</p>
          </div>
          <div className="grid lg:grid-cols-2 gap-12">
            <div className="space-y-6">
              <div className="bg-white p-8 rounded-lg border-l-4 border-green-800 shadow-md">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <Award className="h-6 w-6 text-green-800" />
                  </div>
                  <h3 className="text-2xl font-bold text-green-800">{t.about.mission}</h3>
                </div>
                <p className="text-gray-700 leading-relaxed">{t.about.missionText}</p>
              </div>
              <div className="bg-white p-8 rounded-lg border-l-4 border-emerald-600 shadow-md">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center">
                    <Leaf className="h-6 w-6 text-emerald-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-green-800">{t.about.vision}</h3>
                </div>
                <p className="text-gray-700 leading-relaxed">{t.about.visionText}</p>
              </div>
              <div className="bg-yellow-50 p-6 rounded-lg border-2 border-yellow-100">
                <h4 className="font-bold text-green-800 mb-3"> {t.about.objectives} </h4>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-center space-x-2"><ChevronRight className="h-4 w-4 text-yellow-500" /><span>{t.about.obj1}</span></li>
                  <li className="flex items-center space-x-2"><ChevronRight className="h-4 w-4 text-yellow-500" /><span>{t.about.obj2}</span></li>
                  <li className="flex items-center space-x-2"><ChevronRight className="h-4 w-4 text-yellow-500" /><span>{t.about.obj3}</span></li>
                  <li className="flex items-center space-x-2"><ChevronRight className="h-4 w-4 text-yellow-500" /><span>{t.about.obj4}</span></li>
                </ul>
              </div>
            </div>
            <div className="space-y-6">
              <img src="https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=1200&h=800&fit=crop" alt="KVK Building" className="rounded-lg shadow-xl w-full h-96 object-cover border-4 border-white" />
              <div className="bg-green-800 text-white p-6 rounded-lg">
                <h4 className="font-bold text-xl mb-4">{language === 'english' ? 'Key Objectives' : 'ಪ್ರಮುಖ ಉದ್ದೇಶಗಳು'}</h4>
                <ul className="space-y-3">
                  <li className="flex items-start space-x-3"><ChevronRight className="h-5 w-5 text-yellow-300 flex-shrink-0 mt-1" /><span>Conduct on-farm testing to identify technology constraints</span></li>
                  <li className="flex items-start space-x-3"><ChevronRight className="h-5 w-5 text-yellow-300 flex-shrink-0 mt-1" /><span>Organize training programs for farmers and extension personnel</span></li>
                  <li className="flex items-start space-x-3"><ChevronRight className="h-5 w-5 text-yellow-300 flex-shrink-0 mt-1" /><span>Front line demonstrations on various crops and enterprises</span></li>
                  <li className="flex items-start space-x-3"><ChevronRight className="h-5 w-5 text-yellow-300 flex-shrink-0 mt-1" /><span>Work as resource and knowledge center for agriculture</span></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-green-800 mb-4 border-l-8 border-yellow-400 pl-4">{t.services.title}</h2>
            <p className="text-gray-600 text-lg">{t.services.subtitle}</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: BookOpen, title: t.services.training, description: t.services.trainingDesc, color: 'green' },
              { icon: Users, title: t.services.demo, description: t.services.demoDesc, color: 'emerald' },
              { icon: FileText, title: t.services.testing, description: t.services.testingDesc, color: 'lime' },
              { icon: Award, title: t.services.advisory, description: t.services.advisoryDesc, color: 'teal' },
              { icon: Calendar, title: t.services.women, description: t.services.womenDesc, color: 'green' },
              { icon: Leaf, title: t.services.technology, description: t.services.technologyDesc, color: 'emerald' }
            ].map((service, idx) => {
              const c = colorMap[service.color] || colorMap.green;
              const Icon = service.icon;
              return (
                <div key={idx} className="bg-gray-50 p-6 rounded-lg border-2 border-gray-200 hover:border-yellow-400 hover:shadow-lg transition-all">
                  <div className={`${c.bg} w-16 h-16 rounded-lg flex items-center justify-center mb-4`}>
                    <Icon className={`${c.text} h-8 w-8`} />
                  </div>
                  <h3 className="text-xl font-bold text-green-800 mb-3">{service.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{service.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section id="programs" className="py-16 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-green-800 mb-4 border-l-8 border-yellow-400 pl-4">{t.programs.title}</h2>
            <p className="text-gray-600 text-lg">{t.programs.subtitle}</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: t.programs.program1,
                image: 'https://images.unsplash.com/photo-1560493676-04071c5f467b?w=1200&h=800&fit=crop',
                description: t.programs.program1Desc,
                duration: '3 Months',
                participants: '500+ Farmers',
                status: t.programs.status1
              },
              {
                title: t.programs.program2,
                image: 'https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=1200&h=800&fit=crop',
                description: t.programs.program2Desc,
                duration: '6 Months',
                participants: '300+ Farmers',
                status: t.programs.status2
              },
              {
                title: t.programs.program3,
                image: 'https://images.unsplash.com/photo-1509048191080-d2984bad6ae5?w=1200&h=800&fit=crop',
                description: t.programs.program3Desc,
                duration: '4 Months',
                participants: '400+ Women',
                status: t.programs.status3
              },
              {
                title: t.programs.program4,
                image: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=1200&h=800&fit=crop',
                description: t.programs.program4Desc,
                duration: '5 Months',
                participants: '250+ Youth',
                status: t.programs.status4
              }
            ].map((program, idx) => (
              <div key={idx} className="bg-white rounded-lg shadow-lg overflow-hidden border-2 border-gray-200 hover:border-yellow-400 transition-all">
                <div className="relative h-48">
                  <img src={program.image} alt={program.title} className="w-full h-full object-cover" />
                  <div className="absolute top-4 right-4">
                    <span className="px-4 py-2 bg-yellow-400 text-green-900 rounded font-semibold text-sm">{program.status}</span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-green-800 mb-3">{program.title}</h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">{program.description}</p>
                  <div className="grid grid-cols-2 gap-4 mb-4 p-4 bg-gray-50 rounded">
                    <div>
                      <p className="text-sm text-gray-500 font-semibold">{t.programs.duration}</p>
                      <p className="text-green-800 font-bold">{program.duration}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 font-semibold">{t.programs.participants}</p>
                      <p className="text-green-800 font-bold">{program.participants}</p>
                    </div>
                  </div>
                  <button className="w-full px-6 py-3 bg-green-800 text-white rounded hover:bg-yellow-400 hover:text-green-900 transition-all font-semibold flex items-center justify-center space-x-2">
                    <span>{t.programs.viewDetails}</span>
                    <ExternalLink className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-green-800 mb-4 border-l-8 border-yellow-400 pl-4">{t.gallery.title}</h2>
            <p className="text-gray-600 text-lg">{t.gallery.subtitle}</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[
              { url: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=400&h=300&fit=crop', title: t.gallery.img1 },
              { url: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=400&h=300&fit=crop', title: t.gallery.img2 },
              { url: 'https://images.unsplash.com/photo-1560493676-04071c5f467b?w=400&h=300&fit=crop', title: t.gallery.img3 },
              { url: 'https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=400&h=300&fit=crop', title: t.gallery.img4 },
              { url: 'https://images.unsplash.com/photo-1509048191080-d2984bad6ae5?w=400&h=300&fit=crop', title: t.gallery.img5 },
              { url: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=400&h=300&fit=crop', title: t.gallery.img6 },
              { url: 'https://images.unsplash.com/photo-1592982537447-7440770cbfc9?w=400&h=300&fit=crop', title: t.gallery.img7 },
              { url: 'https://images.unsplash.com/photo-1615811361523-6bd03d7748e7?w=400&h=300&fit=crop', title: t.gallery.img8 }
            ].map((image, idx) => (
              <div key={idx} className="relative group overflow-hidden rounded-lg shadow-md border-2 border-gray-200 hover:border-yellow-400 transition-all">
                <img src={image.url} alt={image.title} className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="absolute bottom-4 left-4 text-white">
                    <p className="font-semibold text-sm">{image.title}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <button className="px-8 py-3 bg-green-800 text-white rounded hover:bg-yellow-400 hover:text-green-900 transition-all font-semibold">{t.gallery.viewAll}</button>
          </div>
        </div>
      </section>

      {/* Publications Section */}
      <section id="publications" className="py-16 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-green-800 mb-4 border-l-8 border-yellow-400 pl-4">{t.publications.title}</h2>
            <p className="text-gray-600 text-lg">{t.publications.subtitle}</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: t.publications.pub1, year: '2024', downloads: '1,234', size: '2.5 MB' },
              { title: t.publications.pub2, year: '2024', downloads: '2,456', size: '3.2 MB' },
              { title: t.publications.pub3, year: '2023', downloads: '1,876', size: '4.1 MB' },
              { title: t.publications.pub4, year: '2025', downloads: '3,421', size: '1.8 MB' },
              { title: t.publications.pub5, year: '2024', downloads: '1,654', size: '2.9 MB' },
              { title: t.publications.pub6, year: '2023', downloads: '987', size: '3.5 MB' }
            ].map((pub, idx) => (
              <div key={idx} className="bg-white p-6 rounded-lg border-2 border-gray-200 hover:border-yellow-400 hover:shadow-lg transition-all">
                <div className="flex items-start space-x-4">
                  <div className="bg-yellow-50 p-3 rounded-lg flex-shrink-0">
                    <FileText className="h-8 w-8 text-yellow-600" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-green-800 mb-2">{pub.title}</h4>
                    <div className="grid grid-cols-2 gap-2 text-sm text-gray-600 mb-4">
                      <div>
                        <span className="font-semibold">{t.publications.year}:</span> {pub.year}
                      </div>
                      <div>
                        <span className="font-semibold">{t.publications.size}:</span> {pub.size}
                      </div>
                      <div className="col-span-2">
                        <span className="font-semibold">{t.publications.downloads}:</span> {pub.downloads}
                      </div>
                    </div>
                    <button className="w-full px-4 py-2 bg-green-800 text-white rounded hover:bg-yellow-400 hover:text-green-900 transition-all font-semibold flex items-center justify-center space-x-2">
                      <Download className="h-4 w-4" />
                      <span>{t.publications.downloadBtn}</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-green-800 mb-4 border-l-8 border-yellow-400 pl-4">{t.team.title}</h2>
            <p className="text-gray-600 text-lg">{t.team.subtitle}</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { name: t.team.member1, position: t.team.pos1, image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop' },
              { name: t.team.member2, position: t.team.pos2, image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop' },
              { name: t.team.member3, position: t.team.pos3, image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop' },
              { name: t.team.member4, position: t.team.pos4, image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop' },
              { name: t.team.member5, position: t.team.pos5, image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop' },
              { name: t.team.member6, position: t.team.pos6, image: 'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=300&h=300&fit=crop' }
            ].map((member, idx) => (
              <div key={idx} className="bg-gray-50 rounded-lg shadow-lg overflow-hidden border-2 border-gray-200 hover:border-yellow-400 transition-all">
                <img src={member.image} alt={member.name} className="w-full h-64 object-cover" />
                <div className="p-6 bg-white">
                  <h3 className="text-xl font-bold text-green-800 mb-2">{member.name}</h3>
                  <p className="text-yellow-600 font-semibold mb-1">{member.position}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-green-800 mb-4 border-l-8 border-yellow-400 pl-4">{t.contact.title}</h2>
            <p className="text-gray-600 text-lg">{t.contact.subtitle}</p>
          </div>
          <div className="grid lg:grid-cols-2 gap-12">
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-lg border-2 border-gray-200 shadow-md">
                <div className="flex items-start space-x-4">
                  <div className="bg-green-100 p-3 rounded-lg flex-shrink-0">
                    <MapPin className="h-6 w-6 text-green-800" />
                  </div>
                  <div>
                    <h3 className="font-bold text-green-800 mb-2 text-lg">{t.contact.address}</h3>
                    <p className="text-gray-700 leading-relaxed whitespace-pre-line">{t.contact.addressText}</p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg border-2 border-gray-200 shadow-md">
                <div className="flex items-start space-x-4">
                  <div className="bg-green-100 p-3 rounded-lg flex-shrink-0">
                    <Phone className="h-6 w-6 text-green-700" />
                  </div>
                  <div>
                    <h3 className="font-bold text-green-800 mb-2 text-lg">{t.contact.phone}</h3>
                    <p className="text-gray-700 leading-relaxed whitespace-pre-line">{t.contact.phoneText}</p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg border-2 border-gray-200 shadow-md">
                <div className="flex items-start space-x-4">
                  <div className="bg-yellow-50 p-3 rounded-lg flex-shrink-0">
                    <Mail className="h-6 w-6 text-yellow-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-green-800 mb-2 text-lg">{t.contact.email}</h3>
                    <p className="text-gray-700 leading-relaxed whitespace-pre-line">{t.contact.emailText}</p>
                  </div>
                </div>
              </div>

              <div className="bg-green-800 text-white p-6 rounded-lg">
                <h3 className="font-bold text-xl mb-4"> {t.contact.hours} </h3>
                <div className="space-y-2">
                  <div className="flex justify-between"><span>{t.contact.monday}</span><span className="font-semibold">9:00 AM - 5:30 PM</span></div>
                  <div className="flex justify-between"><span>{t.contact.saturday}</span><span className="font-semibold">9:00 AM - 1:00 PM</span></div>
                  <div className="flex justify-between"><span>{t.contact.sunday}</span><span className="font-semibold">{t.contact.closed}</span></div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-white p-8 rounded-lg border-2 border-gray-200 shadow-md">
                <h3 className="text-2xl font-bold text-green-800 mb-6">{t.contact.send}</h3>
                <form
                  className="space-y-4"
                  onSubmit={(e) => {
                    e.preventDefault();
                    alert(t.contact.successMsg);
                    e.currentTarget.reset();
                  }}
                >
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2 text-sm">{t.contact.name} *</label>
                    <input type="text" name="name" placeholder={t.contact.namePlaceholder} required className="w-full px-4 py-3 border-2 border-gray-300 rounded focus:outline-none focus:border-yellow-400" />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2 text-sm">{t.contact.emailLabel} *</label>
                    <input type="email" name="email" placeholder={t.contact.emailPlaceholder} required className="w-full px-4 py-3 border-2 border-gray-300 rounded focus:outline-none focus:border-yellow-400" />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2 text-sm">{t.contact.phoneLabel} *</label>
                    <input type="tel" name="phone" placeholder={t.contact.phonePlaceholder} required className="w-full px-4 py-3 border-2 border-gray-300 rounded focus:outline-none focus:border-yellow-400" />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2 text-sm">{t.contact.subject} *</label>
                    <input type="text" name="subject" placeholder={t.contact.subjectPlaceholder} required className="w-full px-4 py-3 border-2 border-gray-300 rounded focus:outline-none focus:border-yellow-400" />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2 text-sm">{t.contact.message} *</label>
                    <textarea name="message" placeholder={t.contact.messagePlaceholder} rows={5} required className="w-full px-4 py-3 border-2 border-gray-300 rounded focus:outline-none focus:border-yellow-400 resize-none"></textarea>
                  </div>
                  <button type="submit" className="w-full px-8 py-4 bg-green-800 text-white rounded hover:bg-yellow-400 hover:text-green-900 transition-all font-bold text-lg">{t.contact.submit}</button>
                  <p className="text-xs text-gray-500 text-center">{t.contact.mandatory}</p>
                </form>
              </div>

              <div className="bg-white rounded-lg shadow-lg overflow-hidden border-2 border-gray-200 h-64">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3843.8524715!2d75.7091!3d16.8302!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTbCsDQ5JzQ5LjIiTiA3NcKwNDInMzIuOCJF!5e0!3m2!1sen!2sin!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  title="KVK Vijayapura Location"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-green-900 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center">
                  <Leaf className="h-10 w-10 text-green-900" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">KVK VIJAYAPURA</h3>
                  <p className="text-green-200 text-sm">I.C.A.R-Krishi Vigyan Kendra</p>
                </div>
              </div>
              <p className="text-green-200 mb-4 leading-relaxed">{t.footer.about}</p>
              <div className="flex items-center space-x-2 text-yellow-300 text-sm">
                <Award className="h-5 w-5" />
                <span>{t.footer.recognition}</span>
              </div>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-4 border-b border-green-700 pb-2">{t.footer.quickLinks}</h4>
              <ul className="space-y-2">
                <li><a href="#about" className="text-green-200 hover:text-yellow-400 transition-colors flex items-center space-x-2"><ChevronRight className="h-4 w-4" /><span>{t.nav.about}</span></a></li>
                <li><a href="#services" className="text-green-200 hover:text-yellow-400 transition-colors flex items-center space-x-2"><ChevronRight className="h-4 w-4" /><span>{t.nav.services}</span></a></li>
                <li><a href="#programs" className="text-green-200 hover:text-yellow-400 transition-colors flex items-center space-x-2"><ChevronRight className="h-4 w-4" /><span>{t.nav.programs}</span></a></li>
                <li><a href="#publications" className="text-green-200 hover:text-yellow-400 transition-colors flex items-center space-x-2"><ChevronRight className="h-4 w-4" /><span>{t.nav.publications}</span></a></li>
                <li><a href="#contact" className="text-green-200 hover:text-yellow-400 transition-colors flex items-center space-x-2"><ChevronRight className="h-4 w-4" /><span>{t.nav.contact}</span></a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-4 border-b border-green-700 pb-2">{t.footer.importantLinks}</h4>
              <ul className="space-y-2">
                <li><a href="https://icar.org.in" target="_blank" rel="noopener noreferrer" className="text-green-200 hover:text-yellow-400 transition-colors flex items-center space-x-2"><ExternalLink className="h-4 w-4" /><span>I.C.A.R</span></a></li>
                <li><a href="https://agricoop.gov.in" target="_blank" rel="noopener noreferrer" className="text-green-200 hover:text-yellow-400 transition-colors flex items-center space-x-2"><ExternalLink className="h-4 w-4" /><span>{t.footer.ministry}</span></a></li>
                <li><a href="https://india.gov.in" target="_blank" rel="noopener noreferrer" className="text-green-200 hover:text-yellow-400 transition-colors flex items-center space-x-2"><ExternalLink className="h-4 w-4" /><span>India.gov.in</span></a></li>
                <li><a href="#" className="text-green-200 hover:text-yellow-400 transition-colors flex items-center space-x-2"><ExternalLink className="h-4 w-4" /><span>{t.footer.rti}</span></a></li>
                <li><a href="#" className="text-green-200 hover:text-yellow-400 transition-colors flex items-center space-x-2"><ExternalLink className="h-4 w-4" /><span>{t.footer.citizen}</span></a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-green-700 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <p className="text-green-200 text-sm text-center md:text-left">© 2025 ICAR-Krishi Vigyan Kendra, Vijayapura. All rights reserved.</p>
              <div className="flex items-center space-x-4 text-sm text-green-200">
                <a href="#" className="hover:text-yellow-400 transition-colors">{t.footer.privacy}</a>
                <span>|</span>
                <a href="#" className="hover:text-yellow-400 transition-colors">{t.footer.terms}</a>
                <span>|</span>
                <a href="#" className="hover:text-yellow-400 transition-colors">{t.footer.disclaimer}</a>
                <span>|</span>
                <a href="#" className="hover:text-yellow-400 transition-colors">{t.footer.sitemap}</a>
              </div>
            </div>
            <p className="text-green-300 text-center mt-4 text-sm">{t.footer.updated}</p>
          </div>
        </div>
      </footer>

      {/* Scroll to Top Button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-8 right-8 bg-gradient-to-r from-green-600 to-green-700 text-white p-4 rounded-full shadow-2xl hover:from-green-700 hover:to-green-800 transition-all duration-200 z-40"
        aria-label="Scroll to top"
      >
        <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
        </svg>
      </button>

      {/* Custom CSS for marquee animation */}
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-100%); }
        }
        .animate-marquee {
          display: inline-block;
          animation: marquee 28s linear infinite;
        }
        /* minor helper to ensure marquee content loops smoothly */
        .animate-marquee span { display: inline-block; }
      `}</style>
    </div>
  );
}
