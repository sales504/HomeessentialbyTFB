import React from 'react';
import { FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';

const ContactInfo = () => {
  return (
    <div className="space-y-6 sm:space-y-8">
      <h2
        className="font-americana text-2xl sm:text-3xl md:text-4xl tracking-wide mb-4"
        style={{ color: '#8B5A2B' }}
      >
        Contact Information
      </h2>
      <div className="w-20 h-1 bg-[#8B5A2B] mb-6 sm:mb-8"></div>

      <div className="space-y-4 sm:space-y-6">
        <div className="flex items-start gap-4">
          <FaMapMarkerAlt
            className="w-5 h-5 sm:w-6 sm:h-6 mt-1 flex-shrink-0"
            style={{ color: '#8B5A2B' }}
          />
          <div>
            <h3
              className="font-americana text-lg sm:text-xl mb-2"
              style={{ color: '#8B5A2B' }}
            >
              Address
            </h3>
            <p
              className="font-[SourceSansPro] text-sm sm:text-base leading-relaxed"
              style={{ color: '#1E1E1E' }}
            >
              G3, old industrial area, Panipat, Haryana
              <br />
              India
            </p>
          </div>
        </div>

        <div className="flex items-start gap-4">
          <FaPhone
            className="w-5 h-5 sm:w-6 sm:h-6 mt-1 flex-shrink-0"
            style={{ color: '#8B5A2B' }}
          />
          <div>
            <h3
              className="font-americana text-lg sm:text-xl mb-2"
              style={{ color: '#8B5A2B' }}
            >
              Phone
            </h3>
            <p
              className="font-[SourceSansPro] text-sm sm:text-base"
              style={{ color: '#1E1E1E' }}
            >
              +91 9812080444
            </p>
          </div>
        </div>

        <div className="flex items-start gap-4">
          <FaEnvelope
            className="w-5 h-5 sm:w-6 sm:h-6 mt-1 flex-shrink-0"
            style={{ color: '#8B5A2B' }}
          />
          <div>
            <h3
              className="font-americana text-lg sm:text-xl mb-2"
              style={{ color: '#8B5A2B' }}
            >
              Email
            </h3>
            <p
              className="font-[SourceSansPro] text-sm sm:text-base"
              style={{ color: '#1E1E1E' }}
            >
              sales@homeessentialsbytfb.com
            </p>
          </div>
        </div>
      </div>

      <div className="pt-4 sm:pt-6">
        <h3
          className="font-americana text-lg sm:text-xl mb-3 sm:mb-4"
          style={{ color: '#8B5A2B' }}
        >
          Business Hours
        </h3>
        <p
          className="font-[SourceSansPro] text-sm sm:text-base leading-relaxed"
          style={{ color: '#1E1E1E' }}
        >
          Monday - Saturday: 9:00 AM - 7:00 PM
          <br />
          Sunday: Closed
        </p>
      </div>
    </div>
  );
};

export default ContactInfo;
