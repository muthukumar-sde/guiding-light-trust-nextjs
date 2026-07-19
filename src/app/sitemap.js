export default function sitemap() {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://guidinglighttrust.org';

  const routes = [
    { url: '', priority: 1.0, changeFrequency: 'weekly' },
    { url: '/about', priority: 0.9, changeFrequency: 'monthly' },
    { url: '/contact', priority: 0.9, changeFrequency: 'yearly' },
    { url: '/services', priority: 0.9, changeFrequency: 'weekly' },
    { url: '/contact', priority: 0.9, changeFrequency: 'yearly' },
    { url: '/volunteer', priority: 0.8, changeFrequency: 'yearly' },
    
    // Core Services
    { url: '/services/education', priority: 0.8, changeFrequency: 'monthly' },
    { url: '/services/healthcare', priority: 0.8, changeFrequency: 'monthly' },
    { url: '/services/environment', priority: 0.8, changeFrequency: 'monthly' },
    { url: '/services/empowerment', priority: 0.8, changeFrequency: 'monthly' },
    
    // Livelihood & Sub-services
    { url: '/services/livelihood', priority: 0.8, changeFrequency: 'monthly' },
    { url: '/services/livelihood/womens-empowerment', priority: 0.7, changeFrequency: 'monthly' },
    { url: '/services/livelihood/low-cost-houses', priority: 0.7, changeFrequency: 'monthly' },
    { url: '/services/livelihood/creche-programme', priority: 0.7, changeFrequency: 'monthly' },
    
    // Legal & Support
    { url: '/help-center', priority: 0.5, changeFrequency: 'yearly' },
    { url: '/terms', priority: 0.5, changeFrequency: 'yearly' },
    { url: '/privacy-policy', priority: 0.5, changeFrequency: 'yearly' },
    { url: '/donation-policy', priority: 0.5, changeFrequency: 'yearly' },
    { url: '/disclaimer', priority: 0.5, changeFrequency: 'yearly' }
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route.url}`,
    lastModified: new Date(),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
