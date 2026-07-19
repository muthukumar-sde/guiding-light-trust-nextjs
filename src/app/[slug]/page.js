import { notFound } from 'next/navigation';
import LandingBanner from '@/components/Banners/LandingBanner';
import ModuleRender from '@/components/ModuleRender/ModuleRender';

export async function generateMetadata({ params }) {
  try {
    const { slug } = await params;
    const data = (await import(`../../data/${slug}.json`)).default;
    return {
      title: data.seo?.title || data.title,
      description: data.seo?.description,
      keywords: data.seo?.keywords,
    };
  } catch (error) {
    console.error("Metadata Error: ", error);
    return {
      title: 'Page Not Found',
    };
  }
}

export default async function DynamicRootPage({ params }) {
  try {
    const { slug } = await params;
    const data = (await import(`../../data/${slug}.json`)).default;
    
    // Safety check to ensure the slug matches the URL if explicitly defined
    if (data.slug && data.slug !== slug) {
      notFound();
    }

    return (
      <main>
        {data.banner && <LandingBanner data={data.banner} />}
        {data.modules && <ModuleRender modules={data.modules} />}
      </main>
    );
  } catch (error) {
    notFound();
  }
}
