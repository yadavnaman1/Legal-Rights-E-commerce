// Brand, Contact, Book Catalog & Legal Rights Data
// Legal Rights branding & contact details sourced from https://www.instagram.com/legalrights__/
// Book covers & base catalog sourced from https://mylawbooks.in/ with +₹200 pricing markup

window.PRICE_MARKUP = 200;

window.LEGAL_RIGHTS_BRAND = {
  name: "Legal Rights",
  handle: "@legalrights__",
  displayName: "Law_icon_our_rights",
  instagramUrl: "https://www.instagram.com/legalrights__/",
  threadsUrl: "https://www.threads.net/@legalrights__",
  whatsappNumber: "+91 6398506775",
  whatsappUrl: "https://wa.me/916398506775",
  whatsappGroupUrl: "https://chat.whatsapp.com/E1L9cvkfmdSECOyNoRUShO?s=cl&p=a&iam=2",
  followers: "122K+",
  postsCount: "6,011",
  freeShippingThreshold: 750,
  tagline: "Law Books, Bare Acts & Legal Awareness Hub for Judiciary Aspirants & Professionals",
  services: [
    "Judiciary Aspirants Guidance & Exam Books",
    "Consultancy (Legal & Regulatory)",
    "Corporate Sector Advisory",
    "Paid Promotions & Legal Collaborations"
  ],
  bioLines: [
    "Judiciary Aspirants",
    "Consultancy & Corporate Sector",
    "DM on @legalrights__ for Paid Promotion & Collaboration"
  ]
};

window.CATEGORIES = [
  {
    id: "bare-acts",
    name: "Bare Acts",
    shortLabel: "Bare Acts",
    description: "AIBE Bare Act sets, Diglot editions & New Criminal Laws (BNS, BNSS, BSA)",
    icon: "book"
  },
  {
    id: "student-textbooks",
    name: "Student Textbooks",
    shortLabel: "Student Textbook",
    description: "LL.B, LL.M, Penal Law, Labour Codes & Criminology essentials",
    icon: "student"
  },
  {
    id: "professional-books",
    name: "Professional Books",
    shortLabel: "Professional Books",
    description: "BNS Commentaries, Civil Appeals, Property & DPDP Compliance",
    icon: "briefcase"
  },
  {
    id: "taxation-books",
    name: "Taxation Books",
    shortLabel: "Taxation Books",
    description: "Income Tax Act & Rules, GST Law & Union Budget Manuals",
    icon: "rupee"
  },
  {
    id: "judiciary-entrance",
    name: "Judiciary / Entrance Exam",
    shortLabel: "Judiciary & Entrance",
    description: "Judicial Services Guides, APO, AIBE Solved Papers & Question Banks",
    icon: "scales"
  }
];

function makeBook(entry) {
  return {
    ...entry,
    price: entry.sourcePrice + window.PRICE_MARKUP
  };
}

window.BOOKS_CATALOG = [
  makeBook({
    id: "youngglobal-aibe-25",
    title: "Young Global's Bare Acts for AIBE Exam (25 Bare Acts) Edition 2026-27 (English)",
    subtitle: "25 Bare Acts Set · Without Notes & Comments",
    publisher: "Young Global",
    author: "Editorial Board",
    category: "bare-acts",
    categoryLabel: "Bare Acts",
    mrp: 3700,
    sourcePrice: 1499,
    coverImage: "assets/covers/youngglobal-aibe-25.jpg",
    remoteCoverImage: "https://mylawbooks.in/wp-content/uploads/2025/09/1001028872.jpg",
    featured: true,
    isNew: false,
    bestseller: true,
    inStock: true,
    rating: 4.9,
    reviewsCount: 312,
    shortDesc: "Complete 25-volume Bare Act box set strictly as per the latest Bar Council of India AIBE guidelines without short comments.",
    details: [
      "Includes Constitution of India, BNS 2023, BNSS 2023, BSA 2023 & CPC",
      "Covers Contract Act, Specific Relief, Transfer of Property, NI Act, IPR & Family Laws",
      "Exported high-resolution cover & genuine publisher edition"
    ]
  }),
  makeBook({
    id: "ljp-5-bare-acts",
    title: "LJP's Combo of 5 Bare Acts: BNS, BNSS, BSA, CPC & Constitution of India Edition 2026",
    subtitle: "New Criminal Laws + Civil Procedure + Constitution",
    publisher: "Law & Justice Publishing Co.",
    author: "LJP Editorial",
    category: "bare-acts",
    categoryLabel: "Bare Acts",
    mrp: 1630,
    sourcePrice: 945,
    coverImage: "assets/covers/ljp-5-bare-acts.jpg",
    remoteCoverImage: "https://mylawbooks.in/wp-content/uploads/2026/07/1002244534.jpg",
    featured: true,
    isNew: true,
    bestseller: true,
    inStock: true,
    rating: 4.9,
    reviewsCount: 245,
    shortDesc: "Essential 5-book foundational combo featuring comparative tables between IPC/CrPC/Evidence and new BNS/BNSS/BSA.",
    details: [
      "Side-by-side Old vs. New Criminal Law correspondence index",
      "Updated Constitution of India including 106th Amendment Act",
      "Includes Code of Civil Procedure, 1908 with latest amendments"
    ]
  }),
  makeBook({
    id: "universal-judiciary-2026",
    title: "Universal's Guide to Judicial Service Examination (Including BNS, BNSS & BSA) 21st Edition 2026",
    subtitle: "21st Edition 2026 · Exhaustive Theory & Solved MCQs",
    publisher: "Universal / LexisNexis",
    author: "Universal Editorial",
    category: "judiciary-entrance",
    categoryLabel: "Judiciary / Entrance Exam",
    mrp: 1795,
    sourcePrice: 1299,
    coverImage: "assets/covers/universal-judiciary-2026.jpg",
    remoteCoverImage: "https://mylawbooks.in/wp-content/uploads/2025/10/1002463672.jpg",
    featured: true,
    isNew: true,
    bestseller: true,
    inStock: true,
    rating: 4.9,
    reviewsCount: 280,
    shortDesc: "Comprehensive one-stop judiciary preparation guide covering DJS, UP PCS-J, RJS, MPJS, and Bihar Judicial Services.",
    details: [
      "Covers BNS, BNSS, BSA, IPC, CrPC, IEA, CPC, Constitution, Contract & Family Laws",
      "Objective type questions with answers & frequently asked mains problems",
      "Updated 21st Edition with latest Supreme Court rulings"
    ]
  }),
  makeBook({
    id: "commercial-income-tax-combo",
    title: "Commercial's Essential Income Tax Combo (Direct Tax Ready Reckoner + Income Tax Act + Rules) 2026",
    subtitle: "3-Volume Professional Taxation Combo · Dr. Girish Ahuja & Dr. Ravi Gupta",
    publisher: "Commercial Law Publishers",
    author: "Dr. Girish Ahuja & Dr. Ravi Gupta",
    category: "taxation-books",
    categoryLabel: "Taxation Books",
    mrp: 7785,
    sourcePrice: 4599,
    coverImage: "assets/covers/commercial-income-tax-combo.webp",
    remoteCoverImage: "https://mylawbooks.in/wp-content/uploads/2026/03/incometaxcombo-scaled.webp",
    featured: true,
    isNew: true,
    bestseller: true,
    inStock: true,
    rating: 4.9,
    reviewsCount: 192,
    shortDesc: "Three-volume professional taxation combo engineered for Chartered Accountants, Tax Advocates, and Corporate Finance teams.",
    details: [
      "Direct Tax Ready Reckoner + Income Tax Act + Income Tax Rules",
      "Worked TDS, Capital Gains & Corporate Tax reference tables",
      "Updated with Finance Act provisions"
    ]
  }),
  makeBook({
    id: "samarth-aibe-25",
    title: "Samarth Agarwal's Bare Acts for AIBE Exam (25 Bare Acts) 2026 Edition by Pariksha Manthan",
    subtitle: "Special AIBE Edition · All Latest Amendments",
    publisher: "Pariksha Manthan / Whitesmann",
    author: "Samarth Agrawal & Shreya Bhargava",
    category: "bare-acts",
    categoryLabel: "Bare Acts",
    mrp: 3600,
    sourcePrice: 1349,
    coverImage: "assets/covers/samarth-aibe-25.jpg",
    remoteCoverImage: "https://mylawbooks.in/wp-content/uploads/2026/03/1001707686.jpg",
    featured: true,
    isNew: true,
    bestseller: false,
    inStock: true,
    rating: 4.8,
    reviewsCount: 174,
    shortDesc: "Complete 25 Bare Acts combo set without notes & comments, tailored for the All India Bar Examination.",
    details: [
      "Permitted inside AIBE examination halls under BCI rules",
      "Includes all 25 core statutes with latest amendments",
      "Clean, readable typography for quick section lookup"
    ]
  }),
  makeBook({
    id: "samarth-aibe-23",
    title: "Samarth Agarwal's Bare Acts for AIBE Exam (23 Bare Acts) 2026 Edition",
    subtitle: "23 Bare Acts Set · Compact Exam Combo",
    publisher: "Pariksha Manthan",
    author: "Samarth Agrawal",
    category: "bare-acts",
    categoryLabel: "Bare Acts",
    mrp: 3200,
    sourcePrice: 1240,
    coverImage: "assets/covers/samarth-aibe-23.jpg",
    remoteCoverImage: "https://mylawbooks.in/wp-content/uploads/2026/05/1001924687.jpg",
    featured: false,
    isNew: false,
    bestseller: false,
    inStock: true,
    rating: 4.8,
    reviewsCount: 118,
    shortDesc: "23-volume Bare Acts set without notes and comments covering core Bar Council syllabus subjects.",
    details: [
      "Includes Constitutional, Criminal, Civil, Family & Corporate Bare Acts",
      "Compact box set ideal for AIBE & law school semesters"
    ]
  }),
  makeBook({
    id: "bharat-ipc-crpc-iea",
    title: "Bharat's Set of IPC, CrPC & Indian Evidence Act (AIBE Bare Acts Without Notes) 2027 Edition",
    subtitle: "3-Book Core Criminal Bare Acts Combo",
    publisher: "Bharat Law House",
    author: "Bharat Editorial",
    category: "bare-acts",
    categoryLabel: "Bare Acts",
    mrp: 500,
    sourcePrice: 290,
    coverImage: "assets/covers/bharat-ipc-crpc-iea.jpg",
    remoteCoverImage: "https://mylawbooks.in/wp-content/uploads/2026/11/1002697387.jpg",
    featured: false,
    isNew: true,
    bestseller: false,
    inStock: true,
    rating: 4.7,
    reviewsCount: 95,
    shortDesc: "Clean, exam-compliant Bare Act set of IPC, CrPC & Indian Evidence Act without notes & comments.",
    details: [
      "2027 Edition printed on crisp paper for quick indexing",
      "Essential reference for transitional criminal cases & AIBE"
    ]
  }),
  makeBook({
    id: "samarth-bnss-bsa-bns",
    title: "Samarth's Student's Textbook: [Combo Pack] BNSS, BSA & BNS Edition 2026",
    subtitle: "New Criminal Laws Textbook Series · 3-Book Combo",
    publisher: "Pariksha Manthan",
    author: "Samarth Agrawal & Shreya Bhargava",
    category: "student-textbooks",
    categoryLabel: "Student Textbooks",
    mrp: 1197,
    sourcePrice: 695,
    coverImage: "assets/covers/samarth-bnss-bsa-bns-textbook.webp",
    remoteCoverImage: "https://mylawbooks.in/wp-content/uploads/2026/04/Textbook-Series.webp",
    featured: true,
    isNew: true,
    bestseller: true,
    inStock: true,
    rating: 4.9,
    reviewsCount: 162,
    shortDesc: "Student-friendly 3-volume textbook combo explaining Bharatiya Nagarik Suraksha Sanhita, Sakshya Adhiniyam, and Nyaya Sanhita.",
    details: [
      "Structured chapter-by-chapter for LL.B & Judiciary students",
      "Highlights key procedural & evidentiary reforms with illustrations",
      "Includes comparative charts with CrPC, IEA, and IPC"
    ]
  }),
  makeBook({
    id: "ebc-bm-gandhi-penal-law",
    title: "EBC's B M Gandhi's Penal Law: Covering BNS 2023, Dowry, JJ, MTP, POCSO & DV Act Edition 2026",
    subtitle: "6th Edition · Eastern Book Company",
    publisher: "EBC Publishing",
    author: "Prof. B.M. Gandhi",
    category: "student-textbooks",
    categoryLabel: "Student Textbooks",
    mrp: 1295,
    sourcePrice: 1036,
    coverImage: "assets/covers/ebc-bm-gandhi-penal-law.jpg",
    remoteCoverImage: "https://mylawbooks.in/wp-content/uploads/2026/10/bm-gandhi-penal-law-6th-edition-front.jpg",
    featured: false,
    isNew: true,
    bestseller: true,
    inStock: true,
    rating: 4.9,
    reviewsCount: 204,
    shortDesc: "Classic criminal law textbook updated for Bharatiya Nyaya Sanhita 2023 along with special protective penal statutes.",
    details: [
      "Covers BNS 2023 alongside POCSO, DV Act, Dowry Prohibition & JJ Act",
      "Clear conceptual explanations of mens rea, defenses, and sentencing",
      "Recommended by NLUs and Judicial Coaching faculties"
    ]
  }),
  makeBook({
    id: "whytes-labour-industrial-laws",
    title: "Whytes & Co's New Labour & Industrial Laws by R K Jain Edition 2027",
    subtitle: "Four New Labour Codes · Student & Practice Edition",
    publisher: "Whytes & Co.",
    author: "R.K. Jain",
    category: "student-textbooks",
    categoryLabel: "Student Textbooks",
    mrp: 1080,
    sourcePrice: 725,
    coverImage: "assets/covers/whytes-labour-industrial-2027.jpg",
    remoteCoverImage: "https://mylawbooks.in/wp-content/uploads/2026/11/1002715149-scaled.jpg",
    featured: false,
    isNew: true,
    bestseller: false,
    inStock: true,
    rating: 4.8,
    reviewsCount: 88,
    shortDesc: "Updated textbook covering Wage Code, Industrial Relations Code, Social Security Code, and OSHWC Code.",
    details: [
      "Explains workplace compliance, worker rights & dispute adjudication",
      "Covers transition from legacy 29 central labour enactments"
    ]
  }),
  makeBook({
    id: "clp-criminology-paranjape",
    title: "CLP's Criminology & Penology with Victimology by N V Paranjape Edition 2026",
    subtitle: "Classic LL.B / LL.M Textbook · Central Law Publications",
    publisher: "Central Law Publications",
    author: "Prof. N.V. Paranjape",
    category: "student-textbooks",
    categoryLabel: "Student Textbooks",
    mrp: 995,
    sourcePrice: 776,
    coverImage: "assets/covers/clp-criminology-paranjape.jpg",
    remoteCoverImage: "https://mylawbooks.in/wp-content/uploads/2026/06/1002097497.jpg",
    featured: false,
    isNew: false,
    bestseller: false,
    inStock: true,
    rating: 4.8,
    reviewsCount: 134,
    shortDesc: "Authoritative textbook on criminological theories, prison reforms, victim compensation, and restorative justice.",
    details: [
      "Covers victimology and Supreme Court compensation jurisprudence",
      "Widely prescribed for LL.B, LL.M & competitive law exams"
    ]
  }),
  makeBook({
    id: "sweetsoft-bns-sarkar",
    title: "Sweet & Soft's Commentary on The Bharatiya Nyaya Sanhita 2023 (BNS) by Sarkar [2 Vols.] 2026",
    subtitle: "2-Volume Exhaustive Practitioner Commentary",
    publisher: "Sweet & Soft",
    author: "S.C. Sarkar",
    category: "professional-books",
    categoryLabel: "Professional Books",
    mrp: 6995,
    sourcePrice: 4199,
    coverImage: "assets/covers/sweetsoft-bns-sarkar-2026.jpg",
    remoteCoverImage: "https://mylawbooks.in/wp-content/uploads/2026/10/1002580803.jpg",
    featured: true,
    isNew: true,
    bestseller: true,
    inStock: true,
    rating: 4.9,
    reviewsCount: 141,
    shortDesc: "Authoritative 2-volume courtroom commentary on BNS 2023 with exhaustive case law digests and IPC comparative notes.",
    details: [
      "Section-by-section analysis of new & amended criminal offences",
      "Includes Supreme Court & High Court precedents up to 2026",
      "Designed for Trial & High Court criminal practitioners"
    ]
  }),
  makeBook({
    id: "vinod-civil-appeals",
    title: "Vinod Publication's Practice & Procedure of Civil Appeals (Revision, Reference & Review) 2026",
    subtitle: "Courtroom Litigation Manual · Yogesh V Nayyar",
    publisher: "Vinod Publications (P) Ltd.",
    author: "Yogesh V. Nayyar",
    category: "professional-books",
    categoryLabel: "Professional Books",
    mrp: 2995,
    sourcePrice: 1915,
    coverImage: "assets/covers/vinod-civil-appeals-2026.jpg",
    remoteCoverImage: "https://mylawbooks.in/wp-content/uploads/2026/07/1002187915.jpg",
    featured: true,
    isNew: false,
    bestseller: false,
    inStock: true,
    rating: 4.8,
    reviewsCount: 92,
    shortDesc: "Comprehensive civil appellate treatise covering First Appeals, Second Appeals, Revision, Reference, and Review under CPC.",
    details: [
      "Step-by-step drafting & limitation guidance for appellate advocates",
      "Covers Section 96, 100, 113, 114, 115 & Order XLI–XLVII CPC"
    ]
  }),
  makeBook({
    id: "vinod-cancellation-sale-deed",
    title: "Vinod Publication's Law Relating to Cancellation of Sale Deed (Forgery & Other Grounds)",
    subtitle: "Property Litigation & Specific Relief Manual",
    publisher: "Vinod Publications (P) Ltd.",
    author: "Rahul Kandharkar",
    category: "professional-books",
    categoryLabel: "Professional Books",
    mrp: 1260,
    sourcePrice: 799,
    coverImage: "assets/covers/vinod-cancellation-sale-deed.jpg",
    remoteCoverImage: "https://mylawbooks.in/wp-content/uploads/2026/09/1002508655.jpg",
    featured: false,
    isNew: true,
    bestseller: false,
    inStock: true,
    rating: 4.8,
    reviewsCount: 78,
    shortDesc: "Focused practitioner guide on void vs. voidable sale deeds, Section 31 Specific Relief Act, fraud, and limitation.",
    details: [
      "Covers forged power of attorney, benami & fraudulent registrations",
      "Includes specimen plaints and landmark civil precedents"
    ]
  }),
  makeBook({
    id: "oakbridge-dpdp-act",
    title: "OakBridge's Practical Guide to Digital Personal Data Protection Act, 2023 – Law and Compliance",
    subtitle: "Corporate Privacy & Regulatory Compliance · Puneet Bhasin",
    publisher: "OakBridge Publishing",
    author: "Adv. Puneet Bhasin",
    category: "professional-books",
    categoryLabel: "Professional Books",
    mrp: 895,
    sourcePrice: 627,
    coverImage: "assets/covers/oakbridge-dpdp-act-2023.png",
    remoteCoverImage: "https://mylawbooks.in/wp-content/uploads/2026/12/1002759059.png",
    featured: false,
    isNew: true,
    bestseller: false,
    inStock: true,
    rating: 4.8,
    reviewsCount: 84,
    shortDesc: "Practical corporate compliance handbook for India's DPDP Act 2023—consent frameworks, Data Fiduciary duties & penalties.",
    details: [
      "Built for Corporate Sector counsels, DPOs & IT compliance teams",
      "Covers cross-border data transfers, breach reporting & Data Protection Board"
    ]
  }),
  makeBook({
    id: "taxmann-income-tax-rules",
    title: "Taxmann's Income Tax Rules 2026",
    subtitle: "Authentic Statutory Rules & Forms Edition",
    publisher: "Taxmann",
    author: "Taxmann Editorial",
    category: "taxation-books",
    categoryLabel: "Taxation Books",
    mrp: 2995,
    sourcePrice: 2097,
    coverImage: "assets/covers/taxmann-income-tax-rules-2026.jpg",
    remoteCoverImage: "https://mylawbooks.in/wp-content/uploads/2026/06/1002102375.jpg",
    featured: false,
    isNew: true,
    bestseller: false,
    inStock: true,
    rating: 4.9,
    reviewsCount: 119,
    shortDesc: "Complete, updated Income Tax Rules, 1962 with statutory forms, TDS schedules, and CBDT notifications for 2026.",
    details: [
      "Updated with all CBDT amendments through 2026",
      "Includes rule-wise cross references to Income Tax Act sections"
    ]
  }),
  makeBook({
    id: "bharat-gst-law-3vols",
    title: "Bharat's GST Law & Procedure [3 Vols.] by CA. Ashok Batra",
    subtitle: "3-Volume Exhaustive GST Commentary & Practice Set",
    publisher: "Bharat Law House",
    author: "CA. Ashok Batra",
    category: "taxation-books",
    categoryLabel: "Taxation Books",
    mrp: 7995,
    sourcePrice: 5750,
    coverImage: "assets/covers/bharat-gst-law-3vols.jpg",
    remoteCoverImage: "https://mylawbooks.in/wp-content/uploads/2024/02/1000548868.jpg",
    featured: false,
    isNew: false,
    bestseller: false,
    inStock: true,
    rating: 4.8,
    reviewsCount: 103,
    shortDesc: "Comprehensive 3-volume GST treatise covering CGST, IGST, Input Tax Credit litigation, and appellate procedures.",
    details: [
      "Detailed commentary on Show Cause Notices, ITC & GSTAT appeals",
      "Essential reference for Chartered Accountants & GST practitioners"
    ]
  }),
  makeBook({
    id: "youngglobal-budget-2026",
    title: "Young Global's The Budget 2026-2027 with Notifications by CA Raman Singla & Adv Sachin Rai",
    subtitle: "Finance Act & Budget Notifications Guide",
    publisher: "Young Global",
    author: "CA Raman Singla & Adv. Sachin Rai",
    category: "taxation-books",
    categoryLabel: "Taxation Books",
    mrp: 1195,
    sourcePrice: 599,
    coverImage: "assets/covers/youngglobal-budget-2026.jpg",
    remoteCoverImage: "https://mylawbooks.in/wp-content/uploads/2026/02/1001526052.jpg",
    featured: false,
    isNew: true,
    bestseller: false,
    inStock: true,
    rating: 4.7,
    reviewsCount: 74,
    shortDesc: "Clear clause-by-clause breakdown of Union Budget 2026-27 direct and indirect tax amendments with notifications.",
    details: [
      "Highlights personal & corporate tax slab updates",
      "Includes comparative rate tables and explanatory notes"
    ]
  }),
  makeBook({
    id: "shreeram-rajasthan-apo",
    title: "Shreeram's Master Guide to Assistant Prosecution Officer in Rajasthan (Rajasthan APO) 2026",
    subtitle: "Complete Prelims & Mains Exam Guide",
    publisher: "Shreeram Law House",
    author: "Shreeram Editorial",
    category: "judiciary-entrance",
    categoryLabel: "Judiciary / Entrance Exam",
    mrp: 1810,
    sourcePrice: 1150,
    coverImage: "assets/covers/shreeram-rajasthan-apo.png",
    remoteCoverImage: "https://mylawbooks.in/wp-content/uploads/2026/06/1002075985.png",
    featured: false,
    isNew: true,
    bestseller: false,
    inStock: true,
    rating: 4.8,
    reviewsCount: 86,
    shortDesc: "Dedicated master guide for Rajasthan APO preparation covering criminal statutes, local acts, and solved model papers.",
    details: [
      "Covers BNS, BNSS, BSA & Rajasthan state local laws",
      "Includes previous year papers and Hindi/English legal drafting notes"
    ]
  }),
  makeBook({
    id: "bharat-aibe-solved",
    title: "Bharat's All India Bar Exam (AIBE) Solved Papers Edition 2027",
    subtitle: "Past AIBE Question Papers with Explanatory Answers",
    publisher: "Bharat Law House",
    author: "Bharat Editorial",
    category: "judiciary-entrance",
    categoryLabel: "Judiciary / Entrance Exam",
    mrp: 695,
    sourcePrice: 380,
    coverImage: "assets/covers/bharat-aibe-solved-2027.jpg",
    remoteCoverImage: "https://mylawbooks.in/wp-content/uploads/2026/10/1002599997.jpg",
    featured: false,
    isNew: true,
    bestseller: true,
    inStock: true,
    rating: 4.9,
    reviewsCount: 158,
    shortDesc: "Complete solved past AIBE examination papers with statutory citations to help you locate answers fast in open-book exams.",
    details: [
      "Includes AIBE solved sets mapped to Bare Act section numbers",
      "Perfect companion alongside the 25 Bare Acts set"
    ]
  })
];

// Directly reflects legal awareness themes & recent reels inspected on https://www.instagram.com/legalrights__/
window.LEGAL_RIGHTS_TOPICS = [
  {
    id: "posh-section-14",
    tag: "#POSHAct · Dec 2026",
    title: "Workplace Rights & Section 14 Safeguards Under POSH Act, 2013",
    summary: "Understanding Internal Complaints Committee (ICC) protections, confidentiality, and legal consequences against malicious or false complaints under Section 14.",
    keyTakeaways: [
      "Every organization with 10+ employees must constitute an Internal Complaints Committee (ICC) under Section 4.",
      "Section 14 empowers the ICC to recommend action if an allegation is proved to be malicious or supported by forged evidence—while mere inability to substantiate a complaint does NOT attract penalty.",
      "Principles of natural justice and confidentiality (Section 16) protect both complainant and respondent."
    ],
    sourceLabel: "Featured on @legalrights__",
    recommendedBookId: "whytes-labour-industrial-laws"
  },
  {
    id: "consumer-insurance-irdai",
    tag: "#ConsumerRights · Nov 2026",
    title: "Health Insurance Claim Rights & IRDAI Regulatory Remedies",
    summary: "When insurers arbitrarily deny cashless hospitalization or valid claims, policyholders have enforceable remedies under IRDAI norms and Consumer Commissions.",
    keyTakeaways: [
      "IRDAI regulates claim settlement timelines and can impose heavy penalties (such as multi-crore fines) for systemic claim settlement violations.",
      "Insurers cannot reject claims on vague grounds beyond the statutory moratorium period once full disclosure is made.",
      "Consumers can escalate via Bima Bharosa, the Insurance Ombudsman (free, no advocate required), or District Consumer Commission."
    ],
    sourceLabel: "Featured on @legalrights__",
    recommendedBookId: "oakbridge-dpdp-act"
  },
  {
    id: "constitution-justice",
    tag: "#Constitution · Nov 2026",
    title: "Where the Constitution Stands Supreme, Justice Prevails",
    summary: "Core Fundamental Rights every citizen and judiciary aspirant must know: Equality before Law (Art. 14), Freedoms (Art. 19), Life & Personal Liberty (Art. 21), and Writs (Art. 32/226).",
    keyTakeaways: [
      "Article 21 protects not only physical life, but dignity, privacy, speedy trial, and livelihood.",
      "Article 32 (Supreme Court) and Article 226 (High Courts) allow direct enforcement of rights through Habeas Corpus, Mandamus, Certiorari, Prohibition & Quo Warranto.",
      "Constitutional morality overrides arbitrary executive action."
    ],
    sourceLabel: "Featured on @legalrights__",
    recommendedBookId: "ljp-5-bare-acts"
  },
  {
    id: "bare-act-decoding-aibe",
    tag: "#AIBE22 · Bare Act Skills",
    title: "Decoding Bare Acts: Provisos, Exceptions & 'Notwithstanding' Clauses",
    summary: "Why 'Notwithstanding anything contained in clause (a) sub-clause (ii)...' trips up law students—and how to read statutory architecture cleanly for AIBE 22 & Judiciary.",
    keyTakeaways: [
      "A non-obstante clause ('Notwithstanding anything contained...') gives the section overriding effect over conflicting provisions.",
      "A Proviso carves out an exception or condition from the main enactment and must be read together with the parent clause.",
      "Always mark definitions (Section 2), exceptions, and Schedules separately inside your exam Bare Act."
    ],
    sourceLabel: "Featured on @legalrights__",
    recommendedBookId: "bharat-aibe-solved"
  },
  {
    id: "advocate-police-ndps-bail",
    tag: "#Advocate · Bail & Rights",
    title: "Arrest Safeguards, Advocate Duties & Bail Jurisprudence (BNSS / NDPS)",
    summary: "Know the procedural boundaries between police powers, advocate representation during interrogation, and strict statutory bail standards under NDPS & BNSS.",
    keyTakeaways: [
      "Every arrested person has the right to be informed of grounds of arrest, consult an advocate of choice, and be produced before a Magistrate within 24 hours (Art. 22 & BNSS).",
      "Under NDPS commercial quantity cases, twin conditions under Section 37 apply alongside strict mandatory compliance with seizure & sampling procedures.",
      "Arbitrary detention without statutory notice violates Supreme Court Arnesh Kumar & Satender Kumar Antil guidelines."
    ],
    sourceLabel: "Featured on @legalrights__",
    recommendedBookId: "ebc-bm-gandhi-penal-law"
  },
  {
    id: "supreme-court-art142",
    tag: "#SupremeCourt · Civil & Family",
    title: "Ending Prolonged Litigation & Appellate Relief Under Supreme Court Norms",
    summary: "How courts balance Article 142 plenary justice, appellate remedies, and property fraud cancellation suits to resolve multi-year disputes efficiently.",
    keyTakeaways: [
      "Under Article 142, the Supreme Court can do complete justice and waive cooling-off periods in irretrievable breakdown cases.",
      "Mediation settlements can quash ancillary proceedings simultaneously to save years of litigation.",
      "Proper civil appellate & cancellation pleadings prevent prolonged procedural remand delays."
    ],
    sourceLabel: "Featured on @legalrights__",
    recommendedBookId: "vinod-civil-appeals"
  }
];

window.REVIEWS = [
  {
    name: "Aarav Kulkarni",
    role: "Judiciary Aspirant · Pune",
    rating: 5,
    text: "Ordered the 25 Bare Acts AIBE combo and Universal Judiciary Guide. Crisp print quality, genuine editions, and reached within 3 days!"
  },
  {
    name: "Priya Chauhan",
    role: "LL.B Final Year · Delhi University",
    rating: 5,
    text: "I follow @legalrights__ on Instagram for daily case-law reels, and having their curated books + LJP BNS/BNSS/BSA combo in one store makes exam prep effortless."
  },
  {
    name: "Adv. Rohit Bansal",
    role: "High Court Practitioner · Chandigarh",
    rating: 5,
    text: "The Sarkar BNS 2-Vol commentary and Civil Appeals manuals are genuinely helpful for drafting. Also joined the WhatsApp community link directly from the site."
  }
];
