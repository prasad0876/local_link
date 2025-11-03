import Header from "../components/Header";
import {
  User,
  Heart,
  MapPin,
  Mail,
  Phone,
  Star,
  Clock,
  LogOut,
  Edit,
  X,
} from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { PROVIDERS, Booking, Favorite } from "../lib/mockData";

export default function Profile() {
  const [activeTab, setActiveTab] = useState<
    "bookings" | "favorites" | "settings"
  >("bookings");
  const [favorites, setFavorites] = useState<Favorite[]>([
    {
      providerId: "1",
      name: "Raj Kumar",
      category: "Plumber",
      rating: 4.9,
    },
    {
      providerId: "4",
      name: "Neha Sharma",
      category: "Tutor",
      rating: 4.95,
    },
  ]);
  const [bookings, setBookings] = useState<Booking[]>([
    {
      id: "BK001",
      providerId: "1",
      providerName: "Raj Kumar",
      date: "2024-01-15",
      time: "10:00 AM",
      service: "Pipe Repair",
      status: "completed",
      totalPrice: 1300,
    },
    {
      id: "BK002",
      providerId: "4",
      providerName: "Neha Sharma",
      date: "2024-01-20",
      time: "3:00 PM",
      service: "English Tuition",
      status: "completed",
      totalPrice: 800,
    },
    {
      id: "BK003",
      providerId: "2",
      providerName: "Priya Singh",
      date: "2024-02-05",
      time: "9:00 AM",
      service: "Electrical Repair",
      status: "confirmed",
      totalPrice: 1500,
    },
  ]);
  const [editMode, setEditMode] = useState(false);
  const [userInfo, setUserInfo] = useState({
    name: "John Doe",
    email: "john@example.com",
    phone: "+91 98765 43210",
    address: "123 Main Street, Delhi",
  });

  const toggleFavorite = (providerId: string) => {
    setFavorites((prev) => prev.filter((fav) => fav.providerId !== providerId));
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-700";
      case "confirmed":
        return "bg-blue-100 text-blue-700";
      case "pending":
        return "bg-yellow-100 text-yellow-700";
      case "cancelled":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return "✓";
      case "confirmed":
        return "✓✓";
      case "pending":
        return "⏳";
      case "cancelled":
        return "✕";
      default:
        return "?";
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Profile Header */}
        <div className="bg-gradient-to-r from-primary to-secondary rounded-xl p-8 text-white mb-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div className="flex gap-4">
              <div className="w-16 h-16 bg-white/20 rounded-lg flex items-center justify-center text-3xl">
                👤
              </div>
              <div>
                <h1 className="text-3xl font-bold">{userInfo.name}</h1>
                <p className="text-white/80">{userInfo.email}</p>
              </div>
            </div>
            <button
              onClick={() => setEditMode(!editMode)}
              className="flex items-center gap-2 px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg transition-colors"
            >
              <Edit className="w-4 h-4" />
              {editMode ? "Save" : "Edit Profile"}
            </button>
          </div>
        </div>

        {/* Edit Profile Mode */}
        {editMode && (
          <div className="bg-white border border-border rounded-xl p-6 mb-8 space-y-4">
            <h2 className="text-xl font-bold text-foreground mb-4">
              Edit Your Profile
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              <input
                type="text"
                value={userInfo.name}
                onChange={(e) =>
                  setUserInfo({ ...userInfo, name: e.target.value })
                }
                className="px-4 py-2 border border-border rounded-lg focus:outline-none focus:border-primary text-foreground"
                placeholder="Full Name"
              />
              <input
                type="email"
                value={userInfo.email}
                onChange={(e) =>
                  setUserInfo({ ...userInfo, email: e.target.value })
                }
                className="px-4 py-2 border border-border rounded-lg focus:outline-none focus:border-primary text-foreground"
                placeholder="Email"
              />
              <input
                type="tel"
                value={userInfo.phone}
                onChange={(e) =>
                  setUserInfo({ ...userInfo, phone: e.target.value })
                }
                className="px-4 py-2 border border-border rounded-lg focus:outline-none focus:border-primary text-foreground"
                placeholder="Phone"
              />
              <input
                type="text"
                value={userInfo.address}
                onChange={(e) =>
                  setUserInfo({ ...userInfo, address: e.target.value })
                }
                className="px-4 py-2 border border-border rounded-lg focus:outline-none focus:border-primary text-foreground"
                placeholder="Address"
              />
            </div>
            <button
              onClick={() => setEditMode(false)}
              className="w-full bg-primary text-white py-2 rounded-lg font-semibold hover:bg-primary/90 transition-colors"
            >
              Save Changes
            </button>
          </div>
        )}

        {/* Tabs */}
        <div className="flex gap-4 border-b border-border mb-8">
          {[
            { id: "bookings", label: "My Bookings" },
            { id: "favorites", label: "Saved Providers" },
            { id: "settings", label: "Settings" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-6 py-4 font-semibold border-b-2 transition-colors ${
                activeTab === tab.id
                  ? "border-primary text-primary"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* My Bookings Tab */}
        {activeTab === "bookings" && (
          <div className="space-y-4">
            {bookings.length === 0 ? (
              <div className="text-center py-12">
                <Clock className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
                <p className="text-muted-foreground mb-4">
                  No bookings yet. Start by finding a service!
                </p>
                <Link
                  to="/map"
                  className="inline-block px-6 py-2 bg-primary text-white rounded-lg font-semibold hover:bg-primary/90"
                >
                  Browse Services
                </Link>
              </div>
            ) : (
              bookings.map((booking) => (
                <div
                  key={booking.id}
                  className="bg-white border border-border rounded-xl p-6 hover:shadow-lg transition-shadow"
                >
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-bold text-foreground">
                          {booking.providerName}
                        </h3>
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(
                            booking.status,
                          )}`}
                        >
                          {getStatusIcon(booking.status)} {booking.status}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">
                        {booking.service}
                      </p>
                      <div className="grid md:grid-cols-3 gap-4 text-sm">
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Clock className="w-4 h-4" />
                          {new Date(booking.date).toLocaleDateString()} at{" "}
                          {booking.time}
                        </div>
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <span className="font-semibold text-primary">
                            ₹{booking.totalPrice}
                          </span>
                        </div>
                      </div>
                    </div>

                    {booking.status === "completed" && (
                      <div className="flex gap-2">
                        <button className="px-4 py-2 border border-primary text-primary rounded-lg text-sm font-semibold hover:bg-primary/5 transition-colors">
                          Leave Review
                        </button>
                        <button className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-semibold hover:bg-primary/90 transition-colors">
                          Rebook
                        </button>
                      </div>
                    )}

                    {booking.status === "confirmed" && (
                      <button className="px-4 py-2 border border-primary text-primary rounded-lg text-sm font-semibold hover:bg-primary/5 transition-colors">
                        Chat with Provider
                      </button>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* Saved Providers Tab */}
        {activeTab === "favorites" && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {favorites.length === 0 ? (
              <div className="col-span-full text-center py-12">
                <Heart className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
                <p className="text-muted-foreground mb-4">
                  No saved providers yet
                </p>
                <Link
                  to="/map"
                  className="inline-block px-6 py-2 bg-primary text-white rounded-lg font-semibold hover:bg-primary/90"
                >
                  Find Providers
                </Link>
              </div>
            ) : (
              favorites.map((fav) => {
                const provider = PROVIDERS.find((p) => p.id === fav.providerId);
                if (!provider) return null;

                return (
                  <div
                    key={fav.providerId}
                    className="bg-white border border-border rounded-xl overflow-hidden hover:shadow-lg transition-shadow group"
                  >
                    <div className="bg-primary/10 h-20 flex items-center justify-center text-3xl relative">
                      {provider.image}
                      <button
                        onClick={() => toggleFavorite(fav.providerId)}
                        className="absolute top-2 right-2 p-2 bg-white rounded-lg hover:bg-red-50 transition-colors"
                      >
                        <Heart className="w-5 h-5 text-red-500 fill-red-500" />
                      </button>
                    </div>

                    <div className="p-4">
                      <h3 className="font-bold text-foreground text-sm mb-1">
                        {provider.name}
                      </h3>
                      <p className="text-xs text-muted-foreground mb-3">
                        {provider.service}
                      </p>

                      <div className="flex items-center gap-1 mb-3">
                        <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                        <span className="text-xs font-semibold text-foreground">
                          {provider.rating}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          ({provider.reviews})
                        </span>
                      </div>

                      <p className="text-sm font-semibold text-primary mb-3">
                        {provider.price}
                      </p>

                      <div className="space-y-2">
                        <Link
                          to={`/provider/${provider.id}`}
                          className="block w-full text-center px-3 py-2 border border-primary text-primary text-xs rounded-lg font-semibold hover:bg-primary/5 transition-colors"
                        >
                          View Profile
                        </Link>
                        <Link
                          to={`/booking/${provider.id}`}
                          className="block w-full text-center px-3 py-2 bg-primary text-white text-xs rounded-lg font-semibold hover:bg-primary/90 transition-colors"
                        >
                          Book Now
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}

        {/* Settings Tab */}
        {activeTab === "settings" && (
          <div className="space-y-4 max-w-2xl">
            <div className="bg-white border border-border rounded-xl p-6">
              <h3 className="font-bold text-foreground mb-4">
                Account Information
              </h3>
              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-3 text-muted-foreground">
                  <User className="w-5 h-5" />
                  <span>{userInfo.name}</span>
                </div>
                <div className="flex items-center gap-3 text-muted-foreground">
                  <Mail className="w-5 h-5" />
                  <span>{userInfo.email}</span>
                </div>
                <div className="flex items-center gap-3 text-muted-foreground">
                  <Phone className="w-5 h-5" />
                  <span>{userInfo.phone}</span>
                </div>
                <div className="flex items-center gap-3 text-muted-foreground">
                  <MapPin className="w-5 h-5" />
                  <span>{userInfo.address}</span>
                </div>
              </div>
            </div>

            <div className="bg-white border border-border rounded-xl p-6">
              <h3 className="font-bold text-foreground mb-4">
                Privacy & Security
              </h3>
              <div className="space-y-3">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    defaultChecked
                    className="w-4 h-4 rounded border-border"
                  />
                  <span className="text-sm text-foreground">
                    Receive booking updates via email
                  </span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    defaultChecked
                    className="w-4 h-4 rounded border-border"
                  />
                  <span className="text-sm text-foreground">
                    Receive booking updates via SMS
                  </span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    className="w-4 h-4 rounded border-border"
                  />
                  <span className="text-sm text-foreground">
                    Allow providers to contact me
                  </span>
                </label>
              </div>
            </div>

            <button className="w-full flex items-center justify-center gap-2 px-6 py-3 border border-red-500 text-red-500 rounded-lg font-semibold hover:bg-red-50 transition-colors">
              <LogOut className="w-5 h-5" />
              Sign Out
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
