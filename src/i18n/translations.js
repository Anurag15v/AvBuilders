const translations = {
  en: {
    // Navbar
    nav: {
      home: 'Home',
      about: 'About',
      projects: 'Projects',
      services: 'Services',
      testimonials: 'Testimonials',
      contact: 'Contact',
      enquireNow: 'Enquire Now',
    },

    // Hero
    hero: {
      slides: [
        {
          subtitle: 'Premium Residences',
          title: 'Where Luxury\nMeets Living',
          desc: 'Discover exquisite apartments designed for those who appreciate the finer things in life.',
        },
        {
          subtitle: 'Exclusive Villas',
          title: 'Your Dream Home\nAwaits',
          desc: 'Bespoke villa communities crafted with unparalleled attention to detail and luxury.',
        },
        {
          subtitle: 'Commercial Spaces',
          title: 'Building the Future\nof Business',
          desc: "State-of-the-art commercial developments powering India's growth story.",
        },
      ],
      exploreProjects: 'Explore Projects',
      learnMore: 'Learn More',
      scroll: 'Scroll',
    },

    // About
    about: {
      subheading: 'About AV Builders',
      heading1: 'Building Dreams,',
      heading2: 'Delivering Excellence',
      para1:
        "AV Builders is one of India's most trusted and respected names in Real Estate. Synonymous with innovation and luxurious living, we have been helping build the face of Modern Urban India since our inception.",
      para2:
        'With a legacy spanning over two decades, we consistently introduce state-of-the-art transformative real estate concepts, technologies, and innovations across residential, commercial, hospitality, and retail segments.',
      tags: ['Residential', 'Commercial', 'Hospitality', 'Retail'],
      viewProjects: 'View Our Projects',
      stats: [
        { suffix: '+', label: 'Years of Excellence' },
        { suffix: '+', label: 'Projects Completed' },
        { suffix: 'M+', label: 'Sq. Ft. Delivered' },
        { suffix: 'M+', label: 'Sq. Ft. Underway' },
      ],
      yearsOf: 'Years of',
      excellence: 'Excellence',
    },

    // Projects
    projects: {
      subheading: 'Our Portfolio',
      heading1: 'Featured ',
      heading2: 'Projects',
      categories: ['All', 'Residential', 'Commercial', 'Villas', 'Mixed Use'],
      items: [
        {
          name: 'AV Grand Residency',
          location: 'Whitefield, Bangalore',
          type: 'Apartment',
          bedrooms: '2, 3 & 4 BHK',
          area: '24 Acres',
          units: '2000 Units',
          price: '1.20 Cr Onwards',
          status: 'Under Construction',
        },
        {
          name: 'AV Serenity Villas',
          location: 'Sarjapur Road, Bangalore',
          type: 'Villa',
          bedrooms: '4 & 5 BHK',
          area: '35 Acres',
          units: '120 Villas',
          price: '3.50 Cr Onwards',
          status: 'New Launch',
        },
        {
          name: 'AV Business Park',
          location: 'Outer Ring Road, Bangalore',
          type: 'Office Space',
          bedrooms: 'Grade A',
          area: '12 Acres',
          units: '1.5M Sq.Ft.',
          price: 'Price on Request',
          status: 'Ready To Move In',
        },
        {
          name: 'AV Heights',
          location: 'Bannerghatta Road, Bangalore',
          type: 'Apartment',
          bedrooms: '3 & 4 BHK',
          area: '10 Acres',
          units: '1800 Units',
          price: '2.40 Cr Onwards',
          status: 'Under Construction',
        },
        {
          name: 'AV Meadows',
          location: 'Electronic City, Bangalore',
          type: 'Townhouse',
          bedrooms: '3 & 4 BHK',
          area: '20 Acres',
          units: '250 Units',
          price: '1.80 Cr Onwards',
          status: 'New Launch',
        },
        {
          name: 'AV Lakeside',
          location: 'Hebbal, Bangalore',
          type: 'Apartment',
          bedrooms: '2, 3 & 4 BHK',
          area: '15 Acres',
          units: '1200 Units',
          price: '1.70 Cr Onwards',
          status: 'Under Construction',
        },
      ],
      startingFrom: 'Starting from',
      viewDetails: 'View Details',
    },

    // Services
    services: {
      subheading: 'What We Offer',
      heading1: 'Our ',
      heading2: 'Services',
      items: [
        {
          title: 'Residential',
          desc: 'Premium apartments, villas, and plotted developments designed for modern families seeking luxury and comfort.',
          count: '80+ Projects',
        },
        {
          title: 'Commercial',
          desc: 'World-class office spaces, IT parks, and business centers built with cutting-edge technology and sustainable design.',
          count: '30+ Projects',
        },
        {
          title: 'Hospitality',
          desc: 'Luxury hotels, resorts, and serviced residences offering world-class hospitality experiences.',
          count: '15+ Projects',
        },
        {
          title: 'Retail',
          desc: 'Premium shopping malls and retail destinations that redefine the shopping experience.',
          count: '10+ Projects',
        },
        {
          title: 'Township',
          desc: 'Integrated townships that offer a self-sustaining ecosystem with all modern amenities.',
          count: '5+ Projects',
        },
        {
          title: 'Property Management',
          desc: 'End-to-end property management services ensuring your investment delivers maximum returns.',
          count: '200+ Properties',
        },
      ],
    },

    // Testimonials
    testimonials: {
      subheading: 'Testimonials',
      heading1: 'What Our ',
      heading2: 'Customers Say',
      items: [
        {
          name: 'Rajesh Kumar',
          role: 'Homeowner, AV Grand Residency',
          text: 'Moving into AV Grand Residency was one of the best decisions we have made. The quality of construction, attention to detail, and the luxurious amenities have exceeded our expectations. AV Builders truly delivers on their promise of excellence.',
        },
        {
          name: 'Priya Sharma',
          role: 'Investor, AV Business Park',
          text: 'As an investor, I have worked with multiple developers, but AV Builders stands out for their transparency, timely delivery, and exceptional build quality. The returns on my investment in AV Business Park have been remarkable.',
        },
        {
          name: 'Anil Reddy',
          role: 'Homeowner, AV Serenity Villas',
          text: 'The villa community at AV Serenity is nothing short of a paradise. From the lush landscaping to the world-class clubhouse, every detail has been thoughtfully designed. Living here feels like being on a permanent vacation.',
        },
        {
          name: 'Meera Patel',
          role: 'Homeowner, AV Lakeside',
          text: 'What sets AV Builders apart is their after-sales service. Even after two years of living at AV Lakeside, their maintenance team is responsive and efficient. The lakeside views from our apartment are absolutely breathtaking.',
        },
      ],
    },

    // Contact
    contact: {
      subheading: 'Get In Touch',
      heading1: 'Contact ',
      heading2: 'Us',
      office: 'Corporate Office',
      address: 'AV Builders Tower, 42 MG Road,\nBangalore, Karnataka 560001,\nIndia',
      callUs: 'Call Us',
      emailUs: 'Email Us',
      workingHours: 'Working Hours',
      hours: 'Mon - Sat: 9AM - 7PM',
      followUs: 'Follow Us',
      formTitle: 'Schedule a Site Visit',
      formDesc: 'Fill in your details and our team will get back to you within 24 hours.',
      fullName: 'Full Name',
      namePlaceholder: 'John Doe',
      phone: 'Phone Number',
      phonePlaceholder: '+91 98765 43210',
      email: 'Email Address',
      emailPlaceholder: 'john@example.com',
      interestedIn: 'Interested In',
      selectProject: 'Select a project',
      message: 'Message',
      messagePlaceholder: 'Tell us about your requirements...',
      sendEnquiry: 'Send Enquiry',
      thankYou: "Thank You! We'll Contact You Soon",
      other: 'Other',
    },

    // Footer
    footer: {
      description:
        "One of India's most trusted real estate developers, delivering excellence in residential, commercial, and hospitality projects for over 25 years.",
      quickLinks: 'Quick Links',
      projects: 'Projects',
      services: 'Services',
      copyright: 'AV Builders. All rights reserved.',
      privacy: 'Privacy Policy',
      terms: 'Terms of Service',
      sitemap: 'Sitemap',
      home: 'Home',
      aboutUs: 'About Us',
      contact: 'Contact',
    },
  },

  hi: {
    // Navbar
    nav: {
      home: 'होम',
      about: 'हमारे बारे में',
      projects: 'प्रोजेक्ट्स',
      services: 'सेवाएं',
      testimonials: 'प्रशंसापत्र',
      contact: 'संपर्क',
      enquireNow: 'पूछताछ करें',
    },

    // Hero
    hero: {
      slides: [
        {
          subtitle: 'प्रीमियम आवास',
          title: 'जहां विलासिता\nजीवन से मिलती है',
          desc: 'उन लोगों के लिए डिज़ाइन किए गए उत्कृष्ट अपार्टमेंट जो जीवन की बेहतरीन चीज़ों की सराहना करते हैं।',
        },
        {
          subtitle: 'एक्सक्लूसिव विला',
          title: 'आपका सपनों का घर\nइंतज़ार कर रहा है',
          desc: 'बेजोड़ ध्यान और विलासिता के साथ तैयार किए गए विशेष विला समुदाय।',
        },
        {
          subtitle: 'वाणिज्यिक स्थान',
          title: 'व्यापार का भविष्य\nनिर्माण',
          desc: 'भारत की विकास कहानी को शक्ति देने वाले अत्याधुनिक वाणिज्यिक विकास।',
        },
      ],
      exploreProjects: 'प्रोजेक्ट्स देखें',
      learnMore: 'और जानें',
      scroll: 'स्क्रॉल',
    },

    // About
    about: {
      subheading: 'AV बिल्डर्स के बारे में',
      heading1: 'सपनों का निर्माण,',
      heading2: 'उत्कृष्टता की डिलीवरी',
      para1:
        'AV बिल्डर्स भारत में रियल एस्टेट के सबसे विश्वसनीय और सम्मानित नामों में से एक है। नवाचार और शानदार जीवन शैली का पर्याय, हम अपनी स्थापना के बाद से आधुनिक शहरी भारत के चेहरे को बनाने में मदद कर रहे हैं।',
      para2:
        'दो दशकों से अधिक की विरासत के साथ, हम लगातार आवासीय, वाणिज्यिक, आतिथ्य और खुदरा क्षेत्रों में अत्याधुनिक परिवर्तनकारी रियल एस्टेट अवधारणाओं, प्रौद्योगिकियों और नवाचारों को पेश करते हैं।',
      tags: ['आवासीय', 'वाणिज्यिक', 'आतिथ्य', 'खुदरा'],
      viewProjects: 'हमारे प्रोजेक्ट्स देखें',
      stats: [
        { suffix: '+', label: 'वर्षों की उत्कृष्टता' },
        { suffix: '+', label: 'पूर्ण प्रोजेक्ट्स' },
        { suffix: 'M+', label: 'वर्ग फुट डिलीवर' },
        { suffix: 'M+', label: 'वर्ग फुट प्रगति में' },
      ],
      yearsOf: 'वर्षों की',
      excellence: 'उत्कृष्टता',
    },

    // Projects
    projects: {
      subheading: 'हमारा पोर्टफोलियो',
      heading1: 'विशेष ',
      heading2: 'प्रोजेक्ट्स',
      categories: ['सभी', 'आवासीय', 'वाणिज्यिक', 'विला', 'मिश्रित उपयोग'],
      items: [
        {
          name: 'AV ग्रैंड रेसीडेंसी',
          location: 'व्हाइटफील्ड, बैंगलोर',
          type: 'अपार्टमेंट',
          bedrooms: '2, 3 और 4 BHK',
          area: '24 एकड़',
          units: '2000 यूनिट',
          price: '₹1.20 करोड़ से',
          status: 'निर्माणाधीन',
        },
        {
          name: 'AV सेरेनिटी विला',
          location: 'सरजापुर रोड, बैंगलोर',
          type: 'विला',
          bedrooms: '4 और 5 BHK',
          area: '35 एकड़',
          units: '120 विला',
          price: '₹3.50 करोड़ से',
          status: 'नई लॉन्च',
        },
        {
          name: 'AV बिज़नेस पार्क',
          location: 'आउटर रिंग रोड, बैंगलोर',
          type: 'ऑफिस स्पेस',
          bedrooms: 'ग्रेड A',
          area: '12 एकड़',
          units: '1.5M वर्ग फुट',
          price: 'अनुरोध पर मूल्य',
          status: 'रेडी टू मूव इन',
        },
        {
          name: 'AV हाइट्स',
          location: 'बन्नेरघट्टा रोड, बैंगलोर',
          type: 'अपार्टमेंट',
          bedrooms: '3 और 4 BHK',
          area: '10 एकड़',
          units: '1800 यूनिट',
          price: '₹2.40 करोड़ से',
          status: 'निर्माणाधीन',
        },
        {
          name: 'AV मीडोज़',
          location: 'इलेक्ट्रॉनिक सिटी, बैंगलोर',
          type: 'टाउनहाउस',
          bedrooms: '3 और 4 BHK',
          area: '20 एकड़',
          units: '250 यूनिट',
          price: '₹1.80 करोड़ से',
          status: 'नई लॉन्च',
        },
        {
          name: 'AV लेकसाइड',
          location: 'हेब्बल, बैंगलोर',
          type: 'अपार्टमेंट',
          bedrooms: '2, 3 और 4 BHK',
          area: '15 एकड़',
          units: '1200 यूनिट',
          price: '₹1.70 करोड़ से',
          status: 'निर्माणाधीन',
        },
      ],
      startingFrom: 'शुरुआती मूल्य',
      viewDetails: 'विवरण देखें',
    },

    // Services
    services: {
      subheading: 'हम क्या प्रदान करते हैं',
      heading1: 'हमारी ',
      heading2: 'सेवाएं',
      items: [
        {
          title: 'आवासीय',
          desc: 'विलासिता और आराम चाहने वाले आधुनिक परिवारों के लिए डिज़ाइन किए गए प्रीमियम अपार्टमेंट, विला और प्लॉटेड डेवलपमेंट।',
          count: '80+ प्रोजेक्ट्स',
        },
        {
          title: 'वाणिज्यिक',
          desc: 'अत्याधुनिक तकनीक और टिकाऊ डिज़ाइन के साथ निर्मित विश्व स्तरीय ऑफिस स्पेस, IT पार्क और बिज़नेस सेंटर।',
          count: '30+ प्रोजेक्ट्स',
        },
        {
          title: 'आतिथ्य',
          desc: 'विश्व स्तरीय आतिथ्य अनुभव प्रदान करने वाले लक्जरी होटल, रिसॉर्ट और सर्विस्ड रेसिडेंस।',
          count: '15+ प्रोजेक्ट्स',
        },
        {
          title: 'खुदरा',
          desc: 'प्रीमियम शॉपिंग मॉल और खुदरा गंतव्य जो शॉपिंग अनुभव को फिर से परिभाषित करते हैं।',
          count: '10+ प्रोजेक्ट्स',
        },
        {
          title: 'टाउनशिप',
          desc: 'सभी आधुनिक सुविधाओं के साथ एक आत्मनिर्भर पारिस्थितिकी तंत्र प्रदान करने वाली एकीकृत टाउनशिप।',
          count: '5+ प्रोजेक्ट्स',
        },
        {
          title: 'संपत्ति प्रबंधन',
          desc: 'आपके निवेश को अधिकतम रिटर्न सुनिश्चित करने वाली एंड-टू-एंड संपत्ति प्रबंधन सेवाएं।',
          count: '200+ संपत्तियां',
        },
      ],
    },

    // Testimonials
    testimonials: {
      subheading: 'प्रशंसापत्र',
      heading1: 'हमारे ',
      heading2: 'ग्राहक क्या कहते हैं',
      items: [
        {
          name: 'राजेश कुमार',
          role: 'गृहस्वामी, AV ग्रैंड रेसीडेंसी',
          text: 'AV ग्रैंड रेसीडेंसी में जाना हमारे सबसे अच्छे फैसलों में से एक था। निर्माण की गुणवत्ता, विस्तार पर ध्यान और शानदार सुविधाओं ने हमारी उम्मीदों से बढ़कर प्रदर्शन किया है। AV बिल्डर्स वास्तव में उत्कृष्टता का वादा पूरा करता है।',
        },
        {
          name: 'प्रिया शर्मा',
          role: 'निवेशक, AV बिज़नेस पार्क',
          text: 'एक निवेशक के रूप में, मैंने कई डेवलपर्स के साथ काम किया है, लेकिन AV बिल्डर्स अपनी पारदर्शिता, समय पर डिलीवरी और असाधारण निर्माण गुणवत्ता के लिए अलग है। AV बिज़नेस पार्क में मेरे निवेश पर रिटर्न उल्लेखनीय रहा है।',
        },
        {
          name: 'अनिल रेड्डी',
          role: 'गृहस्वामी, AV सेरेनिटी विला',
          text: 'AV सेरेनिटी का विला समुदाय एक स्वर्ग से कम नहीं है। हरी-भरी लैंडस्केपिंग से लेकर विश्व स्तरीय क्लबहाउस तक, हर विवरण को सोच-समझकर डिज़ाइन किया गया है। यहां रहना एक स्थायी छुट्टी पर होने जैसा लगता है।',
        },
        {
          name: 'मीरा पटेल',
          role: 'गृहस्वामी, AV लेकसाइड',
          text: 'AV बिल्डर्स को जो अलग करता है वह उनकी बिक्री के बाद की सेवा है। AV लेकसाइड में दो साल रहने के बाद भी, उनकी रखरखाव टीम उत्तरदायी और कुशल है। हमारे अपार्टमेंट से झील के दृश्य बिल्कुल लुभावने हैं।',
        },
      ],
    },

    // Contact
    contact: {
      subheading: 'संपर्क करें',
      heading1: 'हमसे ',
      heading2: 'संपर्क करें',
      office: 'कॉर्पोरेट कार्यालय',
      address: 'AV बिल्डर्स टॉवर, 42 MG रोड,\nबैंगलोर, कर्नाटक 560001,\nभारत',
      callUs: 'कॉल करें',
      emailUs: 'ईमेल करें',
      workingHours: 'कार्य समय',
      hours: 'सोम - शनि: सुबह 9 - शाम 7',
      followUs: 'हमें फॉलो करें',
      formTitle: 'साइट विज़िट शेड्यूल करें',
      formDesc: 'अपना विवरण भरें और हमारी टीम 24 घंटे के भीतर आपसे संपर्क करेगी।',
      fullName: 'पूरा नाम',
      namePlaceholder: 'आपका नाम',
      phone: 'फोन नंबर',
      phonePlaceholder: '+91 98765 43210',
      email: 'ईमेल पता',
      emailPlaceholder: 'aapka@email.com',
      interestedIn: 'रुचि है',
      selectProject: 'प्रोजेक्ट चुनें',
      message: 'संदेश',
      messagePlaceholder: 'अपनी आवश्यकताओं के बारे में बताएं...',
      sendEnquiry: 'पूछताछ भेजें',
      thankYou: 'धन्यवाद! हम जल्द ही आपसे संपर्क करेंगे',
      other: 'अन्य',
    },

    // Footer
    footer: {
      description:
        'भारत के सबसे विश्वसनीय रियल एस्टेट डेवलपर्स में से एक, 25 से अधिक वर्षों से आवासीय, वाणिज्यिक और आतिथ्य प्रोजेक्ट्स में उत्कृष्टता प्रदान कर रहे हैं।',
      quickLinks: 'त्वरित लिंक',
      projects: 'प्रोजेक्ट्स',
      services: 'सेवाएं',
      copyright: 'AV बिल्डर्स। सर्वाधिकार सुरक्षित।',
      privacy: 'गोपनीयता नीति',
      terms: 'सेवा की शर्तें',
      sitemap: 'साइटमैप',
      home: 'होम',
      aboutUs: 'हमारे बारे में',
      contact: 'संपर्क',
    },
  },
};

export default translations;
