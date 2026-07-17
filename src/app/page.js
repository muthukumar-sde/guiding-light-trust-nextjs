import Banner from '@/components/Banners/Banner';
import ModuleRender from '@/components/ModuleRender/ModuleRender';
import HomeData from '@/data/Home.json';

export const metadata = {
  title: HomeData.seo.title,
  description: HomeData.seo.description,
  keywords: HomeData.seo.keywords,
};

export default function Home() {
  return (
    <main>
      <Banner data={HomeData.banner} />
      <ModuleRender modules={HomeData.modules} />
    </main>
  );
}
