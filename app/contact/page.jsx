'use client';

import { useState } from 'react';
import emailjs from '@emailjs/browser';

import ContactInfo from './_components/ContactInfo';
import ContactForm from './_components/ContactForm';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  // 🔹 EmailJS Config
  const SERVICE_ID = 'service_zi5wiqo';
  const TEMPLATE_ID = 'template_1zbt6du';
  const PUBLIC_KEY = 'h5ouwrqQWpVV6d8j-';

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccessMessage('');
    setErrorMessage('');

    // 🔹 Template Params (Edit according to your EmailJS template)
    const templateParams = {
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      message: formData.message,
    };

    // 🔹 Send Email
    emailjs
      .send(SERVICE_ID, TEMPLATE_ID, templateParams, PUBLIC_KEY)
      .then(() => {
        console.log('✅ Message sent successfully');
        setSuccessMessage(
          '✅ Message sent successfully! We will get back to you soon.',
        );

        // Reset form state
        setFormData({
          name: '',
          email: '',
          phone: '',
          message: '',
        });
        setLoading(false);
      })
      .catch((error) => {
        console.error('❌ EmailJS Error:', error);
        setErrorMessage('❌ Message not sent. Please try again later.');
        setLoading(false);
      });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="w-full" style={{ backgroundColor: '#F6F3EF' }}>
      {/* Hero Section */}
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
            Get In Touch
          </h1>
        </div>
      </section>

      {/* Contact Info & Form Section */}
      <section className="w-full py-12 sm:py-16 md:py-20 lg:py-24 px-4 sm:px-6 md:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16">
            {/* Contact Information */}
            <ContactInfo />
            {/* Contact Form */}
            <ContactForm
              formData={formData}
              handleChange={handleChange}
              handleSubmit={handleSubmit}
              loading={loading}
              successMessage={successMessage}
              errorMessage={errorMessage}
            />
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section
        className="w-full py-8 sm:py-12 md:py-16 px-4 sm:px-6 md:px-8"
        style={{ backgroundColor: '#E8E2D9' }}
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-6 sm:mb-8">
            <h2
              className="font-americana text-2xl sm:text-3xl md:text-4xl tracking-wide mb-4"
              style={{ color: '#8B5A2B' }}
            >
              Find Us Here
            </h2>
            <div className="w-20 h-1 bg-[#8B5A2B] mx-auto"></div>
          </div>
          <div className="w-full rounded-lg overflow-hidden shadow-lg">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3145.599397333803!2d76.95830157552929!3d29.39954187525477!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMjnCsDIzJzU4LjQiTiA3NsKwNTcnMzkuMiJF!5e1!3m2!1sen!2sin!4v1771259447967!5m2!1sen!2sin"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-[300px] sm:h-[400px] md:h-[450px]"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
