const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const siteData = {
  name: "Mohammad Abid Muslim",
  title: "Data Entry and Screening Assistant",
  location: "Kabul, Afghanistan",
  email: "abid.muslim2021@gmail.com",
  phone: "+93 785 549 576",
  phoneHref: "tel:+93785549576",
  portrait: `${basePath}/abid-muslim.png`,
  favicon: `${basePath}/favicon.svg`,
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, ""),
  intro: "A hardworking humanitarian professional with more than three years supporting IOM Afghanistan's CB-PAHA programme. At Torkham Border and Transit Centre, I interview returning families, verify eligibility, and help connect people with protection and assistance.",
  profile: "A busy returnee operation depends on people who can work carefully under pressure. My work starts with listening to individuals and families, recording their circumstances accurately, and identifying vulnerabilities that need follow-up. I verify eligibility, keep beneficiary records and control sheets current, and coordinate with programme and protection colleagues so cases can move forward.",
  approach: "I take responsibility for the details that keep assistance fair and orderly: explaining procedures, monitoring distributions, documenting feedback, and escalating urgent concerns. I apply confidentiality, informed consent, impartiality, accountability, and Do No Harm throughout screening and registration.",
};

export const experience = [
  {
    period: "Jan 2026 – Present",
    organization: "International Organization for Migration (IOM)",
    role: "Data Entry and Screening Assistant",
    location: "Torkham Border, Nangarhar Province",
    duties: [
      "Interview returnees at Omari Camp, conduct household vulnerability assessments, and verify eligibility based on programme criteria.",
      "Identify protection needs, including those of people with disabilities, unaccompanied or separated children, and female-headed households. Coordinate referrals and immediately escalate urgent safeguarding concerns.",
      "Register and verify beneficiary information, maintain control sheets, and prepare daily operational reports.",
      "Monitor food, cash, and non-food item distributions and help verify that assistance reaches eligible households. Support help desk operations, document feedback, and organize queues so people can access screening safely.",
    ],
  },
  {
    period: "Nov 2023 – Dec 2025",
    organization: "IOM / Afghan Winner International (AWI)",
    role: "Data Entry Clerk",
    location: "Torkham Border, Nangarhar Province",
    duties: [
      "Supported initial screening with IOM, UNHCR, and the Department of Refugees and Repatriation. Issued tokens and explained the CB-PAHA assessment process to eligible returnees.",
      "Verified eligibility and supporting documents, updated beneficiary records, and referred people with specific protection needs.",
      "Monitored food, cash, and non-food item distributions, supported help desk operations, and documented feedback and urgent concerns.",
    ],
  },
  {
    period: "10 Jul 2023 – 5 Nov 2023",
    organization: "Afghan Winner Logistic, Services, Construction and Consultancy",
    role: "Data Entry Clerk",
    location: "Herat Province",
    duties: ["Registered returnees and entered their details in the BSAF system. Filed supporting documents and handled routine office inquiries."],
  },
  {
    period: "1 Jun 2022 – 1 Jul 2023",
    organization: "Afghan Winner Logistic, Services, Construction and Consultancy",
    role: "Data Entry Clerk",
    location: "Kunduz Province",
    duties: ["Registered returnees and recorded their information in Kobo. Supported document filing and day-to-day office operations."],
  },
  {
    period: "25 Feb 2021 – 24 Jul 2021",
    organization: "Citizens Organization for Advocacy and Resilience (CoAR)",
    role: "Social Organizer",
    location: "Kabul Province",
    duties: [
      "Explained the REACH programme to communities, updated community profiles, and worked with volunteers to verify beneficiary lists.",
      "Helped establish procurement and distribution committees, supported documentation and food package procurement, and checked that distributions followed the beneficiary lists. Reported progress to district and provincial teams.",
    ],
  },
  {
    period: "1 Oct 2020 – 24 Feb 2021",
    organization: "STS International",
    role: "Data Entry Officer",
    location: "Kabul Province",
    duties: ["Entered student, teacher, and class records from source documents. Checked data for missing or inconsistent information and worked with field coordinators to resolve gaps."],
  },
  {
    period: "1 Oct 2019 – 30 Sep 2020",
    organization: "STS International",
    role: "Data Entry Clerk",
    location: "Kabul Province",
    duties: ["Prepared and sorted documents for data entry, checked client eligibility against requirements, tested database updates, and explained procedures to clients."],
  },
];

export const education = [
  { title: "Bachelor of Economics (Finance and Banking)", provider: "Nangarhar University", period: "2016–2020" },
  { title: "Baccalaureate (12th grade)", provider: "Shuhadai e Abparan High School, Wardak", period: "2002–2014" },
];

export const training = [
  { title: "Cash-Based Intervention (CBI)", provider: "UN-IOM", period: "2024" },
  { title: "Capacity Building", provider: "Afghan Winner International", period: "2024" },
  { title: "Wellbeing", provider: "UN-IOM", period: "2024" },
  { title: "Gender-Based Training", provider: "Afghan Winner International", period: "2024" },
  { title: "Humanitarian Assistance", provider: "CoAR", period: "2021" },
];

export const skills = [
  "Beneficiary screening and registration", "Household assessments", "Eligibility verification",
  "Protection referrals", "Distribution monitoring", "Operational reporting",
  "Kobo", "BSAF", "Microsoft Windows", "Microsoft Excel", "Microsoft Word",
  "Microsoft PowerPoint", "Microsoft Publisher",
];

export const languages = [
  { name: "Pashto", proficiency: "Excellent" },
  { name: "Dari", proficiency: "Excellent" },
  { name: "English", proficiency: "Good" },
];

export const sectionNavigation = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "documents", label: "Documents" },
  { id: "contact", label: "Contact" },
];
