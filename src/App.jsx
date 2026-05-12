import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import { SignupForm } from "./components/signup-form";
import ProductList from "./components/ui/ProductList";
import { ShoppingBag, Zap, Star } from "lucide-react";

function HomePage() {
  return (
    <div className="w-full">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2 text-2xl font-bold text-gray-900">
            <ShoppingBag className="text-blue-600" size={28} />
            <span>ModernMart</span>
          </Link>
          <div className="flex gap-6 items-center">
            <Link to="/products" className="text-gray-700 hover:text-blue-600 transition font-medium">
              Shop
            </Link>
            <Link to="/register" className="px-6 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition font-semibold">
              Join Now
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Discover Your
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"> Perfect Style</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Shop premium products from electronics to fashion. Quality, affordability, and style all in one place.
            </p>
            <div className="flex gap-4 flex-wrap">
              <Link to="/products" className="px-8 py-4 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition font-semibold shadow-lg hover:shadow-xl">
                Explore Products
              </Link>
              <Link to="/register" className="px-8 py-4 border-2 border-blue-600 text-blue-600 rounded-full hover:bg-blue-50 transition font-semibold">
                Create Account
              </Link>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded-3xl blur-2xl opacity-20"></div>
            <img 
              src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80" 
              alt="Shopping" 
              className="relative rounded-3xl shadow-2xl w-full object-cover h-96"
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16 text-gray-900">Why Choose Us?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Zap, title: "Lightning Fast", desc: "Quick checkout and shipping" },
              { icon: Star, title: "Premium Quality", desc: "Curated products from top brands" },
              { icon: ShoppingBag, title: "Best Deals", desc: "Competitive prices and discounts" }
            ].map((feature, i) => (
              <div key={i} className="p-8 bg-gray-50 rounded-2xl hover:shadow-lg transition group">
                <feature.icon className="text-blue-600 mb-4 group-hover:scale-110 transition" size={32} />
                <h3 className="text-xl font-semibold mb-2 text-gray-900">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Ready to Get Started?</h2>
          <p className="text-xl text-blue-100 mb-8">Join thousands of happy customers today</p>
          <Link to="/register" className="px-8 py-4 bg-white text-blue-600 rounded-full hover:bg-gray-100 transition font-semibold inline-block shadow-lg">
            Sign Up Today
          </Link>
        </div>
      </section>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/register" element={<SignupForm />} />
        <Route path="/products" element={<ProductList />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
