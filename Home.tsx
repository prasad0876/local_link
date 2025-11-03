import { Search, MapPin, Star, Clock, Shield, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import Header from "../components/Header";

const CATEGORIES = [
  { id: 1, name: "Plumber", icon: "🔧", color: "from-blue-500 to-blue-600" },
  {
    id: 2,
    name: "Electrician",
    icon: "⚡",
    color: "from-yellow-500 to-yellow-600",
  },
  {
    id: 3,
    name: "Carpenter",
    icon: "🪵",
    color: "from-amber-500 to-amber-600",
  },
  { id: 4, name: "Tutor", icon: "📚", color: "from-purple-500 to-purple-600" },
  {
    id: 5,
    name: "Mechanic",
    icon: "🚗",
    color: "from-red-500 to-red-600",
  },
  {
    id: 6,
    name: "Delivery",
    icon: "📦",
    color: "from-green-500 to-green-600",
  },
  { id: 7, name: "Cleaner", icon: "🧹", color: "from-cyan-500 to-cyan-600" },
  {
    id: 8,
    name: "Handyman",
    icon: "🛠️",
    color: "from-orange-500 to-orange-600",
  },
];

const FEATURED_PROVIDERS = [
  {
    id: 1,
    name: "Raj Kumar",
    service: "Expert Plumber",
    category: "Plumber",
    rating: 4.9,
    reviews: 245,
    price: "₹500-800/hour",
    distance: "2.3 km away",
    image: "👨‍🔧",
    verified: true,
  },
  {
    id: 2,
    name: "Priya Singh",
    service: "Certified Electrician",
    category: "Electrician",
    rating: 4.8,
    reviews: 189,
    price: "₹600-900/hour",
    distance: "1.8 km away",
    image: "👩‍🔧",
    verified: true,
  },
  {
    id: 3,
    name: "Arjun Patel",
    service: "Master Carpenter",
    category: "Carpenter",
    rating: 4.7,
    reviews: 156,
    price: "₹700-1000/hour",
    distance: "3.5 km away",
    image: "👨‍🏭",
    verified: true,
  },
  {
    id: 4,
    name: "Neha Sharma",
    service: "English Tutor",
    category: "Tutor",
    rating: 4.95,
    reviews: 312,
    price: "₹300-500/hour",
    distance: "1.2 km away",
    image: "👩‍���",
    verified: true,
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/5 via-secondary/5 to-transparent pt-12 pb-16 md:pt-20 md:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4 leading-tight">
              Find Trusted Local
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                {" "}
                Professionals
              </span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              Connect with verified plumbers, electricians, tutors, and more in
              your neighborhood. Book services instantly, chat in real-time, and
              pay securely.
            </p>
          </div>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-12">
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-border">
              <div className="p-1 flex items-center gap-3 md:gap-4">
                <div className="flex-1 flex items-center gap-3 px-4 md:px-6">
                  <Search className="w-5 h-5 text-muted-foreground" />
                  <input
                    type="text"
                    placeholder="Search for services or providers..."
                    className="w-full outline-none text-foreground placeholder-muted-foreground"
                  />
                </div>
                <button className="bg-gradient-to-r from-primary to-secondary text-white px-6 md:px-8 py-3 md:py-4 rounded-xl font-semibold hover:shadow-lg transition-all hover:scale-105 active:scale-95">
                  Search
                </button>
              </div>
            </div>

            {/* Quick Location */}
            <div className="mt-4 flex items-center justify-center gap-2 text-muted-foreground">
              <MapPin className="w-4 h-4" />
              <button className="text-sm hover:text-primary transition-colors">
                Use my current location
              </button>
            </div>
          </div>

          {/* Features */}
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <Zap className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground mb-1">
                Instant Booking
              </h3>
              <p className="text-sm text-muted-foreground">
                Book appointments in seconds
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <Shield className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground mb-1">
                Verified Pros
              </h3>
              <p className="text-sm text-muted-foreground">
                Trusted & verified professionals
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <Star className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground mb-1">
                Real Reviews
              </h3>
              <p className="text-sm text-muted-foreground">
                See ratings from real customers
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-center">
            Services We Offer
          </h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            Browse through our wide range of professional services available in
            your area
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {CATEGORIES.map((category) => (
              <Link
                key={category.id}
                to={`/map?category=${category.name.toLowerCase()}`}
                className="group"
              >
                <div className="bg-white border border-border rounded-xl p-6 text-center hover:border-primary hover:shadow-lg transition-all cursor-pointer h-full flex flex-col items-center justify-center">
                  <div
                    className={`text-5xl mb-3 group-hover:scale-110 transition-transform`}
                  >
                    {category.icon}
                  </div>
                  <h3 className="font-semibold text-foreground text-sm md:text-base">
                    {category.name}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Providers */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
                Top Rated Professionals
              </h2>
              <p className="text-muted-foreground">
                Popular service providers in your area
              </p>
            </div>
            <Link
              to="/map"
              className="hidden md:inline-flex text-primary hover:text-primary/80 font-semibold transition-colors"
            >
              View All →
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURED_PROVIDERS.map((provider) => (
              <Link
                key={provider.id}
                to={`/provider/${provider.id}`}
                className="group"
              >
                <div className="bg-white border border-border rounded-xl overflow-hidden hover:shadow-xl hover:border-primary transition-all h-full flex flex-col">
                  {/* Provider Image */}
                  <div className="bg-gradient-to-br from-primary/10 to-secondary/10 h-32 flex items-center justify-center text-5xl group-hover:scale-110 transition-transform">
                    {provider.image}
                  </div>

                  {/* Provider Info */}
                  <div className="p-4 flex-1 flex flex-col">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div>
                        <h3 className="font-bold text-foreground text-sm group-hover:text-primary transition-colors">
                          {provider.name}
                        </h3>
                        <p className="text-xs text-muted-foreground">
                          {provider.service}
                        </p>
                      </div>
                      {provider.verified && (
                        <Shield className="w-4 h-4 text-primary flex-shrink-0" />
                      )}
                    </div>

                    <div className="flex items-center gap-1 mb-3">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-semibold text-foreground text-sm">
                        {provider.rating}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        ({provider.reviews})
                      </span>
                    </div>

                    <p className="text-sm font-semibold text-primary mb-3">
                      {provider.price}
                    </p>

                    <div className="flex items-center gap-1 text-xs text-muted-foreground mt-auto">
                      <MapPin className="w-3 h-3" />
                      {provider.distance}
                    </div>
                  </div>

                  {/* Action Button */}
                  <div className="px-4 pb-4">
                    <button className="w-full bg-primary text-primary-foreground py-2 rounded-lg font-semibold text-sm hover:bg-primary/90 transition-colors">
                      View Profile
                    </button>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-8 md:hidden">
            <Link
              to="/map"
              className="inline-flex text-primary hover:text-primary/80 font-semibold transition-colors"
            >
              View All Professionals →
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-primary to-secondary text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Are You a Professional?
          </h2>
          <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
            Join thousands of service providers earning money by helping their
            community. List your services, get bookings, and grow your business.
          </p>
          <Link
            to="/become-provider"
            className="inline-block bg-white text-primary px-8 py-3 rounded-xl font-semibold hover:bg-white/90 transition-colors"
          >
            Become a Provider Today
          </Link>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-center">
            How LocalLink Works
          </h2>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                step: "1",
                title: "Search",
                description: "Find services or providers near you",
              },
              {
                step: "2",
                title: "Compare",
                description: "Check ratings, reviews, and prices",
              },
              {
                step: "3",
                title: "Book",
                description: "Choose time and confirm your booking",
              },
              {
                step: "4",
                title: "Done!",
                description: "Get service and leave a review",
              },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-muted/30 border-t border-border py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-foreground mb-4 flex items-center gap-2">
                <div className="w-6 h-6 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
                  <MapPin className="w-3 h-3 text-white" />
                </div>
                LocalLink
              </h3>
              <p className="text-sm text-muted-foreground">
                Your trusted local services marketplace
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">For Users</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link
                    to="/map"
                    className="hover:text-primary transition-colors"
                  >
                    Find Services
                  </Link>
                </li>
                <li>
                  <Link to="/" className="hover:text-primary transition-colors">
                    Browse Providers
                  </Link>
                </li>
                <li>
                  <Link to="/" className="hover:text-primary transition-colors">
                    My Bookings
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">
                For Providers
              </h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link
                    to="/become-provider"
                    className="hover:text-primary transition-colors"
                  >
                    Join Us
                  </Link>
                </li>
                <li>
                  <Link to="/" className="hover:text-primary transition-colors">
                    Dashboard
                  </Link>
                </li>
                <li>
                  <Link to="/" className="hover:text-primary transition-colors">
                    Pricing
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link
                    to="/about"
                    className="hover:text-primary transition-colors"
                  >
                    About Us
                  </Link>
                </li>
                <li>
                  <Link to="/" className="hover:text-primary transition-colors">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link to="/" className="hover:text-primary transition-colors">
                    Privacy Policy
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2024 LocalLink. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
