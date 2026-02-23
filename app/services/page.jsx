import { Suspense } from 'react';
import ServicesClient from './ServicesClient';

function ServicesSkeleton() {
  return (
    <div className="w-full" style={{ backgroundColor: '#F6F3EF' }}>
      <section className="relative w-full h-[30vh] sm:h-[40vh] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              'url("https://d33609liqwio9r.cloudfront.net/2026-02-15T13:46:19.107Z-elegant-modern-room-with-cozy-sofa-design-generated-by-ai.jpg")',
          }}
        ></div>
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to right, rgba(139, 90, 43, 0.95) 0%, rgba(139, 90, 43, 0.85) 50%, rgba(139, 90, 43, 0.3) 100%)',
          }}
        ></div>
        <div className="relative z-10 flex items-center justify-center h-full px-4 sm:px-6 md:px-8">
          <h1 className="font-americana text-3xl sm:text-4xl md:text-5xl lg:text-6xl tracking-wider uppercase text-white text-center">
            Our Services
          </h1>
        </div>
      </section>
      <section className="w-full py-12 sm:py-16 md:py-20 lg:py-24 px-4 sm:px-6 md:px-8 lg:px-16">
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#8B5A2B]"></div>
        </div>
      </section>
    </div>
  );
}

export default function Services() {
  return (
    <Suspense fallback={<ServicesSkeleton />}>
      <ServicesClient />
    </Suspense>
  );
}
