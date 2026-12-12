// Read the .env file
require("dotenv").config();

const mongoose = require("mongoose");
const Career = require("./models/Career");

// The list of careers we want to save
const careers = [
  {
    id: 1,
    name: "Software Developer",
    tag: "tech",
    classes: ["10", "12", "graduation"],
    description: "Builds websites, apps and software for people to use.",
    path: "Learn programming, then do BCA, B.Tech or build projects and a portfolio.",
    eligibility:
      "Any stream after 12th is fine, Maths helps. BCA or B.Tech is common.",
    exams: "JEE Main for B.Tech, or college entrance exams for BCA.",
    salary:
      "Varies by skill and company. Fresher pay is lower and grows with experience.",
  },
  {
    id: 2,
    name: "Data Analyst",
    tag: "tech",
    classes: ["10", "12", "graduation"],
    description: "Studies data to find useful patterns and help in decisions.",
    path: "Learn Excel, SQL and Python, then do a degree in IT, Maths or Statistics.",
  },
  {
    id: 3,
    name: "Cyber Security Expert",
    tag: "tech",
    classes: ["10", "12", "graduation"],
    description: "Protects computers and networks from online attacks.",
    path: "Learn networking and security basics, then do B.Tech or BCA with certifications.",
  },
  {
    id: 4,
    name: "UI/UX Designer",
    tag: "creative",
    classes: ["10", "12", "graduation"],
    description: "Designs how apps and websites look and feel to use.",
    path: "Learn design tools like Figma, build a portfolio, and consider a design course or degree.",
  },
  {
    id: 5,
    name: "Graphic Designer",
    tag: "creative",
    classes: ["10", "12", "graduation"],
    description: "Creates posters, logos and visuals for brands.",
    path: "Learn design software, practice daily, and consider a design course or degree.",
  },
  {
    id: 6,
    name: "Content Creator",
    tag: "creative",
    classes: ["10", "12", "graduation"],
    description: "Makes videos, writing or audio content for an audience.",
    path: "Pick a topic you love, create regularly, and learn editing and storytelling.",
  },
  {
    id: 7,
    name: "Doctor",
    tag: "people",
    classes: ["10", "12"],
    description: "Diagnoses illness and treats patients.",
    path: "Take Science with Biology in 11th-12th, then prepare for NEET for MBBS.",
    eligibility: "12th pass with Physics, Chemistry and Biology.",
    exams: "NEET-UG",
    salary: "Varies a lot. Check current government and hospital pay scales.",
  },
  {
    id: 8,
    name: "Teacher",
    tag: "people",
    classes: ["12", "graduation"],
    description: "Teaches students and helps them grow.",
    path: "Complete graduation in your subject, then do B.Ed and prepare for teaching exams.",
  },
  {
    id: 9,
    name: "Psychologist",
    tag: "people",
    classes: ["12", "graduation"],
    description: "Helps people with their thoughts, feelings and behaviour.",
    path: "Do a degree in Psychology, then a master's and the required training.",
  },
  {
    id: 10,
    name: "Chartered Accountant",
    tag: "business",
    classes: ["10", "12", "graduation"],
    description: "Handles accounts, taxes and audits for people and companies.",
    path: "Take Commerce, then prepare for the CA exams through ICAI.",
    eligibility: "12th pass. Commerce is helpful but not compulsory.",
    exams: "CA Foundation, Intermediate and Final (conducted by ICAI).",
    salary:
      "Varies by firm and experience. Check ICAI and job portals for current ranges.",
  },
  {
    id: 11,
    name: "Entrepreneur",
    tag: "business",
    classes: ["12", "graduation"],
    description: "Starts and runs their own business.",
    path: "Learn business basics, start small, and gain real experience. A BBA or MBA can help.",
  },
  {
    id: 12,
    name: "Marketing Manager",
    tag: "business",
    classes: ["12", "graduation"],
    description: "Plans how to promote products and reach customers.",
    path: "Do a BBA or similar degree, learn digital marketing, and practice with real projects.",
  },
  {
    id: 13,
    name: "Web Developer",
    tag: "tech",
    classes: ["10", "12", "graduation"],
    description: "Builds and maintains websites that people use every day.",
    path: "Learn HTML, CSS and JavaScript, build projects, and consider BCA or B.Tech.",
  },
  {
    id: 14,
    name: "Electrician (ITI)",
    tag: "tech",
    classes: ["10"],
    description: "Installs and repairs electrical wiring and machines.",
    path: "Do an ITI course in the Electrician trade after 10th, then work or take an apprenticeship.",
  },
  {
    id: 15,
    name: "Mechanical Engineer",
    tag: "tech",
    classes: ["10", "12"],
    description: "Designs and improves machines, engines and tools.",
    path: "Take Science with Maths in 11th-12th, then prepare for JEE and do B.Tech.",
  },
  {
    id: 16,
    name: "AI / ML Engineer",
    tag: "tech",
    classes: ["12", "graduation"],
    description: "Builds smart programs that learn from data.",
    path: "Learn Python and maths, do B.Tech or BCA, then build machine learning projects.",
  },
  {
    id: 17,
    name: "Animator",
    tag: "creative",
    classes: ["10", "12", "graduation"],
    description:
      "Creates moving characters and scenes for films, games and ads.",
    path: "Learn drawing and animation software, then do a diploma or degree in animation.",
  },
  {
    id: 18,
    name: "Fashion Designer",
    tag: "creative",
    classes: ["10", "12"],
    description: "Designs clothes and accessories.",
    path: "Do a diploma or degree in fashion design, and prepare for entrance exams like NIFT after 12th.",
  },
  {
    id: 19,
    name: "Journalist",
    tag: "creative",
    classes: ["12", "graduation"],
    description: "Finds, writes and reports news and stories.",
    path: "Do a degree in journalism or mass communication, practice writing, and try internships.",
  },
  {
    id: 20,
    name: "Nurse",
    tag: "people",
    classes: ["10", "12"],
    description: "Takes care of patients and helps doctors in hospitals.",
    path: "Take Science with Biology, then do B.Sc Nursing or GNM.",
  },
  {
    id: 21,
    name: "Social Worker",
    tag: "people",
    classes: ["12", "graduation"],
    description: "Helps people and communities solve social problems.",
    path: "Do BSW or MSW, and gain experience by volunteering with NGOs.",
  },
  {
    id: 22,
    name: "Civil Services Officer",
    tag: "people",
    classes: ["graduation"],
    description: "Works in government to run public services and policies.",
    path: "Complete graduation in any subject, then prepare for the UPSC exams.",
  },
  {
    id: 23,
    name: "Banker",
    tag: "business",
    classes: ["12", "graduation"],
    description: "Works in banks to manage money, loans and customer accounts.",
    path: "Complete graduation, then prepare for banking exams like IBPS and SBI.",
  },
  {
    id: 24,
    name: "Accountant",
    tag: "business",
    classes: ["10", "12", "graduation"],
    description: "Keeps records of money, bills and taxes for businesses.",
    path: "Take Commerce, do B.Com, and learn Tally and GST.",
  },

  {
    id: 25,
    name: "Lawyer",
    tag: "people",
    classes: ["12", "graduation"],
    description: "Gives legal advice and represents people in courts.",
    path: "After 12th, do a 5-year integrated law course (BA LLB). After graduation, do a 3-year LLB. Then enrol with the Bar Council.",
    eligibility:
      "12th pass in any stream for 5-year law courses. Any graduation for the 3-year LLB.",
    exams:
      "CLAT for many National Law Universities. AILET, LSAT India and other university tests also exist.",
    salary: "Varies a lot by court, firm and experience.",
  },
  {
    id: 26,
    name: "Judge (Judicial Services)",
    tag: "people",
    classes: ["graduation"],
    description: "Hears cases and gives decisions in courts.",
    path: "Complete a law degree, then prepare for the state Judicial Services exam.",
    eligibility:
      "A law degree (LLB). Age limits and other rules are set by each state.",
    exams:
      "State Judicial Services (PCS-J) exams. Check your state High Court or Public Service Commission website.",
    salary: "Government pay follows official pay scales of the state.",
  },
  {
    id: 27,
    name: "Armed Forces Officer",
    tag: "people",
    classes: ["12", "graduation"],
    description:
      "Leads soldiers and protects the country in the Army, Navy or Air Force.",
    path: "After 12th, prepare for NDA. After graduation, prepare for CDS. Then go through selection and training.",
    eligibility:
      "12th pass for NDA (Physics and Maths needed for some wings). Graduation for CDS. Age and fitness rules apply.",
    exams:
      "NDA and CDS (conducted by UPSC), followed by SSB interview and medical tests.",
    salary: "Government pay follows official defence pay scales.",
  },
  {
    id: 28,
    name: "Agniveer (Armed Forces)",
    tag: "people",
    classes: ["10", "12"],
    description:
      "Serves in the armed forces as a soldier under the Agnipath scheme.",
    path: "Apply after 10th or 12th through the official recruitment notification, then clear the tests and training.",
    eligibility:
      "10th or 12th pass depending on the post. Age and fitness rules apply.",
    exams:
      "Written test, physical test and medical test. Check the official armed forces recruitment website.",
    salary: "Government pay follows the official scheme rules.",
  },
];

// Extra info for the other careers. The number is the career id.
const extraInfo = {
  2: {
    eligibility:
      "Any stream after 12th. Maths or Statistics helps. A degree in IT, Maths, Statistics or Commerce is common.",
    exams:
      "No single exam. College entrance exams for the degree. Skills in Excel, SQL and Python matter a lot.",
    salary: "Varies by company, city and skill. Check current job portals.",
  },
  3: {
    eligibility:
      "12th with Maths or Computer helps. B.Tech, BCA or B.Sc in IT or Computer Science.",
    exams:
      "JEE Main for B.Tech, or college entrance exams. Certifications like CEH or CompTIA Security+ help.",
    salary: "Varies by company and skill. Check current job portals.",
  },
  4: {
    eligibility:
      "Any stream after 12th. A design degree helps, but a strong portfolio matters more.",
    exams: "UCEED or NID DAT for design colleges, or college entrance tests.",
    salary: "Varies by company and portfolio. Check current job portals.",
  },
  5: {
    eligibility:
      "Any stream after 12th. A diploma or degree in design or fine arts is common.",
    exams: "NID DAT, UCEED or college entrance tests for design courses.",
    salary: "Varies by company and skill. Freelance income differs a lot.",
  },
  6: {
    eligibility:
      "No fixed qualification. Skills in writing, video or audio matter.",
    exams: "No exam needed. Your work and your audience count.",
    salary:
      "No fixed salary. Income depends on audience, brands and platforms.",
  },
  8: {
    eligibility:
      "Graduation in your subject and B.Ed for school teaching. Rules differ by level and state.",
    exams:
      "CTET or state TET, and teacher recruitment exams. UGC NET for college lectureship.",
    salary:
      "Government schools follow official pay scales. Private schools vary.",
  },
  9: {
    eligibility:
      "12th pass, then a degree in Psychology and a master's. Clinical work needs recognised training (RCI).",
    exams:
      "Entrance exams depend on the university. Many central universities use CUET.",
    salary: "Varies by workplace and experience. Check current job portals.",
  },
  11: {
    eligibility:
      "No fixed qualification. Business knowledge and experience help. BBA or MBA is optional.",
    exams:
      "No exam needed to start. For an MBA: CAT, XAT, MAT and similar exams.",
    salary: "No fixed salary. Income depends on the business.",
  },
  12: {
    eligibility: "Graduation, BBA or BCom, and often an MBA in marketing.",
    exams: "CUET or college tests for BBA. CAT, XAT or MAT for MBA.",
    salary: "Varies by company and experience. Check current job portals.",
  },
  13: {
    eligibility:
      "Any stream after 12th. Programming skill matters more than the degree.",
    exams:
      "No exam needed for jobs. JEE Main for B.Tech, or college tests for BCA.",
    salary: "Varies by company and skill. Fresher pay grows with experience.",
  },
  14: {
    eligibility: "10th pass for most ITI trades. Age limits differ by state.",
    exams:
      "Admission is usually through state ITI counselling. Then the AITT exam gives the certificate.",
    salary: "Varies by employer and skill. Government and private jobs differ.",
  },
  15: {
    eligibility:
      "12th with Physics, Chemistry and Maths for B.Tech. A diploma is possible after 10th.",
    exams:
      "JEE Main, JEE Advanced for IITs, state engineering exams, and polytechnic entrance for diploma.",
    salary: "Varies by company and field. Check current job portals.",
  },
  16: {
    eligibility:
      "12th with Maths. B.Tech or BCA in Computer Science or a related field, then a master's helps.",
    exams: "JEE Main or college entrance tests. GATE for M.Tech.",
    salary: "Varies by company and skill. Check current job portals.",
  },
  17: {
    eligibility: "Any stream after 12th. Drawing and animation skills matter.",
    exams:
      "Entrance tests of design and animation colleges. Some use NID DAT or UCEED.",
    salary: "Varies by studio and skill. Freelance income differs a lot.",
  },
  18: {
    eligibility: "12th pass in any stream for degree courses.",
    exams: "NIFT entrance exam, NID DAT and other college tests.",
    salary: "Varies by brand and experience. Check current job portals.",
  },
  19: {
    eligibility:
      "12th, then a degree in journalism or mass communication. Any graduation also works.",
    exams:
      "CUET and college tests for journalism courses. IIMC has its own entrance exam.",
    salary: "Varies by media house and experience. Check current job portals.",
  },
  20: {
    eligibility: "12th with Science (Biology) for B.Sc Nursing.",
    exams:
      "Admission rules differ by state and college. Check the official nursing council and state websites.",
    salary:
      "Government and private hospitals differ. Check current pay scales.",
  },
  21: {
    eligibility:
      "12th, then BSW or a related degree. MSW is done after graduation.",
    exams: "Entrance depends on the university. Some use CUET.",
    salary: "Varies by NGO or organisation. Check current job portals.",
  },
  22: {
    eligibility:
      "Graduation in any subject. Age limits and attempts are set by UPSC.",
    exams: "UPSC Civil Services Exam: Prelims, Mains and Interview.",
    salary:
      "Government pay follows official pay scales. Check UPSC and government websites.",
  },
  23: {
    eligibility:
      "Graduation in any subject. Age limits are given in each exam notification.",
    exams: "IBPS PO and Clerk, SBI PO and Clerk, and other bank exams.",
    salary:
      "Public sector banks follow official pay scales. Private banks vary.",
  },
  24: {
    eligibility: "12th pass, Commerce preferred. B.Com is common.",
    exams:
      "CUET or college tests for B.Com. Tally and GST skills help. CA is a higher path.",
    salary: "Varies by company and experience. Check current job portals.",
  },
};

// Add the extra info to each career that has it
careers.forEach((career) => {
  const info = extraInfo[career.id];
  if (info) {
    career.eligibility = info.eligibility;
    career.exams = info.exams;
    career.salary = info.salary;
  }
});

// This function saves the careers in the database
async function seed() {
  // 1. Connect to the database
  await mongoose.connect(process.env.MONGO_URI);

  // 2. Delete old careers, so we do not get duplicates
  await Career.deleteMany({});

  // 3. Save all careers
  await Career.insertMany(careers);

  console.log("Careers saved:", careers.length);

  // 4. Stop the script
  process.exit();
}

// Run the function
seed();
