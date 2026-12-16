import React, { useState, useEffect, useMemo } from 'react';
import {
  BookOpen,
  Award,
  CheckCircle2,
  Clock,
  Flame,
  Trophy,
  Lock,
  Unlock,
  Play,
  ChevronRight,
  ChevronLeft,
  Search,
  Bookmark,
  BookmarkCheck,
  Shield,
  Sparkles,
  CreditCard,
  Check,
  X,
  User,
  LogOut,
  FileText,
  AlertCircle,
  Plus,
  Trash2,
  Tag,
  Megaphone,
  Users,
  IndianRupee,
  ArrowRight,
  RotateCcw,
  Flag,
  Download,
  GraduationCap,
  Target,
  Zap
} from 'lucide-react';

const UI_TEXT = {
  en: {
    tagline: 'Study Smart. Practice Hard. Crack SSC GD.',
    dashboard: 'Dashboard',
    courses: 'Courses',
    mockTests: 'Mock Tests',
    pyq: 'PYQ Papers',
    profile: 'Profile',
    admin: 'Admin',
    welcome: 'Welcome back, Cadet',
    totalProgress: 'Overall Study Progress',
    completed: 'Completed',
    pending: 'Pending',
    mockScore: 'Avg Mock Score',
    accuracy: 'Accuracy',
    streak: 'Study Streak',
    days: 'Days',
    fullPackageTitle: 'GD PATHSHAL Complete Selection Pack',
    fullPackageSub: 'All 11 Subjects + CBT Mocks + Shift PYQs + PDF Notes',
    unlockAll: 'Unlock Full Access',
    unlockedAll: 'PRO PASS ACTIVE',
    buySubject: 'Unlock Subject',
    freePreview: 'Free Preview',
    startReading: 'Open Chapter',
    startTest: 'Start CBT Exam',
    searchPlaceholder: 'Search chapters, topics, or subjects...',
    leaderboard: 'All-India Cadet Leaderboard',
    recentTests: 'Recent CBT Results',
    notesTab: 'Detailed Notes',
    factsTab: 'Exam Tonic Facts',
    practiceTab: 'Practice MCQs',
    markComplete: 'Mark Chapter Completed',
    completedBadge: 'Completed',
    downloadNotes: 'Download Notes',
    submitTest: 'Submit Test',
    nextQ: 'Save & Next',
    prevQ: 'Previous',
    markReview: 'Mark for Review',
    clearResp: 'Clear',
    questionPalette: 'Question Palette'
  },
  hi: {
    tagline: 'स्मार्ट पढ़ाई, कड़ी प्रैक्टिस, SSC GD पार।',
    dashboard: 'डैशबोर्ड',
    courses: 'कोर्स और बुक',
    mockTests: 'मॉक टेस्ट',
    pyq: 'पिछले पेपर',
    profile: 'प्रोफाइल',
    admin: 'एडमिन',
    welcome: 'स्वागत है, कैडेट',
    totalProgress: 'कुल अध्ययन प्रगति',
    completed: 'पूर्ण अध्याय',
    pending: 'शेष अध्याय',
    mockScore: 'औसत मॉक स्कोर',
    accuracy: 'सटीकता',
    streak: 'स्टडी स्ट्रीक',
    days: 'दिन',
    fullPackageTitle: 'GD PATHSHAL संपूर्ण सिलेक्शन पैक',
    fullPackageSub: 'सभी 11 विषय + CBT मॉक टेस्ट + शिफ्ट PYQ + नोट्स',
    unlockAll: 'पूरा पैक अनलॉक करें',
    unlockedAll: 'PRO पास सक्रिय',
    buySubject: 'विषय अनलॉक करें',
    freePreview: 'फ्री डेमो',
    startReading: 'अध्याय पढ़ें',
    startTest: 'CBT परीक्षा शुरू करें',
    searchPlaceholder: 'अध्याय, टॉपिक या विषय खोजें...',
    leaderboard: 'ऑल-इंडिया कैडेट लीडरबोर्ड',
    recentTests: 'हाल के टेस्ट परिणाम',
    notesTab: 'विस्तृत नोट्स',
    factsTab: 'परीक्षा उपयोगी तथ्य',
    practiceTab: 'अभ्यास प्रश्न (MCQ)',
    markComplete: 'अध्याय पूर्ण चिह्नित करें',
    completedBadge: 'पूर्ण हुआ',
    downloadNotes: 'नोट्स डाउनलोड करें',
    submitTest: 'टेस्ट सबमिट करें',
    nextQ: 'सेव और अगला',
    prevQ: 'पिछला',
    markReview: 'रिव्यू के लिए मार्क करें',
    clearResp: 'उत्तर हटाएं',
    questionPalette: 'प्रश्न पैलेट'
  },
  hinglish: {
    tagline: 'Study Smart. Practice Hard. Crack SSC GD.',
    dashboard: 'Dashboard',
    courses: 'Courses',
    mockTests: 'Mock Tests',
    pyq: 'PYQ Papers',
    profile: 'Profile',
    admin: 'Admin',
    welcome: 'Swagat hai, Cadet',
    totalProgress: 'Total Study Progress',
    completed: 'Completed',
    pending: 'Pending',
    mockScore: 'Avg Mock Score',
    accuracy: 'Accuracy',
    streak: 'Study Streak',
    days: 'Days',
    fullPackageTitle: 'GD PATHSHAL Complete Selection Pack',
    fullPackageSub: 'Saare 11 Subjects + CBT Mocks + Shift PYQs + Notes',
    unlockAll: 'Full Pack Unlock Karein',
    unlockedAll: 'PRO PASS ACTIVE',
    buySubject: 'Subject Unlock Karein',
    freePreview: 'Free Demo',
    startReading: 'Chapter Padhein',
    startTest: 'CBT Exam Start Karein',
    searchPlaceholder: 'Chapter, topic ya subject search karein...',
    leaderboard: 'All-India Cadet Leaderboard',
    recentTests: 'Recent CBT Results',
    notesTab: 'Detailed Notes',
    factsTab: 'Exam Tonic Facts',
    practiceTab: 'Practice MCQs',
    markComplete: 'Chapter Complete Mark Karein',
    completedBadge: 'Completed',
    downloadNotes: 'Notes Download Karein',
    submitTest: 'Test Submit Karein',
    nextQ: 'Save & Next',
    prevQ: 'Previous',
    markReview: 'Mark for Review',
    clearResp: 'Clear',
    questionPalette: 'Question Palette'
  }
};

const INITIAL_SUBJECTS = [
  {
    id: 'gk',
    code: 'GK',
    price: 100,
    isFreeDemo: true,
    color: 'from-orange-500 to-amber-600',
    title: {
      en: 'General Knowledge (Static GK)',
      hi: 'सामान्य ज्ञान (स्टैटिक GK)',
      hinglish: 'General Knowledge (Static GK)'
    },
    desc: {
      en: 'Folk dances, classical arts, national parks, awards, books & census',
      hi: 'लोक नृत्य, शास्त्रीय कला, राष्ट्रीय उद्यान, पुरस्कार और जनगणना',
      hinglish: 'Lok nritya, classical arts, national parks, awards aur census'
    },
    chapters: [
      {
        id: 'gk-1',
        title: {
          en: 'Classical & Folk Dances of India',
          hi: 'भारत के शास्त्रीय और लोक नृत्य',
          hinglish: 'Bharat ke Classical aur Folk Dances'
        },
        notes: {
          en: 'Sangeet Natak Akademi recognizes 8 classical dances: Bharatanatyam (Tamil Nadu), Kathak (Uttar Pradesh), Kathakali & Mohiniyattam (Kerala), Kuchipudi (Andhra Pradesh), Odissi (Odisha), Manipuri (Manipur), and Sattriya (Assam). SSC GD frequently asks dancer names like Rukmini Devi Arundale, Birju Maharaj, and Kelucharan Mohapatra.',
          hi: 'संगीत नाटक अकादमी 8 शास्त्रीय नृत्यों को मान्यता देती है: भरतनाट्यम (तमिलनाडु), कथक (उत्तर प्रदेश), कथकली और मोहिनीअट्टम (केरल), कुचिपुड़ी (आंध्र प्रदेश), ओडिसी (ओडिशा), मणिपुरी (मणिपुर), और सत्रिया (असम)। SSC GD में रुक्मिणी देवी अरुंडेल, बिरजू महाराज और केलुचरण महापात्र जैसे कलाकारों के नाम पूछे जाते हैं।',
          hinglish: 'Sangeet Natak Akademi 8 classical dances ko manyata deti hai: Bharatanatyam (Tamil Nadu), Kathak (UP), Kathakali & Mohiniyattam (Kerala), Kuchipudi (Andhra Pradesh), Odissi (Odisha), Manipuri (Manipur), aur Sattriya (Assam). SSC GD me Rukmini Devi Arundale, Birju Maharaj aur Kelucharan Mohapatra ke naam baar-baar aate hain.'
        },
        facts: [
          {
            en: 'Sattriya was introduced in the 15th century by Mahapurusha Srimanta Sankardev in Assam.',
            hi: 'सत्रिया नृत्य की शुरुआत 15वीं शताब्दी में असम में श्रीमंत शंकरदेव ने की थी।',
            hinglish: 'Sattriya dance ki shuruat 15th century me Assam me Srimanta Sankardev ne ki thi.'
          },
          {
            en: 'Lavani and Tamasha belong to Maharashtra; Ghoomar and Kalbelia belong to Rajasthan.',
            hi: 'लावणी और तमाशा महाराष्ट्र के हैं; घूमर और कालबेलिया राजस्थान के लोक नृत्य हैं।',
            hinglish: 'Lavani aur Tamasha Maharashtra ke hain; Ghoomar aur Kalbelia Rajasthan ke folk dances hain.'
          },
          {
            en: 'Yakshagana is a traditional theatre-dance form from Karnataka.',
            hi: 'यक्षगान कर्नाटक का पारंपरिक लोक नृत्य-नाट्य है।',
            hinglish: 'Yakshagana Karnataka ka traditional folk dance-drama hai.'
          }
        ],
        example: {
          en: 'Exam Trick: Match state endings — "Attam" (Mohiniyattam, Kathakali) = Kerala; "Pudi" = Andhra Pradesh.',
          hi: 'परीक्षा ट्रिक: "अट्टम" (मोहिनीअट्टम, कथकली) = केरल; "पुड़ी" (कुचिपुड़ी) = आंध्र प्रदेश।',
          hinglish: 'Exam Trick: "Attam" (Mohiniyattam, Kathakali) = Kerala; "Pudi" (Kuchipudi) = Andhra Pradesh.'
        },
        mcqs: [
          {
            id: 'gk1-q1',
            q: {
              en: 'Sattriya classical dance belongs to which Indian state?',
              hi: 'सत्रिया शास्त्रीय नृत्य किस भारतीय राज्य से संबंधित है?',
              hinglish: 'Sattriya classical dance kis Indian state se related hai?'
            },
            options: {
              en: ['Manipur', 'Assam', 'Odisha', 'Kerala'],
              hi: ['मणिपुर', 'असम', 'ओडिशा', 'केरल'],
              hinglish: ['Manipur', 'Assam', 'Odisha', 'Kerala']
            },
            ans: 1,
            exp: {
              en: 'Sattriya originated in the Vaishnavite monasteries (Sattras) of Assam.',
              hi: 'सत्रिया नृत्य की उत्पत्ति असम के वैष्णव मठों (सत्रों) में हुई थी।',
              hinglish: 'Sattriya dance Assam ke Vaishnavite monasteries (Sattras) me shuru hua tha.'
            }
          },
          {
            id: 'gk1-q2',
            q: {
              en: 'Pandit Birju Maharaj was a legendary exponent of which dance form?',
              hi: 'पंडित बिरजू महाराज किस नृत्य शैली के महान कलाकार थे?',
              hinglish: 'Pandit Birju Maharaj kis dance form ke legendary artist the?'
            },
            options: {
              en: ['Kathak', 'Kathakali', 'Odissi', 'Kuchipudi'],
              hi: ['कथक', 'कथकली', 'ओडिसी', 'कुचिपुड़ी'],
              hinglish: ['Kathak', 'Kathakali', 'Odissi', 'Kuchipudi']
            },
            ans: 0,
            exp: {
              en: 'Pandit Birju Maharaj belonged to the Kalka-Bindadin Gharana of Lucknow in Kathak.',
              hi: 'पंडित बिरजू महाराज कथक के लखनऊ कालका-बिंदादीन घराने से संबंधित थे।',
              hinglish: 'Pandit Birju Maharaj Kathak ke Lucknow Kalka-Bindadin Gharana se the.'
            }
          }
        ]
      },
      {
        id: 'gk-2',
        title: {
          en: 'National Parks & Biosphere Reserves',
          hi: 'राष्ट्रीय उद्यान और बायोस्फीयर रिजर्व',
          hinglish: 'National Parks aur Biosphere Reserves'
        },
        notes: {
          en: 'India has 106 National Parks. Jim Corbett (Uttarakhand, 1936) is India’s oldest national park. Hemis (Ladakh) is the largest, while South Button Island (Andaman & Nicobar) is the smallest. Kaziranga (Assam) is famous for one-horned rhinoceros.',
          hi: 'भारत में 106 राष्ट्रीय उद्यान हैं। जिम कॉर्बेट (उत्तराखंड, 1936) भारत का सबसे पुराना राष्ट्रीय उद्यान है। हेमिस (लद्दाख) सबसे बड़ा और साउथ बटन द्वीप सबसे छोटा है। काजीरंगा (असम) एक सींग वाले गैंडे के लिए प्रसिद्ध है।',
          hinglish: 'India me 106 National Parks hain. Jim Corbett (Uttarakhand, 1936) sabse purana national park hai. Hemis (Ladakh) sabse bada aur South Button Island sabse chhota hai. Kaziranga (Assam) ek sing wale gainde ke liye famous hai.'
        },
        facts: [
          {
            en: 'Keibul Lamjao (Manipur) is the world’s only floating national park on Loktak Lake.',
            hi: 'केबुल लामजाओ (मणिपुर) लोकटक झील पर स्थित दुनिया का एकमात्र तैरता हुआ राष्ट्रीय उद्यान है।',
            hinglish: 'Keibul Lamjao (Manipur) Loktak Lake par duniya ka ekmatra floating national park hai.'
          },
          {
            en: 'Gir National Park (Gujarat) is the sole natural habitat of the Asiatic Lion.',
            hi: 'गिर राष्ट्रीय उद्यान (गुजरात) एशियाई शेरों का एकमात्र प्राकृतिक आवास है।',
            hinglish: 'Gir National Park (Gujarat) Asiatic Lion ka ekmatra natural habitat hai.'
          }
        ],
        example: {
          en: 'Remember: Dachigam = Hangul (Kashmir Stag); Periyar = Elephants (Kerala).',
          hi: 'याद रखें: दाचीगाम = हंगुल (कश्मीरी हिरण); पेरियार = हाथी (केरल)।',
          hinglish: 'Yaad rakhein: Dachigam = Hangul (Kashmir Stag); Periyar = Elephants (Kerala).'
        },
        mcqs: [
          {
            id: 'gk2-q1',
            q: {
              en: 'Where is Keibul Lamjao, the only floating National Park in the world, located?',
              hi: 'दुनिया का एकमात्र तैरता हुआ राष्ट्रीय उद्यान केबुल लामजाओ कहाँ स्थित है?',
              hinglish: 'Duniya ka ekmatra floating National Park Keibul Lamjao kahan स्थित hai?'
            },
            options: {
              en: ['Assam', 'Manipur', 'Meghalaya', 'Tripura'],
              hi: ['असम', 'मणिपुर', 'मेघालय', 'त्रिपुरा'],
              hinglish: ['Assam', 'Manipur', 'Meghalaya', 'Tripura']
            },
            ans: 1,
            exp: {
              en: 'Keibul Lamjao is situated on Loktak Lake in Bishnupur district of Manipur.',
              hi: 'केबुल लामजाओ मणिपुर के विष्णुपुर जिले की लोकटक झील पर स्थित है।',
              hinglish: 'Keibul Lamjao Manipur ke Bishnupur district me Loktak Lake par hai.'
            }
          }
        ]
      }
    ]
  },
  {
    id: 'ga',
    code: 'GA',
    price: 100,
    isFreeDemo: false,
    color: 'from-blue-500 to-indigo-600',
    title: {
      en: 'General Awareness',
      hi: 'सामान्य जागरूकता',
      hinglish: 'General Awareness'
    },
    desc: {
      en: 'Government schemes, economy basics, RBI, international organizations & defense',
      hi: 'सरकारी योजनाएं, अर्थव्यवस्था, RBI, अंतर्राष्ट्रीय संगठन और रक्षा',
      hinglish: 'Sarkari yojanaen, economy basics, RBI, global bodies aur defense'
    },
    chapters: [
      {
        id: 'ga-1',
        title: {
          en: 'Five-Year Plans & NITI Aayog',
          hi: 'पंचवर्षीय योजनाएं और नीति आयोग',
          hinglish: 'Five-Year Plans aur NITI Aayog'
        },
        notes: {
          en: 'Planning Commission was set up in 1950 and replaced by NITI Aayog on 1 January 2015. First Five-Year Plan (1951-56) was based on Harrod-Domar Model focusing on agriculture. Second Plan (1956-61) followed Mahalanobis Model focusing on heavy industries.',
          hi: 'योजना आयोग की स्थापना 1950 में हुई और 1 जनवरी 2015 को इसकी जगह नीति आयोग बना। पहली पंचवर्षीय योजना (1951-56) हेरोड-डोमर मॉडल पर थी। दूसरी योजना (1956-61) महालनोबिस मॉडल पर आधारित थी।',
          hinglish: 'Planning Commission 1950 me bana aur 1 January 2015 ko NITI Aayog ne iski jagah li. First Five-Year Plan (1951-56) Harrod-Domar Model par tha aur Second Plan (1956-61) Mahalanobis Model par.'
        },
        facts: [
          {
            en: 'Garibi Hatao slogan was given during the Fifth Five-Year Plan (1974-78).',
            hi: 'गरीबी हटाओ का नारा पांचवीं पंचवर्षीय योजना (1974-78) के दौरान दिया गया था।',
            hinglish: 'Garibi Hatao ka nara Fifth Five-Year Plan (1974-78) me diya gaya tha.'
          }
        ],
        example: {
          en: 'Prime Minister is always the Ex-Officio Chairperson of NITI Aayog.',
          hi: 'प्रधानमंत्री हमेशा नीति आयोग के पदेन अध्यक्ष होते हैं।',
          hinglish: 'Prime Minister hamesha NITI Aayog ke Ex-Officio Chairperson hote hain.'
        },
        mcqs: [
          {
            id: 'ga1-q1',
            q: {
              en: 'On which date was NITI Aayog established?',
              hi: 'नीति आयोग की स्थापना किस तिथि को हुई थी?',
              hinglish: 'NITI Aayog ki sthapana kis date ko hui thi?'
            },
            options: {
              en: ['15 August 2014', '1 January 2015', '26 January 2015', '1 April 2016'],
              hi: ['15 अगस्त 2014', '1 जनवरी 2015', '26 जनवरी 2015', '1 अप्रैल 2016'],
              hinglish: ['15 August 2014', '1 January 2015', '26 January 2015', '1 April 2016']
            },
            ans: 1,
            exp: {
              en: 'NITI Aayog came into effect on 1 January 2015 replacing the Planning Commission.',
              hi: 'नीति आयोग 1 जनवरी 2015 को योजना आयोग के स्थान पर लागू हुआ।',
              hinglish: 'NITI Aayog 1 January 2015 ko Planning Commission ki jagah bana.'
            }
          }
        ]
      }
    ]
  },
  {
    id: 'science',
    code: 'GS',
    price: 100,
    isFreeDemo: false,
    color: 'from-emerald-500 to-teal-600',
    title: {
      en: 'General Science',
      hi: 'सामान्य विज्ञान',
      hinglish: 'General Science'
    },
    desc: {
      en: 'Physics SI units, Chemistry acids/bases, Biology vitamins, diseases & human body',
      hi: 'भौतिकी SI मात्रक, रसायन अम्ल-क्षार, जीव विज्ञान विटामिन और रोग',
      hinglish: 'Physics SI units, Chemistry acids-bases, Biology vitamins aur diseases'
    },
    chapters: [
      {
        id: 'sci-1',
        title: {
          en: 'Vitamins, Deficiency Diseases & SI Units',
          hi: 'विटामिन, कमी से होने वाले रोग और SI मात्रक',
          hinglish: 'Vitamins, Deficiency Diseases aur SI Units'
        },
        notes: {
          en: 'Fat-soluble vitamins are A, D, E, K (Remember: KEDA). Water-soluble vitamins are B-complex and C. Vitamin A (Retinol) deficiency causes Night Blindness; Vitamin B1 (Thiamine) causes Beriberi; Vitamin C (Ascorbic Acid) causes Scurvy; Vitamin D (Calciferol) causes Rickets.',
          hi: 'वसा में घुलनशील विटामिन A, D, E, K हैं। जल में घुलनशील विटामिन B और C हैं। विटामिन A (रेटिनॉल) की कमी से रतौंधी, B1 (थायमिन) से बेरीबेरी, C (एस्कॉर्बिक एसिड) से स्कर्वी और D से रिकेट्स होता है।',
          hinglish: 'Fat-soluble vitamins A, D, E, K hain (Trick: KEDA). Water-soluble vitamins B aur C hain. Vitamin A (Retinol) se Night Blindness, B1 (Thiamine) se Beriberi, C (Ascorbic Acid) se Scurvy aur D se Rickets hota hai.'
        },
        facts: [
          {
            en: 'Vitamin K (Phylloquinone) is essential for blood clotting.',
            hi: 'विटामिन K रक्त का थक्का जमाने के लिए आवश्यक है।',
            hinglish: 'Vitamin K blood clotting ke liye zaroori hota hai.'
          }
        ],
        example: {
          en: 'SI Units: Force = Newton, Power = Watt, Pressure = Pascal, Frequency = Hertz.',
          hi: 'SI मात्रक: बल = न्यूटन, शक्ति = वाट, दाब = पास्कल, आवृत्ति = हर्ट्ज।',
          hinglish: 'SI Units: Force = Newton, Power = Watt, Pressure = Pascal, Frequency = Hertz.'
        },
        mcqs: [
          {
            id: 'sci1-q1',
            q: {
              en: 'Which vitamin deficiency causes Scurvy?',
              hi: 'किस विटामिन की कमी से स्कर्वी रोग होता है?',
              hinglish: 'Kis vitamin ki kami se Scurvy rog hota hai?'
            },
            options: {
              en: ['Vitamin A', 'Vitamin B12', 'Vitamin C', 'Vitamin D'],
              hi: ['विटामिन A', 'विटामिन B12', 'विटामिन C', 'विटामिन D'],
              hinglish: ['Vitamin A', 'Vitamin B12', 'Vitamin C', 'Vitamin D']
            },
            ans: 2,
            exp: {
              en: 'Vitamin C (Ascorbic Acid) deficiency leads to bleeding gums and Scurvy.',
              hi: 'विटामिन C (एस्कॉर्बिक एसिड) की कमी से मसूड़ों से खून आना और स्कर्वी होता है।',
              hinglish: 'Vitamin C (Ascorbic Acid) ki kami se bleeding gums aur Scurvy hota hai.'
            }
          }
        ]
      }
    ]
  },
  {
    id: 'maths',
    code: 'MATH',
    price: 100,
    isFreeDemo: true,
    color: 'from-violet-500 to-purple-600',
    title: {
      en: 'Elementary Mathematics',
      hi: 'प्रारंभिक गणित',
      hinglish: 'Elementary Mathematics'
    },
    desc: {
      en: 'Percentage, Profit & Loss, Ratio, Time & Work, SI/CI, Average & Mensuration',
      hi: 'प्रतिशत, लाभ-हानि, अनुपात, समय और कार्य, साधारण/चक्रवृद्धि ब्याज और क्षेत्रमिति',
      hinglish: 'Percentage, Profit & Loss, Ratio, Time & Work, SI/CI aur Mensuration'
    },
    chapters: [
      {
        id: 'math-1',
        title: {
          en: 'Percentage & Profit-Loss Short Tricks',
          hi: 'प्रतिशत और लाभ-हानि शॉर्ट ट्रिक्स',
          hinglish: 'Percentage aur Profit-Loss Short Tricks'
        },
        notes: {
          en: 'Master fraction-to-percentage conversions for 15-second solutions: 1/2 = 50%, 1/3 = 33.33%, 1/4 = 25%, 1/5 = 20%, 1/6 = 16.66%, 1/8 = 12.5%, 1/9 = 11.11%, 1/11 = 9.09%. Successive change formula: x + y + (xy)/100.',
          hi: 'तेज गणना के लिए भिन्न-प्रतिशत मान याद रखें: 1/4 = 25%, 1/5 = 20%, 1/6 = 16.66%, 1/8 = 12.5%। क्रमिक प्रतिशत परिवर्तन सूत्र: x + y + (xy)/100।',
          hinglish: 'Fast calculation ke liye fraction values yaad rakhein: 1/4 = 25%, 1/5 = 20%, 1/6 = 16.66%, 1/8 = 12.5%. Successive change formula: x + y + (xy)/100.'
        },
        facts: [
          {
            en: 'If two items are sold at the same SP, one at x% profit and other at x% loss, there is always a net loss of (x/10)^2 %.',
            hi: 'यदि दो वस्तुएं समान विक्रय मूल्य पर एक x% लाभ और दूसरी x% हानि पर बेची जाएं, तो हमेशा (x/10)^2 % की हानि होती है।',
            hinglish: 'Agar do items same SP par ek x% profit aur dusri x% loss par bechi jayein, toh hamesha (x/10)^2 % ka net loss hota hai.'
          }
        ],
        example: {
          en: 'Example: CP = Rs 800, Profit = 25% (1/4). Profit = 800 x 1/4 = Rs 200 -> SP = Rs 1000.',
          hi: 'उदाहरण: क्रय मूल्य = ₹800, लाभ = 25% (1/4)। लाभ = ₹200 -> विक्रय मूल्य = ₹1000।',
          hinglish: 'Example: CP = Rs 800, Profit = 25% (1/4). Profit = Rs 200 -> SP = Rs 1000.'
        },
        mcqs: [
          {
            id: 'math1-q1',
            q: {
              en: 'A shopkeeper buys an article for Rs 600 and sells it at 20% profit. Find the Selling Price.',
              hi: 'एक दुकानदार ₹600 में एक वस्तु खरीदता है और 20% लाभ पर बेचता है। विक्रय मूल्य ज्ञात करें।',
              hinglish: 'Ek shopkeeper Rs 600 me article kharidta hai aur 20% profit par bechta hai. SP kya hoga?'
            },
            options: {
              en: ['Rs 700', 'Rs 720', 'Rs 750', 'Rs 680'],
              hi: ['₹700', '₹720', '₹750', '₹680'],
              hinglish: ['Rs 700', 'Rs 720', 'Rs 750', 'Rs 680']
            },
            ans: 1,
            exp: {
              en: '20% of 600 = 120. Selling Price = 600 + 120 = Rs 720.',
              hi: '600 का 20% = 120। विक्रय मूल्य = 600 + 120 = ₹720।',
              hinglish: '600 ka 20% = 120. Selling Price = 600 + 120 = Rs 720.'
            }
          }
        ]
      }
    ]
  },
  {
    id: 'reasoning',
    code: 'REAS',
    price: 100,
    isFreeDemo: false,
    color: 'from-pink-500 to-rose-600',
    title: {
      en: 'General Intelligence & Reasoning',
      hi: 'सामान्य बुद्धिमत्ता और तर्कशक्ति',
      hinglish: 'General Intelligence & Reasoning'
    },
    desc: {
      en: 'Coding-Decoding, Number Series, Syllogism, Blood Relations, Dice & Seating',
      hi: 'कोडिंग-डिकोडिंग, नंबर सीरीज, न्याय निगमन, रक्त संबंध, पासा और बैठक व्यवस्था',
      hinglish: 'Coding-Decoding, Number Series, Syllogism, Blood Relations, Dice aur Seating'
    },
    chapters: [
      {
        id: 'reas-1',
        title: {
          en: 'Alphabet Position (EJOTY) & Coding-Decoding',
          hi: 'अक्षर क्रम (EJOTY) और कोडिंग-डिकोडिंग',
          hinglish: 'Alphabet Position (EJOTY) aur Coding-Decoding'
        },
        notes: {
          en: 'Memorize EJOTY positions: E=5, J=10, O=15, T=20, Y=25. Opposite letter sum is always 27 (A-Z: 1+26=27, B-Y: 2+25=27, C-X: 3+24=27). Write A-M and N-Z on your rough sheet before the CBT begins.',
          hi: 'EJOTY स्थिति याद रखें: E=5, J=10, O=15, T=20, Y=25। विपरीत अक्षरों का योग हमेशा 27 होता है (A-Z: 1+26=27)। परीक्षा शुरू होने से पहले रफ शीट पर A-M और N-Z लिख लें।',
          hinglish: 'EJOTY positions yaad rakhein: E=5, J=10, O=15, T=20, Y=25. Opposite letters ka sum hamesha 27 hota hai (A-Z = 1+26). CBT start hone se pehle rough sheet par A-M aur N-Z likh lein.'
        },
        facts: [
          {
            en: 'Opposite pair mnemonics: AZad, BoY, CraX, DeW, EVen, FUll, GT road, High School, Indian Railway.',
            hi: 'विपरीत जोड़े: AZad, BoY, CraX, DeW, EVen, FUll, GT road, High School, Indian Railway।',
            hinglish: 'Opposite pairs: AZad, BoY, CraX, DeW, EVen, FUll, GT road, High School, Indian Railway.'
          }
        ],
        example: {
          en: 'If CAT = 24 (3+1+20), then DOG = 4 + 15 + 7 = 26.',
          hi: 'यदि CAT = 24 (3+1+20), तो DOG = 4 + 15 + 7 = 26।',
          hinglish: 'Agar CAT = 24 (3+1+20), toh DOG = 4 + 15 + 7 = 26.'
        },
        mcqs: [
          {
            id: 'reas1-q1',
            q: {
              en: 'Find the next number in the series: 3, 7, 15, 31, ?',
              hi: 'श्रृंखला में अगली संख्या ज्ञात करें: 3, 7, 15, 31, ?',
              hinglish: 'Series me next number kya hoga: 3, 7, 15, 31, ?'
            },
            options: {
              en: ['62', '63', '64', '59'],
              hi: ['62', '63', '64', '59'],
              hinglish: ['62', '63', '64', '59']
            },
            ans: 1,
            exp: {
              en: 'Pattern is x2 + 1: (3x2)+1=7, (7x2)+1=15, (15x2)+1=31, (31x2)+1=63.',
              hi: 'पैटर्न x2 + 1 है: (31x2)+1 = 63।',
              hinglish: 'Pattern x2 + 1 hai: (31x2)+1 = 63.'
            }
          }
        ]
      }
    ]
  },
  {
    id: 'hindi',
    code: 'HIN',
    price: 100,
    isFreeDemo: false,
    color: 'from-amber-500 to-yellow-600',
    title: {
      en: 'Hindi Language (सामान्य हिंदी)',
      hi: 'सामान्य हिंदी व्याकरण एवं शब्दावली',
      hinglish: 'Samanya Hindi Grammar & Vocab'
    },
    desc: {
      en: 'Vilom, Paryayvachi, Muhavare, Vartani Shuddhi, Vakyansh & Gadyansh',
      hi: 'विलोम शब्द, पर्यायवाची, मुहावरे, वर्तनी शुद्धि, वाक्यांश और गद्यांश',
      hinglish: 'Vilom, Paryayvachi, Muhavare, Vartani Shuddhi, Vakyansh aur Gadyansh'
    },
    chapters: [
      {
        id: 'hin-1',
        title: {
          en: 'महत्वपूर्ण विलोम, पर्यायवाची एवं मुहावरे',
          hi: 'महत्वपूर्ण विलोम, पर्यायवाची एवं मुहावरे',
          hinglish: 'Important Vilom, Paryayvachi aur Muhavare'
        },
        notes: {
          en: 'SSC GD Hindi section carries 20 questions (40 marks) and is the highest-scoring section. Focus on Shuddh Vartani (कवयित्री, उज्ज्वल, आशीर्वाद), Paryayvachi (कमल - पंकज, नीरज, जलज; अग्नि - अनल, पावक), and Muhavare.',
          hi: 'SSC GD हिंदी खंड में 20 प्रश्न (40 अंक) होते हैं जो सर्वाधिक स्कोरिंग है। शुद्ध वर्तनी (कवयित्री, उज्ज्वल, आशीर्वाद), पर्यायवाची (कमल: पंकज, नीरज, जलज; अग्नि: अनल, पावक) और मुहावरों का नियमित अभ्यास करें।',
          hinglish: 'SSC GD Hindi section me 20 questions (40 marks) aate hain. Shuddh Vartani (कवयित्री, उज्ज्वल, आशीर्वाद), Paryayvachi (कमल: पंकज, नीरज; अग्नि: अनल, पावक) aur Muhavare pakke kar lein.'
        },
        facts: [
          {
            en: 'जंगल में लगने वाली आग = दावानल; समुद्र में लगने वाली आग = बड़वानल; पेट की आग = जठराग्नि।',
            hi: 'जंगल में लगने वाली आग = दावानल; समुद्र में लगने वाली आग = बड़वानल; पेट की आग = जठराग्नि।',
            hinglish: 'Jungle ki aag = दावानल; Samudra ki aag = बड़वानल; Pet ki aag = जठराग्नि।'
          }
        ],
        example: {
          en: 'विलोम उदाहरण: स्थावर का विलोम = जंगम; आलोक का विलोम = तिमिर।',
          hi: 'विलोम उदाहरण: स्थावर का विलोम = जंगम; आलोक का विलोम = तिमिर।',
          hinglish: 'Vilom Example: स्थावर ka vilom = जंगम; आलोक ka vilom = तिमिर।'
        },
        mcqs: [
          {
            id: 'hin1-q1',
            q: {
              en: '"स्थावर" का सही विलोम शब्द क्या है?',
              hi: '"स्थावर" का सही विलोम शब्द क्या है?',
              hinglish: '"स्थावर" ka sahi vilom shabd kya hai?'
            },
            options: {
              en: ['सचल', 'जंगम', 'चंचल', 'चेतन'],
              hi: ['सचल', 'जंगम', 'चंचल', 'चेतन'],
              hinglish: ['सचल', 'जंगम', 'चंचल', 'चेतन']
            },
            ans: 1,
            exp: {
              en: 'स्थावर (स्थिर) का विलोम शब्द जंगम (चलने वाला) होता है।',
              hi: 'स्थावर (स्थिर) का विलोम शब्द जंगम (चलने वाला) होता है।',
              hinglish: 'स्थावर (sthir) ka vilom shabd जंगम (chalne wala) hota hai.'
            }
          }
        ]
      }
    ]
  },
  {
    id: 'english',
    code: 'ENG',
    price: 100,
    isFreeDemo: false,
    color: 'from-cyan-500 to-blue-600',
    title: {
      en: 'English Comprehension',
      hi: 'अंग्रेजी भाषा और बोधगम्यता',
      hinglish: 'English Language & Comprehension'
    },
    desc: {
      en: 'Synonyms, Antonyms, Idioms, One-Word Substitution, Error Spotting & Cloze Test',
      hi: 'समानार्थी, विलोम, मुहावरे, एक शब्द प्रतिस्थापन, त्रुटि सुधार और क्लोज टेस्ट',
      hinglish: 'Synonyms, Antonyms, Idioms, One-Word Substitution, Error Spotting & Cloze Test'
    },
    chapters: [
      {
        id: 'eng-1',
        title: {
          en: 'High-Frequency Idioms & One-Word Substitutions',
          hi: 'महत्वपूर्ण अंग्रेजी मुहावरे और एक शब्द',
          hinglish: 'Most Repeated Idioms & One-Word Substitutions'
        },
        notes: {
          en: 'SSC GD English tests basic vocabulary and grammar accuracy. Key idioms: "Bite the bullet" (face difficulty bravely), "Break the ice" (start conversation), "Once in a blue moon" (very rarely).',
          hi: 'SSC GD अंग्रेजी में बुनियादी शब्दावली और व्याकरण पूछा जाता है। प्रमुख मुहावरे: "Bite the bullet" (कठिनाई का सामना करना), "Break the ice" (बातचीत शुरू करना), "Once in a blue moon" (कभी-कभार)।',
          hinglish: 'SSC GD English me basic vocab aur grammar aati hai. Key idioms: "Bite the bullet" (mushkil ka samna karna), "Break the ice" (baat shuru karna), "Once in a blue moon" (bahut kam).'
        },
        facts: [
          {
            en: 'One who looks at the bright side of things = Optimist; Dark side = Pessimist.',
            hi: 'आशावादी = Optimist; निराशावादी = Pessimist।',
            hinglish: 'Positive sochne wala = Optimist; Negative sochne wala = Pessimist.'
          }
        ],
        example: {
          en: 'A person who knows many languages = Polyglot.',
          hi: 'कई भाषाएं जानने वाला व्यक्ति = Polyglot।',
          hinglish: 'Bahut saari languages janne wala = Polyglot.'
        },
        mcqs: [
          {
            id: 'eng1-q1',
            q: {
              en: 'Choose the correct meaning of the idiom: "Once in a blue moon"',
              hi: '"Once in a blue moon" मुहावरे का सही अर्थ चुनें:',
              hinglish: '"Once in a blue moon" idiom ka sahi meaning chunein:'
            },
            options: {
              en: ['Every night', 'Very rarely', 'In moonlight', 'Always on time'],
              hi: ['हर रात', 'बहुत दुर्लभ / कभी-कभार', 'चांदनी में', 'हमेशा समय पर'],
              hinglish: ['Every night', 'Very rarely', 'In moonlight', 'Always on time']
            },
            ans: 1,
            exp: {
              en: '"Once in a blue moon" means something that happens very rarely.',
              hi: '"Once in a blue moon" का अर्थ है कोई घटना जो बहुत कम या दुर्लभ रूप से होती है।',
              hinglish: '"Once in a blue moon" ka matlab hota hai bahut kam ya rarely hone wali baat.'
            }
          }
        ]
      }
    ]
  },
  {
    id: 'history',
    code: 'HIST',
    price: 100,
    isFreeDemo: false,
    color: 'from-orange-600 to-red-600',
    title: {
      en: 'Indian History',
      hi: 'भारतीय इतिहास',
      hinglish: 'Indian History'
    },
    desc: {
      en: 'Indus Valley, Maurya & Gupta Empires, Delhi Sultanate, Mughals & Freedom Struggle',
      hi: 'सिंधु घाटी, मौर्य और गुप्त साम्राज्य, दिल्ली सल्तनत, मुगल और स्वतंत्रता संग्राम',
      hinglish: 'Indus Valley, Maurya & Gupta, Delhi Sultanate, Mughals & Freedom Struggle'
    },
    chapters: [
      {
        id: 'hist-1',
        title: {
          en: 'Indian National Movement (1885–1947)',
          hi: 'भारतीय राष्ट्रीय आंदोलन (1885–1947)',
          hinglish: 'Indian National Movement (1885–1947)'
        },
        notes: {
          en: 'INC was founded in 1885 by A.O. Hume with W.C. Bonnerjee as first president. Key milestones: Partition of Bengal (1905), Champaran Satyagraha (1917), Non-Cooperation Movement (1920), Dandi March (1930), and Quit India Movement (1942 - "Do or Die").',
          hi: 'कांग्रेस की स्थापना 1885 में ए.ओ. ह्यूम ने की और पहले अध्यक्ष डब्ल्यू.सी. बनर्जी थे। प्रमुख घटनाएं: बंगाल विभाजन (1905), चंपारण सत्याग्रह (1917), असहयोग आंदोलन (1920), दांडी मार्च (1930), और भारत छोड़ो आंदोलन (1942)।',
          hinglish: 'INC 1885 me A.O. Hume ne banayi aur pehle president W.C. Bonnerjee the. Key dates: Bengal Partition (1905), Champaran (1917), Non-Cooperation (1920), Dandi March (1930), Quit India (1942).'
        },
        facts: [
          {
            en: 'Subhas Chandra Bose founded the Forward Bloc in 1939 and gave the slogan "Delhi Chalo".',
            hi: 'सुभाष चंद्र बोस ने 1939 में फॉरवर्ड ब्लॉक की स्थापना की और "दिल्ली चलो" का नारा दिया।',
            hinglish: 'Subhas Chandra Bose ne 1939 me Forward Bloc banaya aur "Delhi Chalo" ka nara diya.'
          }
        ],
        example: {
          en: 'Battle of Panipat Years: 1st = 1526, 2nd = 1556, 3rd = 1761.',
          hi: 'पानीपत के युद्ध: प्रथम = 1526, द्वितीय = 1556, तृतीय = 1761।',
          hinglish: 'Panipat Battles: 1st = 1526, 2nd = 1556, 3rd = 1761.'
        },
        mcqs: [
          {
            id: 'hist1-q1',
            q: {
              en: 'In which year did Mahatma Gandhi launch the Dandi Salt March?',
              hi: 'महात्मा गांधी ने दांडी नमक यात्रा किस वर्ष शुरू की थी?',
              hinglish: 'Mahatma Gandhi ne Dandi Salt March kis year shuru kiya tha?'
            },
            options: {
              en: ['1920', '1928', '1930', '1942'],
              hi: ['1920', '1928', '1930', '1942'],
              hinglish: ['1920', '1928', '1930', '1942']
            },
            ans: 2,
            exp: {
              en: 'Gandhiji started the Dandi March on 12 March 1930 from Sabarmati Ashram.',
              hi: 'गांधीजी ने 12 मार्च 1930 को साबरमती आश्रम से दांडी यात्रा शुरू की थी।',
              hinglish: 'Gandhiji ne 12 March 1930 ko Sabarmati Ashram se Dandi March shuru kiya tha.'
            }
          }
        ]
      }
    ]
  },
  {
    id: 'geography',
    code: 'GEO',
    price: 100,
    isFreeDemo: false,
    color: 'from-teal-500 to-emerald-600',
    title: {
      en: 'Indian & World Geography',
      hi: 'भारत एवं विश्व का भूगोल',
      hinglish: 'Indian & World Geography'
    },
    desc: {
      en: 'Himalayas, River Systems, Dams, Soils, Monsoon, Solar System & Neighbors',
      hi: 'हिमालय, नदी तंत्र, बांध, मिट्टी, मानसून, सौरमंडल और पड़ोसी देश',
      hinglish: 'Himalayas, River Systems, Dams, Soils, Monsoon, Solar System & Neighbors'
    },
    chapters: [
      {
        id: 'geo-1',
        title: {
          en: 'Major River Systems & Dams of India',
          hi: 'भारत की प्रमुख नदियाँ और बांध',
          hinglish: 'India ke Major Rivers aur Dams'
        },
        notes: {
          en: 'Ganga (2,525 km) is India’s longest river, originating from Gangotri Glacier as Bhagirathi and meeting Alaknanda at Devprayag. Godavari is called "Dakshin Ganga". Hirakud Dam (Odisha) on Mahanadi is India’s longest dam; Tehri Dam (Uttarakhand) is the highest.',
          hi: 'गंगा (2,525 किमी) भारत की सबसे लंबी नदी है, जो गंगोत्री ग्लेशियर से भागीरथी के रूप में निकलती है और देवप्रयाग में अलकनंदा से मिलती है। गोदावरी को "दक्षिण गंगा" कहा जाता है। हीराकुंड सबसे लंबा और टिहरी सबसे ऊंचा बांध है।',
          hinglish: 'Ganga (2,525 km) India ki longest river hai, jo Devprayag me Bhagirathi aur Alaknanda ke sangam se banti hai. Godavari ko "Dakshin Ganga" kehte hain. Hirakud longest dam aur Tehri highest dam hai.'
        },
        facts: [
          {
            en: 'India shares its longest land border with Bangladesh (4,096.7 km) and shortest with Afghanistan (106 km).',
            hi: 'भारत सबसे लंबी स्थलीय सीमा बांग्लादेश (4,096.7 किमी) और सबसे छोटी अफगानिस्तान (106 किमी) से साझा करता है।',
            hinglish: 'India sabse lamba border Bangladesh (4,096.7 km) aur sabse chhota Afghanistan (106 km) se share karta hai.'
          }
        ],
        example: {
          en: 'West-flowing rivers forming estuaries: Narmada and Tapi (flow into Arabian Sea).',
          hi: 'पश्चिम की ओर बहने वाली नदियाँ: नर्मदा और ताप्ती (अरब सागर में गिरती हैं)।',
          hinglish: 'West-flowing rivers: Narmada aur Tapi (Arabian Sea me girti hain).'
        },
        mcqs: [
          {
            id: 'geo1-q1',
            q: {
              en: 'Which river is known as "Dakshin Ganga" (Ganga of the South)?',
              hi: 'किस नदी को "दक्षिण गंगा" कहा जाता है?',
              hinglish: 'Kis river ko "Dakshin Ganga" kaha jata hai?'
            },
            options: {
              en: ['Krishna', 'Kaveri', 'Godavari', 'Tungabhadra'],
              hi: ['कृष्णा', 'कावेरी', 'गोदावरी', 'तुंगभद्रा'],
              hinglish: ['Krishna', 'Kaveri', 'Godavari', 'Tungabhadra']
            },
            ans: 2,
            exp: {
              en: 'Godavari is the largest peninsular river and is known as Dakshin Ganga.',
              hi: 'गोदावरी प्रायद्वीपीय भारत की सबसे बड़ी नदी है और इसे दक्षिण गंगा कहा जाता है।',
              hinglish: 'Godavari peninsular India ki sabse badi river hai aur ise Dakshin Ganga kehte hain.'
            }
          }
        ]
      }
    ]
  },
  {
    id: 'polity',
    code: 'POL',
    price: 100,
    isFreeDemo: false,
    color: 'from-indigo-500 to-blue-700',
    title: {
      en: 'Indian Constitution & Polity',
      hi: 'भारतीय संविधान और राजव्यवस्था',
      hinglish: 'Indian Constitution & Polity'
    },
    desc: {
      en: 'Preamble, Fundamental Rights, DPSP, President, Parliament, Panchayati Raj & Amendments',
      hi: 'प्रस्तावना, मौलिक अधिकार, नीति निदेशक तत्व, राष्ट्रपति, संसद और पंचायती राज',
      hinglish: 'Preamble, Fundamental Rights, DPSP, President, Parliament & Amendments'
    },
    chapters: [
      {
        id: 'pol-1',
        title: {
          en: 'Fundamental Rights (Articles 12–35) & Key Articles',
          hi: 'मौलिक अधिकार (अनुच्छेद 12–35) और प्रमुख अनुच्छेद',
          hinglish: 'Fundamental Rights (Articles 12–35) & Key Articles'
        },
        notes: {
          en: 'Part III of the Indian Constitution (Articles 12–35) guarantees 6 Fundamental Rights borrowed from the USA. Article 17 abolishes Untouchability; Article 21A guarantees Right to Education (6–14 years); Article 32 is called the "Heart and Soul of the Constitution" by Dr. B.R. Ambedkar.',
          hi: 'संविधान के भाग III (अनुच्छेद 12–35) में 6 मौलिक अधिकार हैं। अनुच्छेद 17 अस्पृश्यता का अंत करता है; अनुच्छेद 21A शिक्षा का अधिकार देता है; डॉ. बी.आर. अंबेडकर ने अनुच्छेद 32 को "संविधान की आत्मा" कहा।',
          hinglish: 'Constitution ke Part III (Articles 12–35) me 6 Fundamental Rights hain. Article 17 Untouchability khatam karta hai; Article 21A Right to Education deta hai; Dr. Ambedkar ne Article 32 ko "Heart & Soul of Constitution" kaha.'
        },
        facts: [
          {
            en: '42nd Amendment (1976) is known as the "Mini Constitution" and added Socialist, Secular & Integrity to the Preamble.',
            hi: '42वें संशोधन (1976) को "लघु संविधान" कहा जाता है, जिसने प्रस्तावना में समाजवादी, पंथनिरपेक्ष और अखंडता शब्द जोड़े।',
            hinglish: '42nd Amendment (1976) ko "Mini Constitution" kehte hain.'
          }
        ],
        example: {
          en: 'Minimum Age Limits: Lok Sabha = 25 yrs, Rajya Sabha = 30 yrs, President/Governor = 35 yrs, Panchayat = 21 yrs.',
          hi: 'न्यूनतम आयु: लोकसभा = 25 वर्ष, राज्यसभा = 30 वर्ष, राष्ट्रपति = 35 वर्ष, पंचायत = 21 वर्ष।',
          hinglish: 'Minimum Age: Lok Sabha = 25 yrs, Rajya Sabha = 30 yrs, President = 35 yrs, Panchayat = 21 yrs.'
        },
        mcqs: [
          {
            id: 'pol1-q1',
            q: {
              en: 'Which Article of the Indian Constitution abolishes Untouchability?',
              hi: 'भारतीय संविधान का कौन सा अनुच्छेद अस्पृश्यता (छुआछूत) का अंत करता है?',
              hinglish: 'Indian Constitution ka kaunsa Article Untouchability ko abolish karta hai?'
            },
            options: {
              en: ['Article 14', 'Article 17', 'Article 19', 'Article 21'],
              hi: ['अनुच्छेद 14', 'अनुच्छेद 17', 'अनुच्छेद 19', 'अनुच्छेद 21'],
              hinglish: ['Article 14', 'Article 17', 'Article 19', 'Article 21']
            },
            ans: 1,
            exp: {
              en: 'Article 17 abolishes untouchability and forbids its practice in any form.',
              hi: 'अनुच्छेद 17 अस्पृश्यता को समाप्त करता है और किसी भी रूप में इसके आचरण को निषिद्ध करता है।',
              hinglish: 'Article 17 untouchability ko khatam karta hai.'
            }
          }
        ]
      }
    ]
  },
  {
    id: 'ca',
    code: 'CA',
    price: 100,
    isFreeDemo: false,
    color: 'from-rose-500 to-orange-500',
    title: {
      en: 'Current Affairs 2025–2026',
      hi: 'समसामयिकी (करंट अफेयर्स 2025–2026)',
      hinglish: 'Current Affairs 2025–2026'
    },
    desc: {
      en: 'National appointments, Sports trophies, Padma Awards, ISRO missions & Military exercises',
      hi: 'प्रमुख नियुक्तियां, खेल ट्रॉफी, पद्म पुरस्कार, ISRO मिशन और सैन्य अभ्यास',
      hinglish: 'Appointments, Sports trophies, Padma Awards, ISRO missions & Military exercises'
    },
    chapters: [
      {
        id: 'ca-1',
        title: {
          en: 'Joint Military Exercises & Space Missions',
          hi: 'प्रमुख संयुक्त सैन्य अभ्यास और अंतरिक्ष मिशन',
          hinglish: 'Joint Military Exercises aur Space Missions'
        },
        notes: {
          en: 'High-priority defense exercises for SSC GD: Surya Kiran (India-Nepal), Sampriti (India-Bangladesh), Mitra Shakti (India-Sri Lanka), Yudh Abhyas & Vajra Prahar (India-USA), Dharma Guardian (India-Japan), Garuda Shakti (India-Indonesia).',
          hi: 'SSC GD के लिए महत्वपूर्ण सैन्य अभ्यास: सूर्य किरण (भारत-नेपाल), संप्रति (भारत-बांग्लादेश), मित्र शक्ति (भारत-श्रीलंका), युद्ध अभ्यास (भारत-अमेरिका), धर्म गार्जियन (भारत-जापान)।',
          hinglish: 'SSC GD ke liye imp exercises: Surya Kiran (India-Nepal), Sampriti (India-Bangladesh), Mitra Shakti (India-Sri Lanka), Yudh Abhyas (India-USA), Dharma Guardian (India-Japan).'
        },
        facts: [
          {
            en: 'Chandrayaan-3 landed near the lunar south pole (Shiv Shakti Point) on 23 August (National Space Day).',
            hi: 'चंद्रयान-3 23 अगस्त को चंद्रमा के दक्षिणी ध्रुव (शिव शक्ति पॉइंट) पर उतरा (राष्ट्रीय अंतरिक्ष दिवस)।',
            hinglish: 'Chandrayaan-3 23 August ko lunar south pole (Shiv Shakti Point) par land hua (National Space Day).'
          }
        ],
        example: {
          en: 'Tip: Any exercise with "Shakti" + "Garuda" = France; "Garuda Shakti" together = Indonesia.',
          hi: 'ट्रिक: "गरुड़" या "शक्ति" (अलग) = फ्रांस; "गरुड़ शक्ति" (एक साथ) = इंडोनेशिया।',
          hinglish: 'Trick: "Garuda" ya "Shakti" (alag) = France; "Garuda Shakti" (ek saath) = Indonesia.'
        },
        mcqs: [
          {
            id: 'ca1-q1',
            q: {
              en: '"Surya Kiran" joint military exercise is conducted between India and which country?',
              hi: '"सूर्य किरण" संयुक्त सैन्य अभ्यास भारत और किस देश के बीच आयोजित होता है?',
              hinglish: '"Surya Kiran" joint military exercise India aur kis country ke beech hota hai?'
            },
            options: {
              en: ['Sri Lanka', 'Nepal', 'Bangladesh', 'Japan'],
              hi: ['श्रीलंका', 'नेपाल', 'बांग्लादेश', 'जापान'],
              hinglish: ['Sri Lanka', 'Nepal', 'Bangladesh', 'Japan']
            },
            ans: 1,
            exp: {
              en: 'Exercise Surya Kiran is an annual bilateral military exercise between India and Nepal.',
              hi: 'सूर्य किरण भारत और नेपाल के बीच आयोजित होने वाला वार्षिक सैन्य अभ्यास है।',
              hinglish: 'Surya Kiran India aur Nepal ke beech annual military exercise hai.'
            }
          }
        ]
      }
    ]
  }
];

const MOCK_TESTS = [
  {
    id: 'mock-full-1',
    type: 'mock',
    isFree: true,
    durationSec: 900,
    title: {
      en: 'SSC GD All-India CBT Live Mock #01',
      hi: 'SSC GD ऑल-इंडिया CBT लाइव मॉक #01',
      hinglish: 'SSC GD All-India CBT Live Mock #01'
    },
    meta: '10 Qs • +2 / -0.25 Marking • All 4 Sections',
    questions: [
      {
        subject: 'GK',
        q: {
          en: 'Who was the first Indian woman to win an Olympic medal?',
          hi: 'ओलंपिक पदक जीतने वाली पहली भारतीय महिला कौन थीं?',
          hinglish: 'Olympic medal jeetne wali pehli Indian woman kaun thi?'
        },
        options: {
          en: ['P.T. Usha', 'Karnam Malleswari', 'Mary Kom', 'Saina Nehwal'],
          hi: ['पी.टी. उषा', 'कर्णम मल्लेश्वरी', 'मैरी कॉम', 'साइना नेहवाल'],
          hinglish: ['P.T. Usha', 'Karnam Malleswari', 'Mary Kom', 'Saina Nehwal']
        },
        ans: 1,
        exp: {
          en: 'Karnam Malleswari won Bronze in Weightlifting at the 2000 Sydney Olympics.',
          hi: 'कर्णम मल्लेश्वरी ने 2000 सिडनी ओलंपिक में भारोत्तोलन में कांस्य पदक जीता था।',
          hinglish: 'Karnam Malleswari ne 2000 Sydney Olympics me Weightlifting me Bronze jeeta tha.'
        }
      },
      {
        subject: 'Polity',
        q: {
          en: 'Which Fundamental Right was removed by the 44th Constitutional Amendment Act, 1978?',
          hi: '44वें संविधान संशोधन 1978 द्वारा किस मौलिक अधिकार को हटाया गया था?',
          hinglish: '44th Amendment 1978 se kaunsa Fundamental Right hataya gaya tha?'
        },
        options: {
          en: ['Right to Equality', 'Right to Property', 'Right to Freedom', 'Right to Education'],
          hi: ['समानता का अधिकार', 'संपत्ति का अधिकार', 'स्वतंत्रता का अधिकार', 'शिक्षा का अधिकार'],
          hinglish: ['Right to Equality', 'Right to Property', 'Right to Freedom', 'Right to Education']
        },
        ans: 1,
        exp: {
          en: 'Right to Property was made a legal right under Article 300A.',
          hi: 'संपत्ति के अधिकार को अनुच्छेद 300A के तहत कानूनी अधिकार बना दिया गया।',
          hinglish: 'Right to Property ko Article 300A ke under legal right bana diya gaya.'
        }
      },
      {
        subject: 'Reasoning',
        q: {
          en: 'If BOOK is coded as 43, how is PEN coded? (A=1, B=2...)',
          hi: 'यदि BOOK को 43 लिखा जाता है, तो PEN को कैसे लिखा जाएगा?',
          hinglish: 'Agar BOOK ka code 43 hai, toh PEN ka code kya hoga?'
        },
        options: {
          en: ['35', '33', '38', '40'],
          hi: ['35', '33', '38', '40'],
          hinglish: ['35', '33', '38', '40']
        },
        ans: 0,
        exp: {
          en: 'BOOK = 2+15+15+11 = 43. Similarly, PEN = 16+5+14 = 35.',
          hi: 'BOOK = 2+15+15+11 = 43। इसी प्रकार PEN = 16+5+14 = 35।',
          hinglish: 'BOOK = 2+15+15+11 = 43. Waise hi PEN = 16+5+14 = 35.'
        }
      },
      {
        subject: 'Maths',
        q: {
          en: 'The average of 5 consecutive odd numbers is 27. What is the largest number?',
          hi: '5 क्रमागत विषम संख्याओं का औसत 27 है। सबसे बड़ी संख्या क्या है?',
          hinglish: '5 consecutive odd numbers ka average 27 hai. Sabse bada number kya hoga?'
        },
        options: {
          en: ['29', '31', '33', '25'],
          hi: ['29', '31', '33', '25'],
          hinglish: ['29', '31', '33', '25']
        },
        ans: 1,
        exp: {
          en: 'Middle (3rd) number = 27. So numbers are 23, 25, 27, 29, 31. Largest = 31.',
          hi: 'मध्य संख्या = 27। अतः संख्याएं 23, 25, 27, 29, 31 हैं। सबसे बड़ी = 31।',
          hinglish: 'Middle number = 27. Numbers hain 23, 25, 27, 29, 31. Largest = 31.'
        }
      },
      {
        subject: 'Hindi',
        q: {
          en: '"आँख का तारा होना" मुहावरे का सही अर्थ क्या है?',
          hi: '"आँख का तारा होना" मुहावरे का सही अर्थ क्या है?',
          hinglish: '"आँख का तारा होना" muhavare ka sahi arth kya hai?'
        },
        options: {
          en: ['बहुत प्यारा होना', 'धोखा देना', 'गुस्सा होना', 'नींद आना'],
          hi: ['बहुत प्यारा होना', 'धोखा देना', 'गुस्सा होना', 'नींद आना'],
          hinglish: ['बहुत प्यारा होना', 'धोखा देना', 'गुस्सा होना', 'नींद आना']
        },
        ans: 0,
        exp: {
          en: '"आँख का तारा होना" का अर्थ अत्यधिक प्रिय या बहुत प्यारा होना है।',
          hi: '"आँख का तारा होना" का अर्थ अत्यधिक प्रिय या बहुत प्यारा होना है।',
          hinglish: '"आँख का तारा होना" ka matlab bahut pyara hona hota hai.'
        }
      }
    ]
  },
  {
    id: 'mock-pro-2',
    type: 'mock',
    isFree: false,
    durationSec: 1200,
    title: {
      en: 'SSC GD Selection Booster Mock #02 (Hard Level)',
      hi: 'SSC GD सिलेक्शन बूस्टर मॉक #02 (कठिन स्तर)',
      hinglish: 'SSC GD Selection Booster Mock #02 (Hard Level)'
    },
    meta: 'High-Yield Exam Pattern • +2 / -0.25 Marking',
    questions: [
      {
        subject: 'Science',
        q: {
          en: 'Which gas is known as Laughing Gas?',
          hi: 'किस गैस को लाफिंग गैस (हंसाने वाली गैस) कहा जाता है?',
          hinglish: 'Kis gas ko Laughing Gas kaha jata hai?'
        },
        options: {
          en: ['Nitrous Oxide (N2O)', 'Nitric Oxide (NO)', 'Methane (CH4)', 'Carbon Monoxide'],
          hi: ['नाइट्रस ऑक्साइड (N2O)', 'नाइट्रिक ऑक्साइड', 'मीथेन', 'कार्बन मोनोऑक्साइड'],
          hinglish: ['Nitrous Oxide (N2O)', 'Nitric Oxide (NO)', 'Methane (CH4)', 'Carbon Monoxide']
        },
        ans: 0,
        exp: {
          en: 'Nitrous Oxide (N2O) is commonly known as Laughing Gas.',
          hi: 'नाइट्रस ऑक्साइड (N2O) को लाफिंग गैस कहा जाता है।',
          hinglish: 'Nitrous Oxide (N2O) ko Laughing Gas kehte hain.'
        }
      },
      {
        subject: 'Maths',
        q: {
          en: 'A train 150m long crosses a pole in 15 seconds. Find its speed in km/hr.',
          hi: '150 मीटर लंबी एक ट्रेन एक खंभे को 15 सेकंड में पार करती है। किमी/घंटा में गति ज्ञात करें।',
          hinglish: '150m lambi train ek pole ko 15 sec me cross karti hai. Speed km/hr me kya hogi?'
        },
        options: {
          en: ['30 km/hr', '36 km/hr', '45 km/hr', '54 km/hr'],
          hi: ['30 किमी/घंटा', '36 किमी/घंटा', '45 किमी/घंटा', '54 किमी/घंटा'],
          hinglish: ['30 km/hr', '36 km/hr', '45 km/hr', '54 km/hr']
        },
        ans: 1,
        exp: {
          en: 'Speed = 150/15 = 10 m/s. In km/hr = 10 x (18/5) = 36 km/hr.',
          hi: 'गति = 150/15 = 10 मी/से। किमी/घंटा में = 10 x (18/5) = 36 किमी/घंटा।',
          hinglish: 'Speed = 150/15 = 10 m/s. km/hr me = 10 x (18/5) = 36 km/hr.'
        }
      }
    ]
  },
  {
    id: 'pyq-2024-s1',
    type: 'pyq',
    isFree: true,
    durationSec: 900,
    title: {
      en: 'SSC GD Official Shift Paper (20 Feb 2024 • Shift 1)',
      hi: 'SSC GD पिछला पेपर (20 फरवरी 2024 • शिफ्ट 1)',
      hinglish: 'SSC GD PYQ Paper (20 Feb 2024 • Shift 1)'
    },
    meta: 'Memory-Based Official Shift • Answer Key + Solutions',
    questions: [
      {
        subject: 'GK',
        q: {
          en: 'Hornbill Festival is celebrated annually in which state?',
          hi: 'हॉर्नबिल महोत्सव प्रतिवर्ष किस राज्य में मनाया जाता है?',
          hinglish: 'Hornbill Festival har saal kis state me manaya jata hai?'
        },
        options: {
          en: ['Nagaland', 'Mizoram', 'Sikkim', 'Arunachal Pradesh'],
          hi: ['नागालैंड', 'मिजोरम', 'सिक्किम', 'अरुणाचल प्रदेश'],
          hinglish: ['Nagaland', 'Mizoram', 'Sikkim', 'Arunachal Pradesh']
        },
        ans: 0,
        exp: {
          en: 'Hornbill Festival ("Festival of Festivals") is celebrated in Nagaland every December.',
          hi: 'हॉर्नबिल महोत्सव ("त्योहारों का त्योहार") नागालैंड में मनाया जाता है।',
          hinglish: 'Hornbill Festival Nagaland me celebrate kiya jata hai.'
        }
      },
      {
        subject: 'History',
        q: {
          en: 'Who founded the Arya Samaj in 1875?',
          hi: '1875 में आर्य समाज की स्थापना किसने की थी?',
          hinglish: '1875 me Arya Samaj ki sthapana kisne ki thi?'
        },
        options: {
          en: ['Raja Ram Mohan Roy', 'Swami Dayanand Saraswati', 'Swami Vivekananda', 'Jyotiba Phule'],
          hi: ['राजा राम मोहन राय', 'स्वामी दयानंद सरस्वती', 'स्वामी विवेकानंद', 'ज्योतिबा फुले'],
          hinglish: ['Raja Ram Mohan Roy', 'Swami Dayanand Saraswati', 'Swami Vivekananda', 'Jyotiba Phule']
        },
        ans: 1,
        exp: {
          en: 'Swami Dayanand Saraswati founded Arya Samaj in Bombay in 1875 and gave the call "Back to the Vedas".',
          hi: 'स्वामी दयानंद सरस्वती ने 1875 में आर्य समाज की स्थापना की और "वेदों की ओर लौटो" का नारा दिया।',
          hinglish: 'Swami Dayanand Saraswati ne 1875 me Arya Samaj banaya aur "Back to the Vedas" ka nara diya.'
        }
      },
      {
        subject: 'Geography',
        q: {
          en: 'Which is the largest freshwater lake in India?',
          hi: 'भारत की सबसे बड़ी मीठे पानी की झील कौन सी है?',
          hinglish: 'India ki sabse badi freshwater lake kaunsi hai?'
        },
        options: {
          en: ['Chilika Lake', 'Wular Lake', 'Sambhar Lake', 'Pulicat Lake'],
          hi: ['चिल्का झील', 'वुलर झील', 'सांभर झील', 'पुलिकट झील'],
          hinglish: ['Chilika Lake', 'Wular Lake', 'Sambhar Lake', 'Pulicat Lake']
        },
        ans: 1,
        exp: {
          en: 'Wular Lake in Jammu & Kashmir is India’s largest freshwater lake.',
          hi: 'जम्मू-कश्मीर स्थित वुलर झील भारत की सबसे बड़ी मीठे पानी की झील है।',
          hinglish: 'Jammu & Kashmir ki Wular Lake India ki largest freshwater lake hai.'
        }
      }
    ]
  },
  {
    id: 'pyq-2025-s2',
    type: 'pyq',
    isFree: false,
    durationSec: 900,
    title: {
      en: 'SSC GD Shift Paper (Feb 2025 • Shift 2)',
      hi: 'SSC GD पिछला पेपर (फरवरी 2025 • शिफ्ट 2)',
      hinglish: 'SSC GD PYQ Paper (Feb 2025 • Shift 2)'
    },
    meta: 'Pro Shift Paper • Full Detailed Solutions',
    questions: [
      {
        subject: 'Polity',
        q: {
          en: 'Who administers the oath of office to the President of India?',
          hi: 'भारत के राष्ट्रपति को पद की शपथ कौन दिलाता है?',
          hinglish: 'President of India ko oath kaun dilata hai?'
        },
        options: {
          en: ['Prime Minister', 'Chief Justice of India', 'Vice President', 'Lok Sabha Speaker'],
          hi: ['प्रधानमंत्री', 'भारत के मुख्य न्यायाधीश', 'उपराष्ट्रपति', 'लोकसभा अध्यक्ष'],
          hinglish: ['Prime Minister', 'Chief Justice of India', 'Vice President', 'Lok Sabha Speaker']
        },
        ans: 1,
        exp: {
          en: 'Under Article 60, the Chief Justice of India administers the oath to the President.',
          hi: 'अनुच्छेद 60 के तहत भारत के मुख्य न्यायाधीश राष्ट्रपति को शपथ दिलाते हैं।',
          hinglish: 'Article 60 ke under Chief Justice of India President ko oath dilate hain.'
        }
      }
    ]
  }
];

const INITIAL_LEADERBOARD = [
  { rank: 1, name: 'Ankit Yadav (UP)', score: '154.5 / 160', accuracy: '96.8%', badge: 'SSF Aspirant' },
  { rank: 2, name: 'Priya Sharma (RJ)', score: '151.0 / 160', accuracy: '94.2%', badge: 'CISF Target' },
  { rank: 3, name: 'Rohit Singh (BR)', score: '148.75 / 160', accuracy: '92.5%', badge: 'Pro Cadet' },
  { rank: 4, name: 'Rahul Verma (You)', score: '142.5 / 160', accuracy: '89.1%', badge: 'Rising Star' }
];

export default function App() {
  const [lang, setLang] = useState('hinglish');
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isAdmin, setIsAdmin] = useState(false);

  const [user, setUser] = useState({
    name: 'Rahul Verma',
    email: 'rahul.gd2026@gmail.com',
    targetForce: 'CISF / SSF',
    streak: 14
  });
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState('login');
  const [authForm, setAuthForm] = useState({ name: '', email: '', password: '' });

  const [subjects, setSubjects] = useState(INITIAL_SUBJECTS);
  const [unlockedSubjects, setUnlockedSubjects] = useState(['gk', 'maths']);
  const [hasFullPackage, setHasFullPackage] = useState(false);
  const [packagePrice, setPackagePrice] = useState(499);

  const [completedChapters, setCompletedChapters] = useState(['gk-1']);
  const [bookmarkedChapters, setBookmarkedChapters] = useState(['gk-1', 'math-1']);
  const [searchQuery, setSearchQuery] = useState('');

  const [selectedSubjectId, setSelectedSubjectId] = useState(null);
  const [selectedChapterId, setSelectedChapterId] = useState(null);
  const [readerTab, setReaderTab] = useState('notes');
  const [chapterQuizAns, setChapterQuizAns] = useState({});
  const [chapterQuizSubmitted, setChapterQuizSubmitted] = useState(false);

  const [activeTest, setActiveTest] = useState(null);
  const [testIdx, setTestIdx] = useState(0);
  const [testAnswers, setTestAnswers] = useState({});
  const [testMarked, setTestMarked] = useState({});
  const [timeLeft, setTimeLeft] = useState(0);
  const [showSubmitConfirm, setShowSubmitConfirm] = useState(false);
  const [testResult, setTestResult] = useState(null);
  const [recentResults, setRecentResults] = useState([
    { title: 'SSC GD Live Mock #01', score: '142.5 / 160', accuracy: '89.1%', date: 'Today' },
    { title: '20 Feb 2024 Shift 1 PYQ', score: '138.0 / 160', accuracy: '86.4%', date: 'Yesterday' }
  ]);

  const [checkoutItem, setCheckoutItem] = useState(null);
  const [couponInput, setCouponInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [isProcessingPay, setIsProcessingPay] = useState(false);
  const [purchases, setPurchases] = useState([
    {
      id: 'pay_Rzp98K21GD',
      item: 'General Knowledge (Static GK)',
      amount: 100,
      email: 'rahul.gd2026@gmail.com',
      status: 'Verified',
      date: '14 Dec 2026'
    }
  ]);

  const [coupons, setCoupons] = useState([
    { code: 'GD2026', discountPercent: 20 },
    { code: 'PATHSHAL10', discountPercent: 10 }
  ]);
  const [announcement, setAnnouncement] = useState(
    'SSC GD 2026 All-India Live CBT Mock #01 is LIVE! Use code GD2026 for 20% OFF on Full Pack.'
  );
  const [newChapterForm, setNewChapterForm] = useState({
    subjectId: 'gk',
    title: '',
    notes: '',
    fact: ''
  });
  const [newCouponForm, setNewCouponForm] = useState({ code: '', discountPercent: 15 });
  const [toast, setToast] = useState('');

  const ui = UI_TEXT[lang] || UI_TEXT.en;

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3200);
  };

  const t = (obj) => {
    if (!obj) return '';
    if (typeof obj === 'string') return obj;
    return obj[lang] || obj.en || '';
  };

  const hasAccess = (sub) => {
    if (hasFullPackage || sub.isFreeDemo) return true;
    return unlockedSubjects.includes(sub.id);
  };

  const totalChaptersCount = useMemo(
    () => subjects.reduce((acc, s) => acc + s.chapters.length, 0),
    [subjects]
  );

  const progressPercent = Math.round(
    (completedChapters.length / Math.max(totalChaptersCount, 1)) * 100
  );

  useEffect(() => {
    if (!activeTest || testResult) return;
    if (timeLeft <= 0) {
      handleFinishTest();
      return;
    }
    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [activeTest, timeLeft, testResult]);

  const formatTimer = (sec) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const startTest = (test) => {
    if (!test.isFree && !hasFullPackage) {
      setCheckoutItem({
        type: 'full',
        id: 'full-pack',
        title: ui.fullPackageTitle,
        price: packagePrice
      });
      return;
    }
    setActiveTest(test);
    setTestIdx(0);
    setTestAnswers({});
    setTestMarked({});
    setTestResult(null);
    setShowSubmitConfirm(false);
    setTimeLeft(test.durationSec);
  };

  const handleFinishTest = () => {
    if (!activeTest) return;
    let correct = 0;
    let wrong = 0;
    let unattempted = 0;
    const subjectStats = {};

    activeTest.questions.forEach((q, idx) => {
      if (!subjectStats[q.subject]) {
        subjectStats[q.subject] = { total: 0, correct: 0 };
      }
      subjectStats[q.subject].total += 1;

      if (testAnswers[idx] === undefined) {
        unattempted += 1;
      } else if (testAnswers[idx] === q.ans) {
        correct += 1;
        subjectStats[q.subject].correct += 1;
      } else {
        wrong += 1;
      }
    });

    const rawScore = correct * 2 - wrong * 0.25;
    const maxScore = activeTest.questions.length * 2;
    const attempted = correct + wrong;
    const accuracy = attempted > 0 ? Math.round((correct / attempted) * 100) : 0;

    const weakSubjects = Object.entries(subjectStats)
      .filter(([, st]) => st.correct / st.total < 0.6)
      .map(([subName]) => subName);

    const res = {
      correct,
      wrong,
      unattempted,
      rawScore: rawScore.toFixed(2),
      maxScore,
      accuracy,
      weakSubjects
    };

    setTestResult(res);
    setShowSubmitConfirm(false);
    setRecentResults((prev) => [
      {
        title: t(activeTest.title),
        score: `${res.rawScore} / ${maxScore}`,
        accuracy: `${accuracy}%`,
        date: 'Just now'
      },
      ...prev
    ]);
  };

  const handleApplyCoupon = () => {
    const found = coupons.find(
      (c) => c.code.toLowerCase() === couponInput.trim().toLowerCase()
    );
    if (found) {
      setAppliedCoupon(found);
      showToast(`Coupon ${found.code} applied (${found.discountPercent}% OFF)!`);
    } else {
      showToast('Invalid coupon code. Try GD2026');
    }
  };

  const getFinalCheckoutPrice = () => {
    if (!checkoutItem) return 0;
    if (!appliedCoupon) return checkoutItem.price;
    return Math.max(
      1,
      Math.round(checkoutItem.price * (1 - appliedCoupon.discountPercent / 100))
    );
  };

  const handleRazorpayConfirm = () => {
    if (!checkoutItem) return;
    setIsProcessingPay(true);
    setTimeout(() => {
      const finalAmt = getFinalCheckoutPrice();
      const orderId = 'pay_Rzp' + Math.floor(100000 + Math.random() * 900000);

      if (checkoutItem.type === 'full') {
        setHasFullPackage(true);
      } else {
        setUnlockedSubjects((prev) => [...new Set([...prev, checkoutItem.id])]);
      }

      setPurchases((prev) => [
        {
          id: orderId,
          item: checkoutItem.title,
          amount: finalAmt,
          email: user.email,
          status: 'Verified',
          date: 'Today'
        },
        ...prev
      ]);

      setIsProcessingPay(false);
      setCheckoutItem(null);
      setAppliedCoupon(null);
      setCouponInput('');
      showToast(`Payment Verified (${orderId})! Content Unlocked.`);
    }, 900);
  };

  const handleDownloadNotes = (subject, chapter) => {
    const content = [
      '========================================',
      'GD PATHSHAL - SSC GD 2026 STUDY NOTES',
      'Tagline: Study Smart. Practice Hard. Crack SSC GD.',
      '========================================',
      `Subject: ${t(subject.title)}`,
      `Chapter: ${t(chapter.title)}`,
      '',
      '--- DETAILED NOTES ---',
      t(chapter.notes),
      '',
      '--- EXAM TONIC IMPORTANT FACTS ---',
      ...chapter.facts.map((f, i) => `${i + 1}. ${t(f)}`),
      '',
      '--- EXAM TRICK / EXAMPLE ---',
      t(chapter.example)
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `GD-PATHSHAL-${chapter.id}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Study notes downloaded!');
  };

  const selectedSubject = subjects.find((s) => s.id === selectedSubjectId) || null;
  const selectedChapter =
    selectedSubject?.chapters.find((c) => c.id === selectedChapterId) || null;

  const filteredSubjects = useMemo(() => {
    if (!searchQuery.trim()) return subjects;
    const q = searchQuery.toLowerCase();
    return subjects.filter(
      (s) =>
        t(s.title).toLowerCase().includes(q) ||
        t(s.desc).toLowerCase().includes(q) ||
        s.chapters.some((c) => t(c.title).toLowerCase().includes(q))
    );
  }, [subjects, searchQuery, lang]);

  return (
    <div className="min-h-screen bg-[#070d1f] text-slate-100 pb-24 md:pb-10 font-sans selection:bg-orange-500 selection:text-white">
      {/* Toast Notification */}
      {toast && (
        <div className="fixed top-20 right-4 z-50 bg-emerald-600 text-white px-4 py-2.5 rounded-xl shadow-2xl border border-emerald-400/40 flex items-center gap-2 text-sm font-medium animate-bounce">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      {/* Top Sticky Header */}
      <header className="sticky top-0 z-40 bg-[#091128]/95 backdrop-blur-md border-b border-slate-800/80">
        <div className="max-w-6xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-2">
          {/* Brand Logo */}
          <button
            onClick={() => {
              setSelectedSubjectId(null);
              setSelectedChapterId(null);
              setActiveTab('dashboard');
            }}
            className="flex items-center gap-2.5 text-left"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-amber-600 flex items-center justify-center shadow-lg shadow-orange-500/20 shrink-0">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold tracking-tight text-base sm:text-lg text-white">
                  GD <span className="text-orange-400">PATHSHAL</span>
                </span>
                {hasFullPackage && (
                  <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40">
                    PRO
                  </span>
                )}
              </div>
              <p className="text-[10px] text-slate-400 hidden sm:block">{ui.tagline}</p>
            </div>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1 bg-[#0e1938] p-1 rounded-xl border border-slate-800">
            {[
              { id: 'dashboard', label: ui.dashboard },
              { id: 'courses', label: ui.courses },
              { id: 'tests', label: ui.mockTests },
              { id: 'pyq', label: ui.pyq },
              { id: 'profile', label: ui.profile }
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setIsAdmin(false);
                  setSelectedSubjectId(null);
                  setSelectedChapterId(null);
                  setActiveTab(item.id);
                }}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition ${
                  !isAdmin && activeTab === item.id
                    ? 'bg-orange-500 text-white shadow'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Right Controls: Language Switcher + Admin + User */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* Trilingual Switcher */}
            <div className="flex items-center bg-[#0e1938] border border-slate-700/80 rounded-lg p-0.5 text-[11px] font-bold">
              {[
                { id: 'en', label: 'EN' },
                { id: 'hi', label: 'हिंदी' },
                { id: 'hinglish', label: 'Hinglish' }
              ].map((l) => (
                <button
                  key={l.id}
                  onClick={() => setLang(l.id)}
                  className={`px-2 py-1 rounded-md transition ${
                    lang === l.id
                      ? 'bg-orange-500 text-white'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {l.label}
                </button>
              ))}
            </div>

            {/* Admin Toggle */}
            <button
              onClick={() => setIsAdmin((prev) => !prev)}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-bold border flex items-center gap-1 transition ${
                isAdmin
                  ? 'bg-rose-600 border-rose-400 text-white'
                  : 'bg-[#0e1938] border-slate-700 text-slate-300 hover:border-orange-500/60'
              }`}
              title="Toggle Admin Panel"
            >
              <Shield className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{ui.admin}</span>
            </button>

            {/* User Pill */}
            <button
              onClick={() => setShowAuthModal(true)}
              className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-orange-400 hover:border-orange-500"
              title={user.email}
            >
              <User className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Live Announcement Banner */}
      {announcement && (
        <div className="bg-gradient-to-r from-orange-600/20 via-amber-500/15 to-orange-600/20 border-b border-orange-500/30 px-4 py-2">
          <div className="max-w-6xl mx-auto flex items-center justify-center gap-2 text-xs text-amber-200 font-medium text-center">
            <Megaphone className="w-3.5 h-3.5 text-orange-400 shrink-0" />
            <span>{announcement}</span>
          </div>
        </div>
      )}

      {/* Main Container */}
      <main className="max-w-6xl mx-auto px-3 sm:px-6 pt-5">
        {/* ================= ADMIN PANEL ================= */}
        {isAdmin ? (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 bg-[#0d1630] border border-rose-500/30 p-4 rounded-2xl">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-rose-400">
                  GD PATHSHAL • Admin Control Center
                </span>
                <h1 className="text-xl font-extrabold text-white mt-0.5">
                  Platform Revenue, Courses & Payment Verification
                </h1>
              </div>
              <button
                onClick={() => setIsAdmin(false)}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-white"
              >
                Exit Admin Mode
              </button>
            </div>

            {/* Admin KPI Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              <div className="bg-[#0d1630] border border-slate-800 p-4 rounded-2xl">
                <div className="flex items-center justify-between text-slate-400 text-xs">
                  <span>Registered Cadets</span>
                  <Users className="w-4 h-4 text-blue-400" />
                </div>
                <p className="text-2xl font-extrabold text-white mt-2">1,482</p>
                <p className="text-[11px] text-emerald-400 mt-1">+64 this week</p>
              </div>
              <div className="bg-[#0d1630] border border-slate-800 p-4 rounded-2xl">
                <div className="flex items-center justify-between text-slate-400 text-xs">
                  <span>PRO Full Pack Sales</span>
                  <Award className="w-4 h-4 text-orange-400" />
                </div>
                <p className="text-2xl font-extrabold text-white mt-2">
                  {hasFullPackage ? 319 : 318}
                </p>
                <p className="text-[11px] text-slate-400 mt-1">@ ₹{packagePrice} each</p>
              </div>
              <div className="bg-[#0d1630] border border-slate-800 p-4 rounded-2xl">
                <div className="flex items-center justify-between text-slate-400 text-xs">
                  <span>Individual Book Sales</span>
                  <BookOpen className="w-4 h-4 text-purple-400" />
                </div>
                <p className="text-2xl font-extrabold text-white mt-2">
                  {410 + purchases.length}
                </p>
                <p className="text-[11px] text-slate-400 mt-1">@ ₹100 / subject</p>
              </div>
              <div className="bg-[#0d1630] border border-slate-800 p-4 rounded-2xl">
                <div className="flex items-center justify-between text-slate-400 text-xs">
                  <span>Total Revenue</span>
                  <IndianRupee className="w-4 h-4 text-emerald-400" />
                </div>
                <p className="text-2xl font-extrabold text-emerald-400 mt-2">
                  ₹
                  {(
                    199682 +
                    purchases.reduce((acc, p) => (p.status === 'Verified' ? acc + p.amount : acc), 0)
                  ).toLocaleString('en-IN')}
                </p>
                <p className="text-[11px] text-emerald-300 mt-1">Razorpay Verified</p>
              </div>
            </div>

            {/* Admin Actions Grid */}
            <div className="grid md:grid-cols-2 gap-5">
              {/* Add Chapter to Any Subject */}
              <div className="bg-[#0d1630] border border-slate-800 p-5 rounded-2xl space-y-3">
                <h2 className="font-bold text-white flex items-center gap-2">
                  <Plus className="w-4 h-4 text-orange-400" />
                  Add New Chapter & Notes
                </h2>
                <select
                  value={newChapterForm.subjectId}
                  onChange={(e) =>
                    setNewChapterForm({ ...newChapterForm, subjectId: e.target.value })
                  }
                  className="w-full bg-[#070d1f] border border-slate-700 rounded-xl px-3 py-2 text-xs text-white"
                >
                  {subjects.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.title.en}
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  placeholder="Chapter Title (e.g., Census 2011 Key Highlights)"
                  value={newChapterForm.title}
                  onChange={(e) =>
                    setNewChapterForm({ ...newChapterForm, title: e.target.value })
                  }
                  className="w-full bg-[#070d1f] border border-slate-700 rounded-xl px-3 py-2 text-xs text-white"
                />
                <textarea
                  rows={3}
                  placeholder="Detailed study notes..."
                  value={newChapterForm.notes}
                  onChange={(e) =>
                    setNewChapterForm({ ...newChapterForm, notes: e.target.value })
                  }
                  className="w-full bg-[#070d1f] border border-slate-700 rounded-xl px-3 py-2 text-xs text-white"
                />
                <input
                  type="text"
                  placeholder="Important Exam Fact..."
                  value={newChapterForm.fact}
                  onChange={(e) =>
                    setNewChapterForm({ ...newChapterForm, fact: e.target.value })
                  }
                  className="w-full bg-[#070d1f] border border-slate-700 rounded-xl px-3 py-2 text-xs text-white"
                />
                <button
                  onClick={() => {
                    if (!newChapterForm.title.trim() || !newChapterForm.notes.trim()) {
                      showToast('Enter chapter title and notes first');
                      return;
                    }
                    const newChap = {
                      id: 'chap-' + Date.now(),
                      title: {
                        en: newChapterForm.title,
                        hi: newChapterForm.title,
                        hinglish: newChapterForm.title
                      },
                      notes: {
                        en: newChapterForm.notes,
                        hi: newChapterForm.notes,
                        hinglish: newChapterForm.notes
                      },
                      facts: [
                        {
                          en: newChapterForm.fact || 'High-probability SSC GD exam topic.',
                          hi: newChapterForm.fact || 'SSC GD परीक्षा के लिए महत्वपूर्ण तथ्य।',
                          hinglish: newChapterForm.fact || 'SSC GD exam ke liye important fact.'
                        }
                      ],
                      example: {
                        en: 'Revise this chapter twice before attempting the CBT mock.',
                        hi: 'CBT मॉक से पहले इस अध्याय को दो बार दोहराएं।',
                        hinglish: 'CBT mock se pehle is chapter ko 2 baar revise karein.'
                      },
                      mcqs: []
                    };
                    setSubjects((prev) =>
                      prev.map((s) =>
                        s.id === newChapterForm.subjectId
                          ? { ...s, chapters: [...s.chapters, newChap] }
                          : s
                      )
                    );
                    setNewChapterForm({ ...newChapterForm, title: '', notes: '', fact: '' });
                    showToast('New chapter published to student portal!');
                  }}
                  className="w-full py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-xs font-bold text-white"
                >
                  Publish Chapter Now
                </button>
              </div>

              {/* Pricing, Coupons & Announcements */}
              <div className="bg-[#0d1630] border border-slate-800 p-5 rounded-2xl space-y-4">
                <div>
                  <h2 className="font-bold text-white flex items-center gap-2 mb-2">
                    <Megaphone className="w-4 h-4 text-amber-400" />
                    Live Announcement Banner
                  </h2>
                  <input
                    type="text"
                    value={announcement}
                    onChange={(e) => setAnnouncement(e.target.value)}
                    className="w-full bg-[#070d1f] border border-slate-700 rounded-xl px-3 py-2 text-xs text-white"
                  />
                </div>

                <div>
                  <h3 className="font-bold text-white text-xs mb-2 flex items-center gap-1.5">
                    <Tag className="w-3.5 h-3.5 text-emerald-400" />
                    Promo Coupons & Full Pack Price (₹{packagePrice})
                  </h3>
                  <div className="flex gap-2 mb-2">
                    <input
                      type="text"
                      placeholder="CODE (e.g. GD50)"
                      value={newCouponForm.code}
                      onChange={(e) =>
                        setNewCouponForm({ ...newCouponForm, code: e.target.value.toUpperCase() })
                      }
                      className="flex-1 bg-[#070d1f] border border-slate-700 rounded-xl px-3 py-2 text-xs text-white"
                    />
                    <input
                      type="number"
                      value={newCouponForm.discountPercent}
                      onChange={(e) =>
                        setNewCouponForm({
                          ...newCouponForm,
                          discountPercent: Number(e.target.value)
                        })
                      }
                      className="w-20 bg-[#070d1f] border border-slate-700 rounded-xl px-3 py-2 text-xs text-white"
                    />
                    <button
                      onClick={() => {
                        if (!newCouponForm.code.trim()) return;
                        setCoupons((prev) => [...prev, newCouponForm]);
                        setNewCouponForm({ code: '', discountPercent: 15 });
                        showToast('Coupon created!');
                      }}
                      className="px-3 py-2 rounded-xl bg-emerald-600 text-xs font-bold text-white"
                    >
                      Add
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {coupons.map((c) => (
                      <span
                        key={c.code}
                        className="px-2.5 py-1 rounded-lg bg-slate-800 border border-slate-700 text-[11px] font-mono text-amber-300 flex items-center gap-1.5"
                      >
                        {c.code} ({c.discountPercent}% OFF)
                        <button
                          onClick={() =>
                            setCoupons((prev) => prev.filter((x) => x.code !== c.code))
                          }
                        >
                          <Trash2 className="w-3 h-3 text-rose-400" />
                        </button>
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Razorpay Payment Ledger */}
            <div className="bg-[#0d1630] border border-slate-800 p-5 rounded-2xl">
              <h2 className="font-bold text-white mb-3 flex items-center gap-2">
                <CreditCard className="w-4 h-4 text-orange-400" />
                Razorpay Payment Ledger & Refund Control
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="text-slate-400 border-b border-slate-800">
                    <tr>
                      <th className="py-2 pr-3">Razorpay ID</th>
                      <th className="py-2 pr-3">Student Email</th>
                      <th className="py-2 pr-3">Package / Book</th>
                      <th className="py-2 pr-3">Amount</th>
                      <th className="py-2 pr-3">Status</th>
                      <th className="py-2">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/70">
                    {purchases.map((p) => (
                      <tr key={p.id}>
                        <td className="py-2.5 pr-3 font-mono text-slate-300">{p.id}</td>
                        <td className="py-2.5 pr-3 text-slate-300">{p.email}</td>
                        <td className="py-2.5 pr-3 font-semibold text-white">{p.item}</td>
                        <td className="py-2.5 pr-3 text-emerald-400 font-bold">₹{p.amount}</td>
                        <td className="py-2.5 pr-3">
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                              p.status === 'Verified'
                                ? 'bg-emerald-500/20 text-emerald-300'
                                : 'bg-rose-500/20 text-rose-300'
                            }`}
                          >
                            {p.status}
                          </span>
                        </td>
                        <td className="py-2.5">
                          {p.status === 'Verified' && (
                            <button
                              onClick={() => {
                                setPurchases((prev) =>
                                  prev.map((x) =>
                                    x.id === p.id ? { ...x, status: 'Refunded' } : x
                                  )
                                );
                                showToast(`Refund initiated for ${p.id}`);
                              }}
                              className="text-rose-400 hover:underline font-semibold"
                            >
                              Refund
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        ) : selectedSubject && selectedChapter ? (
          /* ================= CHAPTER READER & PRACTICE QUIZ ================= */
          <div className="space-y-4">
            <button
              onClick={() => {
                setSelectedChapterId(null);
                setChapterQuizAns({});
                setChapterQuizSubmitted(false);
              }}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-orange-400 hover:text-orange-300"
            >
              <ChevronLeft className="w-4 h-4" />
              Back to {t(selectedSubject.title)}
            </button>

            <div className="bg-[#0d1630] border border-slate-800 rounded-2xl p-4 sm:p-6">
              <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-slate-800">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-orange-400">
                    {t(selectedSubject.title)}
                  </span>
                  <h1 className="text-lg sm:text-2xl font-extrabold text-white mt-1">
                    {t(selectedChapter.title)}
                  </h1>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      setBookmarkedChapters((prev) =>
                        prev.includes(selectedChapter.id)
                          ? prev.filter((id) => id !== selectedChapter.id)
                          : [...prev, selectedChapter.id]
                      );
                      showToast('Bookmark updated');
                    }}
                    className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-400"
                    title="Bookmark Chapter"
                  >
                    {bookmarkedChapters.includes(selectedChapter.id) ? (
                      <BookmarkCheck className="w-4 h-4" />
                    ) : (
                      <Bookmark className="w-4 h-4" />
                    )}
                  </button>
                  <button
                    onClick={() => handleDownloadNotes(selectedSubject, selectedChapter)}
                    className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-white flex items-center gap-1.5"
                  >
                    <Download className="w-3.5 h-3.5 text-orange-400" />
                    <span>{ui.downloadNotes}</span>
                  </button>
                </div>
              </div>

              {/* Reader Sub-Tabs */}
              <div className="flex gap-2 my-4">
                {[
                  { id: 'notes', label: ui.notesTab },
                  { id: 'facts', label: ui.factsTab },
                  { id: 'quiz', label: `${ui.practiceTab} (${selectedChapter.mcqs.length})` }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setReaderTab(tab.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                      readerTab === tab.id
                        ? 'bg-orange-500 text-white'
                        : 'bg-[#070d1f] text-slate-300 border border-slate-800'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {readerTab === 'notes' && (
                <div className="space-y-4">
                  <div className="bg-[#070d1f] border border-slate-800/90 rounded-2xl p-4 sm:p-5 leading-relaxed text-sm sm:text-base text-slate-200">
                    {t(selectedChapter.notes)}
                  </div>
                  <div className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-4">
                    <p className="text-xs font-bold text-amber-300 uppercase mb-1">
                      Exam Shortcut & Example
                    </p>
                    <p className="text-sm text-amber-100">{t(selectedChapter.example)}</p>
                  </div>
                </div>
              )}

              {readerTab === 'facts' && (
                <div className="space-y-3">
                  {selectedChapter.facts.map((fact, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-3 bg-[#070d1f] border border-slate-800 p-4 rounded-xl"
                    >
                      <span className="w-6 h-6 rounded-full bg-orange-500/20 text-orange-400 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                        {i + 1}
                      </span>
                      <p className="text-sm text-slate-200">{t(fact)}</p>
                    </div>
                  ))}
                </div>
              )}

              {readerTab === 'quiz' && (
                <div className="space-y-4">
                  {selectedChapter.mcqs.length === 0 ? (
                    <p className="text-sm text-slate-400">
                      Practice questions will be added soon for this chapter.
                    </p>
                  ) : (
                    <>
                      {selectedChapter.mcqs.map((q, qIdx) => (
                        <div
                          key={q.id}
                          className="bg-[#070d1f] border border-slate-800 rounded-2xl p-4 space-y-3"
                        >
                          <p className="font-bold text-sm text-white">
                            Q{qIdx + 1}. {t(q.q)}
                          </p>
                          <div className="grid sm:grid-cols-2 gap-2">
                            {(q.options[lang] || q.options.en).map((opt, optIdx) => {
                              const picked = chapterQuizAns[qIdx] === optIdx;
                              const isCorrect = q.ans === optIdx;
                              let btnStyle =
                                'bg-[#0d1630] border-slate-800 text-slate-200 hover:border-slate-600';
                              if (chapterQuizSubmitted) {
                                if (isCorrect)
                                  btnStyle =
                                    'bg-emerald-500/20 border-emerald-500 text-emerald-200';
                                else if (picked)
                                  btnStyle = 'bg-rose-500/20 border-rose-500 text-rose-200';
                              } else if (picked) {
                                btnStyle = 'bg-orange-500/20 border-orange-500 text-orange-200';
                              }

                              return (
                                <button
                                  key={optIdx}
                                  disabled={chapterQuizSubmitted}
                                  onClick={() =>
                                    setChapterQuizAns({ ...chapterQuizAns, [qIdx]: optIdx })
                                  }
                                  className={`text-left px-3.5 py-2.5 rounded-xl border text-xs font-semibold transition ${btnStyle}`}
                                >
                                  {String.fromCharCode(65 + optIdx)}. {opt}
                                </button>
                              );
                            })}
                          </div>
                          {chapterQuizSubmitted && (
                            <div className="text-xs text-emerald-300 bg-emerald-950/50 border border-emerald-700/40 p-3 rounded-xl">
                              <strong>Explanation:</strong> {t(q.exp)}
                            </div>
                          )}
                        </div>
                      ))}
                      <button
                        onClick={() => setChapterQuizSubmitted(true)}
                        className="px-5 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-xs font-bold text-white"
                      >
                        Check Answers & Explanations
                      </button>
                    </>
                  )}
                </div>
              )}

              {/* Mark Completed Footer */}
              <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between">
                <button
                  onClick={() => {
                    if (!completedChapters.includes(selectedChapter.id)) {
                      setCompletedChapters([...completedChapters, selectedChapter.id]);
                      showToast('Chapter marked completed! +10 XP');
                    }
                  }}
                  className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 ${
                    completedChapters.includes(selectedChapter.id)
                      ? 'bg-emerald-600/20 text-emerald-300 border border-emerald-500/40'
                      : 'bg-emerald-600 hover:bg-emerald-500 text-white'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>
                    {completedChapters.includes(selectedChapter.id)
                      ? ui.completedBadge
                      : ui.markComplete}
                  </span>
                </button>
              </div>
            </div>
          </div>
        ) : selectedSubject ? (
          /* ================= SUBJECT CHAPTER LIST ================= */
          <div className="space-y-4">
            <button
              onClick={() => setSelectedSubjectId(null)}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-orange-400 hover:text-orange-300"
            >
              <ChevronLeft className="w-4 h-4" />
              All 11 SSC GD Subjects
            </button>

            <div className="bg-[#0d1630] border border-slate-800 rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="px-2.5 py-0.5 rounded-md bg-orange-500/20 text-orange-300 text-[11px] font-bold">
                  {selectedSubject.code}
                </span>
                <h1 className="text-xl sm:text-2xl font-extrabold text-white mt-1.5">
                  {t(selectedSubject.title)}
                </h1>
                <p className="text-xs sm:text-sm text-slate-400 mt-1">
                  {t(selectedSubject.desc)}
                </p>
              </div>
              {!hasAccess(selectedSubject) && (
                <button
                  onClick={() =>
                    setCheckoutItem({
                      type: 'subject',
                      id: selectedSubject.id,
                      title: t(selectedSubject.title),
                      price: selectedSubject.price
                    })
                  }
                  className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-xs font-extrabold text-white shadow-lg"
                >
                  {ui.buySubject} • ₹{selectedSubject.price}
                </button>
              )}
            </div>

            <div className="space-y-3">
              {selectedSubject.chapters.map((chap, index) => {
                const isDone = completedChapters.includes(chap.id);
                const unlocked = hasAccess(selectedSubject);
                return (
                  <div
                    key={chap.id}
                    className="bg-[#0d1630] border border-slate-800 hover:border-orange-500/50 rounded-2xl p-4 flex items-center justify-between gap-3 transition"
                  >
                    <div className="flex items-center gap-3.5">
                      <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center font-extrabold text-xs shrink-0 ${
                          isDone
                            ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                            : 'bg-slate-800 text-orange-400'
                        }`}
                      >
                        {isDone ? <Check className="w-4 h-4" /> : `0${index + 1}`}
                      </div>
                      <div>
                        <h3 className="font-bold text-sm sm:text-base text-white">
                          {t(chap.title)}
                        </h3>
                        <p className="text-[11px] text-slate-400 mt-0.5">
                          Notes + {chap.facts.length} Exam Facts + {chap.mcqs.length} MCQs
                        </p>
                      </div>
                    </div>

                    {unlocked ? (
                      <button
                        onClick={() => {
                          setSelectedChapterId(chap.id);
                          setReaderTab('notes');
                          setChapterQuizAns({});
                          setChapterQuizSubmitted(false);
                        }}
                        className="px-3.5 py-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-xs font-bold text-white flex items-center gap-1 shrink-0"
                      >
                        <span>{ui.startReading}</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    ) : (
                      <button
                        onClick={() =>
                          setCheckoutItem({
                            type: 'subject',
                            id: selectedSubject.id,
                            title: t(selectedSubject.title),
                            price: selectedSubject.price
                          })
                        }
                        className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-amber-300 flex items-center gap-1.5 shrink-0"
                      >
                        <Lock className="w-3.5 h-3.5" />
                        <span>₹{selectedSubject.price}</span>
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ) : activeTab === 'dashboard' ? (
          /* ================= STUDENT DASHBOARD ================= */
          <div className="space-y-6">
            {/* Hero Welcome & Full Pack Banner */}
            <div className="bg-gradient-to-br from-[#101c42] via-[#0d1630] to-[#1a1325] border border-orange-500/30 rounded-3xl p-5 sm:p-6 relative overflow-hidden">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
                <div className="space-y-2 max-w-xl">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-orange-500/15 border border-orange-500/30 text-orange-300 text-[11px] font-bold">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>SSC GD CONSTABLE 2026 TARGET</span>
                  </div>
                  <h1 className="text-xl sm:text-2xl font-extrabold text-white">
                    {ui.welcome}, {user.name.split(' ')[0]}!
                  </h1>
                  <p className="text-xs sm:text-sm text-slate-300">
                    {ui.fullPackageSub}
                  </p>
                </div>

                {hasFullPackage ? (
                  <div className="bg-emerald-500/15 border border-emerald-400/40 px-4 py-3 rounded-2xl flex items-center gap-3">
                    <Award className="w-7 h-7 text-emerald-400 shrink-0" />
                    <div>
                      <p className="text-xs font-extrabold text-emerald-300">
                        {ui.unlockedAll}
                      </p>
                      <p className="text-[11px] text-slate-300">
                        All 11 Books & CBT Mocks Unlocked
                      </p>
                    </div>
                  </div>
                ) : (
                  <button
                    onClick={() =>
                      setCheckoutItem({
                        type: 'full',
                        id: 'full-pack',
                        title: ui.fullPackageTitle,
                        price: packagePrice
                      })
                    }
                    className="px-5 py-3.5 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-extrabold text-xs sm:text-sm shadow-xl shadow-orange-500/25 flex items-center justify-center gap-2 shrink-0"
                  >
                    <Zap className="w-4 h-4" />
                    <span>
                      {ui.unlockAll} • ₹{packagePrice}
                    </span>
                  </button>
                )}
              </div>

              {/* Overall Progress Bar */}
              <div className="mt-5 pt-4 border-t border-slate-800/80">
                <div className="flex justify-between text-xs font-bold mb-1.5">
                  <span className="text-slate-300">{ui.totalProgress}</span>
                  <span className="text-orange-400">
                    {completedChapters.length}/{totalChaptersCount} Chapters ({progressPercent}%)
                  </span>
                </div>
                <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-orange-500 to-amber-400 rounded-full transition-all duration-500"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>
            </div>

            {/* 4 Key Stat Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              <div className="bg-[#0d1630] border border-slate-800 p-4 rounded-2xl">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>{ui.completed}</span>
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                </div>
                <p className="text-2xl font-extrabold text-white mt-1.5">
                  {completedChapters.length}{' '}
                  <span className="text-xs font-normal text-slate-400">
                    / {totalChaptersCount - completedChapters.length} {ui.pending}
                  </span>
                </p>
              </div>

              <div className="bg-[#0d1630] border border-slate-800 p-4 rounded-2xl">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>{ui.mockScore}</span>
                  <Target className="w-4 h-4 text-orange-400" />
                </div>
                <p className="text-2xl font-extrabold text-white mt-1.5">
                  {recentResults[0]?.score.split('/')[0] || '142.5'}
                  <span className="text-xs font-normal text-slate-400"> / 160</span>
                </p>
              </div>

              <div className="bg-[#0d1630] border border-slate-800 p-4 rounded-2xl">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>{ui.accuracy}</span>
                  <Trophy className="w-4 h-4 text-amber-400" />
                </div>
                <p className="text-2xl font-extrabold text-emerald-400 mt-1.5">
                  {recentResults[0]?.accuracy || '89.1%'}
                </p>
              </div>

              <div className="bg-[#0d1630] border border-slate-800 p-4 rounded-2xl">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>{ui.streak}</span>
                  <Flame className="w-4 h-4 text-orange-500" />
                </div>
                <p className="text-2xl font-extrabold text-orange-400 mt-1.5">
                  {user.streak} {ui.days}
                </p>
              </div>
            </div>

            {/* Quick Start Subjects Preview */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-extrabold text-base sm:text-lg text-white">
                  11 SSC GD Subjects & Books
                </h2>
                <button
                  onClick={() => setActiveTab('courses')}
                  className="text-xs font-bold text-orange-400 hover:underline flex items-center gap-1"
                >
                  View All <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {subjects.slice(0, 6).map((sub) => {
                  const unlocked = hasAccess(sub);
                  return (
                    <div
                      key={sub.id}
                      onClick={() => setSelectedSubjectId(sub.id)}
                      className="cursor-pointer bg-[#0d1630] border border-slate-800 hover:border-orange-500/60 p-4 rounded-2xl transition flex flex-col justify-between gap-3"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span
                          className={`px-2.5 py-1 rounded-lg bg-gradient-to-r ${sub.color} text-[11px] font-extrabold text-white`}
                        >
                          {sub.code}
                        </span>
                        {unlocked ? (
                          <span className="text-[11px] font-bold text-emerald-400 flex items-center gap-1">
                            <Unlock className="w-3 h-3" />
                            {sub.isFreeDemo && !hasFullPackage ? ui.freePreview : 'Unlocked'}
                          </span>
                        ) : (
                          <span className="text-[11px] font-bold text-amber-300 flex items-center gap-1">
                            <Lock className="w-3 h-3" /> ₹{sub.price}
                          </span>
                        )}
                      </div>
                      <div>
                        <h3 className="font-bold text-sm text-white">{t(sub.title)}</h3>
                        <p className="text-xs text-slate-400 line-clamp-2 mt-1">{t(sub.desc)}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Leaderboard & Recent Results */}
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-[#0d1630] border border-slate-800 p-4 sm:p-5 rounded-2xl">
                <h3 className="font-extrabold text-sm text-white flex items-center gap-2 mb-3">
                  <Trophy className="w-4 h-4 text-amber-400" />
                  {ui.leaderboard}
                </h3>
                <div className="space-y-2.5">
                  {INITIAL_LEADERBOARD.map((row) => (
                    <div
                      key={row.rank}
                      className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-xs ${
                        row.rank === 4
                          ? 'bg-orange-500/15 border border-orange-500/40'
                          : 'bg-[#070d1f]'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="w-6 h-6 rounded-full bg-slate-800 font-extrabold text-amber-300 flex items-center justify-center">
                          #{row.rank}
                        </span>
                        <div>
                          <p className="font-bold text-white">{row.name}</p>
                          <p className="text-[10px] text-slate-400">{row.badge}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-extrabold text-emerald-400">{row.score}</p>
                        <p className="text-[10px] text-slate-400">{row.accuracy}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-[#0d1630] border border-slate-800 p-4 sm:p-5 rounded-2xl">
                <h3 className="font-extrabold text-sm text-white flex items-center gap-2 mb-3">
                  <Clock className="w-4 h-4 text-orange-400" />
                  {ui.recentTests}
                </h3>
                <div className="space-y-2.5">
                  {recentResults.map((r, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between bg-[#070d1f] px-3.5 py-3 rounded-xl text-xs"
                    >
                      <div>
                        <p className="font-bold text-white">{r.title}</p>
                        <p className="text-[10px] text-slate-400 mt-0.5">{r.date}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-extrabold text-orange-400">{r.score}</p>
                        <p className="text-[10px] text-emerald-400">Acc: {r.accuracy}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : activeTab === 'courses' ? (
          /* ================= ALL 11 COURSES & BOOKS ================= */
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h1 className="text-xl font-extrabold text-white">
                  SSC GD Complete Syllabus (11 Books)
                </h1>
                <p className="text-xs text-slate-400">
                  Individual Subject ₹100 • Full Package ₹{packagePrice}
                </p>
              </div>
              <div className="relative w-full sm:w-72">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={ui.searchPlaceholder}
                  className="w-full bg-[#0d1630] border border-slate-700 rounded-xl pl-9 pr-3 py-2 text-xs text-white focus:outline-none focus:border-orange-500"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredSubjects.map((sub) => {
                const unlocked = hasAccess(sub);
                return (
                  <div
                    key={sub.id}
                    className="bg-[#0d1630] border border-slate-800 rounded-2xl p-4 flex flex-col justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span
                          className={`px-2.5 py-1 rounded-lg bg-gradient-to-r ${sub.color} text-xs font-extrabold text-white`}
                        >
                          {sub.code}
                        </span>
                        <span className="text-[11px] font-semibold text-slate-400">
                          {sub.chapters.length} Chapters
                        </span>
                      </div>
                      <h3 className="font-bold text-base text-white">{t(sub.title)}</h3>
                      <p className="text-xs text-slate-400 mt-1">{t(sub.desc)}</p>
                    </div>

                    <div className="flex items-center gap-2 pt-3 border-t border-slate-800">
                      <button
                        onClick={() => setSelectedSubjectId(sub.id)}
                        className="flex-1 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-white"
                      >
                        {unlocked ? ui.startReading : 'View Chapters'}
                      </button>
                      {!unlocked && (
                        <button
                          onClick={() =>
                            setCheckoutItem({
                              type: 'subject',
                              id: sub.id,
                              title: t(sub.title),
                              price: sub.price
                            })
                          }
                          className="px-3.5 py-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-xs font-extrabold text-white"
                        >
                          ₹{sub.price}
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : activeTab === 'tests' || activeTab === 'pyq' ? (
          /* ================= CBT MOCK TESTS & PYQ PAPERS ================= */
          <div className="space-y-4">
            <div className="bg-[#0d1630] border border-slate-800 p-4 sm:p-5 rounded-2xl">
              <h1 className="text-lg sm:text-xl font-extrabold text-white">
                {activeTab === 'pyq'
                  ? 'SSC GD Previous Year Shift Papers (CBT Mode)'
                  : 'SSC GD Official Pattern CBT Mock Tests'}
              </h1>
              <p className="text-xs text-slate-400 mt-1">
                Real Exam Interface • Countdown Timer • +2 Marks Correct • -0.25 Negative Marking
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              {MOCK_TESTS.filter((m) =>
                activeTab === 'pyq' ? m.type === 'pyq' : m.type === 'mock'
              ).map((test) => {
                const canPlay = test.isFree || hasFullPackage;
                return (
                  <div
                    key={test.id}
                    className="bg-[#0d1630] border border-slate-800 rounded-2xl p-5 flex flex-col justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                            test.isFree
                              ? 'bg-emerald-500/20 text-emerald-300'
                              : 'bg-amber-500/20 text-amber-300'
                          }`}
                        >
                          {test.isFree ? 'FREE LIVE TEST' : 'PRO PACKAGE'}
                        </span>
                        <span className="text-xs text-slate-400 flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-orange-400" />
                          {Math.round(test.durationSec / 60)} Mins
                        </span>
                      </div>
                      <h3 className="font-bold text-base text-white">{t(test.title)}</h3>
                      <p className="text-xs text-slate-400 mt-1">{test.meta}</p>
                    </div>

                    <button
                      onClick={() => startTest(test)}
                      className={`w-full py-2.5 rounded-xl text-xs font-extrabold flex items-center justify-center gap-2 ${
                        canPlay
                          ? 'bg-orange-500 hover:bg-orange-600 text-white'
                          : 'bg-slate-800 hover:bg-slate-700 text-amber-300'
                      }`}
                    >
                      {canPlay ? (
                        <>
                          <Play className="w-3.5 h-3.5" />
                          <span>{ui.startTest}</span>
                        </>
                      ) : (
                        <>
                          <Lock className="w-3.5 h-3.5" />
                          <span>Unlock with Full Pack (₹{packagePrice})</span>
                        </>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          /* ================= STUDENT PROFILE, BOOKMARKS & PURCHASES ================= */
          <div className="space-y-5">
            <div className="bg-[#0d1630] border border-slate-800 rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-2xl bg-orange-500/20 border border-orange-500/40 flex items-center justify-center text-orange-400 font-extrabold text-lg">
                  {user.name[0]}
                </div>
                <div>
                  <h2 className="font-extrabold text-lg text-white">{user.name}</h2>
                  <p className="text-xs text-slate-400">{user.email}</p>
                </div>
              </div>
              <button
                onClick={() => setShowAuthModal(true)}
                className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200 flex items-center gap-1.5"
              >
                <LogOut className="w-3.5 h-3.5 text-orange-400" />
                <span>Switch Account</span>
              </button>
            </div>

            <div className="bg-[#0d1630] border border-slate-800 rounded-2xl p-5">
              <h3 className="font-bold text-sm text-white mb-3 flex items-center gap-2">
                <CreditCard className="w-4 h-4 text-emerald-400" />
                Verified Purchase History ({user.email})
              </h3>
              <div className="space-y-2.5">
                {purchases.map((p) => (
                  <div
                    key={p.id}
                    className="flex items-center justify-between bg-[#070d1f] p-3.5 rounded-xl text-xs"
                  >
                    <div>
                      <p className="font-bold text-white">{p.item}</p>
                      <p className="text-[10px] text-slate-400 font-mono mt-0.5">
                        Receipt: {p.id} • {p.date}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-extrabold text-emerald-400">₹{p.amount}</p>
                      <p className="text-[10px] text-emerald-300">{p.status}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* ================= FULLSCREEN CBT MOCK TEST ENGINE ================= */}
      {activeTest && (
        <div className="fixed inset-0 z-50 bg-[#060b19] flex flex-col">
          {/* CBT Top Bar */}
          <div className="bg-[#0d1630] border-b border-slate-800 px-4 h-14 flex items-center justify-between">
            <div className="truncate pr-2">
              <p className="text-xs font-extrabold text-orange-400">GD PATHSHAL CBT ENGINE</p>
              <p className="text-xs text-white font-semibold truncate">{t(activeTest.title)}</p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              {!testResult && (
                <div className="px-3 py-1.5 rounded-lg bg-rose-500/20 border border-rose-500/40 text-rose-300 font-mono text-xs font-extrabold flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{formatTimer(timeLeft)}</span>
                </div>
              )}
              <button
                onClick={() => setActiveTest(null)}
                className="p-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {testResult ? (
            /* Post-Exam Result & Solution Analysis */
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 max-w-4xl mx-auto w-full space-y-5">
              <div className="bg-gradient-to-br from-[#101c42] to-[#0d1630] border border-orange-500/40 rounded-3xl p-5 text-center">
                <Trophy className="w-10 h-10 text-amber-400 mx-auto mb-2" />
                <h2 className="text-xl font-extrabold text-white">CBT Exam Score Card</h2>
                <p className="text-3xl font-black text-orange-400 mt-2">
                  {testResult.rawScore} <span className="text-sm text-slate-400">/ {testResult.maxScore}</span>
                </p>
                <div className="grid grid-cols-3 gap-2 mt-4 text-xs">
                  <div className="bg-emerald-500/15 border border-emerald-500/30 p-2.5 rounded-xl">
                    <p className="text-emerald-300 font-bold">Correct (+2)</p>
                    <p className="text-lg font-extrabold text-white">{testResult.correct}</p>
                  </div>
                  <div className="bg-rose-500/15 border border-rose-500/30 p-2.5 rounded-xl">
                    <p className="text-rose-300 font-bold">Wrong (-0.25)</p>
                    <p className="text-lg font-extrabold text-white">{testResult.wrong}</p>
                  </div>
                  <div className="bg-blue-500/15 border border-blue-500/30 p-2.5 rounded-xl">
                    <p className="text-blue-300 font-bold">Accuracy</p>
                    <p className="text-lg font-extrabold text-white">{testResult.accuracy}%</p>
                  </div>
                </div>
                {testResult.weakSubjects.length > 0 && (
                  <p className="mt-3 text-xs text-amber-300">
                    Focus Area Identified: <strong>{testResult.weakSubjects.join(', ')}</strong>
                  </p>
                )}
              </div>

              <div className="space-y-3">
                <h3 className="font-extrabold text-sm text-white">
                  Detailed Question-by-Question Solutions
                </h3>
                {activeTest.questions.map((q, idx) => {
                  const userAns = testAnswers[idx];
                  return (
                    <div
                      key={idx}
                      className="bg-[#0d1630] border border-slate-800 rounded-2xl p-4 space-y-2 text-xs"
                    >
                      <div className="flex justify-between text-slate-400">
                        <span>
                          Q{idx + 1} • {q.subject}
                        </span>
                        <span
                          className={
                            userAns === undefined
                              ? 'text-slate-400'
                              : userAns === q.ans
                              ? 'text-emerald-400 font-bold'
                              : 'text-rose-400 font-bold'
                          }
                        >
                          {userAns === undefined
                            ? 'Unattempted (0)'
                            : userAns === q.ans
                            ? 'Correct (+2)'
                            : 'Incorrect (-0.25)'}
                        </span>
                      </div>
                      <p className="font-bold text-sm text-white">{t(q.q)}</p>
                      <p className="text-emerald-300">
                        Correct Answer: {(q.options[lang] || q.options.en)[q.ans]}
                      </p>
                      <p className="text-slate-300 bg-[#070d1f] p-2.5 rounded-xl">
                        {t(q.exp)}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            /* Active CBT Question Screen */
            <div className="flex-1 overflow-y-auto p-4 max-w-5xl mx-auto w-full grid md:grid-cols-3 gap-4">
              <div className="md:col-span-2 bg-[#0d1630] border border-slate-800 rounded-2xl p-4 sm:p-5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-400 pb-3 border-b border-slate-800">
                    <span>
                      Question {testIdx + 1} of {activeTest.questions.length}
                    </span>
                    <span className="text-emerald-400 font-bold">+2.0 / -0.25</span>
                  </div>

                  <p className="font-bold text-base text-white mt-4">
                    {t(activeTest.questions[testIdx].q)}
                  </p>

                  <div className="space-y-2.5 mt-4">
                    {(
                      activeTest.questions[testIdx].options[lang] ||
                      activeTest.questions[testIdx].options.en
                    ).map((opt, optIdx) => {
                      const selected = testAnswers[testIdx] === optIdx;
                      return (
                        <button
                          key={optIdx}
                          onClick={() =>
                            setTestAnswers({ ...testAnswers, [testIdx]: optIdx })
                          }
                          className={`w-full text-left px-4 py-3 rounded-xl border text-xs sm:text-sm font-semibold transition flex items-center gap-3 ${
                            selected
                              ? 'bg-orange-500/20 border-orange-500 text-white'
                              : 'bg-[#070d1f] border-slate-800 text-slate-300 hover:border-slate-600'
                          }`}
                        >
                          <span className="w-6 h-6 rounded-full bg-slate-800 flex items-center justify-center text-xs font-bold shrink-0">
                            {String.fromCharCode(65 + optIdx)}
                          </span>
                          <span>{opt}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* CBT Bottom Controls */}
                <div className="flex flex-wrap items-center justify-between gap-2 pt-5 mt-6 border-t border-slate-800">
                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        const copy = { ...testAnswers };
                        delete copy[testIdx];
                        setTestAnswers(copy);
                      }}
                      className="px-3 py-2 rounded-xl bg-slate-800 text-xs font-bold text-slate-300 flex items-center gap-1"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      {ui.clearResp}
                    </button>
                    <button
                      onClick={() =>
                        setTestMarked({ ...testMarked, [testIdx]: !testMarked[testIdx] })
                      }
                      className="px-3 py-2 rounded-xl bg-purple-600/20 border border-purple-500/40 text-xs font-bold text-purple-300 flex items-center gap-1"
                    >
                      <Flag className="w-3.5 h-3.5" />
                      {ui.markReview}
                    </button>
                  </div>

                  <div className="flex gap-2">
                    <button
                      disabled={testIdx === 0}
                      onClick={() => setTestIdx((i) => Math.max(0, i - 1))}
                      className="px-3.5 py-2 rounded-xl bg-slate-800 disabled:opacity-40 text-xs font-bold text-white"
                    >
                      {ui.prevQ}
                    </button>
                    {testIdx < activeTest.questions.length - 1 ? (
                      <button
                        onClick={() => setTestIdx((i) => i + 1)}
                        className="px-4 py-2 rounded-xl bg-orange-500 text-xs font-bold text-white"
                      >
                        {ui.nextQ}
                      </button>
                    ) : (
                      <button
                        onClick={() => setShowSubmitConfirm(true)}
                        className="px-4 py-2 rounded-xl bg-emerald-600 text-xs font-bold text-white"
                      >
                        {ui.submitTest}
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Question Palette */}
              <div className="bg-[#0d1630] border border-slate-800 rounded-2xl p-4 flex flex-col justify-between">
                <div>
                  <h3 className="text-xs font-extrabold text-white uppercase mb-3">
                    {ui.questionPalette}
                  </h3>
                  <div className="grid grid-cols-5 gap-2">
                    {activeTest.questions.map((_, i) => {
                      const answered = testAnswers[i] !== undefined;
                      const marked = testMarked[i];
                      let bg = 'bg-slate-800 text-slate-300';
                      if (marked) bg = 'bg-purple-600 text-white';
                      else if (answered) bg = 'bg-emerald-600 text-white';

                      return (
                        <button
                          key={i}
                          onClick={() => setTestIdx(i)}
                          className={`h-9 rounded-lg text-xs font-bold ${bg} ${
                            testIdx === i ? 'ring-2 ring-orange-400' : ''
                          }`}
                        >
                          {i + 1}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <button
                  onClick={() => setShowSubmitConfirm(true)}
                  className="w-full mt-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-xs font-extrabold text-white"
                >
                  {ui.submitTest}
                </button>
              </div>
            </div>
          )}

          {/* Submit Confirmation Dialog */}
          {showSubmitConfirm && (
            <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4">
              <div className="bg-[#0d1630] border border-slate-700 rounded-2xl p-5 max-w-sm w-full space-y-4">
                <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
                  <AlertCircle className="w-5 h-5" />
                  <span>Confirm CBT Submission</span>
                </div>
                <p className="text-xs text-slate-300">
                  Answered: {Object.keys(testAnswers).length} / {activeTest.questions.length}{' '}
                  questions. Are you ready to view your score card?
                </p>
                <div className="flex gap-2">
                  <button
                    onClick={() => setShowSubmitConfirm(false)}
                    className="flex-1 py-2 rounded-xl bg-slate-800 text-xs font-bold text-white"
                  >
                    Resume Test
                  </button>
                  <button
                    onClick={handleFinishTest}
                    className="flex-1 py-2 rounded-xl bg-emerald-600 text-xs font-bold text-white"
                  >
                    Yes, Submit
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ================= RAZORPAY CHECKOUT MODAL ================= */}
      {checkoutItem && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#0d1630] border border-slate-700 rounded-3xl max-w-md w-full overflow-hidden shadow-2xl">
            <div className="bg-gradient-to-r from-[#13224d] to-[#1e3a8a] px-5 py-4 flex items-center justify-between">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-sky-300">
                  Razorpay Secure Checkout
                </p>
                <h3 className="font-extrabold text-base text-white">GD PATHSHAL</h3>
              </div>
              <button
                onClick={() => {
                  setCheckoutItem(null);
                  setAppliedCoupon(null);
                }}
                className="p-1.5 rounded-lg bg-white/10 text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-4">
              <div className="bg-[#070d1f] border border-slate-800 p-3.5 rounded-2xl flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-white">{checkoutItem.title}</p>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    Linked to: {user.email}
                  </p>
                </div>
                <p className="text-lg font-extrabold text-orange-400">
                  ₹{getFinalCheckoutPrice()}
                </p>
              </div>

              {/* Coupon Input */}
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Promo code (try GD2026)"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                  className="flex-1 bg-[#070d1f] border border-slate-700 rounded-xl px-3 py-2 text-xs text-white"
                />
                <button
                  onClick={handleApplyCoupon}
                  className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-amber-300"
                >
                  Apply
                </button>
              </div>

              {/* Payment Options */}
              <div className="grid grid-cols-3 gap-2 text-xs font-bold">
                {[
                  { id: 'upi', label: 'UPI / QR' },
                  { id: 'card', label: 'Debit/Credit' },
                  { id: 'net', label: 'NetBanking' }
                ].map((m) => (
                  <button
                    key={m.id}
                    onClick={() => setPaymentMethod(m.id)}
                    className={`py-2.5 rounded-xl border ${
                      paymentMethod === m.id
                        ? 'bg-orange-500/20 border-orange-500 text-orange-300'
                        : 'bg-[#070d1f] border-slate-800 text-slate-400'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>

              <button
                disabled={isProcessingPay}
                onClick={handleRazorpayConfirm}
                className="w-full py-3 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-sm font-extrabold text-white shadow-lg"
              >
                {isProcessingPay
                  ? 'Verifying Payment Signature...'
                  : `Pay ₹${getFinalCheckoutPrice()} & Unlock Now`}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= EMAIL AUTH MODAL ================= */}
      {showAuthModal && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
          <div className="bg-[#0d1630] border border-slate-700 rounded-3xl max-w-sm w-full p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-base text-white">
                {authMode === 'login' ? 'Cadet Email Login' : 'Create GD PATHSHAL Account'}
              </h3>
              <button
                onClick={() => setShowAuthModal(false)}
                className="p-1 rounded-lg bg-slate-800 text-slate-300"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {authMode === 'signup' && (
              <input
                type="text"
                placeholder="Full Name"
                value={authForm.name}
                onChange={(e) => setAuthForm({ ...authForm, name: e.target.value })}
                className="w-full bg-[#070d1f] border border-slate-700 rounded-xl px-3 py-2.5 text-xs text-white"
              />
            )}
            <input
              type="email"
              placeholder="Email Address"
              value={authForm.email}
              onChange={(e) => setAuthForm({ ...authForm, email: e.target.value })}
              className="w-full bg-[#070d1f] border border-slate-700 rounded-xl px-3 py-2.5 text-xs text-white"
            />
            <input
              type="password"
              placeholder="Password"
              value={authForm.password}
              onChange={(e) => setAuthForm({ ...authForm, password: e.target.value })}
              className="w-full bg-[#070d1f] border border-slate-700 rounded-xl px-3 py-2.5 text-xs text-white"
            />

            <button
              onClick={() => {
                if (!authForm.email.includes('@')) {
                  showToast('Enter a valid email address');
                  return;
                }
                setUser({
                  ...user,
                  name: authForm.name.trim() || authForm.email.split('@')[0],
                  email: authForm.email.trim()
                });
                setShowAuthModal(false);
                showToast('Logged in successfully!');
              }}
              className="w-full py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-xs font-extrabold text-white"
            >
              {authMode === 'login' ? 'Login to Dashboard' : 'Register Free Account'}
            </button>

            <button
              onClick={() => setAuthMode(authMode === 'login' ? 'signup' : 'login')}
              className="w-full text-center text-xs text-orange-400 hover:underline"
            >
              {authMode === 'login'
                ? 'New student? Create free account'
                : 'Already registered? Login here'}
            </button>
          </div>
        </div>
      )}

      {/* Mobile Bottom Navigation Bar */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#091128]/95 backdrop-blur-md border-t border-slate-800 grid grid-cols-5 py-2 px-1">
        {[
          { id: 'dashboard', label: ui.dashboard, icon: BookOpen },
          { id: 'courses', label: ui.courses, icon: GraduationCap },
          { id: 'tests', label: ui.mockTests, icon: Clock },
          { id: 'pyq', label: ui.pyq, icon: FileText },
          { id: 'profile', label: ui.profile, icon: User }
        ].map((nav) => {
          const Icon = nav.icon;
          const active = !isAdmin && activeTab === nav.id;
          return (
            <button
              key={nav.id}
              onClick={() => {
                setIsAdmin(false);
                setSelectedSubjectId(null);
                setSelectedChapterId(null);
                setActiveTab(nav.id);
              }}
              className={`flex flex-col items-center justify-center gap-1 py-1 rounded-xl text-[10px] font-bold ${
                active ? 'text-orange-400' : 'text-slate-400'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span className="truncate max-w-[62px]">{nav.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
