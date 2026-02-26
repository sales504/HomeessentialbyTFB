import React from 'react';

const ContactForm = ({
  handleChange,
  handleSubmit,
  formData,
  loading,
  successMessage,
  errorMessage,
}) => {
  return (
    <>
      <div
        className="p-6 sm:p-8 md:p-10 rounded-lg shadow-lg"
        style={{ backgroundColor: '#E8E2D9' }}
      >
        <h2
          className="font-americana text-2xl sm:text-3xl md:text-4xl tracking-wide mb-6 sm:mb-8"
          style={{ color: '#8B5A2B' }}
        >
          Send Us a Message
        </h2>

        {/* Success Message */}
        {successMessage && (
          <div
            className="mb-6 p-4 rounded text-sm sm:text-base"
            style={{
              backgroundColor: '#d4edda',
              color: '#155724',
              border: '1px solid #c3e6cb',
            }}
          >
            {successMessage}
          </div>
        )}

        {/* Error Message */}
        {errorMessage && (
          <div
            className="mb-6 p-4 rounded text-sm sm:text-base"
            style={{
              backgroundColor: '#f8d7da',
              color: '#721c24',
              border: '1px solid #f5c6cb',
            }}
          >
            {errorMessage}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
          <div>
            <label
              htmlFor="name"
              className="block font-[SourceSansPro] text-sm sm:text-base mb-2"
              style={{ color: '#1E1E1E' }}
            >
              Name *
            </label>
            <input
              type="text"
              id="name"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              className="w-full px-4 py-2 sm:py-3 rounded border border-[#8B5A2B] focus:outline-none focus:ring-2 focus:ring-[#8B5A2B] text-sm sm:text-base"
              style={{ backgroundColor: '#F6F3EF', color: '#1E1E1E' }}
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="block font-[SourceSansPro] text-sm sm:text-base mb-2"
              style={{ color: '#1E1E1E' }}
            >
              Email *
            </label>
            <input
              type="email"
              id="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-2 sm:py-3 rounded border border-[#8B5A2B] focus:outline-none focus:ring-2 focus:ring-[#8B5A2B] text-sm sm:text-base"
              style={{ backgroundColor: '#F6F3EF', color: '#1E1E1E' }}
            />
          </div>

          <div>
            <label
              htmlFor="phone"
              className="block font-[SourceSansPro] text-sm sm:text-base mb-2"
              style={{ color: '#1E1E1E' }}
            >
              Phone
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="w-full px-4 py-2 sm:py-3 rounded border border-[#8B5A2B] focus:outline-none focus:ring-2 focus:ring-[#8B5A2B] text-sm sm:text-base"
              style={{ backgroundColor: '#F6F3EF', color: '#1E1E1E' }}
            />
          </div>

          <div>
            <label
              htmlFor="message"
              className="block font-[SourceSansPro] text-sm sm:text-base mb-2"
              style={{ color: '#1E1E1E' }}
            >
              Message *
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows="5"
              value={formData.message}
              onChange={handleChange}
              className="w-full px-4 py-2 sm:py-3 rounded border border-[#8B5A2B] focus:outline-none focus:ring-2 focus:ring-[#8B5A2B] resize-none text-sm sm:text-base"
              style={{ backgroundColor: '#F6F3EF', color: '#1E1E1E' }}
            ></textarea>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full sm:w-auto px-8 sm:px-12 py-3 sm:py-4 font-americana uppercase text-sm sm:text-base tracking-wider transition-all duration-300 hover:opacity-80 disabled:opacity-60 disabled:cursor-not-allowed"
            style={{
              backgroundColor: '#8B5A2B',
              color: '#F6F3EF',
            }}
          >
            {loading ? 'Sending...' : 'Send Message'}
          </button>
        </form>
      </div>
    </>
  );
};

export default ContactForm;
