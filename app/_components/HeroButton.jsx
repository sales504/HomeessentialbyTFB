'use client';

export default function HeroButton() {
  return (
    <a
      href="/collections"
      className="inline-block px-12 py-4 text-white uppercase tracking-[0.2em] text-sm font-light transition-all duration-300"
      style={{
        border: '2px solid #8B5A2B',
        backgroundColor: '#8B5A2B',
      }}
      onMouseEnter={(e) => {
        e.target.style.backgroundColor = '#F6F3EF';
        e.target.style.color = '#8B5A2B';
      }}
      onMouseLeave={(e) => {
        e.target.style.backgroundColor = '#8B5A2B';
        e.target.style.color = 'white';
      }}
    >
      Explore Collection
    </a>
  );
}
