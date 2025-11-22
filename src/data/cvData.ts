
export const cvData = {
    fr: {
        translation: {
            nav: {
                about: "Profil",
                experience: "Expérience",
                projects: "Projets",
                skills: "Compétences",
                education: "Formation",
                contact: "Contact",
            },
            personalInfo: {
                name: "Nidhal Haouari",
                title: "Développeur full stack",
                location: "Tunisie",
                email: "nidhalhaouari57@gmail.com",
                phone: "+216 29 897 262",
                linkedinUrl: "https://www.linkedin.com/in/nidhal-haouari-b1801124b/",
                githubUrl: "https://github.com/nidhalhaouari479",
                about: "Développeur Full Stack passionné de 22 ans, spécialisé en développement web moderne et intelligence artificielle. Diplômé en Génie Logiciel et Systèmes d'Information (ISTIC), j'ai acquis une solide expérience en développement d'applications avec React, Next.js, Django et Flask. Expert en intégration d'IA avec LangChain, RAG et Computer Vision, je transforme des idées complexes en solutions innovantes.",
                downloadCv: "Télécharger CV",
            },
            education: [
                {
                    title: "Licence en science informatique: génie logiciel",
                    institution: "L'Institut Supérieur des Technologies de l'Information et de la Communication (ISTIC)",
                    year: "2022-2025",
                },
                {
                    title: "Baccalauréat Sciences Technique",
                    institution: "Lycée Taieb Mhiri Menzel temime",
                    year: "2022",
                    details: "Mention: bien",
                },
            ],
            experience: [
                {
                    title: "Développeur full stack",
                    company: "Technozor - Stage PFE",
                    year: "2025",
                    description: "Développement d'un site e-commerce avec dashboard professionnel et assistant IA",
                    details: [
                        "Développement back-end avec Django, front-end avec Next.js",
                        "Intégration d'un assistant IA avec LangChain basé sur le RAG et prompt engineering",
                        "Utilisation de PostgreSQL pour la gestion de la base de données",
                    ],
                },
                {
                    title: "Développeur full stack",
                    company: "Neopolis- Stage PFA",
                    year: "2024",
                    description: "Prétraitement et conversion de textes en PDF à l'aide d'un script",
                    details: [
                        "Développement de la partie back-end avec Flask et de la partie front-end avec React",
                        "Un site web responsive et optimisé en Progressive Web App (PWA)",
                        "Utilisation de SQLite pour la gestion de la base de données",
                    ],
                },
            ],
            projects: [
                {
                    title: "Conception et Exécution une Batterie de Tests (ISTQB)",
                    year: "2023",
                    difficulty: 6,
                    complexity: "Moyenne",
                    techStack: ["TestLink", "Selenium", "Jira"],
                    details: [
                        "Élaboration et exécution de 6 cas de test fonctionnels et non fonctionnels pour un système de distribution automatisé.",
                        "Conception de cas de test conformes à l'approche ISTQB.",
                        "Validation de la robustesse du système et gestion des anomalies.",
                    ],
                    behindTheScenes: {
                        architecture: "Architecture de test modulaire basée sur les normes ISTQB.",
                        challenges: "Couverture exhaustive des cas limites et synchronisation des tests automatisés.",
                        solutions: "Utilisation de matrices de traçabilité et scripts Selenium robustes.",
                    }
                },
                {
                    title: "Développement d'un site web pour \"Fantasy Tunisie League\"",
                    year: "2024",
                    difficulty: 7,
                    complexity: "Moyenne",
                    techStack: ["Angular 17", "PHP", "MySQL"],
                    details: [
                        "Développement full-stack avec Angular et PHP.",
                        "Gestion de base de données MySQL pour les statistiques des joueurs.",
                    ],
                    behindTheScenes: {
                        architecture: "Architecture MVC classique avec API REST PHP.",
                        challenges: "Gestion des mises à jour en temps réel des scores et classements.",
                        solutions: "Optimisation des requêtes SQL et mise en cache côté serveur.",
                    }
                },
                {
                    title: "Chatbot Intelligent pour Agence de Voyage",
                    year: "2025",
                    difficulty: 8,
                    complexity: "Élevée",
                    techStack: ["TensorFlow", "Python", "BeautifulSoup", "Selenium"],
                    details: [
                        "Collecte de données via web scraping pour le modèle conversationnel.",
                        "Entraînement d'un chatbot NLP avec TensorFlow.",
                    ],
                    behindTheScenes: {
                        architecture: "Pipeline NLP avec prétraitement, classification d'intention et génération de réponse.",
                        challenges: "Compréhension du langage naturel et contexte des conversations.",
                        solutions: "Utilisation de modèles de plongement de mots (Word Embeddings) et architecture Seq2Seq.",
                    }
                },
                {
                    title: "Système Intelligent d'Analyse de Match de Football",
                    year: "2025",
                    difficulty: 9,
                    complexity: "Très Élevée",
                    techStack: ["YOLOv8", "ByteTrack", "SigLIP", "UMAP", "Python"],
                    details: [
                        "Analyse automatique de matchs en temps réel (IA + Computer Vision).",
                        "Détection et suivi des joueurs/ballon et classification d'équipes.",
                        "Génération de statistiques avancées et vidéos annotées.",
                    ],
                    behindTheScenes: {
                        architecture: "Pipeline de vision par ordinateur multi-étapes : Détection -> Suivi -> Classification -> Analyse.",
                        challenges: "Suivi précis des joueurs lors des occlusions et changements de lumière.",
                        solutions: "Intégration de ByteTrack pour le suivi robuste et SigLIP pour la ré-identification.",
                    }
                },
            ],
            skills: {
                languages: ["C", "Java", "R", "SQL", "PL/SQL", "NoSQL", "JS", "Python (pandas, NumPy, scikit-learn)", "TypeScript", "PHP", "Dart"],
                frameworks: ["Angular", "TensorFlow", "React", "Flask", "Flutter", "Bootstrap", "Spring Boot", "Node-red", "CouchDB", "PyTorch", "Spark", "Hadoop", "OpenSSL", "Next.js", "Tailwind CSS", "Django", "LangChain"],
                os: ["Linux", "Windows"],
                others: ["Git", "API", "GraphQL", "Docker", "UML", "RAG", "Prompt engineering"],
                titles: {
                    languages: "Langages",
                    frameworks: "Frameworks & Bibliothèques",
                    others: "Outils & Autres",
                    spoken: "Langues"
                }
            },
            spokenLanguages: [
                { name: "Anglais", level: "B2 (EnglishScore)" },
                { name: "Francais", level: "B2 (professionnel)" },
                { name: "Arabe", level: "Natif" },
                { name: "Allemand", level: "Débutant" },
            ],
            certifications: [
                {
                    title: "Use Generative AI for Software Development",
                    issuer: "IBM",
                    year: "2025",
                },
            ],
            associative: [
                {
                    title: "Scout Tunisienne",
                    year: "2014-2022",
                    details: "Participation à des activités de leadership, camps et projets communautaires.",
                },
                {
                    title: "Club Google",
                    year: "2023",
                    details: "Participation à des ateliers technologiques et événements de formation.",
                },
                {
                    title: "ISTIC Event",
                    year: "2024",
                    details: "Contribution à l'organisation et à la gestion d'événements universitaires.",
                },
            ],
            sectionTitles: {
                about: "Profil",
                experience: "Expérience",
                projects: "Projets",
                skills: "Compétences",
                education: "Formation & Certifications",
                contact: "Contact",
                associative: "Vie Associative",
                certifications: "Certifications"
            },
            contact: {
                text: "Je suis actuellement à la recherche de nouvelles opportunités. N'hésitez pas à me contacter pour discuter de vos projets ou simplement pour dire bonjour !",
                form: {
                    name: "Nom",
                    email: "Email",
                    message: "Message",
                    send: "Envoyer"
                }
            }
        }
    },
    en: {
        translation: {
            nav: {
                about: "Profile",
                experience: "Experience",
                projects: "Projects",
                skills: "Skills",
                education: "Education",
                contact: "Contact",
            },
            personalInfo: {
                name: "Nidhal Haouari",
                title: "Full Stack Developer",
                location: "Tunisia",
                email: "nidhalhaouari57@gmail.com",
                phone: "+216 29 897 262",
                linkedinUrl: "https://www.linkedin.com/in/nidhal-haouari-b1801124b/",
                githubUrl: "https://github.com/nidhalhaouari479",
                about: "Passionate 22-year-old Full Stack Developer specializing in modern web development and artificial intelligence. Graduated in Software Engineering and Information Systems (ISTIC), I have gained solid experience building applications with React, Next.js, Django, and Flask. Expert in AI integration using LangChain, RAG, and Computer Vision, I transform complex ideas into innovative solutions.",
                downloadCv: "Download CV",
            },
            education: [
                {
                    title: "Bachelor in Computer Science: Software Engineering",
                    institution: "Higher Institute of Information and Communication Technologies (ISTIC)",
                    year: "2022-2025",
                },
                {
                    title: "Technical Sciences Baccalaureate",
                    institution: "Taieb Mhiri High School Menzel Temime",
                    year: "2022",
                    details: "Honors: Good",
                },
            ],
            experience: [
                {
                    title: "Full Stack Developer",
                    company: "Technozor - Graduation Internship",
                    year: "2025",
                    description: "Development of an e-commerce site with professional dashboard and AI assistant",
                    details: [
                        "Back-end development with Django, front-end with Next.js",
                        "Integration of an AI assistant with LangChain based on RAG and prompt engineering",
                        "Use of PostgreSQL for database management",
                    ],
                },
                {
                    title: "Full Stack Developer",
                    company: "Neopolis - End of Year Internship",
                    year: "2024",
                    description: "Preprocessing and conversion of texts to PDF using a script",
                    details: [
                        "Back-end development with Flask and front-end with React",
                        "A responsive website optimized as a Progressive Web App (PWA)",
                        "Use of SQLite for database management",
                    ],
                },
            ],
            projects: [
                {
                    title: "Design and Execution of a Test Battery (ISTQB)",
                    year: "2023",
                    difficulty: 6,
                    complexity: "Medium",
                    techStack: ["TestLink", "Selenium", "Jira"],
                    details: [
                        "Elaboration and execution of 6 functional and non-functional test cases.",
                        "Design of test cases compliant with the ISTQB approach.",
                        "Validation of system robustness and anomaly management.",
                    ],
                    behindTheScenes: {
                        architecture: "Modular test architecture based on ISTQB standards.",
                        challenges: "Exhaustive coverage of edge cases and synchronization of automated tests.",
                        solutions: "Use of traceability matrices and robust Selenium scripts.",
                    }
                },
                {
                    title: "Website Development for \"Fantasy Tunisie League\"",
                    year: "2024",
                    difficulty: 7,
                    complexity: "Medium",
                    techStack: ["Angular 17", "PHP", "MySQL"],
                    details: [
                        "Full-stack development with Angular and PHP.",
                        "MySQL database management for player statistics.",
                    ],
                    behindTheScenes: {
                        architecture: "Classic MVC architecture with PHP REST API.",
                        challenges: "Handling real-time updates of scores and rankings.",
                        solutions: "SQL query optimization and server-side caching.",
                    }
                },
                {
                    title: "Intelligent Chatbot for Travel Agency",
                    year: "2025",
                    difficulty: 8,
                    complexity: "High",
                    techStack: ["TensorFlow", "Python", "BeautifulSoup", "Selenium"],
                    details: [
                        "Data collection via web scraping for the conversational model.",
                        "Training of an NLP chatbot with TensorFlow.",
                    ],
                    behindTheScenes: {
                        architecture: "NLP pipeline with preprocessing, intent classification, and response generation.",
                        challenges: "Natural language understanding and conversation context.",
                        solutions: "Use of Word Embeddings models and Seq2Seq architecture.",
                    }
                },
                {
                    title: "Intelligent Football Match Analysis System",
                    year: "2025",
                    difficulty: 9,
                    complexity: "Very High",
                    techStack: ["YOLOv8", "ByteTrack", "SigLIP", "UMAP", "Python"],
                    details: [
                        "Automatic real-time match analysis system (AI + Computer Vision).",
                        "Detection and tracking of players/ball and team classification.",
                        "Generation of advanced statistics and annotated videos.",
                    ],
                    behindTheScenes: {
                        architecture: "Multi-stage computer vision pipeline: Detection -> Tracking -> Classification -> Analysis.",
                        challenges: "Accurate player tracking during occlusions and lighting changes.",
                        solutions: "Integration of ByteTrack for robust tracking and SigLIP for re-identification.",
                    }
                },
            ],
            skills: {
                languages: ["C", "Java", "R", "SQL", "PL/SQL", "NoSQL", "JS", "Python (pandas, NumPy, scikit-learn)", "TypeScript", "PHP", "Dart"],
                frameworks: ["Angular", "TensorFlow", "React", "Flask", "Flutter", "Bootstrap", "Spring Boot", "Node-red", "CouchDB", "PyTorch", "Spark", "Hadoop", "OpenSSL", "Next.js", "Tailwind CSS", "Django", "LangChain"],
                os: ["Linux", "Windows"],
                others: ["Git", "API", "GraphQL", "Docker", "UML", "RAG", "Prompt engineering"],
                titles: {
                    languages: "Languages",
                    frameworks: "Frameworks & Libraries",
                    others: "Tools & Others",
                    spoken: "Languages"
                }
            },
            spokenLanguages: [
                { name: "English", level: "B2 (EnglishScore)" },
                { name: "French", level: "B2 (Professional)" },
                { name: "Arabic", level: "Native" },
                { name: "German", level: "Beginner" },
            ],
            certifications: [
                {
                    title: "Use Generative AI for Software Development",
                    issuer: "IBM",
                    year: "2025",
                },
            ],
            associative: [
                {
                    title: "Tunisian Scouts",
                    year: "2014-2022",
                    details: "Participation in leadership activities, camps, and community projects.",
                },
                {
                    title: "Google Club",
                    year: "2023",
                    details: "Participation in technology workshops and training events.",
                },
                {
                    title: "ISTIC Event",
                    year: "2024",
                    details: "Contribution to the organization and management of university events.",
                },
            ],
            sectionTitles: {
                about: "Profile",
                experience: "Experience",
                projects: "Projects",
                skills: "Skills",
                education: "Education & Certifications",
                contact: "Contact",
                associative: "Volunteering",
                certifications: "Certifications"
            },
            contact: {
                text: "I am currently looking for new opportunities. Feel free to contact me to discuss your projects or just to say hello!",
                form: {
                    name: "Name",
                    email: "Email",
                    message: "Message",
                    send: "Send"
                }
            }
        }
    },
    ar: {
        translation: {
            nav: {
                about: "الملف الشخصي",
                experience: "الخبرة",
                projects: "المشاريع",
                skills: "المهارات",
                education: "التعليم",
                contact: "اتصل بي",
            },
            personalInfo: {
                name: "نضال هواري",
                title: "مطور Full Stack",
                location: "تونس",
                email: "nidhalhaouari57@gmail.com",
                phone: "+216 29 897 262",
                linkedinUrl: "https://www.linkedin.com/in/nidhal-haouari-b1801124b/",
                githubUrl: "https://github.com/nidhalhaouari479",
                about: "مطور Full Stack شغوف يبلغ من العمر 22 عامًا، متخصص في تطوير الويب الحديث والذكاء الاصطناعي. حاصل على إجازة في هندسة البرمجيات ونظم المعلومات (ISTIC)، اكتسبت خبرة قوية في تطوير التطبيقات باستخدام React و Next.js و Django و Flask. خبير في دمج الذكاء الاصطناعي باستخدام LangChain و RAG و Computer Vision، أحول الأفكار المعقدة إلى حلول مبتكرة.",
                downloadCv: "تحميل السيرة الذاتية",
            },
            education: [
                {
                    title: "إجازة في علوم الكمبيوتر: هندسة البرمجيات",
                    institution: "المعهد العالي لتكنولوجيات المعلومات والاتصال (ISTIC)",
                    year: "2022-2025",
                },
                {
                    title: "بكالوريا علوم تقنية",
                    institution: "معهد الطيب المهيري منزل تميم",
                    year: "2022",
                    details: "التقدير: حسن",
                },
            ],
            experience: [
                {
                    title: "مطور Full Stack",
                    company: "Technozor - تدريب مشروع التخرج",
                    year: "2025",
                    description: "تطوير موقع تجارة إلكترونية مع لوحة تحكم احترافية ومساعد ذكاء اصطناعي",
                    details: [
                        "تطوير الواجهة الخلفية باستخدام Django، والواجهة الأمامية باستخدام Next.js",
                        "دمج مساعد ذكاء اصطناعي باستخدام LangChain القائم على RAG وهندسة الأوامر",
                        "استخدام PostgreSQL لإدارة قاعدة البيانات",
                    ],
                },
                {
                    title: "مطور Full Stack",
                    company: "Neopolis - تدريب نهاية السنة",
                    year: "2024",
                    description: "المعالجة المسبقة وتحويل النصوص إلى PDF باستخدام برنامج نصي",
                    details: [
                        "تطوير الواجهة الخلفية باستخدام Flask والواجهة الأمامية باستخدام React",
                        "موقع ويب متجاوب ومحسن كتطبيق ويب تقدمي (PWA)",
                        "استخدام SQLite لإدارة قاعدة البيانات",
                    ],
                },
            ],
            projects: [
                {
                    title: "تصميم وتنفيذ بطارية اختبارات (ISTQB)",
                    year: "2023",
                    difficulty: 6,
                    complexity: "متوسطة",
                    techStack: ["TestLink", "Selenium", "Jira"],
                    details: [
                        "إعداد وتنفيذ 6 حالات اختبار وظيفية وغير وظيفية.",
                        "تصميم حالات اختبار متوافقة مع نهج ISTQB.",
                        "التحقق من متانة النظام وإدارة الأخطاء.",
                    ],
                    behindTheScenes: {
                        architecture: "هندسة اختبار معيارية تعتمد على معايير ISTQB.",
                        challenges: "تغطية شاملة للحالات الحدية ومزامنة الاختبارات الآلية.",
                        solutions: "استخدام مصفوفات التتبع ونصوص Selenium القوية.",
                    }
                },
                {
                    title: "تطوير موقع ويب لـ \"Fantasy Tunisie League\"",
                    year: "2024",
                    difficulty: 7,
                    complexity: "متوسطة",
                    techStack: ["Angular 17", "PHP", "MySQL"],
                    details: [
                        "تطوير Full-stack باستخدام Angular و PHP.",
                        "إدارة قاعدة بيانات MySQL لإحصائيات اللاعبين.",
                    ],
                    behindTheScenes: {
                        architecture: "هندسة MVC كلاسيكية مع واجهة برمجة تطبيقات PHP REST.",
                        challenges: "التعامل مع التحديثات في الوقت الفعلي للنتائج والترتيب.",
                        solutions: "تحسين استعلامات SQL والتخزين المؤقت من جانب الخادم.",
                    }
                },
                {
                    title: "روبوت محادثة ذكي لوكالة سفر",
                    year: "2025",
                    difficulty: 8,
                    complexity: "عالية",
                    techStack: ["TensorFlow", "Python", "BeautifulSoup", "Selenium"],
                    details: [
                        "جمع البيانات عبر استخراج البيانات من الويب لنموذج المحادثة.",
                        "تدريب روبوت محادثة NLP باستخدام TensorFlow.",
                    ],
                    behindTheScenes: {
                        architecture: "خط أنابيب NLP مع المعالجة المسبقة وتصنيف النوايا وتوليد الردود.",
                        challenges: "فهم اللغة الطبيعية وسياق المحادثة.",
                        solutions: "استخدام نماذج تضمين الكلمات (Word Embeddings) وهندسة Seq2Seq.",
                    }
                },
                {
                    title: "نظام ذكي لتحليل مباريات كرة القدم",
                    year: "2025",
                    difficulty: 9,
                    complexity: "عالية جداً",
                    techStack: ["YOLOv8", "ByteTrack", "SigLIP", "UMAP", "Python"],
                    details: [
                        "نظام تحليل تلقائي للمباريات في الوقت الفعلي (ذكاء اصطناعي + رؤية حاسوبية).",
                        "اكتشاف وتتبع اللاعبين/الكرة وتصنيف الفرق.",
                        "توليد إحصائيات متقدمة ومقاطع فيديو مشروحة.",
                    ],
                    behindTheScenes: {
                        architecture: "خط أنابيب رؤية حاسوبية متعدد المراحل: الكشف -> التتبع -> التصنيف -> التحليل.",
                        challenges: "تتبع دقيق للاعبين أثناء الانسداد وتغيرات الإضاءة.",
                        solutions: "دمج ByteTrack للتتبع القوي و SigLIP لإعادة التعرف.",
                    }
                },
            ],
            skills: {
                languages: ["C", "Java", "R", "SQL", "PL/SQL", "NoSQL", "JS", "Python (pandas, NumPy, scikit-learn)", "TypeScript", "PHP", "Dart"],
                frameworks: ["Angular", "TensorFlow", "React", "Flask", "Flutter", "Bootstrap", "Spring Boot", "Node-red", "CouchDB", "PyTorch", "Spark", "Hadoop", "OpenSSL", "Next.js", "Tailwind CSS", "Django", "LangChain"],
                os: ["Linux", "Windows"],
                others: ["Git", "API", "GraphQL", "Docker", "UML", "RAG", "Prompt engineering"],
                titles: {
                    languages: "لغات البرمجة",
                    frameworks: "أطر العمل والمكتبات",
                    others: "أدوات وأخرى",
                    spoken: "اللغات"
                }
            },
            spokenLanguages: [
                { name: "الإنجليزية", level: "B2 (EnglishScore)" },
                { name: "الفرنسية", level: "B2 (محترف)" },
                { name: "العربية", level: "اللغة الأم" },
                { name: "الألمانية", level: "مبتدئ" },
            ],
            certifications: [
                {
                    title: "استخدام الذكاء الاصطناعي التوليدي لتطوير البرمجيات",
                    issuer: "IBM",
                    year: "2025",
                },
            ],
            associative: [
                {
                    title: "الكشافة التونسية",
                    year: "2014-2022",
                    details: "المشاركة في أنشطة القيادة والمخيمات والمشاريع المجتمعية.",
                },
                {
                    title: "نادي جوجل",
                    year: "2023",
                    details: "المشاركة في ورش العمل التكنولوجية وفعاليات التدريب.",
                },
                {
                    title: "حدث ISTIC",
                    year: "2024",
                    details: "المساهمة في تنظيم وإدارة الفعاليات الجامعية.",
                },
            ],
            sectionTitles: {
                about: "الملف الشخصي",
                experience: "الخبرة المهنية",
                projects: "المشاريع",
                skills: "المهارات التقنية",
                education: "التعليم والشهادات",
                contact: "اتصل بي",
                associative: "الحياة الجمعياتية",
                certifications: "الشهادات"
            },
            contact: {
                text: "أنا حاليًا أبحث عن فرص جديدة. لا تتردد في الاتصال بي لمناقشة مشاريعك أو مجرد إلقاء التحية!",
                form: {
                    name: "الاسم",
                    email: "البريد الإلكتروني",
                    message: "الرسالة",
                    send: "إرسال"
                }
            }
        }
    }
};
