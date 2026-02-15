// import Image from 'next/image';
// import PrimaryButton from '../_components/PrimaryButton';
// import {
//   FaCheckCircle,
//   FaPaintBrush,
//   FaTruck,
//   FaHeadset,
// } from 'react-icons/fa';

// export default function Services() {
//   const services = [
//     {
//       icon: FaPaintBrush,
//       title: 'Custom Design',
//       description:
//         'Work with our designers to create bespoke pieces tailored to your unique style and space requirements.',
//     },
//     {
//       icon: FaTruck,
//       title: 'Delivery & Setup',
//       description:
//         'Reliable delivery and professional setup services to ensure your furnishings arrive safely and are installed perfectly.',
//     },
//     {
//       icon: FaHeadset,
//       title: 'Consultation',
//       description:
//         'Expert consultation services to help you choose the perfect pieces that complement your interior design vision.',
//     },
//     {
//       icon: FaCheckCircle,
//       title: 'Quality Assurance',
//       description:
//         'Every product undergoes rigorous quality checks to ensure you receive only the finest home furnishings.',
//     },
//   ];

//   return (
//     <div className="w-full" style={{ backgroundColor: '#F6F3EF' }}>
//       {/* Hero Section */}
//       <section className="relative w-full h-[40vh] sm:h-[50vh] overflow-hidden">
//         <div
//           className="absolute inset-0 bg-cover bg-center"
//           style={{
//             backgroundImage:
//               'url("https://d33609liqwio9r.cloudfront.net/2026-02-15T13:44:34.848Z-top-view-dining-tables-without-food.jpg")',
//           }}
//         ></div>
//         <div
//           className="absolute inset-0"
//           style={{ backgroundColor: 'rgba(139, 90, 43, 0.7)' }}
//         ></div>
//         <div className="relative z-10 flex items-center justify-center h-full px-4 sm:px-6 md:px-8">
//           <div className="text-center space-y-3 sm:space-y-4">
//             <h1 className="font-americana text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl tracking-wider uppercase text-white">
//               Our Services
//             </h1>
//             <p className="font-[SourceSansPro] text-base sm:text-lg md:text-xl lg:text-2xl text-white/90">
//               Comprehensive solutions for your home furnishing needs
//             </p>
//           </div>
//         </div>
//       </section>

//       {/* Services Grid */}
//       <section className="w-full py-12 sm:py-16 md:py-20 lg:py-24 px-4 sm:px-6 md:px-8 lg:px-16">
//         <div className="max-w-6xl mx-auto">
//           <div className="text-center mb-8 sm:mb-12 md:mb-16">
//             <h2
//               className="font-americana text-2xl sm:text-3xl md:text-4xl lg:text-5xl tracking-wide mb-4 sm:mb-6"
//               style={{ color: '#8B5A2B' }}
//             >
//               What We Offer
//             </h2>
//             <p
//               className="font-[SourceSansPro] text-base sm:text-lg md:text-xl leading-relaxed max-w-3xl mx-auto"
//               style={{ color: '#1E1E1E' }}
//             >
//               From consultation to delivery, we provide end-to-end services to
//               make your home furnishing experience seamless and enjoyable.
//             </p>
//           </div>

//           <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 md:gap-10">
//             {services.map((service, index) => (
//               <div
//                 key={index}
//                 className="p-6 sm:p-8 md:p-10 rounded-lg shadow-lg transition-transform duration-300 hover:scale-[1.02]"
//                 style={{ backgroundColor: '#E8E2D9' }}
//               >
//                 <service.icon
//                   className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 mb-4 sm:mb-6"
//                   style={{ color: '#8B5A2B' }}
//                 />
//                 <h3
//                   className="font-americana text-xl sm:text-2xl md:text-3xl mb-3 sm:mb-4"
//                   style={{ color: '#8B5A2B' }}
//                 >
//                   {service.title}
//                 </h3>
//                 <p
//                   className="font-[SourceSansPro] text-sm sm:text-base md:text-lg leading-relaxed"
//                   style={{ color: '#1E1E1E' }}
//                 >
//                   {service.description}
//                 </p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Process Section */}
//       <section
//         className="w-full py-12 sm:py-16 md:py-20 lg:py-24 px-4 sm:px-6 md:px-8 lg:px-16"
//         style={{ backgroundColor: '#E8E2D9' }}
//       >
//         <div className="max-w-6xl mx-auto">
//           <h2
//             className="font-americana text-2xl sm:text-3xl md:text-4xl lg:text-5xl tracking-wide text-center mb-8 sm:mb-12 md:mb-16"
//             style={{ color: '#8B5A2B' }}
//           >
//             Our Process
//           </h2>
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 md:gap-10">
//             {[
//               {
//                 step: '01',
//                 title: 'Consultation',
//                 description:
//                   'Share your vision and requirements with our team.',
//               },
//               {
//                 step: '02',
//                 title: 'Selection',
//                 description: 'Browse our collection or design custom pieces.',
//               },
//               {
//                 step: '03',
//                 title: 'Delivery',
//                 description:
//                   'Receive your furnishings with professional setup.',
//               },
//             ].map((item, index) => (
//               <div key={index} className="text-center">
//                 <div
//                   className="font-americana text-4xl sm:text-5xl md:text-6xl lg:text-7xl mb-3 sm:mb-4 opacity-30"
//                   style={{ color: '#8B5A2B' }}
//                 >
//                   {item.step}
//                 </div>
//                 <h3
//                   className="font-americana text-xl sm:text-2xl md:text-3xl mb-2 sm:mb-3"
//                   style={{ color: '#8B5A2B' }}
//                 >
//                   {item.title}
//                 </h3>
//                 <p
//                   className="font-[SourceSansPro] text-sm sm:text-base md:text-lg leading-relaxed"
//                   style={{ color: '#1E1E1E' }}
//                 >
//                   {item.description}
//                 </p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* CTA Section */}
//       <section className="w-full py-12 sm:py-16 md:py-20 lg:py-24 px-4 sm:px-6 md:px-8 text-center">
//         <div className="max-w-3xl mx-auto space-y-4 sm:space-y-6">
//           <h2
//             className="font-americana text-2xl sm:text-3xl md:text-4xl lg:text-5xl tracking-wide"
//             style={{ color: '#8B5A2B' }}
//           >
//             Ready to Get Started?
//           </h2>
//           <p
//             className="font-[SourceSansPro] text-base sm:text-lg md:text-xl leading-relaxed"
//             style={{ color: '#1E1E1E' }}
//           >
//             Let us help you transform your space with our premium home
//             furnishing solutions.
//           </p>
//           <div className="pt-2 sm:pt-4">
//             <PrimaryButton to="/Contact">Schedule Consultation</PrimaryButton>
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// }
import React from 'react';

const Services = () => {
  return <div>SERVICE</div>;
};

export default Services;
