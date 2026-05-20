import React, { useState } from 'react';
import CVDisplay from './components/CVDisplay';
import Recommendations from './components/Recommendations';
import Header from './components/Header';
import ProfessionalSummary from './components/ProfessionalSummary';
import { ThemeProvider } from './context/ThemeContext';

// Color palette constants
export const COLORS = {
  primary: '#0A2F6C',      // Deep navy blue
  secondary: '#4A7B9D',    // Light steel blue
  background: '#F8F9FA',   // Off-white
  text: '#2C3E50',         // Dark gray
  alternate: '#E9ECEF',    // Light pearl gray
  white: '#FFFFFF',
  accent: '#0A2F6C',
};

const translations = {
  fr: {
    title: 'Portfolio CV',
    subtitle: 'Aziz DAMANI',
    downloadPdf: 'Télécharger PDF',
    recommendations: 'Témoignages',
    experience: 'Expérience Professionnelle',
    education: 'Formation',
    skills: 'Compétences',
    languages: 'Langues',
    contact: 'Contact',
    objective: 'Objectif Professionnel',
    summary: 'Résumé Professionnel',
  },
  ar: {
    title: 'محفظة السيرة الذاتية',
    subtitle: 'عزيز داماني',
    downloadPdf: 'تحميل PDF',
    recommendations: 'شهادات',
    experience: 'الخبرة المهنية',
    education: 'التكوين',
    skills: 'المهارات',
    languages: 'اللغات',
    contact: 'الاتصال',
    objective: 'الهدف المهني',
    summary: 'الملخص المهني',
  },
  en: {
    title: 'Portfolio CV',
    subtitle: 'Aziz DAMANI',
    downloadPdf: 'Download PDF',
    recommendations: 'Recommendations',
    experience: 'Professional Experience',
    education: 'Education',
    skills: 'Skills',
    languages: 'Languages',
    contact: 'Contact',
    objective: 'Professional Objective',
    summary: 'Professional Summary',
  }
};

const cvData = {
  name: 'DAMANI AZIZ',
  title: 'Gestionnaire Achats & Logistique | Expertise en Optimisation des Coûts et Supply Chain',
  shortTitle: 'Gestionnaire Achats & Logistique',
  photo: '/aziz-photo.jpg',
  contact: {
    email: 'dmn.aziz@gmail.com',
    phone: '+212633676824',
    location: 'Guelmim, Maroc',
    linkedin: 'linkedin.com/in/aziz-damani'
  },
  summary: {
    fr: "Fort d'une expérience terrain en logistique et gestion d'équipes, je souhaite mettre ma rigueur et ma capacité à optimiser les coûts au service des opérations de KNOUZ Mining en Mauritanie. Mon expertise en supply chain et ma connaissance du secteur minier me permettront de contribuer efficacement à la chaîne d'approvisionnement de l'entreprise.",
    ar: "بفضل خبرتي الميدانية في اللوجستيك وإدارة الفرق، أريد وضع صرامتي وقدرتي على تحسين التكاليف في خدمة عمليات KNOUZ Mining في موريتانيا. ستتيح لي خبرتي في سلسلة التوريد ومعرفتي بالقطاع التعديني المساهمة الفعالة في سلسلة التوريد للشركة.",
    en: "With field experience in logistics and team management, I want to put my rigor and cost optimization capabilities at the service of KNOUZ Mining operations in Mauritania. My expertise in supply chain and knowledge of the mining sector will allow me to effectively contribute to the company's supply chain."
  },
  objective: {
    fr: "Rejoindre KNOUZ Mining pour mettre mon expertise en achats et logistique au service de l'optimisation des opérations minières en Afrique de l'Ouest.",
    ar: "الانضمام إلى KNOUZ Mining لوضع خبرتي في المشتريات واللوجستيك في خدمة تحسين العمليات التعدينية في غرب أفريقيا.",
    en: "Join KNOUZ Mining to leverage my expertise in procurement and logistics to optimize mining operations in West Africa."
  },
  experience: [
    {
      title: {
        fr: "Agent d'Exploitation et de Logistique",
        ar: "وكيل الاستغلال واللوجستيك",
        en: "Operations and Logistics Agent"
      },
      company: "Sté IMS FRUITS SARL",
      location: "Laâyoune, Maroc",
      period: "Mars 2025 - Déc. 2025",
      bullets: {
        fr: [
          "Gestion logistique pour l'exportation de fruits et légumes",
          "Planification des opérations d'exportation vers le Mali, la Mauritanie",
          "Coordination avec transporteurs et douanes",
          "Optimisation des chargements et gestion des stocks"
        ],
        ar: [
          "إدارة لوجستية للتصدير",
          "تخطيط عمليات التصدير إلى مالي وموريتانيا",
          "التنسيق مع الناقلين والجمارك",
          "تحسين التحميل وإدارة المخزون"
        ],
        en: [
          "Logistics management for fruit and vegetable export",
          "Planning export operations to Mali and Mauritania",
          "Coordination with carriers and customs",
          "Loading optimization and inventory management"
        ]
      }
    },
    {
      title: {
        fr: "Gérant de Société",
        ar: "مدير الشركة",
        en: "Company Manager"
      },
      company: "Sté SAHARA PUB DESIGN",
      location: "Guelmim, Maroc",
      period: "Déc. 2021 - Oct. 2024",
      bullets: {
        fr: [
          "Gestion opérationnelle et supervision d'équipe",
          "Élaboration et gestion des budgets",
          "Analyse des coûts de production",
          "Stratégie marketing et développement commercial",
          "Gestion des ressources humaines"
        ],
        ar: [
          "الإدارة التشغيلية والإشراف على الفريق",
          "إعداد وإدارة الميزانيات",
          "تحليل تكاليف الإنتاج",
          "استراتيجية التسويق والتطوير التجاري",
          "إدارة الموارد البشرية"
        ],
        en: [
          "Operational management and team supervision",
          "Budget elaboration and management",
          "Production cost analysis",
          "Marketing strategy and business development",
          "Human resource management"
        ]
      }
    },
    {
      title: {
        fr: "Chargé de Gestion Administrative",
        ar: "مسؤول الإدارة الإدارية",
        en: "Administrative Management Officer"
      },
      company: "Web Side Technology",
      location: "Maroc",
      period: "Juin 2015 - Janv. 2013",
      bullets: {
        fr: [
          "Assistance technique et logistique",
          "Gestion des données et classement des documents",
          "Préparation des travaux comptables",
          "Coordination entre services"
        ],
        ar: [
          "الدعم الفني واللوجستي",
          "إدارة البيانات وتصنيف المستندات",
          "إعداد الأعمال المحاسبية",
          "التنسيق بين الخدمات"
        ],
        en: [
          "Technical and logistics assistance",
          "Data management and document filing",
          "Accounting work preparation",
          "Inter-departmental coordination"
        ]
      }
    },
    {
      title: {
        fr: "Chargé de la Gestion Administrative",
        ar: "مسؤول الإدارة الإدارية",
        en: "Administrative Management Officer"
      },
      company: "Noune Jawhara Sarl",
      location: "Maroc",
      period: "Janv. 2012 - Déc. 2012",
      bullets: {
        fr: [
          "Analyse des informations et négociation client",
          "Organisation de la production",
          "Gestion administrative, commerciale et comptable"
        ],
        ar: [
          "تحليل المعلومات والتفاوض مع العملاء",
          "تنظيم الإنتاج",
          "الإدارة الإدارية والتجارية والمحاسبية"
        ],
        en: [
          "Information analysis and client negotiation",
          "Production organization",
          "Administrative, commercial and accounting management"
        ]
      }
    },
    {
      title: {
        fr: "Agent d'Exploitation",
        ar: "وكيل الاستغلال",
        en: "Operations Agent"
      },
      company: "Sté WILL FISHING",
      location: "Laâyoune, Maroc",
      period: "Déc. 2012 - Janv. 2008",
      bullets: {
        fr: [
          "Organisation et planification des commandes",
          "Gestion des enlèvements et livraisons",
          "Gestion des plannings du personnel",
          "Optimisation de la rentabilité"
        ],
        ar: [
          "تنظيم وتخطيط الطلبيات",
          "إدارة الاستلام والتسليم",
          "إدارة جداول الموظفين",
          "تحسين الربحية"
        ],
        en: [
          "Order organization and planning",
          "Pickup and delivery management",
          "Staff schedule management",
          "Profitability optimization"
        ]
      }
    }
  ],
  education: [
    {
      degree: {
        fr: "Licence en Sciences Économiques : Gestion",
        ar: "إجازة في العلوم الاقتصادية: التسيير",
        en: "Bachelor's Degree in Economic Sciences: Management"
      },
      institution: "FSJES Ibn Zohr",
      location: "Agadir, Maroc",
      year: "2017"
    },
    {
      degree: {
        fr: "Diplôme d'Études Universitaires Générales",
        ar: "دبلوم الدراسات الجامعية العامة",
        en: "University General Studies Diploma"
      },
      institution: "FSJES Ibn Zohr",
      location: "Agadir, Maroc",
      year: "2016"
    },
    {
      degree: {
        fr: "Technicien Spécialisé en Financier Comptable",
        ar: "تقني متخصص في المحاسبة المالية",
        en: "Specialized Technician in Financial Accounting"
      },
      institution: "École Française d'Enseignement Technique",
      location: "Agadir, Maroc",
      year: "2006"
    },
    {
      degree: {
        fr: "Baccalauréat en Sciences Expérimentales",
        ar: "البكالوريا في العلوم التجريبية",
        en: "High School Diploma in Experimental Sciences"
      },
      institution: "Lycée L'alla Meriem",
      location: "Guelmim, Maroc",
      year: "2001"
    }
  ],
  skills: [
    { name: "Gestion des Achats", nameAr: "إدارة المشتريات", nameEn: "Purchasing Management" },
    { name: "Logistique & Supply Chain", nameAr: "اللوجستيك وسلسلة التوريد", nameEn: "Logistics & Supply Chain" },
    { name: "Optimisation des Coûts", nameAr: "تحسين التكاليف", nameEn: "Cost Optimization" },
    { name: "Gestion de Projet", nameAr: "إدارة المشاريع", nameEn: "Project Management" },
    { name: "Management d'Équipe", nameAr: "قيادة الفرق", nameEn: "Team Management" },
    { name: "Négociation Fournisseurs", nameAr: "التفاوض مع الموردين", nameEn: "Supplier Negotiation" },
    { name: "Analyse Financière", nameAr: "التحليل المالي", nameEn: "Financial Analysis" },
    { name: "Gestion des Stocks", nameAr: "إدارة المخزون", nameEn: "Inventory Management" },
    { name: "MS Office Avancé", nameAr: "MS Office متقدم", nameEn: "Advanced MS Office" },
    { name: "Logiciels de Comptabilité", nameAr: "برامج المحاسبة", nameEn: "Accounting Software" },
    { name: "Gestion douanière", nameAr: "الإدارة الجمركية", nameEn: "Customs Management" },
    { name: "Transport & Expéditions", nameAr: "النقل والشحن", nameEn: "Transport & Shipping" }
  ],
  languages: [
    { lang: "Français", level: "Professionnel", levelAr: "مهنني", levelEn: "Professional" },
    { lang: "Arabe", level: "Langue Maternelle", levelAr: "اللغة الأم", levelEn: "Native" },
    { lang: "Anglais", level: "Intermédiaire", levelAr: "متوسط", levelEn: "Intermediate" }
  ]
};

const recommendations = [
  {
    name: "M. Abdelfatah BOUCHWAT",
    role: {
      fr: "Gérant de Sté WILL FISHING",
      ar: "مدير شركة WILL FISHING",
      en: "Manager of WILL FISHING"
    },
    text: {
      fr: "M. Aziz DAMANI a fait preuve d'un professionnalisme remarquable durant son poste d'Agent d'Exploitation. Sa capacité à organiser les opérations et à gérer les plannings a contribué significativement à l'efficacité de nos services.",
      ar: "أظهر السيد عزيز داماني احترافية ملحوظة خلال عمله كوكيل استغلال. قدرته على تنظيم العمليات وإدارة الجداول ساهمت بشكل كبير في فعالية خدماتنا.",
      en: "Mr. Aziz DAMANI demonstrated remarkable professionalism during his position as Operations Agent. His ability to organize operations and manage schedules significantly contributed to the efficiency of our services."
    }
  },
  {
    name: "M. JOUMANI MBAREK",
    role: {
      fr: "Gérant de Noune JAWHARA Sarl",
      ar: "مدير شركة Noune JAWHARA Sarl",
      en: "Manager of Noune JAWHARA Sarl"
    },
    text: {
      fr: "Aziz DAMANI a géré les fonctions administratives, commerciales et comptables avec une grande rigueur. Son sens de l'organisation et sa capacité d'analyse ont été des atouts majeurs pour notre société.",
      ar: "أدار عزيز داماني الوظائف الإدارية والتجارية والمحاسبية بصرامة كبيرة. حسه التنظيمي وقدرته على التحليل كانا أصولا رئيسية لشركتنا.",
      en: "Aziz DAMANI managed administrative, commercial, and accounting functions with great rigor. His organizational skills and analytical ability were major assets for our company."
    }
  },
  {
    name: "M. HASSAN KHYAR",
    role: {
      fr: "Gérant de IMS FRUITS",
      ar: "مدير شركة IMS FRUITS",
      en: "Manager of IMS FRUITS"
    },
    text: {
      fr: "Aziz a démontré une grande capacité d'adaptation et une excellence coordination logistique pour l'exportation. Son expertise en gestion des opérations et sa maîtrise des processus douaniers sont exemplaires.",
      ar: "أظهر عزيز قدرة كبيرة على التكيف وقيادة لوجستية ممتازة للتصدير. خبرته في إدارة العمليات وإتقانه للعمليات الجمركية هي نموذجية.",
      en: "Aziz demonstrated great adaptability and excellent logistics coordination for export. His expertise in operations management and mastery of customs processes are exemplary."
    }
  }
];

function App() {
  const [language, setLanguage] = useState<'fr' | 'ar' | 'en'>('fr');
  const t = translations[language];
  const isRTL = language === 'ar';

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-[#F8F9FA] dark:bg-slate-900 transition-colors duration-300">
        {/* Header */}
        <Header
          language={language}
          setLanguage={setLanguage}
          cvData={cvData}
          t={t}
        />

        <main className="container mx-auto px-4 py-8 max-w-6xl">
          {/* Hero Section - Professional Summary */}
          <ProfessionalSummary cvData={cvData} language={language} t={t} />

          {/* CV Sections - Alternating Background */}
          <CVDisplay
            cvData={cvData}
            language={language}
            t={t}
          />

          {/* Recommendations Section */}
          <Recommendations recommendations={recommendations} language={language} t={t} />
        </main>

        {/* Footer */}
        <footer className="py-8 mt-12 bg-[#0A2F6C] dark:bg-slate-800">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-white">
              <div className="text-center md:text-left">
                <p className="font-bold text-lg">DAMANI AZIZ</p>
                <p className="text-sm opacity-80">Portfolio CV - {new Date().getFullYear()}</p>
              </div>
              <div className="flex flex-col md:flex-row gap-4 md:gap-8 text-center">
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span className="text-sm">{cvData.contact.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <span className="text-sm">{cvData.contact.phone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span className="text-sm">{cvData.contact.location}</span>
                </div>
              </div>
            </div>
            <div className="text-center mt-6 pt-6 border-t border-white/20">
              <p className="text-sm opacity-60">linkedin.com/in/aziz-damani</p>
            </div>
          </div>
        </footer>
      </div>
    </ThemeProvider>
  );
}

export default App;