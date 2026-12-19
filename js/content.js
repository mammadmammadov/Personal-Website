// Public project descriptions and supporting repositories. Art keys refer to
// the illustrative drawings in diagrams.js, not measurements from the studies.
export const projects = [
  {
    title: 'Robot learning in MuJoCo',
    field: 'Reinforcement learning',
    art: 'motion',
    question: 'Which agent learns to hop or stand up with fewer attempts?',
    method:
      'For our paired Edinburgh project, we compared an on-policy algorithm, PPO, with an off-policy one, SAC, on Hopper and HumanoidStandup. We tested nine configurations per algorithm and retrained the strongest settings with three random seeds.',
    result:
      'In both simulations, SAC achieved higher returns in 400,000 environment steps than PPO did in one million. On Hopper, SAC reached about 3,000 while PPO levelled off near 2,000.',
    tools: 'Python, PyTorch, MuJoCo, PPO, Soft Actor-Critic',
    repo: 'On-Policy-vs-Off-Policy-Reinforcement-Learning-for-Continuous-Control',
  },
  {
    title: 'Cartpole control',
    field: 'Control systems',
    art: 'pendulum',
    question: 'What happens when the goal changes from balancing a pole to spinning it?',
    method:
      'In pair coursework at Edinburgh, we compared dynamic programming, model predictive control and Q-learning in a modified Gymnasium environment. We tested a controller across 100 pole lengths, then changed the predictive controller’s cost function to reward continuous rotation.',
    result:
      'In simulation, the pole completed about ten revolutions in ten seconds while the cart stayed within about 1.5 metres of the centre.',
    tools: 'Python, NumPy, Gymnasium, Matplotlib, iLQR',
    repo: 'Cartpole-Control',
  },
  {
    title: 'Future Edinburgh Cycle Scheme',
    field: 'Operational research',
    art: 'streets',
    question: 'Where would a new bike hire scheme serve the most demand?',
    method:
      'In a four-person project with Sopra Steria, we combined historical trips, station capacities and points of interest. We mapped demand and built optimisation models to explore operating and funding options.',
    result:
      'We produced a reproducible analysis with maps of historical usage and model results for a proposed Edinburgh scheme.',
    tools: 'Python, GeoPandas, NetworkX, Folium, Xpress',
    repo: 'Future-Edinburgh-Cycle-Scheme',
  },
  {
    title: 'University timetabling',
    field: 'Combinatorial optimisation',
    art: 'timetable',
    question: 'How can a university fit classes into a finite set of rooms and times?',
    method:
      'The Edinburgh timetabling project combines greedy rescheduling with simulated annealing. The optimiser weighs preferences while checking which assignments meet the hard constraints.',
    result:
      'The baseline workbook lists revised days, start times and rooms. A separate sheet identifies classes that still need a person to resolve the conflict.',
    tools: 'Python, simulated annealing, Excel',
    repo: 'Timetabling-at-the-University-of-Edinburgh',
  },
  {
    title: 'Online SITE Projects System',
    field: 'Software engineering',
    art: 'site',
    question: 'How can students and supervisors manage a thesis in one place?',
    method:
      'For our senior design project at ADA University, our team of four connected project proposals, student requests, supervision and grading in a single application.',
    result:
      'The campus platform lets staff publish projects and manage assignments while students can request a place and submit their work through a dashboard.',
    tools: 'Java, Gradle, Javadoc',
    repo: 'SDP-Online-SITE-Projects-System',
  },
];

// A project key opens the matching case study in place. Leave it out for
// general skills and for work without a public project in the gallery.
export const families = [
  {
    name: 'Programming',
    icon: 'code',
    tools: [
      {
        name: 'Python',
        art: 'schedule',
        note: 'I use Python for experiments and optimisation. In Edinburgh, I worked on scheduling classes across rooms and time slots using simulated annealing.',
        project: 'timetable',
      },
      {
        name: 'Java',
        art: 'thesis',
        note: 'At ADA, our senior design team built a system for students and staff to manage research projects, assignments and grading.',
        project: 'site',
      },
      {
        name: 'JavaScript',
        art: 'code',
        note: 'Interactive web applications, from searching and sorting flashcards to fetching and displaying product data.',
      },
      {
        name: 'TypeScript',
        art: 'types',
        note: 'Writing typed interfaces for web applications and checking how data passes between components.',
      },
      {
        name: 'SQL',
        art: 'join',
        note: 'Querying relational data, joining tables and aggregating records for analysis.',
      },
    ],
  },
  {
    name: 'Robot learning',
    icon: 'robot',
    keywords: 'reinforcement learning robotics control',
    tools: [
      {
        name: 'PyTorch',
        art: 'links',
        keywords: 'machine learning deep learning neural networks',
        note: 'We trained PPO and SAC agents in PyTorch, then compared how quickly they learned to hop and stand up in simulation.',
        project: 'motion',
      },
      {
        name: 'MuJoCo',
        art: 'motion',
        note: 'We used two MuJoCo environments to compare agents on different tasks. One robot had to keep hopping. The other had to get back on its feet.',
        project: 'motion',
      },
      {
        name: 'Gymnasium',
        art: 'pendulum',
        note: 'We worked with a modified CartPole environment that supported continuous actions, different pole lengths and external disturbances.',
        project: 'pendulum',
      },
      {
        name: 'Q-learning',
        art: 'policy',
        note: 'We trained a controller to balance a pole by learning the value of pushing the cart left or right in each state.',
        project: 'pendulum',
      },
      {
        name: 'PPO',
        art: 'trials',
        keywords: 'proximal policy optimization optimisation',
        note: 'We tested nine settings for Proximal Policy Optimisation and retrained the strongest configuration with three random seeds.',
        project: 'motion',
      },
      {
        name: 'SAC',
        art: 'entropy',
        keywords: 'soft actor critic',
        note: 'In both of our simulations, Soft Actor-Critic reached higher returns in 400,000 steps than PPO did in one million.',
        project: 'motion',
      },
    ],
  },
  {
    name: 'Language models',
    icon: 'model',
    keywords: 'llm llms large language models generative ai',
    tools: [
      {
        name: 'MCP',
        art: 'gateway',
        keywords: 'model context protocol',
        note: 'At Azercell, I built a Model Context Protocol tool that fetched current web content, handled errors and prioritised results for language models.',
      },
      {
        name: 'Prompt engineering',
        art: 'model',
        note: 'At Azercell, I explored ways to structure prompts for tasks that combine language models with external tools.',
      },
      {
        name: 'LLM evaluation',
        art: 'checks',
        note: 'Assessing whether model responses are accurate, relevant and consistent across different questions.',
      },
      {
        name: 'LangChain',
        art: 'chain',
        note: 'During my internship at Azercell, I explored LangChain as an option for connecting language models with tools.',
      },
      {
        name: 'LangGraph',
        art: 'graph',
        note: 'I explored LangGraph at Azercell as an alternative way to organise multi-step tasks involving language models.',
      },
    ],
  },
  {
    name: 'Data science & ML',
    icon: 'chart',
    keywords: 'analytics machine learning visualisation visualization',
    tools: [
      {
        name: 'pandas',
        art: 'dataframe',
        note: 'I use pandas to work with tabular data. Our Edinburgh timetabling code reads course schedules and produces revised room and time assignments.',
        project: 'timetable',
      },
      {
        name: 'NumPy',
        art: 'array',
        note: 'In our cartpole project, we used NumPy to calculate values across a four-dimensional grid of possible states in one operation.',
        project: 'pendulum',
      },
      {
        name: 'scikit-learn',
        art: 'clusters',
        keywords: 'sklearn',
        note: 'Preparing features, fitting machine learning models and comparing predictions on held-out data.',
      },
      {
        name: 'Matplotlib',
        art: 'signals',
        note: 'In our control experiments, we plotted the pole’s angular velocity and the cart’s position to check how well the controller tracked its target.',
        project: 'pendulum',
      },
      {
        name: 'seaborn',
        art: 'chart',
        note: 'Exploring distributions, comparing groups and visualising relationships between variables in a dataset.',
      },
    ],
  },
  {
    name: 'Web development',
    icon: 'web',
    keywords: 'frontend backend',
    tools: [
      {
        name: 'React',
        art: 'flashcards',
        note: 'I built a flashcard app with search, filtering, sorting and an interface for creating and editing cards.',
      },
      {
        name: 'Flask',
        art: 'wardrobe',
        note: 'I built Libas with Flask and PostgreSQL. It suggests outfits from a wardrobe and keeps track of what’s been worn.',
      },
      {
        name: 'Spring Boot',
        art: 'shelf',
        note: 'I built a book management API and a separate client that creates, retrieves, updates and deletes books.',
      },
      {
        name: 'FastAPI',
        art: 'api',
        note: 'Building Python APIs with typed request parameters, validation and structured responses.',
      },
      {
        name: 'Streamlit',
        art: 'dashboard',
        note: 'Turning Python analyses into interactive web interfaces for exploring data.',
      },
      {
        name: 'HTML',
        art: 'web',
        note: 'Structuring web pages with headings, navigation, forms and other semantic elements.',
      },
      {
        name: 'CSS',
        art: 'responsive',
        note: 'Styling responsive layouts and interactive states across screen sizes.',
      },
      {
        name: 'Bootstrap',
        art: 'grid',
        note: 'I used Bootstrap in a Spring Boot application for managing books and their authors.',
      },
    ],
  },
  {
    name: 'Systems & automation',
    icon: 'system',
    keywords: 'infrastructure database',
    tools: [
      {
        name: 'PostgreSQL',
        art: 'db',
        note: 'Libas uses PostgreSQL to store wardrobe data and keep a history of outfit combinations.',
      },
      {
        name: 'Docker',
        art: 'containers',
        note: 'Packaging applications with their dependencies to run in consistent environments.',
      },
      {
        name: 'Git',
        art: 'branches',
        note: 'Tracking changes to source code, reviewing differences and merging work across branches.',
      },
      {
        name: 'Linux (basics)',
        art: 'folders',
        note: 'Basic command-line work, including navigating directories, managing files and running scripts.',
      },
      {
        name: 'requests',
        art: 'http',
        note: 'Making HTTP requests from Python and processing responses from web services.',
      },
      {
        name: 'asyncio',
        art: 'tasks',
        note: 'Coordinating Python tasks that spend time waiting for network or other input and output operations.',
      },
      {
        name: 'BeautifulSoup',
        art: 'dom',
        keywords: 'beautiful soup',
        note: 'Parsing HTML and extracting structured information from web pages.',
      },
    ],
  },
  {
    name: 'Productivity & design',
    icon: 'documents',
    keywords: 'documents writing presentations',
    tools: [
      {
        name: 'LaTeX',
        art: 'formula',
        keywords: 'typesetting',
        note: 'Typesetting technical reports with mathematical notation, numbered equations and cross-references.',
      },
      {
        name: 'Microsoft Office',
        art: 'documents',
        keywords: 'excel word powerpoint',
        note: 'Our Edinburgh timetabling project produced Excel workbooks with revised schedules and a separate sheet for unresolved conflicts.',
        project: 'timetable',
      },
      {
        name: 'Google Workspace',
        art: 'editing',
        keywords: 'docs sheets slides',
        note: 'Collaborative writing, shared spreadsheets and slide decks for group work.',
      },
      {
        name: 'Canva',
        art: 'vector',
        keywords: 'graphics',
        note: 'Designing presentation visuals and layouts for digital and print materials.',
      },
    ],
  },
];
