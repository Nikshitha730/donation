import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      appName: 'Blood & Organ Donation',
      nav: {
        home: 'Home',
        donor: 'Donor',
        receiver: 'Receiver',
        admin: 'Admin',
      },
      
      home_extras: {
        aboutBullets: [
          'Safe data handling and verification',
          'Multi-language support',
          'Real-time admin notifications'
        ],
        statsLabels: ['Lives per donor','Secure & Private','Always available','Languages']
      },
      forms: {
        fullName: 'Full Name',
        phone: 'Phone',
        email: 'Email',
        bloodGroup: 'Blood Group',
        organs: 'Organs',
        organsOptions: {
          heart: 'Heart',
          kidney: 'Kidney',
          liver: 'Liver',
          eyes: 'Eyes',
        },
        city: 'City',
        state: 'State',
        district: 'District',
        nomineeName: 'Nominee Name',
        nomineePhone: 'Nominee Phone',
        nomineeRelation: 'Nominee Relation',
        hospitalName: 'Hospital Name',
        message: 'Message',
        confirmAgreement: 'I confirm my family/nominee has been informed of my donation wish.',
        submit: 'Submit',
        required: 'Please complete the required fields',
      },
      admin: {
        loginTitle: 'Admin Login',
        email: 'Email',
        password: 'Password',
        login: 'Login',
        logout: 'Logout',
        dashboard: 'Dashboard',
        donors: 'Donors',
        receivers: 'Receivers',
        filters: 'Filters',
        reset: 'Reset',
        sendTestEmail: 'Send test email',
        name: 'Name',
        phone: 'Phone',
        blood: 'Blood',
        organs: 'Organs',
        needs: 'Needs',
        location: 'Location',
        noRecords: 'No records',
        edit: 'Edit',
        delete: 'Delete',
        save: 'Save',
        totalDonors: 'Total Donors',
        totalReceivers: 'Total Receivers',
        newRequests: 'New Requests',
        all: 'All'
      },
      donor: {
        heroTitle: 'Become a Hero — Donate Blood or Organs Today! ❤️🩸'
      },
      receiver: {
        heroTitle: 'Find a Life-Saving Donor Near You 💓🏥',
        heroTagline: 'Hope. Help. Healing.'
      },
      home: {
        title: 'Give Life. Donate Blood and Organs.',
        about: 'Join a compassionate community saving lives through blood and organ donation. Register as a donor or find support as a receiver.',
        donorBtn: 'Register as Donor',
        receiverBtn: 'Register as Receiver',
        heroPill: 'Give Life ❤️ Donate Blood and Organs 🩸',
        aboutTitle: 'About the Cause',
        howTitle: 'How it works',
        howSteps: [
          'Choose Donor or Receiver and complete the form',
          'We securely store your details in Firestore',
          'Admin is notified instantly via Email',
        ],
        whyDonateTitle: 'Why donate?',
        whyDonatePoints: [
          'One donor can save up to 8 lives',
          'Create impact in your local community',
          'Fast and secure registrations',
        ],
        testimonialsTitle: 'What donors and families say',
        contactTitle: 'Contact Us',
        contactSubtitle: 'Have questions or need help? Send us a message and we will get back to you.',
        testimonialRoles: { donor: 'Donor', receiverFamily: 'Receiver family', volunteer: 'Volunteer' }
      }
    }
  },
  hi: {
    translation: {
      appName: 'रक्त और अंग दान',
      nav: { home: 'होम', donor: 'डोनर', receiver: 'रिसीवर', admin: 'एडमिन' },
      
      home_extras: {
        aboutBullets: [
          'सुरक्षित डेटा प्रबंधन और सत्यापन',
          'बहुभाषी सहायता',
          'रीयल-टाइम एडमिन सूचनाएं'
        ],
        statsLabels: ['एक डोनर से जीवन','सुरक्षित और निजी','हमेशा उपलब्ध','भाषाएँ']
      },
      forms: {
        fullName: 'पूरा नाम',
        phone: 'फोन',
        email: 'ईमेल',
        bloodGroup: 'ब्लड ग्रुप',
        organs: 'अंग',
        organsOptions: { heart: 'हृदय', kidney: 'किडनी', liver: 'लीवर', eyes: 'आंखें' },
        city: 'शहर',
        state: 'राज्य',
        district: 'जिला',
        nomineeName: 'नामांकित व्यक्ति का नाम',
        nomineePhone: 'नामांकित व्यक्ति का फोन',
        nomineeRelation: 'नामांकित व्यक्ति का संबंध',
        hospitalName: 'अस्पताल का नाम',
        message: 'संदेश',
        confirmAgreement: 'मैं पुष्टि करता/करती हूं कि मेरे परिवार/नामांकित व्यक्ति को मेरी दान इच्छा के बारे में सूचित किया गया है।',
        submit: 'सबमिट',
        required: 'कृपया आवश्यक फ़ील्ड भरें',
      },
      admin: {
        loginTitle: 'प्रशासन लॉगिन',
        email: 'ईमेल',
        password: 'पासवर्ड',
        login: 'लॉगिन',
        logout: 'लॉगआउट',
        dashboard: 'डैशबोर्ड',
        donors: 'डोनर',
        receivers: 'रिसीवर',
        filters: 'फ़िल्टर',
        reset: 'रीसेट',
        sendTestEmail: 'टेस्ट ईमेल भेजें',
        name: 'नाम',
        phone: 'फ़ोन',
        blood: 'ब्लड',
        organs: 'अंग',
        needs: 'ज़रूरतें',
        location: 'स्थान',
        noRecords: 'कोई रिकॉर्ड नहीं',
        edit: 'संपादित करें',
        delete: 'हटाएँ',
        save: 'सहेजें',
        totalDonors: 'कुल डोनर',
        totalReceivers: 'कुल रिसीवर',
        newRequests: 'नए अनुरोध',
        all: 'सभी'
      },
      donor: {
        heroTitle: 'हीरो बनें — आज ही रक्त या अंग दान करें! ❤️🩸'
      },
      receiver: {
        heroTitle: 'अपने आसपास जीवनरक्षक डोनर खोजें 💓🏥',
        heroTagline: 'आशा. मदद. उपचार.'
      },
      home: {
        title: 'जीवन दें। रक्त और अंग दान करें।',
        about: 'रक्त और अंग दान के माध्यम से जीवन बचाने वाले एक करुणामय समुदाय में शामिल हों। डोनर के रूप में रजिस्टर करें या रिसीवर के रूप में सहायता प्राप्त करें।',
        donorBtn: 'डोनर रजिस्टर करें',
        receiverBtn: 'रिसीवर रजिस्टर करें',
        heroPill: 'जीवन दें ❤️ रक्त और अंग दान करें 🩸',
        aboutTitle: 'हमारे बारे में',
        howTitle: 'यह कैसे काम करता है',
        howSteps: [
          'डोनर या रिसीवर चुनें और फॉर्म भरें',
          'हम आपके विवरण को सुरक्षित रूप से Firestore में सहेजते हैं',
          'एडमिन को तुरंत ईमेल द्वारा सूचित किया जाता है',
        ],
        whyDonateTitle: 'क्यों दान करें?',
        whyDonatePoints: [
          'एक डोनर 8 जीवन बचा सकता है',
          'अपने समुदाय में प्रभाव डालें',
          'तेज़ और सुरक्षित रजिस्ट्रेशन',
        ],
        testimonialsTitle: 'डोनरों और परिवारों की बातें',
        contactTitle: 'संपर्क करें',
        contactSubtitle: 'कोई प्रश्न है या मदद चाहिए? हमें संदेश भेजें, हम आपसे संपर्क करेंगे।',
        testimonialRoles: { donor: 'डोनर', receiverFamily: 'रिसीवर परिवार', volunteer: 'स्वयंसेवक' }
      }
    }
  },
  kn: {
    translation: {
      appName: 'ರಕ್ತ ಮತ್ತು ಅಂಗ ದಾನ',
      nav: { home: 'ಮನೆ', donor: 'ದಾನಿ', receiver: 'ಸ್ವೀಕರಿಸುವವರು', admin: 'ನಿರ್ವಾಹಕ' },
      
      home_extras: {
        aboutBullets: [
          'ಸುರಕ್ಷಿತ ಡೇಟಾ ನಿರ್ವಹಣೆ ಮತ್ತು ಪರಿಶೀಲನೆ',
          'ಬಹುಭಾಷಾ ಬೆಂಬಲ',
          'ರಿಯಲ್-ಟೈಮ್ ಅಡ್ಮಿನ್ ಅಧಿಸೂಚನೆಗಳು'
        ],
        statsLabels: ['ದಾನಿಯೊಬ್ಬರಿಂದ ಜೀವಗಳು','ಸುರಕ್ಷಿತ ಮತ್ತು ಖಾಸಗಿ','ಯಾವಾಗಲೂ ಲಭ್ಯ','ಭಾಷೆಗಳು']
      },
      forms: {
        fullName: 'ಪೂರ್ಣ ಹೆಸರು',
        phone: 'ಫೋನ್',
        email: 'ಇಮೇಲ್',
        bloodGroup: 'ರಕ್ತ ಗುಂಪು',
        organs: 'ಅವಯವಗಳು',
        organsOptions: { heart: 'ಹೃದಯ', kidney: 'ಮೂತ್ರಪಿಂಡ', liver: 'ಯಕೃತ್ತು', eyes: 'ಕಣ್ಣುಗಳು' },
        city: 'ನಗರ',
        state: 'ರಾಜ್ಯ',
        district: 'ಜಿಲ್ಲೆ',
        nomineeName: 'ನಾಮನಿರ್ದೇಶಿತರ ಹೆಸರು',
        nomineePhone: 'ನಾಮನಿರ್ದೇಶಿತರ ಫೋನ್',
        nomineeRelation: 'ನಾಮನಿರ್ದೇಶಿತರ ಸಂಬಂಧ',
        hospitalName: 'ಆಸ್ಪತ್ರೆಯ ಹೆಸರು',
        message: 'ಸಂದೇಶ',
        confirmAgreement: 'ನನ್ನ ಕುಟುಂಬ/ನಾಮನಿರ್ದೇಶಿತರಿಗೆ ನನ್ನ ದಾನ ನಿರ್ಧಾರದ ಬಗ್ಗೆ ತಿಳಿಸಲಾಗಿದೆ ಎಂದು ದೃಢಪಡಿಸುತ್ತೇನೆ.',
        submit: 'ಸಲ್ಲಿಸಿ',
        required: 'ಅಗತ್ಯ ಕ್ಷೇತ್ರಗಳನ್ನು ಪೂರ್ಣಗೊಳಿಸಿ',
      },
      admin: {
        loginTitle: 'ನಿರ್ವಹಣೆ ಲಾಗಿನ್',
        email: 'ಇಮೇಲ್',
        password: 'ಪಾಸ್ವರ್ಡ್',
        login: 'ಲಾಗಿನ್',
        logout: 'ಲಾಗ್ಔಟ್',
        dashboard: 'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
        donors: 'ದಾನಿಗಳು',
        receivers: 'ಸ್ವೀಕರಿಸುವವರು',
        filters: 'ಫಿಲ್ಟರ್‌ಗಳು',
        reset: 'ಮರುಹೊಂದಿಸಿ',
        sendTestEmail: 'ಟೆಸ್ಟ್ ಇಮೇಲ್ ಕಳುಹಿಸಿ',
        name: 'ಹೆಸರು',
        phone: 'ಫೋನ್',
        blood: 'ರಕ್ತ',
        organs: 'ಅವಯವಗಳು',
        needs: 'ಅವಶ್ಯಕತೆ',
        location: 'ಸ್ಥಳ',
        noRecords: 'ರೆಕಾರ್ಡ್ ಇಲ್ಲ',
        edit: 'ಸಂಪಾದನೆ',
        delete: 'ಅಳಿಸು',
        save: 'ಉಳಿಸು',
        totalDonors: 'ಒಟ್ಟು ದಾನಿಗಳು',
        totalReceivers: 'ಒಟ್ಟು ಸ್ವೀಕರಿಸುವವರು',
        newRequests: 'ಹೊಸ ವಿನಂತಿಗಳು',
        all: 'ಎಲ್ಲ'
      },
      donor: {
        heroTitle: 'ನಾಯಕನಾಗಿರಿ — ಇಂದೇ ರಕ್ತ ಅಥವಾ ಅಂಗ ದಾನ ಮಾಡಿ! ❤️🩸'
      },
      receiver: {
        heroTitle: 'ನಿಮ್ಮ ಬಳಿಯ ಜೀವ ರಕ್ಷಕ ದಾನಿಯನ್ನು ಹುಡುಕಿ 💓🏥',
        heroTagline: 'ಭರವಸೆ. ಸಹಾಯ. ಚಿಕಿತ್ಸೆ.'
      },
      home: {
        title: 'ಜೀವನ ನೀಡಿ. ರಕ್ತ ಮತ್ತು ಅಂಗ ದಾನ ಮಾಡಿ.',
        about: 'ರಕ್ತ ಮತ್ತು ಅಂಗ ದಾನದ ಮೂಲಕ ಜೀವಗಳನ್ನು ಉಳಿಸುವ ಕರುಣೆಯ ಸಮುದಾಯಕ್ಕೆ ಸೇರಿ. ದಾನಿಯಾಗಿ ನೋಂದಾಯಿಸಿ ಅಥವಾ ಸ್ವೀಕರಿಸುವವರಾಗಿ ಸಹಾಯವನ್ನು ಪಡೆಯಿರಿ.',
        donorBtn: 'ದಾನಿಯಾಗಿ ನೋಂದಾಯಿಸಿ',
        receiverBtn: 'ಸ್ವೀಕರಿಸುವವರಾಗಿ ನೋಂದಾಯಿಸಿ',
        heroPill: 'ಜೀವನ ನೀಡಿ ❤️ ರಕ್ತ ಮತ್ತು ಅಂಗ ದಾನ ಮಾಡಿ 🩸',
        aboutTitle: 'ನಮ್ಮ ಬಗ್ಗೆ',
        howTitle: 'ಇದು ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ',
        howSteps: [
          'ದಾನಿ ಅಥವಾ ಸ್ವೀಕರಿಸುವವರನ್ನು ಆಯ್ಕೆ ಮಾಡಿ ಮತ್ತು ಫಾರ್ಮ್ ಪೂರ್ಣಗೊಳಿಸಿ',
          'ನಾವು ನಿಮ್ಮ ವಿವರಗಳನ್ನು ಸುರಕ್ಷಿತವಾಗಿ Firestore ನಲ್ಲಿ ಸಂಗ್ರಹಿಸುತ್ತೇವೆ',
          'ಅಡ್ಮಿನ್‌ಗೆ ತಕ್ಷಣವೇ ಇಮೇಲ್ ಮೂಲಕ ಅಧಿಸೂಚನೆ ಬರುತ್ತದೆ',
        ],
        whyDonateTitle: 'ಏಕೆ ದಾನ ಮಾಡಬೇಕು?',
        whyDonatePoints: [
          'ಒಬ್ಬ ದಾನಿ 8 ಜೀವಗಳನ್ನು ಉಳಿಸಬಹುದು',
          'ನಿಮ್ಮ ಸಮುದಾಯದಲ್ಲಿ ಪ್ರಭಾವ',
          'ವೇಗವಾದ ಮತ್ತು ಸುರಕ್ಷಿತ ನೋಂದಣಿ',
        ],
        testimonialsTitle: 'ದಾನಿಗಳು ಮತ್ತು ಕುಟುಂಬಗಳ ಮಾತುಗಳು',
        contactTitle: 'ಸಂಪರ್ಕಿಸಿ',
        contactSubtitle: 'ಪ್ರಶ್ನೆಗಳಿವೆಯಾ? ನಮಗೆ ಸಂದೇಶ ಕಳುಹಿಸಿ, ನಾವು ಸಂಪರ್ಕಿಸುತ್ತೇವೆ.',
        testimonialRoles: { donor: 'ದಾನಿ', receiverFamily: 'ಸ್ವೀಕರಿಸುವವರ ಕುಟುಂಬ', volunteer: 'ಸ್ವಯಂಸೇವಕ' }
      }
    }
  },
  ml: {
    translation: {
      appName: 'രക്തവും അവയവ ദാനവും',
      nav: { home: 'ഹോം', donor: 'ദാനി', receiver: 'സ്വീകാരകൻ', admin: 'അഡ്മിൻ' },
      
      home_extras: {
        aboutBullets: [
          'സുരക്ഷിതമായ ഡാറ്റ കൈകാര്യം ചെയ്യലും പരിശോധനയും',
          'ബഹുഭാഷാ പിന്തുണ',
          'റിയൽ-ടൈം അഡ്മിൻ അറിയിപ്പുകൾ'
        ],
        statsLabels: ['ഒരു ദാനിയിൽ നിന്ന് ജീവൻ','സുരക്ഷിതവും സ്വകാര്യവും','എപ്പോഴും ലഭ്യം','ഭാഷകൾ']
      },
      forms: {
        fullName: 'പൂർണ്ണ നാമം',
        phone: 'ഫോൺ',
        email: 'ഇമെയിൽ',
        bloodGroup: 'ബ്ലഡ് ഗ്രൂപ്പ്',
        organs: 'അവയവങ്ങൾ',
        organsOptions: { heart: 'ഹൃദയം', kidney: 'വൃക്ക', liver: 'കല്ലിളം', eyes: 'കണ്ണുകൾ' },
        city: 'നഗരം',
        state: 'സംസ്ഥാനം',
        district: 'ജില്ല',
        nomineeName: 'നോമിനിയുടെ പേര്',
        nomineePhone: 'നോമിനിയുടെ ഫോൺ',
        nomineeRelation: 'നോമിനിയുമായി ബന്ധം',
        hospitalName: 'ആശുപത്രിയുടെ പേര്',
        message: 'സന്ദേശം',
        confirmAgreement: 'എന്റെ ദാനമനസ്സിനെക്കുറിച്ച് എന്റെ കുടുംബത്തിനോ നോമിനിക്കോ അറിയിച്ചിട്ടുണ്ട് എന്ന് ഞാൻ ഉറപ്പിക്കുന്നു.',
        submit: 'സമർപ്പിക്കുക',
        required: 'ആവശ്യമായ ഫീൽഡുകൾ പൂരിപ്പിക്കുക',
      },
      admin: {
        loginTitle: 'അഡ്മിന്‍ ലോഗിന്‍',
        email: 'ഇമെയിൽ',
        password: 'പാസ്വേഡ്',
        login: 'ലോഗിന്‍',
        logout: 'ലോഗൗട്ട്',
        dashboard: 'ഡാഷ്ബോര്‍ഡ്',
        donors: 'ദാനികള്‍',
        receivers: 'സ്വീകരണക്കാര്‍',
        filters: 'ഫില്‍ട്ടറുകള്‍',
        reset: 'റീസെറ്റ്',
        sendTestEmail: 'ടെസ്റ്റ് ഇമെയിൽ അയയ്ക്കുക',
        name: 'പേര്',
        phone: 'ഫോൺ',
        blood: 'ബ്ലഡ്',
        organs: 'അവയവങ്ങൾ',
        needs: 'ആവശ്യം',
        location: 'സ്ഥലം',
        noRecords: 'റെക്കോർഡില്ല',
        edit: 'എഡിറ്റ്',
        delete: 'ഡിലീറ്റ്',
        save: 'സേവ്',
        totalDonors: 'ആകെ ദാനികള്‍',
        totalReceivers: 'ആകെ സ്വീകരണക്കാര്‍',
        newRequests: 'പുതിയ അഭ്യര്‍ത്ഥനകള്‍',
        all: 'എല്ലാം'
      },
      donor: {
        heroTitle: 'ഒരു ഹീറോ ആകൂ — ഇന്ന് തന്നെ രക്തം അല്ലെങ്കിൽ അവയവം ദാനം ചെയ്യൂ! ❤️🩸'
      },
      receiver: {
        heroTitle: 'നിങ്ങളുടെ അടുത്തുള്ള ഒരു ജീവൻ രക്ഷകനായ ദാതാവിനെ കണ്ടെത്തൂ 💓🏥',
        heroTagline: 'പ്രതീക്ഷ. സഹായം. രോഗശാന്തി.'
      },
      home: {
        title: 'ജീവൻ നല്കൂ. രക്തവും അവയവങ്ങളും ദാനം ചെയ്യൂ.',
        about: 'രക്തവും അവയവ ദാനവും വഴി ജീവൻ രക്ഷിക്കുന്ന സമൂഹത്തിൽ ചേരൂ. ദാനിയായോ സ്വീകരിക്കുന്നവനായോ രജിസ്റ്റർ ചെയ്യൂ.',
        donorBtn: 'ദാനിയായി രജിസ്റ്റർ ചെയ്യുക',
        receiverBtn: 'സ്വീകരിക്കുന്നവനായി രജിസ്റ്റർ ചെയ്യുക',
        heroPill: 'ജീവൻ നല്കൂ ❤️ രക്തവും അവയവങ്ങളും ദാനം ചെയ്യൂ 🩸',
        aboutTitle: 'ഞങ്ങളേക്കുറിച്ച്',
        howTitle: 'ഇത് എങ്ങനെ പ്രവർത്തിക്കുന്നു',
        howSteps: [
          'ദാനിയോ സ്വീകരിക്കുന്നവരോ തിരഞ്ഞെടുക്കുക, ഫോർം പൂരിപ്പിക്കുക',
          'നിങ്ങളുടെ വിവരങ്ങൾ Firestore-ൽ സുരക്ഷിതമായി സൂക്ഷിക്കുന്നു',
          'അഡ്മിന് ഉടൻ ഇമെയിൽ വഴി അറിയിപ്പ് ലഭിക്കും',
        ],
        whyDonateTitle: 'ഏതുകൊണ്ട് ദാനം?',
        whyDonatePoints: [
          'ഒരു ദാനി 8 ജീവിതങ്ങൾ വരെ രക്ഷിക്കും',
          'നിങ്ങളുടെ സമൂഹത്തിൽ സ്വാധീനം',
          'ദ്രുതവും സുരക്ഷിതവുമായ രജിസ്ട്രേഷൻ',
        ],
        testimonialsTitle: 'ദാനികളും കുടുംബങ്ങളും പറയുന്നത്',
        contactTitle: 'ബന്ധപ്പെടുക',
        contactSubtitle: 'ചോദ്യങ്ങളുണ്ടോ? ഞങ്ങളെ സന്ദേശം അയയ്ക്കൂ, ഞങ്ങൾ ബന്ധപ്പെടാം.',
        testimonialRoles: { donor: 'ദാനി', receiverFamily: 'സ്വീകരിക്കുന്നവരുടെ കുടുംബം', volunteer: 'സ്വയംസേവകൻ' }
      }
    }
  }
};

export function setupI18n(defaultLng: 'en' | 'hi' | 'kn' | 'ml' = 'en') {
  if (!i18n.isInitialized) {
    i18n.use(initReactI18next).init({
      resources,
      // Important: use a deterministic language on both server and client during first render
      // We'll switch to the user's saved language after mount in a client effect
      lng: defaultLng,
      fallbackLng: 'en',
      interpolation: { escapeValue: false },
    });
  }
  return i18n;
}

export type SupportedLang = 'en' | 'hi' | 'kn' | 'ml';
