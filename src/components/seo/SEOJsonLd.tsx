import { siteUrl } from '@/lib/seo';

export function SEOJsonLd() {
  const data = [
    { '@context': 'https://schema.org', '@type': 'Book', name: 'Caminhos da Eternidade: Os Herdeiros de Edânia', author: { '@type': 'Person', name: 'Raphael Westim' }, genre: ['Fantasia épica', 'Dark fantasy'], inLanguage: 'pt-BR' },
    { '@context': 'https://schema.org', '@type': 'WebSite', name: 'Caminhos da Eternidade', url: siteUrl },
    { '@context': 'https://schema.org', '@type': 'Blog', name: 'Crônicas da criação', url: `${siteUrl}/blog` }
  ];
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
