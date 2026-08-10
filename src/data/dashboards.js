import amazonPrimeDashboard from '../assets/dashboards/amazon-prime-video-analysis-dashboard.png'
import hrAnalyticsDashboard from '../assets/dashboards/hr-analytics-dashboard.png'
import tamilMoviesDashboard from '../assets/dashboards/tamil-movies-analysis-dashboard.png'

export const dashboards = [
  {
    id: 'amazon-prime-video-shows-dashboard',
    title: 'Amazon Prime Video Shows Analysis Dashboard',
    image: amazonPrimeDashboard,
    objective:
      'Explore streaming catalogue patterns by content type, genre, release year and audience-facing trends.',
    kpis: ['Titles by genre', 'Release trends', 'Content split', 'Catalogue growth'],
    tools: ['Power BI', 'Power Query', 'DAX', 'Data Visualisation'],
    requirements: [
      'Analyse the Prime Video catalogue by content type and genre',
      'Track release year and content growth trends',
      'Provide filters for titles, categories and time periods',
    ],
    structure: [
      'Overview page with headline metrics',
      'Genre and release trend analysis page',
      'Content split and catalogue growth summary page',
    ],
    visualMetrics: [
      { label: 'Titles', value: '962' },
      { label: 'Genres', value: '41' },
      { label: 'Release span', value: '2008-2024' },
      { label: 'Growth', value: '+18%' },
    ],
    visualBreakdown: [76, 62, 88, 54, 92, 68],
    workflow: [
      'Collect streaming catalogue data',
      'Clean and model the dataset in Power Query',
      'Create measures and visual summaries in Power BI',
      'Validate insights and publish the report view',
    ],
    liveUrl:
      'https://app.powerbi.com/groups/me/reports/b398fa4b-5170-41ce-9054-966f4fd55e9a/56ae49338e124c196042?experience=power-bi',
  },
  {
    id: 'hr-analytics-dashboard',
    title: 'HR Dashboard - Power BI',
    image: hrAnalyticsDashboard,
    objective:
      'Track workforce metrics, retention patterns and HR decision points in a clear and interactive layout.',
    kpis: ['Headcount', 'Attrition', 'Hiring mix', 'Department trends'],
    tools: ['Power BI', 'Power Query', 'DAX', 'Microsoft Fabric'],
    requirements: [
      'Monitor workforce and attrition trends',
      'Compare hiring mix and department patterns',
      'Support filtering by team, role and time period',
    ],
    structure: [
      'Executive summary with key HR KPIs',
      'Attrition and hiring analysis page',
      'Department trend and workforce mix page',
    ],
    visualMetrics: [
      { label: 'Employees', value: '1.2K' },
      { label: 'Attrition', value: '8.4%' },
      { label: 'Departments', value: '9' },
      { label: 'Open roles', value: '26' },
    ],
    visualBreakdown: [48, 58, 42, 74, 66, 53],
    workflow: [
      'Prepare HR data and remove inconsistencies',
      'Build the reporting model and DAX measures',
      'Design clean visual pages for stakeholders',
      'Review report outputs and refine the layout',
    ],
    liveUrl:
      'https://app.powerbi.com/groups/2a679b3e-ed84-4ab3-8592-355f8332eb10/reports/4f58c597-b207-4e5f-8d9c-8d533dcf3b70/ReportSection?experience=power-bi',
  },
  {
    id: 'tamil-movies-analysis-dashboard',
    title: 'Tamil Movies Analysis Dashboard',
    image: tamilMoviesDashboard,
    objective:
      'Understand Tamil cinema patterns across genres, release periods, ratings and production trends.',
    kpis: ['Ratings', 'Genre mix', 'Release cadence', 'Popular titles'],
    tools: ['Power BI', 'Excel', 'DAX', 'SQL'],
    requirements: [
      'Analyse Tamil movie catalogue patterns',
      'Compare ratings, genres and release cadence',
      'Provide an easy way to explore titles and trends',
    ],
    structure: [
      'Catalogue overview page',
      'Genre and rating comparison page',
      'Release trend and popularity page',
    ],
    visualMetrics: [
      { label: 'Titles', value: '428' },
      { label: 'Ratings', value: '7.4' },
      { label: 'Genres', value: '29' },
      { label: 'Top year', value: '2023' },
    ],
    visualBreakdown: [64, 52, 71, 60, 82, 57],
    workflow: [
      'Gather and clean the movie dataset',
      'Shape the data for analytics in Power BI',
      'Create visuals and trend indicators',
      'Test the dashboard flow and final report',
    ],
    liveUrl:
      'https://app.powerbi.com/groups/me/reports/0e2ad4b9-4207-4305-9b22-3d8b77ffb9d7/b0388270bad592ee8693?experience=power-bi',
  },
]
