'use client';

import { useState } from 'react';
import { FaSave, FaEnvelope, FaLock, FaCheckCircle } from 'react-icons/fa';

export default function Settings() {
  const [formData, setFormData] = useState({
    currentEmail: 'admin@tfb.com',
    newEmail: '',
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [message, setMessage] = useState({ type: '', text: '' });

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validate if user wants to update email
    const isUpdatingEmail = formData.newEmail.trim() !== '';

    // Validate if user wants to update password
    const isUpdatingPassword =
      formData.currentPassword !== '' ||
      formData.newPassword !== '' ||
      formData.confirmPassword !== '';

    // Check if at least one field is being updated
    if (!isUpdatingEmail && !isUpdatingPassword) {
      setMessage({
        type: 'error',
        text: 'Please fill in at least one section to update!',
      });
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
      return;
    }

    // Password validation if updating password
    if (isUpdatingPassword) {
      if (
        !formData.currentPassword ||
        !formData.newPassword ||
        !formData.confirmPassword
      ) {
        setMessage({
          type: 'error',
          text: 'Please fill in all password fields!',
        });
        setTimeout(() => setMessage({ type: '', text: '' }), 3000);
        return;
      }
      if (formData.newPassword !== formData.confirmPassword) {
        setMessage({ type: 'error', text: 'New passwords do not match!' });
        setTimeout(() => setMessage({ type: '', text: '' }), 3000);
        return;
      }
      if (formData.newPassword.length < 6) {
        setMessage({
          type: 'error',
          text: 'Password must be at least 6 characters!',
        });
        setTimeout(() => setMessage({ type: '', text: '' }), 3000);
        return;
      }
    }

    // Simulate successful update
    let successMsg = '';
    if (isUpdatingEmail && isUpdatingPassword) {
      successMsg = 'Email and password updated successfully!';
    } else if (isUpdatingEmail) {
      successMsg = 'Email updated successfully!';
    } else if (isUpdatingPassword) {
      successMsg = 'Password updated successfully!';
    }

    setMessage({ type: 'success', text: successMsg });

    // Update current email if changed and reset form
    setFormData({
      currentEmail: isUpdatingEmail ? formData.newEmail : formData.currentEmail,
      newEmail: '',
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    });

    setTimeout(() => setMessage({ type: '', text: '' }), 3000);
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-6 sm:mb-8">
        <h2
          className="font-americana text-2xl sm:text-3xl md:text-4xl tracking-wide"
          style={{ color: '#8B5A2B' }}
        >
          Account Settings
        </h2>
        <div className="w-20 h-1 bg-[#8B5A2B] mt-2"></div>
      </div>

      {/* Success/Error Message */}
      {message.text && (
        <div
          className={`mb-6 p-4 rounded-lg flex items-center gap-3 ${
            message.type === 'success'
              ? 'bg-green-100 text-green-800'
              : 'bg-red-100 text-red-800'
          }`}
        >
          {message.type === 'success' && <FaCheckCircle className="text-xl" />}
          <span className="font-[SourceSansPro]">{message.text}</span>
        </div>
      )}

      {/* Unified Settings Form */}
      <div className="bg-white rounded-lg shadow-xl p-4 sm:p-6 lg:p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Email Section */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <FaEnvelope className="text-2xl" style={{ color: '#8B5A2B' }} />
              <h3
                className="font-americana text-xl sm:text-2xl tracking-wide"
                style={{ color: '#8B5A2B' }}
              >
                Update Email
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label
                  className="block font-[SourceSansPro] text-sm sm:text-base mb-2"
                  style={{ color: '#1E1E1E' }}
                >
                  Current Email
                </label>
                <input
                  type="email"
                  value={formData.currentEmail}
                  disabled
                  className="w-full px-4 py-3 border-2 border-[#E8E2D9] rounded-lg font-[SourceSansPro] opacity-60"
                  style={{ backgroundColor: '#F6F3EF' }}
                />
              </div>

              <div>
                <label
                  className="block font-[SourceSansPro] text-sm sm:text-base mb-2"
                  style={{ color: '#1E1E1E' }}
                >
                  New Email (Optional)
                </label>
                <input
                  type="email"
                  value={formData.newEmail}
                  onChange={(e) =>
                    setFormData({ ...formData, newEmail: e.target.value })
                  }
                  className="w-full px-4 py-3 border-2 border-[#E8E2D9] rounded-lg focus:outline-none focus:border-[#8B5A2B] transition-colors font-[SourceSansPro]"
                  placeholder="Enter new email"
                  style={{ backgroundColor: '#F6F3EF' }}
                />
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t-2 border-[#E8E2D9] my-6"></div>

          {/* Password Section */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <FaLock className="text-2xl" style={{ color: '#8B5A2B' }} />
              <h3
                className="font-americana text-xl sm:text-2xl tracking-wide"
                style={{ color: '#8B5A2B' }}
              >
                Change Password
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label
                  className="block font-[SourceSansPro] text-sm sm:text-base mb-2"
                  style={{ color: '#1E1E1E' }}
                >
                  Current Password
                </label>
                <input
                  type="password"
                  value={formData.currentPassword}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      currentPassword: e.target.value,
                    })
                  }
                  className="w-full px-4 py-3 border-2 border-[#E8E2D9] rounded-lg focus:outline-none focus:border-[#8B5A2B] transition-colors font-[SourceSansPro]"
                  placeholder="Current password"
                  style={{ backgroundColor: '#F6F3EF' }}
                />
              </div>

              <div>
                <label
                  className="block font-[SourceSansPro] text-sm sm:text-base mb-2"
                  style={{ color: '#1E1E1E' }}
                >
                  New Password
                </label>
                <input
                  type="password"
                  value={formData.newPassword}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      newPassword: e.target.value,
                    })
                  }
                  className="w-full px-4 py-3 border-2 border-[#E8E2D9] rounded-lg focus:outline-none focus:border-[#8B5A2B] transition-colors font-[SourceSansPro]"
                  placeholder="New password"
                  style={{ backgroundColor: '#F6F3EF' }}
                />
              </div>

              <div>
                <label
                  className="block font-[SourceSansPro] text-sm sm:text-base mb-2"
                  style={{ color: '#1E1E1E' }}
                >
                  Confirm New Password
                </label>
                <input
                  type="password"
                  value={formData.confirmPassword}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      confirmPassword: e.target.value,
                    })
                  }
                  className="w-full px-4 py-3 border-2 border-[#E8E2D9] rounded-lg focus:outline-none focus:border-[#8B5A2B] transition-colors font-[SourceSansPro]"
                  placeholder="Confirm password"
                  style={{ backgroundColor: '#F6F3EF' }}
                />
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex justify-end pt-4">
            <button
              type="submit"
              className="flex items-center justify-center gap-2 px-8 py-3 rounded-lg text-white transition-all duration-300 hover:shadow-lg font-[SourceSansPro] text-base sm:text-lg"
              style={{ backgroundColor: '#8B5A2B' }}
            >
              <FaSave />
              Save Changes
            </button>
          </div>
        </form>
      </div>

      {/* Additional Info */}
      <div className="mt-6 bg-white rounded-lg shadow-lg p-4 sm:p-6">
        <h3
          className="font-americana text-lg sm:text-xl tracking-wide mb-3"
          style={{ color: '#8B5A2B' }}
        >
          Security Tips
        </h3>
        <ul
          className="space-y-2 font-[SourceSansPro] text-sm sm:text-base"
          style={{ color: '#1E1E1E' }}
        >
          <li>• Use a strong password with at least 8 characters</li>
          <li>
            • Include uppercase, lowercase, numbers, and special characters
          </li>
          <li>• Don't share your password with anyone</li>
          <li>• Change your password regularly</li>
        </ul>
      </div>
    </div>
  );
}
