import HeroSlideshow from '../components/HeroSlideshow';
import { Link } from 'react-router-dom';

export default function HomePage() {
  return (
    <main>
      {/* Hero Section */}
      <HeroSlideshow />

      {/* Featured Work Section */}
      <section className="py-20 bg-[#f5f5f5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-display font-light text-[#8b0000] mb-4">
              Featured Work
            </h2>
            <p className="text-lg text-[#4a4a4a] font-light max-w-2xl mx-auto">
              A curated selection of my finest photography work, capturing the essence of moments and emotions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Portfolio Item 1 */}
            <div className="group relative overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1519741497674-611481863552?w=600&q=80"
                alt="Portrait Photography"
                className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="text-center text-white">
                  <h3 className="text-xl font-display mb-2">Portraits</h3>
                  <p className="text-sm font-light">View Collection</p>
                </div>
              </div>
            </div>

            {/* Portfolio Item 2 */}
            <div className="group relative overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=600&q=80"
                alt="Wedding Photography"
                className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="text-center text-white">
                  <h3 className="text-xl font-display mb-2">Weddings</h3>
                  <p className="text-sm font-light">View Collection</p>
                </div>
              </div>
            </div>

            {/* Portfolio Item 3 */}
            <div className="group relative overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=600&q=80"
                alt="Landscape Photography"
                className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="text-center text-white">
                  <h3 className="text-xl font-display mb-2">Landscapes</h3>
                  <p className="text-sm font-light">View Collection</p>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link
              to="/portfolio"
              className="inline-block px-8 py-3 border-2 border-[#8b0000] text-[#8b0000] text-sm font-light tracking-widest uppercase hover:bg-[#8b0000] hover:text-white transition-all duration-300"
            >
              View All Work
            </Link>
          </div>
        </div>
      </section>

      {/* About Preview Section */}
      <section className="py-20 bg-[#8b0000]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80"
                alt="Tan Ee Tong - Photographer"
                className="w-full h-96 object-cover"
              />
            </div>
            <div className="text-white">
              <h2 className="text-4xl font-display font-light mb-6">
                About TET Photography
              </h2>
              <p className="text-lg font-light text-white/80 mb-6 leading-relaxed">
                Based in Singapore, I am Tan Ee Tong, an arts photographer passionate about capturing the extraordinary in the ordinary. With years of experience, I specialize in creating timeless images that tell compelling stories.
              </p>
              <p className="text-lg font-light text-white/80 mb-8 leading-relaxed">
                My approach combines technical precision with artistic vision, resulting in photographs that resonate with emotion and authenticity.
              </p>
              <Link
                to="/about"
                className="inline-block px-8 py-3 border-2 border-white text-white text-sm font-light tracking-widest uppercase hover:bg-white hover:text-[#8b0000] transition-all duration-300"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA Section */}
      <section className="py-20 bg-[#f5f5f5]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-display font-light text-[#8b0000] mb-6">
            Let's Create Together
          </h2>
          <p className="text-lg text-[#4a4a4a] font-light mb-8 max-w-2xl mx-auto">
            Ready to capture your special moments? Get in touch to discuss your photography needs and let's create something beautiful together.
          </p>
          <Link
            to="/contact"
            className="inline-block px-8 py-3 bg-[#8b0000] text-white text-sm font-light tracking-widest uppercase hover:bg-[#a52a2a] transition-all duration-300"
          >
            Contact Me
          </Link>
        </div>
      </section>
    </main>
  );
}
