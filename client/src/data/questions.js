// A list of quiz questions
// Each answer has a "tag" that tells which interest it belongs to
const questions = [
  {
    id: 1,
    text: "Which kind of work do you enjoy the most?",
    options: [
      { text: "Solving problems using logic", tag: "tech" },
      { text: "Creating new designs and ideas", tag: "creative" },
      { text: "Helping other people", tag: "people" },
      { text: "Managing money and business", tag: "business" },
    ],
  },
  {
    id: 2,
    text: "What do you do in your free time?",
    options: [
      { text: "Play with coding or gadgets", tag: "tech" },
      { text: "Draw, make videos or music", tag: "creative" },
      { text: "Help friends or do social work", tag: "people" },
      { text: "Sell things or track expenses", tag: "business" },
    ],
  },
  {
    id: 3,
    text: "Which subject do you like the most?",
    options: [
      { text: "Maths or Computer", tag: "tech" },
      { text: "Art or Languages", tag: "creative" },
      { text: "Biology or Social Science", tag: "people" },
      { text: "Economics or Accounts", tag: "business" },
    ],
  },
  {
    id: 4,
    text: "How do you like to work?",
    options: [
      { text: "Alone on a tough problem", tag: "tech" },
      { text: "Freely, with my own ideas", tag: "creative" },
      { text: "In a team with many people", tag: "people" },
      { text: "With clear targets and goals", tag: "business" },
    ],
  },
  {
    id: 5,
    text: "What matters most to you in a future job?",
    options: [
      { text: "Learning new technology", tag: "tech" },
      { text: "Expressing my creativity", tag: "creative" },
      { text: "Making a difference in society", tag: "people" },
      { text: "Earning well and growing fast", tag: "business" },
    ],
  },

  {
    id: 6,
    text: "Which of these would you enjoy doing for a whole day?",
    options: [
      { text: "Designing a poster, a video or a story", tag: "creative" },
      { text: "Fixing a bug or building something that works", tag: "tech" },
      { text: "Planning a budget or a small business", tag: "business" },
      { text: "Teaching or helping someone learn", tag: "people" },
    ],
  },
  {
    id: 7,
    text: "When a friend has a problem, what do you usually do?",
    options: [
      { text: "Listen and support them", tag: "people" },
      { text: "Find a clever, practical solution", tag: "tech" },
      { text: "Make a clear plan with steps for them", tag: "business" },
      { text: "Come up with a creative way to cheer them up", tag: "creative" },
    ],
  },
  {
    id: 8,
    text: "Which of these would you like to read or watch about?",
    options: [
      { text: "Markets, startups and money", tag: "business" },
      { text: "Art, design, films and music", tag: "creative" },
      { text: "Health, society and how people think", tag: "people" },
      { text: "New gadgets, apps and AI", tag: "tech" },
    ],
  },
  {
    id: 9,
    text: "In a group project, which role do you take?",
    options: [
      { text: "The one who solves the hard technical part", tag: "tech" },
      { text: "The one who plans tasks and deadlines", tag: "business" },
      { text: "The one who comes up with ideas and design", tag: "creative" },
      { text: "The one who keeps the team together", tag: "people" },
    ],
  },
  {
    id: 10,
    text: "What would make you proudest?",
    options: [
      { text: "Creating something people love to look at", tag: "creative" },
      { text: "Helping someone through a hard time", tag: "people" },
      { text: "Growing something valuable, like a business", tag: "business" },
      { text: "Building something that works really well", tag: "tech" },
    ],
  },
];

// export lets other files use this list
export default questions;
