import LandingBanner from '@/components/Banners/LandingBanner';
import ModuleRender from '@/components/ModuleRender/ModuleRender';
import ServicesData from '@/data/Services.json';

export const metadata = {
  title: ServicesData.seo.title,
  description: ServicesData.seo.description,
  keywords: ServicesData.seo.keywords,
};

export default function ServicesPage() {
  return (
    <main>
      <LandingBanner data={ServicesData.banner} />
      <ModuleRender modules={ServicesData.modules} />
    </main>
  );
}
