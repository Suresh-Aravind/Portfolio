import dataAnalyticsCertificate from '../assets/certificates/data-analytics-essentials.png'
import quantitativeAptitudeCertificate from '../assets/certificates/great-learning-quantitative-aptitude.png'
import pythonBasicCertificate from '../assets/certificates/hackerrank-python-basic.png'
import sqlBasicCertificate from '../assets/certificates/hackerrank-sql-basic.png'
import dataScienceCertificate from '../assets/certificates/introduction-to-data-science.png'
import managementQuizCertificate from '../assets/certificates/unstop-management-quiz.png'
import generativeAiCertificate from '../assets/certificates/career-essentials-generative-ai.png'
import googleAnalyticsCertificate from '../assets/certificates/ai-for-google-analytics.png'
import powerBiCertificate from '../assets/certificates/power-bi-data-dashboards.png'

// `type` drives how CertificateCard presents each entry — 'certificate' for full
// document scans, 'badge' for compact skill badges (e.g. LeetCode).
export const certifications = [
  {
    id: 'career-essentials-generative-ai',
    name: 'Career Essentials in Generative AI by Microsoft and LinkedIn',
    organisation: 'LinkedIn Learning & Microsoft',
    date: '11 Aug 2026',
    type: 'certificate',
    image: generativeAiCertificate,
    credentialUrl: '/certificates/career-essentials-generative-ai.pdf',
  },
  {
    id: 'power-bi-data-dashboards',
    name: 'Power BI Data Dashboards',
    organisation: 'LinkedIn Learning',
    date: '11 Aug 2026',
    type: 'certificate',
    image: powerBiCertificate,
    credentialUrl: '/certificates/power-bi-data-dashboards.pdf',
  },
  {
    id: 'ai-for-google-analytics',
    name: 'AI for Google Analytics',
    organisation: 'LinkedIn Learning',
    date: '11 Aug 2026',
    type: 'certificate',
    image: googleAnalyticsCertificate,
    credentialUrl: '/certificates/ai-for-google-analytics.pdf',
  },
  {
    id: 'introduction-to-data-science-certificate',
    name: 'Introduction to Data Science',
    organisation: 'Cisco Networking Academy',
    date: '08 Oct 2025',
    type: 'certificate',
    image: dataScienceCertificate,
    credentialUrl: dataScienceCertificate,
  },
  {
    id: 'data-analytics-essentials-certificate',
    name: 'Data Analytics Essentials',
    organisation: 'Cisco Networking Academy',
    date: '29 Jan 2025',
    type: 'certificate',
    image: dataAnalyticsCertificate,
    credentialUrl: dataAnalyticsCertificate,
  },
  {
    id: 'hackerrank-python-basic',
    name: 'Python',
    organisation: 'HackerRank',
    date: '16 Oct 2025',
    type: 'certificate',
    image: pythonBasicCertificate,
    credentialUrl: pythonBasicCertificate,
  },
  {
    id: 'hackerrank-sql-basic',
    name: 'SQL',
    organisation: 'HackerRank',
    date: '08 Jul 2026',
    type: 'certificate',
    image: sqlBasicCertificate,
    credentialUrl: '/certificates/hackerrank-sql-basic.pdf',
  },
  {
    id: 'unstop-management-quiz',
    name: 'Daily Quiz - Management: September Series',
    organisation: 'Unstop',
    date: '11 Sep 2025',
    type: 'certificate',
    image: managementQuizCertificate,
    credentialUrl: managementQuizCertificate,
  },
  {
    id: 'great-learning-quantitative-aptitude',
    name: 'Quantitative Aptitude',
    organisation: 'Great Learning Academy',
    date: 'Nov 2024',
    type: 'certificate',
    image: quantitativeAptitudeCertificate,
    credentialUrl: quantitativeAptitudeCertificate,
  },
  {
    id: 'leetcode-pandas-badge',
    name: 'Introduction to Pandas',
    organisation: 'LeetCode',
    date: 'Earned',
    type: 'badge',
    image: 'https://assets.leetcode.com/static_assets/others/Introduction_to_Pandas_Badge.png',
    credentialUrl: 'https://leetcode.com/',
  },
  {
    id: 'leetcode-sql-50-badge',
    name: 'SQL 50',
    organisation: 'LeetCode',
    date: 'Earned',
    type: 'badge',
    image: 'https://assets.leetcode.com/static_assets/others/Top_SQL_50.png',
    credentialUrl: 'https://leetcode.com/studyplan/top-sql-50/',
  },
]
