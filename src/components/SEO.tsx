import { Helmet } from 'react-helmet-async';

type SchemaObject = Record<string, unknown>;

interface SEOProps {
  title: string;
  description: string;
  path: string;
  isArticle?: boolean;
}

function buildSchemas(path: string, description: string): SchemaObject[] {
  const siteUrl = 'https://www.teczosoftwares.com';
  const organization = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Teczo Softwares',
    url: siteUrl,
    logo: `${siteUrl}/logo.png`,
    sameAs: [
      'https://www.linkedin.com/company/teczo-softwares/',
      'https://www.instagram.com/teczosoftwares_official',
    ],
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: '+91 7337692174',
        contactType: 'sales',
        areaServed: 'IN',
        availableLanguage: ['en', 'kn'],
      },
    ],
  };

  const localBusiness = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'Teczo Softwares',
    url: siteUrl,
    description: 'Software development and digital product engineering company based in Karnataka, India.',
    telephone: '+91 7337692174',
    email: 'info@teczosoftwares.com',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Mysore',
      addressRegion: 'Karnataka',
      addressCountry: 'IN',
    },
    areaServed: ['Karnataka', 'India'],
  };

  if (path === '/services') {
    return [
      organization,
      localBusiness,
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'SaaS Product Development',
        serviceType: 'Software Development',
        provider: { '@type': 'Organization', name: 'Teczo Softwares', url: siteUrl },
        areaServed: 'India',
        description,
      },
    ];
  }

  if (path === '/contact') {
    return [
      organization,
      localBusiness,
      {
        '@context': 'https://schema.org',
        '@type': 'ContactPage',
        name: 'Contact Teczo Softwares',
        url: `${siteUrl}${path}`,
        description,
      },
    ];
  }

  if (path === '/about') {
    return [organization, localBusiness];
  }

  return [
    organization,
    localBusiness,
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: 'Teczo Softwares',
      url: siteUrl,
      description,
      potentialAction: {
        '@type': 'SearchAction',
        target: `${siteUrl}/search?q={search_term_string}`,
        'query-input': 'required name=search_term_string',
      },
    },
  ];
}

export function SEO({ title, description, path, isArticle = false }: SEOProps) {
  const siteUrl = 'https://www.teczosoftwares.com';
  const fullUrl = `${siteUrl}${path}`;
  const schemas = buildSchemas(path, description);

  return (
    <Helmet>
      <title>{title} | Teczo Softwares</title>
      <meta name="description" content={description} />
      <meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1" />
      <meta name="theme-color" content="#0b0f19" />
      <meta property="og:site_name" content="Teczo Softwares" />
      <meta property="og:title" content={`${title} | Teczo Softwares`} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={fullUrl} />
      <meta property="og:type" content={isArticle ? 'article' : 'website'} />
      <meta property="og:image" content={`${siteUrl}/og-image.jpg`} />
      <meta property="og:image:alt" content="Teczo Softwares brand preview" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={`${title} | Teczo Softwares`} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={`${siteUrl}/og-image.jpg`} />
      <meta name="twitter:site" content="@teczosoftwares" />
      <link rel="canonical" href={fullUrl} />
      {schemas.map((schema, index) => (
        <script key={index} type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      ))}
    </Helmet>
  );
}
