// import Image from 'next/image';
// import PrimaryButton from '../_components/PrimaryButton';

// export default function About() {
//   return (
//     <div className="w-full" style={{ backgroundColor: '#F6F3EF' }}>
//       {/* Hero Section */}
//       <section className="relative w-full h-[40vh] sm:h-[50vh] md:h-[60vh] overflow-hidden">
//         <div
//           className="absolute inset-0 bg-cover bg-center"
//           style={{
//             backgroundImage:
//               'url("https://d33609liqwio9r.cloudfront.net/2026-02-15T13:46:19.107Z-elegant-modern-room-with-cozy-sofa-design-generated-by-ai.jpg")',
//           }}
//         ></div>
//         <div
//           className="absolute inset-0"
//           style={{ backgroundColor: 'rgba(139, 90, 43, 0.7)' }}
//         ></div>
//         <div className="relative z-10 flex items-center justify-center h-full px-4 sm:px-6 md:px-8">
//           <h1 className="font-americana text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl tracking-wider uppercase text-white text-center">
//             About TFB
//           </h1>
//         </div>
//       </section>

//       {/* Story Section */}
//       <section className="w-full py-12 sm:py-16 md:py-20 lg:py-24 px-4 sm:px-6 md:px-8 lg:px-16">
//         <div className="max-w-6xl mx-auto">
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center">
//             <div className="space-y-4 sm:space-y-6">
//               <h2
//                 className="font-americana text-2xl sm:text-3xl md:text-4xl lg:text-5xl tracking-wide leading-tight"
//                 style={{ color: '#8B5A2B' }}
//               >
//                 Our Story
//               </h2>
//               <div
//                 className="font-[SourceSansPro] text-base sm:text-lg md:text-xl leading-relaxed space-y-4"
//                 style={{ color: '#1E1E1E' }}
//               >
//                 <p>
//                   The Furnishing Boutique was founded with a simple vision: to
//                   transform houses into homes through thoughtfully crafted
//                   essentials that blend timeless elegance with modern
//                   functionality.
//                 </p>
//                 <p>
//                   Based in Panipat, the textile heart of India, we combine
//                   traditional craftsmanship with contemporary design
//                   sensibilities. Each piece in our collection is carefully
//                   curated to bring warmth, comfort, and style to your living
//                   spaces.
//                 </p>
//                 <p>
//                   We believe that home furnishings are more than just functional
//                   items—they are expressions of personal style and comfort that
//                   make everyday moments special.
//                 </p>
//               </div>
//             </div>
//             <div className="relative h-[300px] sm:h-[400px] lg:h-[500px] rounded-lg overflow-hidden shadow-xl">
//               <Image
//                 src="https://d33609liqwio9r.cloudfront.net/2026-02-15T14:04:28.841Z-bedsheet.jpg"
//                 alt="Our craftsmanship"
//                 fill
//                 className="object-cover"
//               />
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Values Section */}
//       <section
//         className="w-full py-12 sm:py-16 md:py-20 lg:py-24 px-4 sm:px-6 md:px-8 lg:px-16"
//         style={{ backgroundColor: '#E8E2D9' }}
//       >
//         <div className="max-w-6xl mx-auto">
//           <h2
//             className="font-americana text-2xl sm:text-3xl md:text-4xl lg:text-5xl tracking-wide text-center mb-8 sm:mb-12 md:mb-16"
//             style={{ color: '#8B5A2B' }}
//           >
//             Our Values
//           </h2>
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 md:gap-10">
//             {[
//               {
//                 title: 'Quality',
//                 description:
//                   'We never compromise on the quality of materials and craftsmanship that goes into every product.',
//               },
//               {
//                 title: 'Sustainability',
//                 description:
//                   'Committed to eco-friendly practices and sustainable sourcing for a better tomorrow.',
//               },
//               {
//                 title: 'Design',
//                 description:
//                   'Timeless designs that complement contemporary interiors while adding warmth and character.',
//               },
//             ].map((value, index) => (
//               <div
//                 key={index}
//                 className="p-6 sm:p-8 rounded-lg text-center"
//                 style={{ backgroundColor: '#F6F3EF' }}
//               >
//                 <h3
//                   className="font-americana text-xl sm:text-2xl md:text-3xl mb-3 sm:mb-4"
//                   style={{ color: '#8B5A2B' }}
//                 >
//                   {value.title}
//                 </h3>
//                 <p
//                   className="font-[SourceSansPro] text-sm sm:text-base md:text-lg leading-relaxed"
//                   style={{ color: '#1E1E1E' }}
//                 >
//                   {value.description}
//                 </p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* CTA Section */}
//       <section className="w-full py-12 sm:py-16 md:py-20 lg:py-24 px-4 sm:px-6 md:px-8 text-center">
//         <div className="max-w-3xl mx-auto space-y-6 sm:space-y-8">
//           <h2
//             className="font-americana text-2xl sm:text-3xl md:text-4xl lg:text-5xl tracking-wide"
//             style={{ color: '#8B5A2B' }}
//           >
//             Ready to Transform Your Space?
//           </h2>
//           <p
//             className="font-[SourceSansPro] text-base sm:text-lg md:text-xl leading-relaxed"
//             style={{ color: '#1E1E1E' }}
//           >
//             Explore our collection and discover pieces that speak to your style.
//           </p>
//           <div className="pt-2 sm:pt-4">
//             <PrimaryButton to="/Portfolio">View Collection</PrimaryButton>
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// }
import React from 'react';

const About = () => {
  return <div>ABOUT PAGE</div>;
};

export default About;
