import { notFound } from 'next/navigation';
import LandingBanner from '@/components/Banners/LandingBanner';
import ModuleRender from '@/components/ModuleRender/ModuleRender';

export async function generateMetadata({ params }) {
  try {
    const { slug } = await params;
    // Catch-all route slug is an array: ['livelihood', 'womens-empowerment']
    const filePath = Array.isArray(slug) ? slug.join('/') : slug;
    
    const data = (await import(`../../../data/services/${filePath}.json`)).default;
    return {
      title: data.seo?.title || data.title,
      description: data.seo?.description,
      keywords: data.seo?.keywords,
    };
  } catch (error) {
    console.error("Metadata Error: ", error);
    return {
      title: 'Service Not Found',
    };
  }
}

export default async function ServiceDetailsPage({ params }) {
  try {
    const { slug } = await params;
    const filePath = Array.isArray(slug) ? slug.join('/') : slug;
    
    const data = (await import(`../../../data/services/${filePath}.json`)).default;
    
    // Safety check to ensure the slug matches the URL if explicitly defined
    const currentSlug = Array.isArray(slug) ? slug[slug.length - 1] : slug;
    if (data.slug && data.slug !== currentSlug) {
      notFound();
    }

    return (
      <main>
        {data.banner && <LandingBanner data={data.banner} />}
        {data.modules && <ModuleRender modules={data.modules} />}
      </main>
    );
  } catch (error) {
    console.error("Page Load Error: ", error);
    notFound();
  }
}
