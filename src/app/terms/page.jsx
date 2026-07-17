import React from 'react';
import Banner from '@/components/Banners/Banner';
import ModuleRender from '@/components/ModuleRender/ModuleRender';
import TermsData from '@/data/Terms.json';

export const metadata = {
  title: TermsData.seo.title,
  description: TermsData.seo.description,
};

export default function TermsPage() {
  return (
    <main>
      <Banner data={TermsData.banner} />
      <ModuleRender modules={TermsData.modules} />
    </main>
  );
}
