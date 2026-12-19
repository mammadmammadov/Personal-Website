// The subject headings are for browsing. Each row belongs to the university
// where it was taught, so the exchange term appears only under Kadir Has.
export const subjects = {
  ai: { name: 'AI & data', colour: '#ffac78' },
  computing: { name: 'Computing', colour: '#89cbf7' },
  maths: { name: 'Maths & science', colour: '#b8acee' },
  modelling: { name: 'Operational research', colour: '#75d2c6' },
  business: { name: 'Business', colour: '#e4c17f' },
  design: { name: 'Design', colour: '#e9a2c5' },
  humanities: { name: 'Society & culture', colour: '#80c9a0' },
  writing: { name: 'Communication', colour: '#c6b2a4' },
};

export const coursework = {
  edinburgh: [
    ['ai', 'Robot and Reinforcement Learning'],
    ['ai', 'Machine Learning in Python'],
    ['ai', 'Statistical Programming'],
    ['ai', 'Credit Scoring'],
    ['computing', 'Python Programming'],
    ['maths', 'Introductory Probability and Statistics'],
    ['modelling', 'Fundamentals of Operational Research'],
    ['modelling', 'Fundamentals of Optimization'],
    ['modelling', 'Simulation'],
    ['modelling', 'Methodology, Modelling and Consulting Skills'],
    ['modelling', 'Topics in Applied Operational Research'],
    ['modelling', 'Dissertation (Operational Research)'],
  ],
  baku: [
    ['computing', 'Senior Design Project II', 'Spring 2025'],
    ['computing', 'Production & Operations Management', 'Spring 2025'],
    ['business', 'Business Process Modelling for IT Solutions', 'Spring 2025'],

    ['ai', 'Artificial Intelligence', 'Fall 2024'],
    ['computing', 'Database Systems', 'Fall 2024'],
    ['computing', 'Principles of Distributed Systems', 'Fall 2024'],
    ['computing', 'Senior Design Project I', 'Fall 2024'],
    ['business', 'IT Project Management', 'Fall 2024'],

    ['computing', 'Data Structures & Algorithms', 'Spring 2024'],
    ['computing', 'Systems Analysis & Design', 'Spring 2024'],
    ['computing', 'Web & Mobile II', 'Spring 2024'],
    ['computing', 'IT Systems: Hardware & Software', 'Spring 2024'],
    ['computing', 'Cyber Security Fundamentals', 'Spring 2024'],

    ['computing', 'Introduction to Computer Networks', 'Fall 2023'],
    ['computing', 'Web & Mobile I', 'Fall 2023'],
    ['maths', 'Linear Algebra', 'Fall 2023'],
    ['maths', 'Introduction to Number Theory', 'Fall 2023'],
    ['maths', 'Introduction to Environmental Sciences', 'Fall 2023'],
    ['business', 'Career Development Skills & Strategies', 'Fall 2023'],

    ['computing', 'Competitive Programming I', 'Fall 2022'],
    ['maths', 'Discrete Structures', 'Fall 2022'],
    ['maths', 'Physics I', 'Fall 2022'],
    ['maths', 'Physics I Lab', 'Fall 2022'],
    ['humanities', 'Literature of Azerbaijan', 'Fall 2022'],
    ['humanities', 'LEC – Challenges of Society', 'Fall 2022'],
    ['humanities', 'Perspectives on Ethics & Values', 'Fall 2022'],

    ['computing', 'Programming Principles II', 'Spring 2022'],
    ['maths', 'Calculus II', 'Spring 2022'],
    ['humanities', 'Azerbaijani Studies', 'Spring 2022'],
    ['writing', 'Writing & Information Literacy II', 'Spring 2022'],
    ['writing', 'Public Speaking & Persuasion', 'Spring 2022'],

    ['computing', 'Programming Principles I', 'Fall 2021'],
    ['computing', 'Principles of Information Systems', 'Fall 2021'],
    ['maths', 'Calculus I', 'Fall 2021'],
    ['humanities', 'Introduction to Sociology', 'Fall 2021'],
    ['humanities', 'My ADA', 'Fall 2021'],
    ['writing', 'Writing & Information Literacy I', 'Fall 2021'],
  ],
  istanbul: [
    ['ai', 'Big Data'],
    ['maths', 'Probability and Statistics for Engineers'],
    ['business', 'Enterprise Resource Planning'],
    ['business', 'Building Digital Start-ups'],
    ['design', 'Interaction Design'],
  ],
};

export function academicYear(term) {
  if (!term) return '';
  const [season, year] = term.split(' ');
  const start = Number(year) - (season === 'Spring' ? 1 : 0);
  return start + '–' + String(start + 1).slice(-2);
}

function words(value) {
  return value
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

export function filterCourses(rows, { subject = '', year = '', query = '' } = {}) {
  const terms = words(query).split(' ');
  return rows.filter(([id, title, term]) => {
    if (subject && id !== subject) return false;
    if (year && year !== academicYear(term)) return false;
    const text = words([title, subjects[id].name, term].join(' '));
    return terms.every((word) => text.includes(word));
  });
}
