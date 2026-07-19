import React from 'react';
import About from '../About/About';
import Stats from '../Stats/Stats';
import Services from '../Services/Services';
import FAQ from '../FAQ/FAQ';
import CoreFeatures from '../CoreFeatures/CoreFeatures';
import ContentBlock from '../ContentBlock/ContentBlock';
import Contact from '../Contact/Contact';
import TrustedBy from '../TrustedBy/TrustedBy';
import CallToAction from '../CallToAction/CallToAction';
import IntroContent from '../IntroContent/IntroContent';
import ImageContent from '../ImageContent/ImageContent';
import MapEmbed from '../MapEmbed/MapEmbed';
import FadeIn from '../UI/FadeIn';

const componentMap = {
  about: About,
  stats: Stats,
  services: Services,
  faq: FAQ,
  'core-features': CoreFeatures,
  'content-block': ContentBlock,
  contact: Contact,
  'trusted-by': TrustedBy,
  'cta': CallToAction,
  'intro-content': IntroContent,
  'image-content': ImageContent,
  'map-embed': MapEmbed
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
