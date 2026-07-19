'use client';
import React from 'react';
import { Swiper } from 'swiper/react';
import { Autoplay, Pagination, Navigation, Grid } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import 'swiper/css/grid';

export default function SwiperWrapper({
  children,
  modules = [Autoplay, Pagination, Navigation, Grid],
  ...props
}) {
  return (
    <Swiper
      modules={modules}
      {...props}
    >
      {children}
    </Swiper>
  );
}
