import Header from "../components/Header";
import { MapPin, Search, Filter, X, Star } from "lucide-react";
import { useState, useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { PROVIDERS, CATEGORIES, Provider } from "../lib/mockData";

export default function MapView() {
  const [searchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(
    searchParams.get("category") || null,
  );
  const [selectedProvider, setSelectedProvider] = useState<string | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [priceRange, setPriceRange] = useState({ min: 0, max: 1000 });
  const [minRating, setMinRating] = useState(0);

  const filteredProviders = useMemo(() => {
    return PROVIDERS.filter((provider) => {
      const matchesSearch =
        provider.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        provider.service.toLowerCase().includes(searchQuery.toLowerCase()) ||
        provider.category.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCategory =
        !selectedCategory ||
        provider.category.toLowerCase() === selectedCategory.toLowerCase();

      const matchesPrice =
        provider.pricePerHour >= priceRange.min &&
        provider.pricePerHour <= priceRange.max;
      const matchesRating = provider.rating >= minRating;

      return matchesSearch && matchesCategory && matchesPrice && matchesRating;
    });
  }, [searchQuery, selectedCategory, priceRange, minRating]);

  const selectedProviderData = filteredProviders.find(
    (p) => p.id === selectedProvider,
  );

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <div className="flex h-[calc(100vh-64px)] gap-0">
        {/* Left Sidebar - Filters & Search */}
        <div className="w-full sm:w-96 bg-white border-r border-border flex flex-col overflow-hidden">
          {/* Search */}
          <div className="p-4 border-b border-border flex-shrink-0">
            <div className="relative mb-4">
              <Search className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search providers..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-border rounded-lg focus:outline-none focus:border-primary text-foreground"
              />
            </div>

            <button
              onClick={() => setShowFilters(!showFilters)}
              className="w-full flex items-center justify-center gap-2 px-4 py-2 border border-border rounded-lg hover:bg-muted transition-colors text-foreground font-medium"
            >
              <Filter className="w-4 h-4" />
              Filters
            </button>
          </div>

          {/* Filter Section */}
          {showFilters && (
            <div className="p-4 border-b border-border bg-muted/30 flex-shrink-0">
              <div className="space-y-4">
                {/* Category Filter */}
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    Category
                  </label>
                  <div className="grid grid-cols-2 gap-2 max-h-40 overflow-y-auto">
                    <button
                      onClick={() => setSelectedCategory(null)}
                      className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                        !selectedCategory
                          ? "bg-primary text-white"
                          : "border border-border hover:bg-muted"
                      }`}
                    >
                      All
                    </button>
                    {CATEGORIES.map((cat) => (
                      <button
                        key={cat.id}
                        onClick={() => setSelectedCategory(cat.name)}
                        className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                          selectedCategory === cat.name
                            ? "bg-primary text-white"
                            : "border border-border hover:bg-muted"
                        }`}
                      >
                        {cat.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Price Range */}
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    Price Range: ₹{priceRange.min} - ₹{priceRange.max}/hour
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="1000"
                    value={priceRange.max}
                    onChange={(e) =>
                      setPriceRange({
                        ...priceRange,
                        max: parseInt(e.target.value),
                      })
                    }
                    className="w-full"
                  />
                </div>

                {/* Rating Filter */}
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    Minimum Rating: {minRating.toFixed(1)}
                  </label>
                  <div className="flex gap-1">
                    {[0, 3, 3.5, 4, 4.5].map((rating) => (
                      <button
                        key={rating}
                        onClick={() => setMinRating(rating)}
                        className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                          minRating === rating
                            ? "bg-primary text-white"
                            : "border border-border hover:bg-muted"
                        }`}
                      >
                        {rating > 0 ? `${rating}+` : "All"}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Results Count */}
          <div className="px-4 py-3 bg-muted/30 text-sm text-muted-foreground flex-shrink-0 border-b border-border">
            {filteredProviders.length} provider
            {filteredProviders.length !== 1 ? "s" : ""} found
          </div>

          {/* Providers List */}
          <div className="flex-1 overflow-y-auto">
            <div className="p-4 space-y-3">
              {filteredProviders.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <MapPin className="w-12 h-12 mx-auto opacity-20 mb-2" />
                  <p>No providers found</p>
                </div>
              ) : (
                filteredProviders.map((provider) => (
                  <button
                    key={provider.id}
                    onClick={() => setSelectedProvider(provider.id)}
                    className={`w-full p-4 text-left border rounded-lg hover:border-primary hover:shadow-md transition-all ${
                      selectedProvider === provider.id
                        ? "border-primary bg-primary/5 shadow-md"
                        : "border-border"
                    }`}
                  >
                    <div className="flex gap-3">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-2xl flex-shrink-0">
                        {provider.image}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-foreground text-sm">
                          {provider.name}
                        </h3>
                        <p className="text-xs text-muted-foreground truncate">
                          {provider.service}
                        </p>
                        <div className="flex items-center gap-1 mt-1">
                          <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                          <span className="text-xs font-semibold text-foreground">
                            {provider.rating}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            ({provider.reviews})
                          </span>
                          <span className="text-xs text-primary font-semibold ml-auto">
                            {provider.distance} km
                          </span>
                        </div>
                      </div>
                    </div>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Right Side - Map & Selected Provider */}
        <div className="hidden sm:flex flex-1 flex-col bg-muted relative">
          {/* Map Area */}
          <SimpleMap
            providers={filteredProviders}
            selectedProviderId={selectedProvider}
            onSelectProvider={setSelectedProvider}
          />

          {/* Provider Details Panel */}
          {selectedProviderData && (
            <ProviderDetailsPanel
              provider={selectedProviderData}
              onClose={() => setSelectedProvider(null)}
            />
          )}
        </div>
      </div>
    </div>
  );
}

function SimpleMap({
  providers,
  selectedProviderId,
  onSelectProvider,
}: {
  providers: Provider[];
  selectedProviderId: string | null;
  onSelectProvider: (id: string) => void;
}) {
  const mapWidth = 400;
  const mapHeight = 400;

  const minLat = Math.min(...providers.map((p) => p.latitude));
  const maxLat = Math.max(...providers.map((p) => p.latitude));
  const minLon = Math.min(...providers.map((p) => p.longitude));
  const maxLon = Math.max(...providers.map((p) => p.longitude));

  const latRange = maxLat - minLat || 0.01;
  const lonRange = maxLon - minLon || 0.01;

  const getPixelPosition = (lat: number, lon: number) => {
    const x = ((lon - minLon) / lonRange) * mapWidth;
    const y = ((maxLat - lat) / latRange) * mapHeight;
    return { x, y };
  };

  return (
    <div className="flex-1 p-4 relative overflow-hidden">
      <div className="absolute inset-4 bg-white rounded-lg border border-border overflow-hidden flex flex-col">
        <div className="p-3 border-b border-border">
          <h3 className="font-semibold text-foreground text-sm flex items-center gap-2">
            <MapPin className="w-4 h-4 text-primary" />
            Provider Locations
          </h3>
        </div>

        <div className="flex-1 relative overflow-hidden">
          <svg
            viewBox={`0 0 ${mapWidth} ${mapHeight}`}
            className="w-full h-full"
          >
            {/* Background Grid */}
            <rect width={mapWidth} height={mapHeight} fill="#f8f9fa" />
            {[...Array(5)].map((_, i) => (
              <g key={i}>
                <line
                  x1={0}
                  y1={(mapHeight / 4) * (i + 1)}
                  x2={mapWidth}
                  y2={(mapHeight / 4) * (i + 1)}
                  stroke="#e5e7eb"
                  strokeWidth="1"
                />
                <line
                  x1={(mapWidth / 4) * (i + 1)}
                  y1={0}
                  x2={(mapWidth / 4) * (i + 1)}
                  y2={mapHeight}
                  stroke="#e5e7eb"
                  strokeWidth="1"
                />
              </g>
            ))}

            {/* Provider Markers */}
            {providers.map((provider) => {
              const pos = getPixelPosition(
                provider.latitude,
                provider.longitude,
              );
              const isSelected = selectedProviderId === provider.id;

              return (
                <g key={provider.id}>
                  <circle
                    cx={pos.x}
                    cy={pos.y}
                    r={isSelected ? 16 : 12}
                    fill={isSelected ? "#2563eb" : "#0ea5e9"}
                    opacity={isSelected ? 1 : 0.7}
                    className="cursor-pointer hover:opacity-100 transition-all"
                    onClick={() => onSelectProvider(provider.id)}
                  />
                  <text
                    x={pos.x}
                    y={pos.y + 1}
                    textAnchor="middle"
                    dominantBaseline="central"
                    fontSize="12"
                    fill="white"
                    fontWeight="bold"
                    className="pointer-events-none"
                  >
                    {provider.image.charCodeAt(0) % 10}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <div className="p-3 bg-muted/30 text-xs text-muted-foreground text-center border-t border-border">
          Click on markers to view provider details
        </div>
      </div>
    </div>
  );
}

function ProviderDetailsPanel({
  provider,
  onClose,
}: {
  provider: Provider;
  onClose: () => void;
}) {
  return (
    <div className="absolute bottom-0 right-0 left-0 bg-white border-t border-border rounded-t-2xl max-h-64 overflow-y-auto shadow-lg">
      <div className="p-4 sticky top-0 bg-white border-b border-border flex justify-between items-start">
        <div className="flex-1">
          <h3 className="text-lg font-bold text-foreground">{provider.name}</h3>
          <p className="text-sm text-primary font-semibold">
            {provider.service}
          </p>
        </div>
        <button
          onClick={onClose}
          className="p-1 hover:bg-muted rounded-lg transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="p-4 space-y-4">
        <div className="grid grid-cols-3 gap-3">
          <div className="text-center">
            <div className="flex items-center justify-center gap-1">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              <span className="font-bold text-foreground">
                {provider.rating}
              </span>
            </div>
            <p className="text-xs text-muted-foreground">
              ({provider.reviews})
            </p>
          </div>
          <div className="text-center">
            <p className="font-bold text-foreground text-primary">
              {provider.price}
            </p>
            <p className="text-xs text-muted-foreground">Price</p>
          </div>
          <div className="text-center">
            <p className="font-bold text-foreground">{provider.distance} km</p>
            <p className="text-xs text-muted-foreground">Distance</p>
          </div>
        </div>

        <p className="text-sm text-muted-foreground">{provider.description}</p>

        <div className="flex gap-2">
          <Link
            to={`/provider/${provider.id}`}
            className="flex-1 px-4 py-2 bg-primary text-white rounded-lg font-semibold hover:bg-primary/90 transition-colors text-center text-sm"
          >
            View Profile
          </Link>
          <Link
            to={`/booking/${provider.id}`}
            className="flex-1 px-4 py-2 border border-primary text-primary rounded-lg font-semibold hover:bg-primary/5 transition-colors text-center text-sm"
          >
            Book Now
          </Link>
        </div>
      </div>
    </div>
  );
}
