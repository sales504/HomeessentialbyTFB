'use client';

import { useState } from 'react';
import { FaBox, FaImages, FaCog, FaBars, FaTimes } from 'react-icons/fa';
import Collections from './_components/Collections';
import Products from './_components/Products';
import Settings from './_components/Settings';

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('collections');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const menuItems = [
    { id: 'collections', label: 'Collections', icon: FaBox },
    { id: 'products', label: 'Products', icon: FaImages },
    { id: 'settings', label: 'Settings', icon: FaCog },
  ];

  return (
    <div className="flex h-screen" style={{ backgroundColor: '#F6F3EF' }}>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="fixed top-4 left-4 z-50 lg:hidden p-3 rounded-lg"
        style={{ backgroundColor: '#8B5A2B' }}
      >
        {sidebarOpen ? (
          <FaTimes className="text-white text-xl" />
        ) : (
          <FaBars className="text-white text-xl" />
        )}
      </button>

      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-40 w-64 transform transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        style={{ backgroundColor: '#8B5A2B' }}
      >
        <div className="h-full flex flex-col">
          {/* Logo */}
          <div className="p-6 border-b border-white/20">
            <h1 className="font-americana text-2xl text-white tracking-wide">
              TFB Admin
            </h1>
          </div>

          {/* Menu Items */}
          <nav className="flex-1 p-4 space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setSidebarOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 font-[SourceSansPro] ${
                    activeTab === item.id
                      ? 'bg-white text-[#8B5A2B] shadow-lg'
                      : 'text-white hover:bg-white/10'
                  }`}
                >
                  <Icon className="text-xl" />
                  <span className="text-base">{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Logout */}
          <div className="p-4 border-t border-white/20">
            <button
              onClick={() => (window.location.href = '/collections')}
              className="w-full px-4 py-3 rounded-lg text-white hover:bg-white/10 transition-all duration-200 font-[SourceSansPro]"
            >
              Back to Site
            </button>
          </div>
        </div>
      </aside>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <div className="p-6 lg:p-8">
          {activeTab === 'collections' && <Collections />}
          {activeTab === 'products' && <Products />}
          {activeTab === 'settings' && <Settings />}
        </div>
      </main>
    </div>
  );
}
