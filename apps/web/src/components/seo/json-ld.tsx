import { siteConfig } from '@fmh/config';

export function HospitalJsonLd() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Hospital',
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    telephone: siteConfig.contact.phone,
    email: siteConfig.contact.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: '6, Efon Alaye Street',
      addressLocality: 'Somolu',
      addressRegion: 'Lagos',
      addressCountry: 'NG',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: '6.5355',
      longitude: '3.3815',
    },
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
        'Sunday',
      ],
      opens: '00:00',
      closes: '23:59',
    },
    medicalSpecialty: [
      'General Medicine',
      'Surgery',
      'Laboratory Services',
      'Ultrasound',
      'Antenatal Services',
      'Emergency Care',
      'Electrocardiography',
    ],
    image: `${siteConfig.url}/images/hospital/outside-view.jpeg`,
    priceRange: '$$',
    currenciesAccepted: 'NGN',
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
