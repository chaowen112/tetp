export default function AboutPage() {
  return (
    <main className="pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-[#8b0000]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-display font-light text-white mb-4">
            About Me
          </h1>
          <p className="text-lg text-white/70 font-light max-w-2xl mx-auto">
            The story behind the lens
          </p>
        </div>
      </section>

      {/* About Content */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80"
                alt="Tan Ee Tong - Photographer"
                className="w-full h-auto"
              />
            </div>
            <div>
              <h2 className="text-3xl font-display font-light text-[#8b0000] mb-6">
                Hello, I'm Tan Ee Tong
              </h2>
              <div className="space-y-6 text-[#4a4a4a] font-light leading-relaxed">
                <p>
                  Based in Singapore, I am an arts photographer with a deep passion for capturing the extraordinary moments that make life beautiful. My journey in photography began over a decade ago, and since then, I've dedicated myself to mastering the art of visual storytelling.
                </p>
                <p>
                  My approach to photography is rooted in authenticity and emotion. I believe that the best photographs are those that capture genuine moments and real connections. Whether I'm shooting a wedding, a portrait session, or a landscape, I strive to create images that resonate with the viewer on a deeper level.
                </p>
                <p>
                  Throughout my career, I've had the privilege of working with diverse clients, from couples celebrating their love to businesses seeking compelling visual content. Each project presents a unique opportunity to create something meaningful and lasting.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-20 bg-[#f5f5f5]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-display font-light text-[#8b0000] mb-8">
            My Philosophy
          </h2>
          <blockquote className="text-2xl font-display font-light text-[#4a4a4a] italic leading-relaxed">
            "Photography is not just about capturing what you see, but about revealing what you feel. Every photograph should tell a story that transcends time."
          </blockquote>
        </div>
      </section>

      {/* Skills & Services */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-display font-light text-[#8b0000] text-center mb-16">
            Services Offered
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: 'Wedding Photography', description: 'Capturing your special day with elegance and emotion.' },
              { title: 'Portrait Sessions', description: 'Professional portraits that reveal your authentic self.' },
              { title: 'Event Coverage', description: 'Comprehensive documentation of your corporate and private events.' },
              { title: 'Commercial Work', description: 'High-quality images for brands and businesses.' },
            ].map((service, index) => (
              <div key={index} className="text-center p-6">
                <h3 className="text-xl font-display font-medium text-[#8b0000] mb-4">
                  {service.title}
                </h3>
                <p className="text-[#4a4a4a] font-light">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
