import { Helmet } from 'react-helmet-async'

export default function Seo({ title, description, path = '/', image = '/og.png', noIndex = false }) {
  const siteUrl = typeof window === 'undefined' ? '' : window.location.origin
  const canonical = `${siteUrl}${path}`
  const socialImage = image.startsWith('http') ? image : `${siteUrl}${image}`

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />
      {noIndex && <meta name="robots" content="noindex, nofollow" />}

      <meta property="og:type" content="website" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={socialImage} />
      <meta property="og:site_name" content="SURESH ARAVIND R Portfolio" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={socialImage} />
    </Helmet>
  )
}
