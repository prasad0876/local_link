import Header from "../components/Header";
import { ArrowLeft } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

interface PlaceholderProps {
  title: string;
  description?: string;
}

export default function Placeholder({ title, description }: PlaceholderProps) {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-primary hover:text-primary/80 mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back Home
        </Link>

        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            {title}
          </h1>
          {description && (
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              {description}
            </p>
          )}

          <div className="bg-gradient-to-br from-primary/5 to-secondary/5 rounded-2xl p-12 md:p-16 border border-border">
            <div className="space-y-4">
              <div className="text-6xl">🚀</div>
              <h2 className="text-2xl font-bold text-foreground">
                Coming Soon!
              </h2>
              <p className="text-muted-foreground">
                This feature is currently being built. Check back soon for
                updates!
              </p>
              <div className="pt-4">
                <p className="text-sm text-muted-foreground">
                  Page:{" "}
                  <span className="font-mono text-foreground">
                    {location.pathname}
                  </span>
                </p>
              </div>
            </div>
          </div>

          <div className="mt-12">
            <p className="text-muted-foreground mb-6">
              In the meantime, you can:
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/"
                className="px-6 py-3 bg-primary text-white rounded-lg font-semibold hover:bg-primary/90 transition-colors"
              >
                Go to Home
              </Link>
              <Link
                to="/map"
                className="px-6 py-3 border border-primary text-primary rounded-lg font-semibold hover:bg-primary/5 transition-colors"
              >
                Find Services
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
