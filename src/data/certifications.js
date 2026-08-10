import dataAnalyticsCertificate from '../assets/certificates/data-analytics-essentials.png'
import quantitativeAptitudeCertificate from '../assets/certificates/great-learning-quantitative-aptitude.png'
import pythonBasicCertificate from '../assets/certificates/hackerrank-python-basic.png'
import sqlBasicCertificate from '../assets/certificates/hackerrank-sql-basic.png'
import dataScienceCertificate from '../assets/certificates/introduction-to-data-science.png'
import managementQuizCertificate from '../assets/certificates/unstop-management-quiz.png'

export const certifications = [
  {
    id: 'leetcode-pandas-badge',
    name: 'Introduction to Pandas',
    organisation: 'LeetCode',
    date: 'Earned',
    image: 'https://assets.leetcode.com/static_assets/others/Introduction_to_Pandas_Badge.png',
    credentialUrl: 'https://leetcode.com/',
  },
  {
    id: 'leetcode-sql-50-badge',
    name: 'SQL 50',
    organisation: 'LeetCode',
    date: 'Earned',
    image: 'https://assets.leetcode.com/static_assets/others/Top_SQL_50.png',
    credentialUrl: 'https://leetcode.com/studyplan/top-sql-50/',
  },
  {
    id: 'introduction-to-data-science-certificate',
    name: 'Introduction to Data Science',
    organisation: 'Cisco Networking Academy',
    date: '08 Oct 2025',
    image: dataScienceCertificate,
    credentialUrl: dataScienceCertificate,
  },
  {
    id: 'data-analytics-essentials-certificate',
    name: 'Data Analytics Essentials',
    organisation: 'Cisco Networking Academy',
    date: '29 Jan 2025',
    image: dataAnalyticsCertificate,
    credentialUrl: dataAnalyticsCertificate,
  },
  {
    id: 'hackerrank-python-basic',
    name: 'Python (Basic)',
    organisation: 'HackerRank',
    date: '16 Oct 2025',
    image: pythonBasicCertificate,
    credentialUrl: pythonBasicCertificate,
  },
  {
    id: 'hackerrank-sql-basic',
    name: 'SQL (Basic)',
    organisation: 'HackerRank',
    date: '08 Jul 2026',
    image: sqlBasicCertificate,
    credentialUrl: '/certificates/hackerrank-sql-basic.pdf',
  },
  {
    id: 'unstop-management-quiz',
    name: 'Daily Quiz - Management: September Series',
    organisation: 'Unstop',
    date: '11 Sep 2025',
    image: managementQuizCertificate,
    credentialUrl: managementQuizCertificate,
  },
  {
    id: 'great-learning-quantitative-aptitude',
    name: 'Quantitative Aptitude Basics',
    organisation: 'Great Learning Academy',
    date: 'Nov 2024',
    image: quantitativeAptitudeCertificate,
    credentialUrl: quantitativeAptitudeCertificate,
  },
]
