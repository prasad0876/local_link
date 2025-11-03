import Header from "../components/Header";
import {
  Star,
  MapPin,
  Clock,
  Shield,
  MessageSquare,
  Calendar,
  ArrowLeft,
} from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { PROVIDERS } from "../lib/mockData";

export default function ProviderProfile() {
  const { id } = useParams();
  const provider = PROVIDERS.find((p) => p.id === id);

  if (!provider) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <div className="max-w-4xl mx-auto px-4 py-12">
          <Link
            to="/map"
            className="inline-flex items-center gap-2 text-primary mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Search
          </Link>
          <div className="text-center">
            <h1 className="text-2xl font-bold text-foreground mb-2">
              Provider Not Found
            </h1>
            <p className="text-muted-foreground mb-6">
              The service provider you're looking for doesn't exist.
            </p>
            <Link
              to="/map"
              className="px-6 py-3 bg-primary text-white rounded-lg font-semibold hover:bg-primary/90"
            >
              Back to Search
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <Link
          to="/map"
          className="inline-flex items-center gap-2 text-primary hover:text-primary/80 mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Results
        </Link>

        {/* Profile Header */}
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Left: Image & Basic Info */}
          <div className="md:col-span-1">
            <div className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl h-48 flex items-center justify-center text-6xl mb-4">
              {provider.image}
            </div>
            <div className="bg-white border border-border rounded-xl p-6 space-y-4">
              <div>
                <h1 className="text-2xl font-bold text-foreground mb-1">
                  {provider.name}
                </h1>
                <p className="text-primary font-semibold">{provider.service}</p>
              </div>

              <div className="flex items-center gap-2 py-2 border-y border-border">
                <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                <span className="font-bold text-foreground">
                  {provider.rating}
                </span>
                <span className="text-muted-foreground text-sm">
                  ({provider.reviews} reviews)
                </span>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Shield className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="text-sm text-foreground">
                    Verified Professional
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="text-sm text-foreground">
                    {provider.distance} km away
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="text-sm text-foreground">
                    Available Today
                  </span>
                </div>
              </div>

              <div className="pt-2">
                <p className="text-lg font-bold text-primary mb-3">
                  {provider.price}
                </p>
                <div className="space-y-2">
                  <Link
                    to={`/booking/${provider.id}`}
                    className="w-full bg-primary text-white py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors flex items-center justify-center gap-2"
                  >
                    <Calendar className="w-5 h-5" />
                    Book Now
                  </Link>
                  <Link
                    to={`/chat/${provider.id}`}
                    className="w-full border border-primary text-primary py-3 rounded-lg font-semibold hover:bg-primary/5 transition-colors flex items-center justify-center gap-2"
                  >
                    <MessageSquare className="w-5 h-5" />
                    Message
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Details */}
          <div className="md:col-span-2 space-y-6">
            {/* About */}
            <div className="bg-white border border-border rounded-xl p-6">
              <h2 className="text-xl font-bold text-foreground mb-3">About</h2>
              <p className="text-muted-foreground leading-relaxed">
                {provider.description}
              </p>
            </div>

            {/* Services */}
            <div className="bg-white border border-border rounded-xl p-6">
              <h2 className="text-xl font-bold text-foreground mb-3">
                Services
              </h2>
              <div className="grid grid-cols-2 gap-3">
                {provider.services.map((service, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2 text-foreground text-sm"
                  >
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    {service}
                  </div>
                ))}
              </div>
            </div>

            {/* Working Hours */}
            <div className="bg-white border border-border rounded-xl p-6">
              <h2 className="text-xl font-bold text-foreground mb-3">
                Working Hours
              </h2>
              <div className="space-y-2 text-sm">
                {provider.workingHours.map((hours) => (
                  <div
                    key={hours.day}
                    className="flex justify-between text-muted-foreground"
                  >
                    <span>{hours.day}</span>
                    <span>
                      {hours.from} - {hours.to}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="bg-white border border-border rounded-xl p-6">
          <h2 className="text-2xl font-bold text-foreground mb-6">Reviews</h2>

          <div className="space-y-6">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="pb-6 border-b border-border last:pb-0 last:border-0"
              >
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="font-semibold text-foreground">
                      Customer Name
                    </h3>
                    <div className="flex items-center gap-1 mt-1">
                      {[...Array(5)].map((_, j) => (
                        <Star
                          key={j}
                          className={`w-4 h-4 ${
                            j < 5 - i
                              ? "fill-yellow-400 text-yellow-400"
                              : "text-muted-foreground"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {i + 1} weeks ago
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">
                  Excellent service! Very professional and completed the work
                  quickly. Would definitely recommend to others.
                </p>
              </div>
            ))}
          </div>

          <button className="w-full mt-6 text-primary font-semibold py-2 hover:text-primary/80 transition-colors">
            See All Reviews
          </button>
        </div>
      </div>
    </div>
  );
}
