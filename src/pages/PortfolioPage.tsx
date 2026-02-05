import { useState } from 'react';

const categories = ['All', 'Portraits', 'Weddings', 'Landscapes', 'Events'];

const portfolioItems = [
  { id: 1, category: 'Portraits', image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=600&q=80', title: 'Studio Portrait' },
  { id: 2, category: 'Weddings', image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=600&q=80', title: 'Garden Wedding' },
  { id: 3, category: 'Landscapes', image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=600&q=80', title: 'Mountain Vista' },
  { id: 4, category: 'Events', image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80', title: 'Corporate Event' },
  { id: 5, category: 'Portraits', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80', title: 'Environmental Portrait' },
  { id: 6, category: 'Weddings', image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=600&q=80', title: 'Beach Wedding' },
  { id: 7, category: 'Landscapes', image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80', title: 'Sunset Panorama' },
  { id: 8, category: 'Events', image: 'https://images.unsplash.com/photo-1505236858219-8359eb29e329?w=600&q=80', title: 'Music Festival' },
  { id: 9, category: 'Portraits', image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=600&q=80', title: 'Fashion Portrait' },
];

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredItems = activeCategory === 'All'
    ? portfolioItems
    : portfolioItems.filter(item => item.category === activeCategory);

  return (
    <main className="pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-[#8b0000]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-display font-light text-white mb-4">
            Portfolio
          </h1>
          <p className="text-lg text-white/70 font-light max-w-2xl mx-auto">
            Explore my collection of photography work spanning various genres and styles.
          </p>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 bg-[#f5f5f5] sticky top-20 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-2 text-sm font-light tracking-widest uppercase transition-all duration-300 ${
                  activeCategory === category
                    ? 'bg-[#8b0000] text-white'
                    : 'bg-white text-[#8b0000] hover:bg-[#8b0000] hover:text-white'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="group relative overflow-hidden cursor-pointer"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="text-center text-white">
                    <h3 className="text-xl font-display mb-2">{item.title}</h3>
                    <p className="text-sm font-light">{item.category}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
