import Header from "../components/Header";
import {
  CheckCircle,
  Clock,
  MapPin,
  MessageSquare,
  Download,
} from "lucide-react";
import { Link, useParams } from "react-router-dom";

export default function BookingConfirmed() {
  const { bookingId } = useParams();

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-8">
          <CheckCircle className="w-20 h-20 text-green-500 mx-auto mb-4" />
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Booking Confirmed!
          </h1>
          <p className="text-muted-foreground">
            Your service has been successfully booked
          </p>
        </div>

        {/* Booking Details */}
        <div className="bg-white border border-border rounded-xl p-8 mb-6 space-y-6">
          {/* Booking ID */}
          <div className="text-center pb-6 border-b border-border">
            <p className="text-sm text-muted-foreground mb-2">Booking ID</p>
            <p className="text-2xl font-bold text-foreground font-mono">
              {bookingId}
            </p>
          </div>

          {/* Service Details */}
          <div className="space-y-4">
            <h2 className="font-bold text-foreground text-lg">
              Service Details
            </h2>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-2xl flex-shrink-0">
                  👨‍🔧
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">
                    Service Provider
                  </p>
                  <p className="font-semibold text-foreground">Raj Kumar</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">
                    Scheduled Date & Time
                  </p>
                  <p className="font-semibold text-foreground">
                    Today, 10:00 AM - 12:00 PM
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">
                    Service Location
                  </p>
                  <p className="font-semibold text-foreground">Your Address</p>
                </div>
              </div>

              <div>
                <p className="text-sm text-muted-foreground mb-1">
                  Total Amount
                </p>
                <p className="text-2xl font-bold text-primary">₹1,300</p>
              </div>
            </div>
          </div>

          {/* Status Timeline */}
          <div className="border-t border-border pt-6">
            <h2 className="font-bold text-foreground text-lg mb-4">
              Status Timeline
            </h2>
            <div className="space-y-4">
              {[
                {
                  title: "Booking Confirmed",
                  desc: "Your booking has been confirmed",
                  status: "completed",
                },
                {
                  title: "Provider Accepted",
                  desc: "Waiting for provider confirmation",
                  status: "pending",
                },
                {
                  title: "Service in Progress",
                  desc: "Provider will arrive soon",
                  status: "pending",
                },
                {
                  title: "Completed",
                  desc: "Rate and review the service",
                  status: "pending",
                },
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="relative">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-white ${
                        item.status === "completed"
                          ? "bg-green-500"
                          : "bg-muted"
                      }`}
                    >
                      {item.status === "completed" ? "✓" : i + 1}
                    </div>
                    {i < 3 && (
                      <div
                        className={`absolute left-5 top-10 w-0.5 h-8 ${
                          item.status === "completed"
                            ? "bg-green-500"
                            : "bg-muted"
                        }`}
                      ></div>
                    )}
                  </div>
                  <div>
                    <p className="font-semibold text-foreground text-sm">
                      {item.title}
                    </p>
                    <p className="text-xs text-muted-foreground">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="grid md:grid-cols-3 gap-4">
          <button className="flex items-center justify-center gap-2 px-6 py-3 border border-border rounded-lg font-semibold hover:bg-muted transition-colors text-foreground">
            <Download className="w-5 h-5" />
            Download Receipt
          </button>
          <button className="flex items-center justify-center gap-2 px-6 py-3 border border-primary text-primary rounded-lg font-semibold hover:bg-primary/5 transition-colors">
            <MessageSquare className="w-5 h-5" />
            Chat with Provider
          </button>
          <Link
            to="/profile"
            className="flex items-center justify-center gap-2 px-6 py-3 bg-primary text-white rounded-lg font-semibold hover:bg-primary/90 transition-colors"
          >
            View My Bookings
          </Link>
        </div>

        {/* Next Steps */}
        <div className="mt-8 bg-muted/30 rounded-xl p-6">
          <h3 className="font-bold text-foreground mb-4">What's Next?</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="flex gap-2">
              <span className="text-primary font-bold">1.</span>
              <span>You'll receive an SMS and email confirmation shortly</span>
            </li>
            <li className="flex gap-2">
              <span className="text-primary font-bold">2.</span>
              <span>
                The service provider will contact you to confirm details
              </span>
            </li>
            <li className="flex gap-2">
              <span className="text-primary font-bold">3.</span>
              <span>Complete the service and rate your experience</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
