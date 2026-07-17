import React from 'react';
import About from '../About/About';
import Stats from '../Stats/Stats';
import Services from '../Services/Services';
import FAQ from '../FAQ/FAQ';
import CoreFeatures from '../CoreFeatures/CoreFeatures';
import ContentBlock from '../ContentBlock/ContentBlock';
import Contact from '../Contact/Contact';
import FadeIn from '../UI/FadeIn';

const componentMap = {
  about: About,
  stats: Stats,
  services: Services,
  faq: FAQ,
  'core-features': CoreFeatures,
  'content-block': ContentBlock,
  contact: Contact
};

export default function ModuleRender({ modules }) {
  if (!modules || !Array.isArray(modules)) return null;

  return (
    <>
      {modules.map((module, index) => {
        const Component = componentMap[module.type];
        return Component ? (
          <FadeIn key={index}>
            <Component data={module.data} />
          </FadeIn>
        ) : null;
      })}
    </>
  );
}
