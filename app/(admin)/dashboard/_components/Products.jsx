'use client';

import { useState, useEffect } from 'react';
import {
  FaPlus,
  FaEdit,
  FaTrash,
  FaSave,
  FaTimes,
  FaImage,
  FaVideo,
} from 'react-icons/fa';
import toast, { Toaster } from 'react-hot-toast';
import { supabase } from '../../../../_Services/SupabaseClient';

export default function Products() {
  const [products, setProducts] = useState([]);
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    mediaUrl: '',
    mediaType: 'image',
    category: 'Bed Linens',
  });
  const [imageFile, setImageFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  const categories = [
    'Bed Linens',
    'Ottoman',
    'Table linens',
    'Floor Rugs',
    'Cushions',
    'Home Utilities',
    'Towels',
    'Kids Collection',
    'other',
  ];

  // Fetch products from Supabase on mount
  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setFetching(true);

      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        throw error;
      }

      setProducts(data || []);
    } catch (error) {
      toast.error('Error fetching products');
    } finally {
      setFetching(false);
    }
  };

  // Upload file to Cloudinary
  const uploadToCloudinary = async (file) => {
    try {
      const formData = new FormData();
      formData.append('file', file);

      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Upload failed');
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Cloudinary upload error:', error);
      throw error;
    }
  };

  // Delete file from Cloudinary
  const deleteFromCloudinary = async (publicId) => {
    try {
      if (!publicId) return;

      const response = await fetch('/api/upload', {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ publicId }),
      });

      if (!response.ok) {
        throw new Error('Delete failed');
      }

      return await response.json();
    } catch (error) {
      console.error('Cloudinary delete error:', error);
      throw error;
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const isVideo = file.type.startsWith('video/');
      setImageFile(file);

      // Create preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({
          ...formData,
          mediaUrl: reader.result,
          mediaType: isVideo ? 'video' : 'image',
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAdd = async () => {
    if (!formData.title || !formData.description || !imageFile) {
      toast.error('Please fill in all fields and upload a file');
      return;
    }

    setLoading(true);
    try {
      // Upload to Cloudinary
      toast.loading('Uploading file...');
      const uploadResult = await uploadToCloudinary(imageFile);
      toast.dismiss();

      // Insert into database with Cloudinary URL
      const { data, error } = await supabase
        .from('products')
        .insert([
          {
            title: formData.title,
            description: formData.description,
            media_type: formData.mediaType,
            media_url: uploadResult.url,
            cloudinary_id: uploadResult.publicId,
            categories: formData.category,
          },
        ])
        .select();

      if (error) throw error;

      // Refresh products list
      await fetchProducts();

      // Reset form
      setFormData({
        title: '',
        description: '',
        mediaUrl: '',
        mediaType: 'image',
        category: 'Bed Linens',
      });
      setImageFile(null);
      setIsAdding(false);
      toast.success('Product added successfully!');
    } catch (error) {
      toast.dismiss();
      toast.error('Error adding product. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (id) => {
    const product = products.find((p) => p.id === id);

    if (!product) {
      toast.error('Product not found');
      return;
    }

    setFormData({
      title: product.title || '',
      description: product.description || '',
      mediaUrl: product.media_url || '',
      mediaType: product.media_type || 'image',
      category: product.categories || 'Bed Linens',
    });
    setImageFile(null);
    setIsAdding(false);
    setEditingId(id);
  };

  const handleUpdate = async () => {
    if (!formData.title || !formData.description) {
      toast.error('Please fill in all required fields');
      return;
    }

    setLoading(true);
    try {
      let mediaUrl = formData.mediaUrl;
      let cloudinaryId = null;

      // If new file is uploaded
      if (imageFile) {
        const product = products.find((p) => p.id === editingId);

        // Delete old file from Cloudinary
        if (product.cloudinary_id) {
          await deleteFromCloudinary(product.cloudinary_id);
        }

        // Upload new file
        toast.loading('Uploading file...');
        const uploadResult = await uploadToCloudinary(imageFile);
        toast.dismiss();
        mediaUrl = uploadResult.url;
        cloudinaryId = uploadResult.publicId;
      }

      // Update database
      const updateData = {
        title: formData.title,
        description: formData.description,
        media_type: formData.mediaType,
        media_url: mediaUrl,
        categories: formData.category,
      };

      if (cloudinaryId) {
        updateData.cloudinary_id = cloudinaryId;
      }

      const { error } = await supabase
        .from('products')
        .update(updateData)
        .eq('id', editingId);

      if (error) throw error;

      // Refresh products list
      await fetchProducts();

      // Reset form
      setFormData({
        title: '',
        description: '',
        mediaUrl: '',
        mediaType: 'image',
        category: 'Bed Linens',
      });
      setImageFile(null);
      setEditingId(null);
      toast.success('Product updated successfully!');
    } catch (error) {
      toast.dismiss();
      toast.error('Error updating product. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this product?')) {
      return;
    }

    setLoading(true);
    try {
      // Find the product to get cloudinary_id
      const product = products.find((p) => p.id === id);

      // Delete from Cloudinary if exists
      if (product?.cloudinary_id) {
        toast.loading('Deleting file...');
        await deleteFromCloudinary(product.cloudinary_id);
        toast.dismiss();
      }

      // Delete from database
      const { error } = await supabase.from('products').delete().eq('id', id);

      if (error) throw error;

      // Refresh products list
      await fetchProducts();
      toast.success('Product deleted successfully!');
    } catch (error) {
      toast.dismiss();
      toast.error('Error deleting product. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setFormData({
      title: '',
      description: '',
      mediaUrl: '',
      mediaType: 'image',
      category: 'Bed Linens',
    });
    setImageFile(null);
    setIsAdding(false);
    setEditingId(null);
  };

  return (
    <div>
      <Toaster position="top-right" />
      {/* Header */}
      <div className="flex items-center justify-between mb-6 sm:mb-8">
        <div>
          <h2
            className="font-americana text-2xl sm:text-3xl md:text-4xl tracking-wide"
            style={{ color: '#8B5A2B' }}
          >
            Manage Products
          </h2>
          <div className="w-20 h-1 bg-[#8B5A2B] mt-2"></div>
        </div>
        {!isAdding && !editingId && (
          <button
            onClick={() => setIsAdding(true)}
            disabled={loading}
            className="flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-3 rounded-lg text-white transition-all duration-300 hover:shadow-lg font-[SourceSansPro] disabled:opacity-50"
            style={{ backgroundColor: '#8B5A2B' }}
          >
            <FaPlus />
            <span className="hidden sm:inline">Add Product</span>
          </button>
        )}
      </div>

      {/* Loading State */}
      {fetching && (
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#8B5A2B]"></div>
        </div>
      )}

      {/* Add/Edit Form */}
      {(isAdding || editingId) && (
        <div className="bg-white rounded-lg shadow-xl p-4 sm:p-6 mb-6">
          <h3
            className="font-americana text-xl sm:text-2xl tracking-wide mb-4"
            style={{ color: '#8B5A2B' }}
          >
            {editingId ? 'Edit Product' : 'Add New Product'}
          </h3>
          <div className="space-y-4">
            <div>
              <label
                className="block font-[SourceSansPro] text-sm sm:text-base mb-2"
                style={{ color: '#1E1E1E' }}
              >
                Product Title
              </label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
                className="w-full px-4 py-3 border-2 border-[#E8E2D9] rounded-lg focus:outline-none focus:border-[#8B5A2B] transition-colors font-[SourceSansPro]"
                placeholder="Product Title"
                style={{ backgroundColor: '#F6F3EF' }}
              />
            </div>
            <div>
              <label
                className="block font-[SourceSansPro] text-sm sm:text-base mb-2"
                style={{ color: '#1E1E1E' }}
              >
                Description
              </label>
              <textarea
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                rows="3"
                className="w-full px-4 py-3 border-2 border-[#E8E2D9] rounded-lg focus:outline-none focus:border-[#8B5A2B] transition-colors font-[SourceSansPro]"
                placeholder="Product Description"
                style={{ backgroundColor: '#F6F3EF' }}
              ></textarea>
            </div>
            <div>
              <label
                className="block font-[SourceSansPro] text-sm sm:text-base mb-2"
                style={{ color: '#1E1E1E' }}
              >
                Category
              </label>
              <select
                value={formData.category}
                onChange={(e) =>
                  setFormData({ ...formData, category: e.target.value })
                }
                className="w-full px-4 py-3 border-2 border-[#E8E2D9] rounded-lg focus:outline-none focus:border-[#8B5A2B] transition-colors font-[SourceSansPro]"
                style={{ backgroundColor: '#F6F3EF' }}
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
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
                <div className="relative w-full max-w-md  rounded-lg overflow-hidden border-2 border-[#E8E2D9] bg-black">
                  {formData.mediaType === 'image' ? (
                    <img
                      src={formData.mediaUrl}
                      alt="Preview"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <video
                      src={formData.mediaUrl}
                      controls
                      autoPlay
                      muted
                      loop
                      controlsList="nodownload"
                      className="w-full h-full object-contain"
                    />
                  )}
                </div>
              </div>
            )}
            <div className="flex gap-3">
              <button
                onClick={editingId ? handleUpdate : handleAdd}
                disabled={loading}
                className="flex items-center gap-2 px-6 py-3 rounded-lg text-white transition-all duration-300 hover:shadow-lg font-[SourceSansPro] disabled:opacity-50 disabled:cursor-not-allowed"
                style={{ backgroundColor: '#8B5A2B' }}
              >
                <FaSave />
                {loading ? 'Saving...' : editingId ? 'Update' : 'Add'}
              </button>
              <button
                onClick={handleCancel}
                disabled={loading}
                className="flex items-center gap-2 px-6 py-3 rounded-lg border-2 transition-all duration-300 font-[SourceSansPro] disabled:opacity-50"
                style={{ borderColor: '#8B5A2B', color: '#8B5A2B' }}
              >
                <FaTimes />
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Products List */}
      {!fetching && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {products.length === 0 ? (
            <div className="col-span-full text-center py-12">
              <p className="font-[SourceSansPro] text-gray-500">
                No products yet. Add your first product!
              </p>
            </div>
          ) : (
            products.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
              >
                {/* Media Display */}
                {product.media_url && (
                  <div className="relative aspect-square">
                    {product.media_type === 'image' ? (
                      <img
                        src={product.media_url}
                        alt={product.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <video
                        src={product.media_url}
                        controls
                        autoPlay
                        muted
                        loop
                        controlsList="nodownload"
                        className="w-full h-full object-contain"
                      />
                    )}
                  </div>
                )}
                <div className="p-4 sm:p-6">
                  <h3
                    className="font-americana text-lg sm:text-xl tracking-wide mb-2"
                    style={{ color: '#8B5A2B' }}
                  >
                    {product.title}
                  </h3>
                  {product.categories && (
                    <div className="mb-3">
                      <span
                        className="inline-block px-3 py-1 rounded-full text-xs font-[SourceSansPro] font-medium"
                        style={{
                          backgroundColor: '#E8E2D9',
                          color: '#8B5A2B',
                        }}
                      >
                        {product.categories}
                      </span>
                    </div>
                  )}
                  <p
                    className="font-[SourceSansPro] text-sm mb-4 line-clamp-2"
                    style={{ color: '#1E1E1E' }}
                  >
                    {product.description}
                  </p>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(product.id)}
                      disabled={loading}
                      className="flex items-center gap-2 px-4 py-2 rounded-lg text-white transition-all duration-300 hover:shadow-lg font-[SourceSansPro] text-sm disabled:opacity-50"
                      style={{ backgroundColor: '#8B5A2B' }}
                    >
                      <FaEdit />
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(product.id)}
                      disabled={loading}
                      className="flex items-center gap-2 px-4 py-2 rounded-lg bg-red-600 text-white transition-all duration-300 hover:shadow-lg font-[SourceSansPro] text-sm disabled:opacity-50"
                    >
                      <FaTrash />
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
