'use client';

import { useState } from 'react';
import {
  FaPlus,
  FaEdit,
  FaTrash,
  FaSave,
  FaTimes,
  FaImage,
  FaVideo,
} from 'react-icons/fa';
import Image from 'next/image';

export default function Collections() {
  const [collections, setCollections] = useState([
    {
      id: 1,
      title: 'Luxury Bedsheets',
      mediaType: 'image',
      mediaUrl:
        'https://d33609liqwio9r.cloudfront.net/2026-02-15T14:04:28.841Z-bedsheet.jpg',
    },
    {
      id: 2,
      title: 'Premium Cushions',
      mediaType: 'image',
      mediaUrl:
        'https://d33609liqwio9r.cloudfront.net/2026-02-15T13:46:19.107Z-elegant-modern-room-with-cozy-sofa-design-generated-by-ai.jpg',
    },
  ]);
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    mediaUrl: '',
  });

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const isVideo = file.type.startsWith('video/');
        setFormData({
          ...formData,
          mediaUrl: reader.result,
          mediaType: isVideo ? 'video' : 'image',
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAdd = () => {
    if (formData.title && formData.mediaUrl) {
      setCollections([
        ...collections,
        {
          id: Date.now(),
          title: formData.title,
          mediaType: formData.mediaType,
          mediaUrl: formData.mediaUrl,
        },
      ]);
      setFormData({ title: '', mediaUrl: '' });
      setIsAdding(false);
    }
  };

  const handleEdit = (id) => {
    const collection = collections.find((c) => c.id === id);
    setFormData({
      title: collection.title,
      mediaUrl: collection.mediaUrl || '',
    });
    setEditingId(id);
  };

  const handleUpdate = () => {
    if (formData.title && formData.mediaUrl) {
      setCollections(
        collections.map((c) =>
          c.id === editingId
            ? {
                ...c,
                title: formData.title,
                mediaType: formData.mediaType,
                mediaUrl: formData.mediaUrl,
              }
            : c,
        ),
      );
      setFormData({ title: '', mediaUrl: '' });
      setEditingId(null);
    }
  };

  const handleDelete = (id) => {
    if (confirm('Are you sure you want to delete this collection?')) {
      setCollections(collections.filter((c) => c.id !== id));
    }
  };

  const handleCancel = () => {
    setFormData({ title: '', mediaUrl: '' });
    setIsAdding(false);
    setEditingId(null);
  };

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-6 sm:mb-8">
        <div>
          <h2
            className="font-americana text-2xl sm:text-3xl md:text-4xl tracking-wide"
            style={{ color: '#8B5A2B' }}
          >
            Manage Collections
          </h2>
          <div className="w-20 h-1 bg-[#8B5A2B] mt-2"></div>
        </div>
        {!isAdding && !editingId && (
          <button
            onClick={() => setIsAdding(true)}
            className="flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-3 rounded-lg text-white transition-all duration-300 hover:shadow-lg font-[SourceSansPro]"
            style={{ backgroundColor: '#8B5A2B' }}
          >
            <FaPlus />
            <span className="hidden sm:inline">Add New</span>
          </button>
        )}
      </div>

      {/* Add/Edit Form */}
      {(isAdding || editingId) && (
        <div className="bg-white rounded-lg shadow-xl p-4 sm:p-6 mb-6">
          <h3
            className="font-americana text-xl sm:text-2xl tracking-wide mb-4"
            style={{ color: '#8B5A2B' }}
          >
            {editingId ? 'Edit Collection' : 'Add New Collection'}
          </h3>
          <div className="space-y-4">
            <div>
              <label
                className="block font-[SourceSansPro] text-sm sm:text-base mb-2"
                style={{ color: '#1E1E1E' }}
              >
                Title
              </label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
                className="w-full px-4 py-3 border-2 border-[#E8E2D9] rounded-lg focus:outline-none focus:border-[#8B5A2B] transition-colors font-[SourceSansPro]"
                placeholder="Collection Title"
                style={{ backgroundColor: '#F6F3EF' }}
              />
            </div>
            <div>
              <label
                className="block font-[SourceSansPro] text-sm sm:text-base mb-2"
                style={{ color: '#1E1E1E' }}
              >
                Upload Image or Video
              </label>
              <input
                type="file"
                accept="image/*,video/*"
                onChange={handleFileChange}
                className="w-full px-4 py-3 border-2 border-[#E8E2D9] rounded-lg focus:outline-none focus:border-[#8B5A2B] transition-colors font-[SourceSansPro] file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-[#8B5A2B] file:text-white hover:file:bg-[#6D4522]"
                style={{ backgroundColor: '#F6F3EF' }}
              />
            </div>
            {/* Preview */}
            {formData.mediaUrl && (
              <div>
                <label
                  className="block font-[SourceSansPro] text-sm sm:text-base mb-2"
                  style={{ color: '#1E1E1E' }}
                >
                  Preview
                </label>
                <div className="relative w-full h-48 rounded-lg overflow-hidden border-2 border-[#E8E2D9]">
                  {formData.mediaType === 'image' ? (
                    <Image
                      src={formData.mediaUrl}
                      alt="Preview"
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <video
                      src={formData.mediaUrl}
                      controls
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>
              </div>
            )}
            <div className="flex gap-3">
              <button
                onClick={editingId ? handleUpdate : handleAdd}
                className="flex items-center gap-2 px-6 py-3 rounded-lg text-white transition-all duration-300 hover:shadow-lg font-[SourceSansPro]"
                style={{ backgroundColor: '#8B5A2B' }}
              >
                <FaSave />
                {editingId ? 'Update' : 'Add'}
              </button>
              <button
                onClick={handleCancel}
                className="flex items-center gap-2 px-6 py-3 rounded-lg border-2 transition-all duration-300 font-[SourceSansPro]"
                style={{ borderColor: '#8B5A2B', color: '#8B5A2B' }}
              >
                <FaTimes />
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Collections List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {collections.map((collection) => (
          <div
            key={collection.id}
            className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
          >
            {/* Media Display */}
            {collection.mediaUrl && (
              <div className="relative h-48">
                {collection.mediaType === 'image' ? (
                  <Image
                    src={collection.mediaUrl}
                    alt={collection.title}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <video
                    src={collection.mediaUrl}
                    className="w-full h-full object-cover"
                  />
                )}
              </div>
            )}
            <div className="p-4 sm:p-6">
              <h3
                className="font-americana text-lg sm:text-xl tracking-wide mb-2"
                style={{ color: '#8B5A2B' }}
              >
                {collection.title}
              </h3>
              <div className="flex gap-2">
                <button
                  onClick={() => handleEdit(collection.id)}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg text-white transition-all duration-300 hover:shadow-lg font-[SourceSansPro] text-sm"
                  style={{ backgroundColor: '#8B5A2B' }}
                >
                  <FaEdit />
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(collection.id)}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg bg-red-600 text-white transition-all duration-300 hover:shadow-lg font-[SourceSansPro] text-sm"
                >
                  <FaTrash />
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
