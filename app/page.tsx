import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white pt-16">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent"></div>
        <div className="relative max-w-6xl mx-auto py-24 px-6 text-center">
          <h1 className="text-6xl md:text-7xl font-bold mb-6 text-white">
            Inkwell
          </h1>
          <p className="text-xl md:text-2xl text-white/70 mb-12 max-w-3xl mx-auto leading-relaxed">
            Where ideas flow freely. Discover compelling stories, insightful perspectives, and innovative thoughts from our creative community.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Link
              href="/posts"
              className="bg-white text-black px-8 py-4 font-semibold text-lg hover:bg-white/90 transition-all duration-300"
            >
              Explore Stories
            </Link>
            <Link
              href="/posts/new"
              className="border border-white text-white px-8 py-4 font-semibold text-lg hover:bg-white hover:text-black transition-all duration-300"
            >
              Start Writing
            </Link>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-6xl mx-auto py-20 px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 text-white">
            Why Choose Inkwell?
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            A modern blogging platform designed for writers, thinkers, and creators.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="glass-card p-8 border border-white/10">
            <div className="text-4xl mb-4">✍️</div>
            <h3 className="text-2xl font-semibold mb-4 text-white">Rich Editor</h3>
            <p className="text-white/60 leading-relaxed">
              Write with our powerful markdown editor. Format your thoughts beautifully with support for code blocks, images, and more.
            </p>
          </div>
          <div className="glass-card p-8 border border-white/10">
            <div className="text-4xl mb-4">🏷️</div>
            <h3 className="text-2xl font-semibold mb-4 text-white">Smart Categories</h3>
            <p className="text-white/60 leading-relaxed">
              Organize your content with flexible categories. Filter and discover posts by topics that matter to you.
            </p>
          </div>
          <div className="glass-card p-8 border border-white/10">
            <div className="text-4xl mb-4">📊</div>
            <h3 className="text-2xl font-semibold mb-4 text-white">Analytics Dashboard</h3>
            <p className="text-white/60 leading-relaxed">
              Track your writing journey with detailed analytics. Monitor engagement and grow your audience.
            </p>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-black py-16">
        <div className="max-w-4xl mx-auto text-center px-6">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">
            Ready to Share Your Story?
          </h2>
          <p className="text-white/60 text-lg mb-8 max-w-2xl mx-auto">
            Join thousands of writers who trust Inkwell to bring their ideas to life.
          </p>
          <Link
            href="/dashboard/posts"
            className="bg-white text-black px-8 py-4 font-semibold text-lg hover:bg-white/90 transition-all duration-300"
          >
            Get Started
          </Link>
        </div>
      </div>
    </div>
  );
}
