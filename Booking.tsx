import Header from "../components/Header";
import {
  ArrowLeft,
  Calendar,
  Clock,
  MapPin,
  User,
  Phone,
  Mail,
} from "lucide-react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { useState, useMemo } from "react";
import { PROVIDERS } from "../lib/mockData";

export default function Booking() {
  const { providerId } = useParams();
  const navigate = useNavigate();
  const [step, setStep] = useState<"details" | "schedule" | "confirm">(
    "details",
  );
  const [hours, setHours] = useState("1");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("10:00");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");

  const provider = PROVIDERS.find((p) => p.id === providerId);

  const totalPrice = useMemo(() => {
    const hourCount = parseInt(hours) || 1;
    return provider ? provider.pricePerHour * hourCount : 0;
  }, [hours, provider]);

  const availableDates = useMemo(() => {
    const dates = [];
    const today = new Date();
    for (let i = 0; i < 30; i++) {
      const date = new Date(today);
      date.setDate(date.getDate() + i);
      dates.push(date);
    }
    return dates;
  }, []);

  const availableTimes = [
    "08:00",
    "09:00",
    "10:00",
    "11:00",
    "12:00",
    "14:00",
    "15:00",
    "16:00",
    "17:00",
    "18:00",
  ];

  const handleBooking = () => {
    if (!selectedDate || !selectedTime || !fullName || !phone || !email) {
      alert("Please fill in all required fields");
      return;
    }
    setStep("confirm");
  };

  const confirmBooking = () => {
    const bookingId = `BK${Date.now()}`;
    navigate(`/booking-confirmed/${bookingId}`);
  };

  if (!provider) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <div className="max-w-2xl mx-auto px-4 py-12">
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
        <Link
          to="/map"
          className="inline-flex items-center gap-2 text-primary hover:text-primary/80 mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Search
        </Link>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Left - Booking Form */}
          <div className="md:col-span-2">
            {/* Progress Steps */}
            <div className="flex gap-4 mb-8">
              <div
                className={`flex-1 pb-4 border-b-2 ${
                  step === "details" ? "border-primary" : "border-border"
                }`}
              >
                <p
                  className={`text-sm font-semibold ${
                    step === "details"
                      ? "text-primary"
                      : "text-muted-foreground"
                  }`}
                >
                  Your Details
                </p>
              </div>
              <div
                className={`flex-1 pb-4 border-b-2 ${
                  step === "schedule" ? "border-primary" : "border-border"
                }`}
              >
                <p
                  className={`text-sm font-semibold ${
                    step === "schedule"
                      ? "text-primary"
                      : "text-muted-foreground"
                  }`}
                >
                  Schedule Service
                </p>
              </div>
              <div
                className={`flex-1 pb-4 border-b-2 ${
                  step === "confirm" ? "border-primary" : "border-border"
                }`}
              >
                <p
                  className={`text-sm font-semibold ${
                    step === "confirm"
                      ? "text-primary"
                      : "text-muted-foreground"
                  }`}
                >
                  Confirm
                </p>
              </div>
            </div>

            {/* Step 1: Your Details */}
            {step === "details" && (
              <div className="bg-white border border-border rounded-xl p-6 space-y-6">
                <h2 className="text-2xl font-bold text-foreground">
                  Your Details
                </h2>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:border-primary text-foreground placeholder-muted-foreground"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 XXXXX XXXXX"
                      className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:border-primary text-foreground placeholder-muted-foreground"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="your@email.com"
                      className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:border-primary text-foreground placeholder-muted-foreground"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    Additional Notes
                  </label>
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Tell the service provider more about your requirement..."
                    rows={4}
                    className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:border-primary text-foreground placeholder-muted-foreground resize-none"
                  />
                </div>

                <button
                  onClick={() => setStep("schedule")}
                  className="w-full bg-primary text-white py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors"
                >
                  Continue
                </button>
              </div>
            )}

            {/* Step 2: Schedule Service */}
            {step === "schedule" && (
              <div className="bg-white border border-border rounded-xl p-6 space-y-6">
                <h2 className="text-2xl font-bold text-foreground">
                  Schedule Service
                </h2>

                {/* Duration */}
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-3">
                    Service Duration *
                  </label>
                  <div className="flex gap-2">
                    {["1", "2", "3", "4", "5"].map((h) => (
                      <button
                        key={h}
                        onClick={() => setHours(h)}
                        className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                          hours === h
                            ? "bg-primary text-white"
                            : "border border-border hover:border-primary"
                        }`}
                      >
                        {h} hr{parseInt(h) > 1 ? "s" : ""}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Date */}
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-3">
                    Preferred Date *
                  </label>
                  <div className="grid grid-cols-7 gap-2 mb-4 max-h-40 overflow-y-auto">
                    {availableDates.map((date, i) => {
                      const dateStr = date.toISOString().split("T")[0];
                      const isSelected = selectedDate === dateStr;
                      const isToday = i === 0;
                      const isTomorrow = i === 1;

                      let label = date.toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                      });
                      if (isToday) label = "Today";
                      if (isTomorrow) label = "Tomorrow";

                      return (
                        <button
                          key={dateStr}
                          onClick={() => setSelectedDate(dateStr)}
                          className={`p-2 rounded-lg text-sm font-medium transition-colors ${
                            isSelected
                              ? "bg-primary text-white"
                              : "border border-border hover:border-primary"
                          }`}
                        >
                          <div className="text-xs">{label}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Time */}
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-3">
                    Preferred Time *
                  </label>
                  <div className="grid grid-cols-5 gap-2">
                    {availableTimes.map((time) => (
                      <button
                        key={time}
                        onClick={() => setSelectedTime(time)}
                        className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                          selectedTime === time
                            ? "bg-primary text-white"
                            : "border border-border hover:border-primary"
                        }`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => setStep("details")}
                    className="flex-1 px-4 py-3 border border-primary text-primary rounded-lg font-semibold hover:bg-primary/5 transition-colors"
                  >
                    Back
                  </button>
                  <button
                    onClick={handleBooking}
                    className="flex-1 px-4 py-3 bg-primary text-white rounded-lg font-semibold hover:bg-primary/90 transition-colors"
                  >
                    Review Booking
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Confirm */}
            {step === "confirm" && (
              <div className="bg-white border border-border rounded-xl p-6 space-y-6">
                <h2 className="text-2xl font-bold text-foreground">
                  Confirm Your Booking
                </h2>

                <div className="space-y-4">
                  <div className="border-b border-border pb-4">
                    <h3 className="font-semibold text-foreground mb-3">
                      Service Details
                    </h3>
                    <div className="space-y-2 text-sm">
                      <p className="flex items-center gap-2 text-muted-foreground">
                        <User className="w-4 h-4" />
                        Service: {provider.service}
                      </p>
                      <p className="flex items-center gap-2 text-muted-foreground">
                        <Calendar className="w-4 h-4" />
                        Date: {new Date(selectedDate).toLocaleDateString()}
                      </p>
                      <p className="flex items-center gap-2 text-muted-foreground">
                        <Clock className="w-4 h-4" />
                        Time: {selectedTime} ({hours} hour
                        {parseInt(hours) > 1 ? "s" : ""})
                      </p>
                    </div>
                  </div>

                  <div className="border-b border-border pb-4">
                    <h3 className="font-semibold text-foreground mb-3">
                      Your Details
                    </h3>
                    <div className="space-y-2 text-sm">
                      <p className="flex items-center gap-2 text-muted-foreground">
                        <User className="w-4 h-4" />
                        {fullName}
                      </p>
                      <p className="flex items-center gap-2 text-muted-foreground">
                        <Phone className="w-4 h-4" />
                        {phone}
                      </p>
                      <p className="flex items-center gap-2 text-muted-foreground">
                        <Mail className="w-4 h-4" />
                        {email}
                      </p>
                    </div>
                  </div>

                  {notes && (
                    <div className="border-b border-border pb-4">
                      <h3 className="font-semibold text-foreground mb-2">
                        Notes
                      </h3>
                      <p className="text-sm text-muted-foreground">{notes}</p>
                    </div>
                  )}
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => setStep("schedule")}
                    className="flex-1 px-4 py-3 border border-primary text-primary rounded-lg font-semibold hover:bg-primary/5 transition-colors"
                  >
                    Back
                  </button>
                  <button
                    onClick={confirmBooking}
                    className="flex-1 px-4 py-3 bg-primary text-white rounded-lg font-semibold hover:bg-primary/90 transition-colors"
                  >
                    Confirm Booking
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right - Provider Info & Price Summary */}
          <div>
            <div className="bg-white border border-border rounded-xl p-6 sticky top-20 space-y-4">
              <div className="flex gap-3 pb-4 border-b border-border">
                <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center text-3xl flex-shrink-0">
                  {provider.image}
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-foreground text-sm">
                    {provider.name}
                  </h3>
                  <p className="text-xs text-primary font-semibold">
                    {provider.service}
                  </p>
                </div>
              </div>

              {/* Price Breakdown */}
              <div className="space-y-2 text-sm">
                <p className="text-muted-foreground">Service Duration</p>
                <p className="font-semibold text-foreground text-lg">
                  {hours} hour{parseInt(hours) > 1 ? "s" : ""}
                </p>
              </div>

              <div className="space-y-2 text-sm border-t border-border pt-4">
                <div className="flex justify-between text-muted-foreground">
                  <span>Rate:</span>
                  <span>₹{provider.pricePerHour}/hour</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Duration:</span>
                  <span>
                    {parseInt(hours)} hour{parseInt(hours) > 1 ? "s" : ""}
                  </span>
                </div>
                <div className="flex justify-between font-bold text-foreground pt-2 border-t border-border">
                  <span>Total:</span>
                  <span className="text-lg text-primary">₹{totalPrice}</span>
                </div>
              </div>

              <div className="bg-muted/30 rounded-lg p-3 text-xs text-muted-foreground">
                <p className="font-semibold text-foreground mb-1">
                  Payment Details
                </p>
                <ul className="space-y-1">
                  <li>✓ 50% advance payment</li>
                  <li>✓ Secure payment gateway</li>
                  <li>✓ Money-back guarantee</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
