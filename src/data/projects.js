export const projectsData = [
  {
    id: 1,
    title: "AI-Powered Smart ATS Resume Scanner",
    category: "python-ai",
    description: "An advanced Python-based resume scanner using Large Language Models (LLMs) and Google Gemini API to analyze resumes against job descriptions, calculating percentage matches and suggesting keywords.",
    price: "₹1,999",
    type: "Mini Project",
    techStack: ["Python", "Streamlit", "Gemini API", "PyPDF2"],
    demoUrl: "https://resume-ats-scanner.demo",
    features: [
      "Real-time PDF extraction and analysis",
      "Dynamic match scoring based on job description",
      "List of missing keywords to improve resume",
      "Interactive Streamlit web dashboard"
    ]
  },
  {
    id: 2,
    title: "Next-Gen Glassmorphic E-Commerce Portal",
    category: "webdev",
    description: "A premium full-stack e-commerce application with modern glassmorphism UI, interactive product filtering, and pre-integrated Stripe mock payment gateway. Perfect for modern web stores.",
    price: "₹4,999",
    type: "Main Project",
    techStack: ["React.js", "Node.js", "Express", "MongoDB", "CSS Glassmorphism"],
    demoUrl: "https://glasscommerce.demo",
    features: [
      "Dynamic shopping cart and state management",
      "Secure payment checkout simulation",
      "Fully responsive admin dashboard for inventory management",
      "Animated UI transition effects"
    ]
  },
  {
    id: 3,
    title: "Smart Agriculture & Crop Health Monitoring System",
    category: "iot-android",
    description: "An IoT project utilizing ESP32, soil moisture sensors, and DHT11. Communicates via MQTT to an Android Application providing real-time crop analysis and automated water pump trigger.",
    price: "₹3,499",
    type: "Main Project",
    techStack: ["C++ (Arduino)", "Android Studio", "Firebase", "MQTT", "ESP32 Sensor Kit"],
    demoUrl: "https://iot-crophealth.demo",
    features: [
      "Real-time temperature and humidity tracking",
      "Automatic pump toggle based on soil dryness",
      "Firebase database integration with push notifications",
      "Full hardware circuit connection diagrams included"
    ]
  },
  {
    id: 4,
    title: "Autonomous Stock Price Trend Predictor",
    category: "python-ai",
    description: "A machine learning project using LSTM (Long Short-Term Memory) neural networks in TensorFlow to predict future price actions of stocks based on historical CSV data.",
    price: "₹2,499",
    type: "Mini Project",
    techStack: ["Python", "TensorFlow", "Pandas", "Matplotlib", "Jupyter Notebook"],
    demoUrl: "https://stock-predictor.demo",
    features: [
      "LSTM Model training with custom stock data uploads",
      "Interactive data plots for model verification",
      "Accuracy metrics (RMSE, MAPE)",
      "Ready-to-present documentation and project PPT"
    ]
  },
  {
    id: 5,
    title: "SaaS Analytics & Client Booking Dashboard",
    category: "webdev",
    description: "A premium dashboard application designed for digital marketing and social media businesses. Features rich charts showing views, conversion rates, and scheduled post plans.",
    price: "₹5,999",
    type: "Premium Client Template",
    techStack: ["React.js", "Vite", "Chart.js", "CSS Modules"],
    demoUrl: "https://saas-dashboard.demo",
    features: [
      "Interactive visual charts for traffic stats",
      "Appointment/service booking calendar view",
      "Draggable project scheduling kanban board",
      "Beautiful light/dark theme toggle"
    ]
  },
  {
    id: 6,
    title: "Android Local Search & Service Finder App",
    category: "iot-android",
    description: "A native Android application allowing local service providers (plumbers, electricans, developers) to register and connect with local clients using geolocation APIs.",
    price: "₹3,999",
    type: "Main Project",
    techStack: ["Kotlin", "Firebase Realtime DB", "Google Maps API", "XML UI"],
    demoUrl: "https://local-finder.demo",
    features: [
      "GPS tracking and nearest provider recommendation",
      "In-app messaging between user and provider",
      "Provider reviews & rating submission",
      "Detailed step-by-step setup documentation"
    ]
  }
];

export const servicesData = [
  {
    id: "services-academic",
    title: "Academic Project Building",
    description: "End-to-end support for Mini and Main engineering/university projects. We provide working source code, detailed project reports (LaTeX/Word), PPT presentations, and full setup installation support.",
    details: ["Python & AI/ML", "Web Development", "IoT & Embedded Systems", "Android App Development"],
    iconName: "GraduationCap",
    badge: "For Students"
  },
  {
    id: "services-development",
    title: "Client Software Development",
    description: "We design and build bespoke full-stack websites, e-commerce storefronts, professional portfolios, and custom tools tailored for your business with optimal performance.",
    details: ["Custom Web Apps", "E-commerce Portals", "Responsive Portfolio Design", "API Integrations"],
    iconName: "Code2",
    badge: "For Businesses"
  },
  {
    id: "services-marketing",
    title: "Digital Marketing & SEO",
    description: "Rank on Page 1 of search engines. We drive organic leads, configure local SEO profiles, run paid Google Ads/Meta campaigns, and optimize copy for high conversion rates.",
    details: ["Search Engine Optimization", "Google Search Ads (PPC)", "Conversion Rate Optimization", "Lead Generation"],
    iconName: "TrendingUp",
    badge: "Boost Sales"
  }
];

export const faqsData = [
  {
    question: "Do you provide documentation and project reports for academic projects?",
    answer: "Yes, absolutely! All our student projects come with complete source code, detailed step-by-step setup guides, a comprehensive project report (following standard IEEE or university formats), and presentation PPTs."
  },
  {
    question: "Can you customize a project based on my specific requirements?",
    answer: "Yes! We specialize in custom building. Whether it is a unique IoT hybrid system, a custom AI model, or a specific business tool, you can send us your requirements through the contact form, and we will build it from scratch."
  },
  {
    question: "Do you offer installation and live demo support?",
    answer: "Definitely. We provide screen-share installation support (via AnyDesk or Zoom) to run the project successfully on your local machine. We also provide demo videos explaining how the code works to help you prepare for viva/reviews."
  },
  {
    question: "What is your pricing policy and how does payment work?",
    answer: "For catalog projects, the pricing is fixed as listed. For custom projects, pricing is calculated based on scope and complexity. Payments are split: an advance to start the project, and the final payment upon showing you the working demo."
  },
  {
    question: "How do we get started with Digital Marketing or Social Media Handling?",
    answer: "Simply submit the inquiry form or message us on WhatsApp. We will set up a quick 15-minute consulting call to understand your business goals, review your competitors, and outline a tailored digital marketing plan."
  }
];
