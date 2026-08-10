export const projects = [
  {
    id: 'seminar-hall-booking-system',
    number: '01',
    title: 'Seminar Hall Booking and Approval System',
    category: 'Business Systems',
    categoryLabel: 'Business Process Automation',
    layout: 'image-left',
    description:
      'A Django-based platform that allows faculty members to book seminar halls and enables HODs to review, approve or reject booking requests.',
    problem:
      'Departments relied on manual registers and phone calls to reserve seminar halls, which led to double bookings, lost requests and no clear approval trail.',
    solution:
      'Built a role-based Django web application where faculty submit structured booking requests and HODs approve or reject them through a dedicated dashboard, with full status tracking end to end.',
    keyFeatures: [
      'Faculty authentication',
      'Booking management',
      'Department integration',
      'Approval workflow',
      'Booking status tracking',
      'Multi-database support',
    ],
    technologies: ['Django', 'Python', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
    keyResult: 'Reduced hall-booking conflicts by replacing manual registers with a trackable digital workflow.',
    role: 'Sole developer — designed the data model, built the approval workflow and implemented faculty and HOD interfaces.',
    objectives: [
      'Give faculty a simple way to request seminar halls online',
      'Give HODs a clear queue of pending approvals',
      'Maintain an auditable history of every booking decision',
      'Prevent scheduling conflicts across departments',
    ],
    workflow: [
      'Mapped the existing manual booking process and interviewed faculty about pain points',
      'Designed the database schema for halls, bookings, departments and approval states',
      'Implemented faculty-facing booking forms with validation',
      'Built the HOD approval dashboard with accept/reject actions and status history',
      'Tested booking-conflict edge cases and refined the workflow',
    ],
    challenges: [
      'Preventing double-booking when two faculty members request the same hall and time slot',
      'Designing an approval flow that stays clear as departments and hall counts grow',
    ],
    challengeSolutions: [
      'Added server-side conflict checks against existing approved bookings before a request can be submitted',
      'Structured bookings around a status state machine (pending, approved, rejected) tied to each department',
    ],
    outcomes: [
      'A working end-to-end booking and approval system deployed for departmental use',
      'Clear digital record of who booked what, when, and who approved it',
    ],
    lessons:
      'Learned how much a simple approval workflow can reduce administrative friction, and how important server-side validation is once multiple users act on shared resources.',
    githubUrl: 'https://github.com/suresh-aravind/seminar-hall-booking-system',
    liveUrl: '',
    hasCaseStudy: true,
  },
  {
    id: 'exam-hall-allotment-system',
    number: '02',
    title: 'Exam Hall Allotment Management System',
    category: 'Business Systems',
    categoryLabel: 'Academic Management',
    layout: 'content-left',
    description:
      'A digital hall-management module that manages exam halls, capacity, bench details, floor information and student allotment.',
    problem:
      'Exam cell staff manually allotted students to halls and benches using spreadsheets, which was slow and error-prone as student counts grew.',
    solution:
      'Developed a Django module that models halls, floors and bench capacity, then automates student allotment based on configurable rules.',
    keyFeatures: [
      'Hall and floor configuration',
      'Bench-level capacity management',
      'Automated student allotment',
      'Allotment reporting',
    ],
    technologies: ['Django', 'Python', 'MySQL', 'Bootstrap', 'JavaScript'],
    keyResult: 'Cut manual allotment preparation time by structuring hall and bench data for automated assignment.',
    role: 'Sole developer — designed the hall/bench data model and the allotment logic.',
    objectives: [
      'Model exam infrastructure (halls, floors, benches) accurately',
      'Automate student-to-bench allotment within capacity limits',
      'Produce a clear allotment report for exam-day staff',
    ],
    workflow: [
      'Documented existing exam-hall data (capacity, floors, bench layout)',
      'Designed relational tables linking halls, floors and benches',
      'Built the allotment engine that assigns students within capacity constraints',
      'Created printable/exportable allotment views for invigilators',
    ],
    challenges: ['Keeping allotment logic flexible across halls with very different bench layouts'],
    challengeSolutions: [
      'Made hall capacity and bench structure fully configurable instead of hardcoding layouts',
    ],
    outcomes: ['A reusable allotment module that adapts to different hall configurations each exam cycle'],
    lessons: 'Reinforced the value of flexible, configuration-driven data models over hardcoded business rules.',
    technologiesNote: '',
    githubUrl: 'https://github.com/suresh-aravind/exam-hall-allotment-system',
    liveUrl: '',
    hasCaseStudy: true,
  },
  {
    id: 'rit-coe-hall-allotment-erp',
    number: '03',
    title: 'RIT_COE Exam Hall Allotment ERP',
    category: 'Business Systems',
    categoryLabel: 'Academic ERP',
    layout: 'image-left',
    institution: 'Ramco Institute of Technology - RIT_COE',
    description:
      'An examination-management module for the RIT_COE ERP at Ramco Institute of Technology that connects hall setup, exam details, student hall allotment and department-wise attendance in one workflow.',
    problem:
      'Hall capacity, examination details, student assignments and attendance must stay connected so staff can prepare the correct hall and student list without repeating the same information across separate records.',
    solution:
      'Created a guided ERP workflow that stores hall names and bench capacity, uses those halls during exam setup, loads the relevant student list after confirmation, supports student-to-hall allocation and carries the process into department-wise attendance.',
    keyFeatures: [
      'Hall entry with hall name and number of benches',
      'Exam setup by degree, department, year and semester',
      'Exam date and course title selection',
      'Hall choices populated from saved Hall Entry records',
      'Student list loaded after clicking Proceed',
      'Student selection and hall allotment',
      'Department-wise attendance management',
    ],
    technologies: [],
    keyResult:
      'Connected hall entry, exam setup, student selection, hall allotment and attendance in one structured ERP workflow.',
    role:
      'Contributed to the hall entry, exam setup, student allotment and department attendance modules.',
    objectives: [
      'Record each hall with its hall name and number of benches',
      'Set up examinations by degree, department, year, semester, exam date and course title',
      'Reuse halls entered on the Hall Entry page during examination allotment',
      'Load the relevant student names and allocate selected students to a hall',
      'Manage attendance for all students in the selected department',
    ],
    structure: [
      {
        title: 'Hall Entry Page',
        detail: 'Enter the hall name and number of benches so the hall can be reused during exam setup.',
      },
      {
        title: 'Exam Setup Page',
        detail: 'Choose the degree, department, year, semester, exam date, course title and a saved hall.',
      },
      {
        title: 'Student Allotment Page',
        detail: 'Click Proceed to load student names, select the required students and allocate them to the hall.',
      },
      {
        title: 'Attendance Page',
        detail: 'View students department-wise and manage their examination attendance.',
      },
    ],
    workflow: [
      'Enter the hall name and number of benches on the Hall Entry page',
      'Select the degree, department, year, semester, exam date and course title',
      'Choose a hall populated from the Hall Entry page',
      'Click Proceed to load the relevant student names',
      'Select students and allocate them to the chosen hall',
      'Use the Attendance page for all students in the department',
    ],
    challenges: [
      'Keeping hall names and bench capacity consistent across exam schedules',
      'Loading the correct students for the selected academic and examination details',
      'Connecting student hall allocation with department-wise attendance',
    ],
    challengeSolutions: [
      'Used Hall Entry as the reusable source for hall names and bench counts during exam setup',
      'Placed the Proceed action after the required selections so students load for the confirmed exam context',
      'Kept attendance as a connected department page within the same student-allotment workflow',
    ],
    outcomes: [
      'A connected ERP flow for hall setup, examination setup, student allotment and attendance',
      'Clear administrative steps that reduce repeated data entry across the examination process',
    ],
    lessons:
      'Strengthened my understanding of ERP workflows, reusable master data, dependent selections, capacity planning and student-record management.',
    githubUrl: '',
    liveUrl: '',
    hasCaseStudy: true,
    descriptionLinksToCaseStudy: true,
    caseStudyLabel: 'Open Project Description',
  },
  {
    id: 'business-performance-dashboard',
    number: '04',
    title: 'Business Performance Dashboard',
    category: 'Analytics',
    categoryLabel: 'Data Analytics',
    layout: 'full-width',
    description:
      'A Power BI dashboard designed to analyse revenue, profit, regional performance, product categories and business trends.',
    problem:
      'Sales and performance data was spread across spreadsheets, making it hard to see revenue and profit trends by region and product category at a glance.',
    solution:
      'Built a Power BI dashboard with modelled data via Power Query and DAX measures, giving a single interactive view of revenue, profit and regional performance.',
    keyFeatures: [
      'Revenue and profit trend visuals',
      'Regional performance breakdown',
      'Product category comparison',
      'Interactive filtering and drill-down',
    ],
    technologies: ['Power BI', 'Excel', 'Power Query', 'DAX'],
    keyResult: 'Delivered a single interactive view that surfaced regional profit gaps hidden in raw spreadsheets.',
    role: 'Sole analyst — modelled the data, wrote DAX measures and designed the report layout.',
    objectives: [
      'Consolidate revenue and profit data into one data model',
      'Reveal regional and category-level performance differences',
      'Give stakeholders an interactive way to explore trends',
    ],
    workflow: [
      'Cleaned and shaped raw sales data using Power Query',
      'Built a star-schema style data model for reporting',
      'Wrote DAX measures for revenue, profit margin and growth trend',
      'Designed dashboard pages for overview, regional and product views',
    ],
    challenges: ['Handling inconsistent category naming across source sheets'],
    challengeSolutions: ['Standardised category names during the Power Query transformation stage'],
    outcomes: ['A reusable dashboard template that can be refreshed as new sales data arrives'],
    lessons: 'Sharpened my understanding of DAX measure design and how to structure a data model for performance.',
    githubUrl: 'https://github.com/suresh-aravind/business-performance-dashboard',
    liveUrl: '',
    hasCaseStudy: true,
  },
  {
    id: 'student-performance-analysis',
    number: '05',
    title: 'Student Performance Analysis',
    category: 'Analytics',
    categoryLabel: 'Education Analytics',
    layout: 'compact-pair',
    description:
      'A data analysis project that evaluates student marks, attendance and performance patterns to identify areas for academic improvement.',
    problem:
      'Academic performance data existed but was never analysed collectively, so patterns behind underperformance stayed invisible.',
    solution:
      'Used Python to clean and analyse marks and attendance data, then visualised the patterns and built a Power BI summary for easy interpretation.',
    keyFeatures: [
      'Marks and attendance correlation analysis',
      'Performance pattern identification',
      'Visual summaries by subject and student group',
    ],
    technologies: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Power BI'],
    keyResult: 'Identified attendance thresholds strongly correlated with academic underperformance.',
    role: 'Sole analyst — data cleaning, exploratory analysis and visualisation.',
    objectives: [
      'Clean and structure raw academic records',
      'Identify correlations between attendance and marks',
      'Visualise performance patterns for easy interpretation',
    ],
    workflow: [
      'Collected and cleaned marks and attendance datasets with Pandas',
      'Performed exploratory data analysis to find correlations',
      'Visualised findings with Matplotlib and a Power BI summary view',
    ],
    challenges: ['Dealing with missing and inconsistent attendance records'],
    challengeSolutions: ['Applied systematic data-cleaning rules and documented every assumption made'],
    outcomes: ['A clear, visual picture of which factors most affected student performance'],
    lessons: 'Learned how much upfront data cleaning shapes the reliability of any later insight.',
    githubUrl: 'https://github.com/suresh-aravind/student-performance-analysis',
    liveUrl: '',
    hasCaseStudy: true,
  },
  {
    id: 'interactive-3d-portfolio',
    number: '06',
    title: 'Interactive 3D Portfolio',
    category: 'Web Development',
    categoryLabel: 'Frontend Development',
    layout: 'compact-pair',
    description:
      'A responsive personal portfolio designed with 3D interactions, motion effects and modern component-based development.',
    problem:
      'A standard static portfolio would not reflect the level of technical care expected in a data analytics and dashboard-building career.',
    solution:
      'Designed and built this site as a component-driven React application with a custom Three.js hero scene, orchestrated motion and a data-driven content system.',
    keyFeatures: [
      'Custom 3D hero visualisation',
      'Scroll-driven motion system',
      'Reusable component architecture',
      'Fully responsive, accessible layout',
    ],
    technologies: ['React', 'Tailwind CSS', 'Three.js', 'Framer Motion', 'React Spring'],
    keyResult: 'Shipped a fully responsive, accessible portfolio with a custom Three.js scene and zero UI kit dependencies.',
    role: 'Sole designer and developer — concept, visual system, 3D scene and implementation.',
    objectives: [
      'Present analytics and business-analysis work in a memorable, credible format',
      'Build a maintainable, data-driven content architecture',
      'Keep performance and accessibility strong despite 3D and motion effects',
    ],
    workflow: [
      'Designed an "Insight Architecture" visual concept distinct from typical portfolio templates',
      'Built a modular component and data-file architecture',
      'Implemented the Three.js "Insight Core" scene with mouse parallax and scroll reactivity',
      'Layered in Framer Motion and React Spring animation with reduced-motion support',
    ],
    challenges: ['Balancing rich 3D and motion detail with fast load times and accessibility'],
    challengeSolutions: [
      'Lazy-loaded the 3D scene, capped particle counts on mobile and added a reduced-motion fallback throughout',
    ],
    outcomes: ['A portfolio that functions as a working demonstration of frontend and product-thinking ability'],
    lessons: 'Reinforced that performance budgets and accessibility have to be designed in from the start, not patched on.',
    githubUrl: 'https://github.com/suresh-aravind/interactive-3d-portfolio',
    liveUrl: '',
    hasCaseStudy: true,
  },
  {
    id: 'hr-dashboard-power-bi',
    number: '07',
    title: 'HR Dashboard - Power BI',
    category: 'Analytics',
    categoryLabel: 'People Analytics',
    layout: 'compact-pair',
    description:
      'An interactive Power BI dashboard for exploring workforce metrics, employee trends and HR insights in Microsoft Fabric.',
    problem:
      'HR information is difficult to act on when workforce indicators are spread across separate reports and raw tables.',
    solution:
      'Created a focused Power BI report that brings key workforce measures and trends together in an interactive dashboard.',
    keyFeatures: [
      'Interactive workforce overview',
      'Employee trend analysis',
      'HR KPI tracking',
      'Dynamic report filtering',
    ],
    technologies: ['Power BI', 'Microsoft Fabric', 'Power Query', 'DAX'],
    keyResult: 'Turned HR data into a clear, interactive view for faster workforce analysis.',
    role: 'Dashboard developer - prepared the data, created measures and designed the report experience.',
    objectives: [
      'Bring important workforce metrics into a single report',
      'Make employee patterns easier to explore',
      'Support faster, data-informed HR decisions',
    ],
    workflow: [
      'Prepared and transformed the HR dataset',
      'Created the reporting model and DAX measures',
      'Designed interactive visuals and filters',
      'Published the finished report to Microsoft Fabric',
    ],
    challenges: ['Presenting several HR indicators without making the dashboard feel crowded'],
    challengeSolutions: ['Grouped related KPIs and used interactive filtering to keep the report focused'],
    outcomes: ['A published Power BI report that makes workforce performance and trends easy to explore'],
    lessons: 'Strengthened my ability to turn HR data into a concise, decision-oriented dashboard.',
    githubUrl: '',
    liveUrl:
      'https://app.fabric.microsoft.com/groups/1843c02e-c30d-449b-a108-82594d9d01d0/reports/1ab56f10-9021-4e05-ae40-4f7ca40493de/ReportSection?experience=power-bi',
    liveLabel: 'Open in Power BI',
    hasCaseStudy: true,
    editableCaseStudy: true,
  },
  {
    id: 'amazon-movies-shows-power-bi',
    number: '08',
    title: 'Amazon Movies & Shows - Power BI',
    category: 'Analytics',
    categoryLabel: 'Entertainment Analytics',
    layout: 'compact-pair',
    description:
      'An interactive Power BI report that explores Amazon movies and shows by genre, release year, content type and catalogue trends.',
    problem:
      'A large streaming catalogue is difficult to understand from raw title-level data without clear summaries and interactive exploration.',
    solution:
      'Built a Power BI dashboard that organises the catalogue into visual insights and lets viewers filter content across important dimensions.',
    keyFeatures: [
      'Movies and shows overview',
      'Genre and content-type analysis',
      'Release-year trends',
      'Interactive report filtering',
    ],
    technologies: ['Power BI', 'Power Query', 'DAX', 'Data Visualisation'],
    keyResult: 'Converted catalogue data into an interactive view of Amazon movie and show trends.',
    role: 'Dashboard developer - transformed the data, created measures and designed the report visuals.',
    objectives: [
      'Summarise the Amazon movies and shows catalogue',
      'Compare genres, content types and release trends',
      'Make catalogue patterns easy to explore interactively',
    ],
    workflow: [
      'Cleaned and structured the catalogue dataset',
      'Created report measures and categories',
      'Designed overview and trend visualisations',
      'Published the interactive report in Power BI',
    ],
    challenges: ['Keeping category comparisons readable across a large and varied catalogue'],
    challengeSolutions: ['Used focused visuals and interactive filters to reduce clutter and support comparison'],
    outcomes: ['A published Power BI report for exploring Amazon movies and shows from multiple perspectives'],
    lessons: 'Improved my ability to organise entertainment data into an engaging and understandable dashboard.',
    githubUrl: '',
    liveUrl:
      'https://app.powerbi.com/groups/me/reports/b398fa4b-5170-41ce-9054-966f4fd55e9a/56ae49338e124c196042?experience=power-bi',
    liveLabel: 'Open in Power BI',
    hasCaseStudy: true,
    editableCaseStudy: true,
  },
]

export const projectFilters = ['All', 'Analytics', 'Business Systems', 'Web Development']

export const getProjectById = (id) => projects.find((project) => project.id === id)
