'use client';

import { useState, useEffect } from 'react';
import { FaSave, FaEnvelope, FaLock, FaCheckCircle } from 'react-icons/fa';
import toast, { Toaster } from 'react-hot-toast';
import { supabase } from '../../../../_Services/SupabaseClient';

export default function Settings() {
  const [formData, setFormData] = useState({
    currentEmail: '',
    newEmail: '',
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  useEffect(() => {
    fetchCurrentUser();
  }, []);

  const fetchCurrentUser = async () => {
    try {
      setFetching(true);
      const {
        data: { user },
        error,
      } = await supabase.auth.getUser();

      if (error) throw error;

      if (user) {
        setFormData((prev) => ({
          ...prev,
          currentEmail: user.email || '',
        }));
      }
    } catch (error) {
      toast.error('Error loading user information');
    } finally {
      setFetching(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Only handle password updates (email updates disabled due to rate limits)

    // Password validation
    if (
      !formData.currentPassword ||
      !formData.newPassword ||
      !formData.confirmPassword
    ) {
      toast.error('Please fill in all password fields!');
      return;
    }

    if (formData.newPassword !== formData.confirmPassword) {
      toast.error('New passwords do not match!');
      return;
    }

    if (formData.newPassword.length < 6) {
      toast.error('Password must be at least 6 characters!');
      return;
    }

    setLoading(true);

    try {
      // Update password (no email required)
      toast.loading('Updating password...');
      const { error: passwordError } = await supabase.auth.updateUser({
        password: formData.newPassword,
      });

      if (passwordError) throw passwordError;

      toast.dismiss();
      toast.success('Password updated successfully!');

      // Reset form
      setFormData({
        currentEmail: formData.currentEmail,
        newEmail: '',
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
      });

      // Refresh user data
      await fetchCurrentUser();
    } catch (error) {
      toast.dismiss();
      toast.error(
        error.message || 'Error updating password. Please try again.',
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Toaster position="top-right" />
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

      {/* Loading State */}
      {fetching && (
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#8B5A2B]"></div>
        </div>
      )}

      {/* Unified Settings Form */}
      {!fetching && (
        <div className="bg-white rounded-lg shadow-xl p-4 sm:p-6 lg:p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Current Email Display (Read-only) */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <FaEnvelope className="text-2xl" style={{ color: '#8B5A2B' }} />
                <h3
                  className="font-americana text-xl sm:text-2xl tracking-wide"
                  style={{ color: '#8B5A2B' }}
                >
                  Current Email
                </h3>
              </div>

              <div>
                <input
                  type="email"
                  value={formData.currentEmail}
                  disabled
                  className="w-full px-4 py-3 border-2 border-[#E8E2D9] rounded-lg font-[SourceSansPro] opacity-60"
                  style={{ backgroundColor: '#F6F3EF' }}
                />
                <p className="mt-2 text-xs text-gray-500 font-[SourceSansPro]">
                  Email updates are currently disabled. Contact support to
                  change your email.
                </p>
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
                disabled={loading}
                className="flex items-center justify-center gap-2 px-8 py-3 rounded-lg text-white transition-all duration-300 hover:shadow-lg font-[SourceSansPro] text-base sm:text-lg disabled:opacity-50 disabled:cursor-not-allowed"
                style={{ backgroundColor: '#8B5A2B' }}
              >
                <FaSave />
                {loading ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Additional Info */}
      {!fetching && (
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
      )}
    </div>
  );
}
