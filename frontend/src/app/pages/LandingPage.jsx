import { useState, useEffect } from "react";
import {
  Search,
  Users,
  MapPin,
  Menu,
  Utensils,
  Dumbbell,
  Globe,
  Palette,
} from "lucide-react";
import logo from "../../assets/logo.png";
import { ActivityCard } from "../components/ActivityCard";
import { ActivityDetailModal } from "../components/ActivityDetailModal";
import axios from "axios";

export function LandingPage() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [selectedActivity, setSelectedActivity] = useState(null);
  const [featuredActivities, setFeaturedActivities] = useState([]);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    axios.get("http://localhost:5001/api/activities").then((res) => {
      setFeaturedActivities(res.data);
    });
  }, []);

  const displayedActivities = showAll
    ? featuredActivities
    : featuredActivities.slice(0, 3);
  const categories = [
    {
      icon: Users,
      label: "Study Together",
      color: "bg-blue-100 text-blue-600",
    },
    {
      icon: Utensils,
      label: "Eat Together",
      color: "bg-orange-100 text-orange-600",
    },
    { icon: Dumbbell, label: "Exercise", color: "bg-green-100 text-green-600" },
    {
      icon: Globe,
      label: "Language Exchange",
      color: "bg-purple-100 text-purple-600",
    },
    { icon: MapPin, label: "Travel", color: "bg-pink-100 text-pink-600" },
    { icon: Palette, label: "Hobbies", color: "bg-yellow-100 text-yellow-600" },
  ];

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-50 bg-card/80 backdrop-blur-xl border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <a href="#" className="flex items-center gap-2">
              <img
                src={logo}
                alt="Connect logo"
                className="h-8 w-auto object-contain"
              />
            </a>

            <nav className="hidden lg:flex items-center gap-6">
              <a
                href="#"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                Explore
              </a>
              <a
                href="#"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                Activities
              </a>
              <a
                href="#"
                className="px-4 py-2 text-muted-foreground hover:text-foreground transition-colors"
              >
                Login
              </a>
              <a
                href="#"
                className="px-6 py-2 bg-primary text-primary-foreground rounded-xl font-semibold shadow-md hover:shadow-lg transition-all hover:opacity-90"
              >
                Sign Up
              </a>
            </nav>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden w-10 h-10 flex items-center justify-center text-foreground"
            >
              <Menu size={24} />
            </button>
          </div>

          {isMobileMenuOpen && (
            <div className="lg:hidden py-4 space-y-3 border-t border-border">
              <a
                href="#categories"
                className="block px-4 py-2 text-muted-foreground hover:text-foreground transition-colors"
              >
                Explore
              </a>
              <a
                href="#activities"
                className="block px-4 py-2 text-muted-foreground hover:text-foreground transition-colors"
              >
                Activities
              </a>
              <a
                href="#"
                className="block px-4 py-2 text-muted-foreground hover:text-foreground transition-colors"
              >
                Login
              </a>
              <a
                href="#"
                className="block mx-4 px-6 py-2 bg-primary text-primary-foreground rounded-xl font-semibold text-center"
              >
                Sign Up
              </a>
            </div>
          )}
        </div>
      </header>

      <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-accent/20 to-secondary/30">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNGRjZCNkIiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDE4YzAgMy4zMTQtMi42ODYgNi02IDZzLTYtMi42ODYtNi02IDIuNjg2LTYgNi02IDYgMi42ODYgNiA2Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-40"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="text-center">
            <h1 className="text-4xl lg:text-6xl font-bold text-foreground mb-4">
              Connect with Students
              <br />
              <span className="text-primary">Across Korea</span>
            </h1>
            <p className="text-lg lg:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join international students for studying, eating, exercising,
              language exchange, and social activities
            </p>
            <div className="max-w-2xl mx-auto mb-8">
              <div className="relative">
                <Search
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground"
                  size={20}
                />
                <input
                  type="text"
                  placeholder="Search for activities, events, or interests..."
                  className="w-full pl-12 pr-4 py-4 rounded-2xl bg-card border border-border shadow-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
              </div>
            </div>

            <div
              id="join"
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <a
                href="#activities"
                className="px-8 py-4 bg-primary text-primary-foreground rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-all hover:scale-105"
              >
                Join Now
              </a>
              <a
                href="#categories"
                className="px-8 py-4 bg-card text-foreground border-2 border-primary rounded-2xl font-semibold shadow-md hover:shadow-lg transition-all hover:scale-105"
              >
                Explore Activities
              </a>
            </div>
          </div>
        </div>
      </section>

      <section
        id="categories"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16"
      >
        <h2 className="text-3xl font-bold text-center mb-8">
          Explore Activities
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <div
                key={category.label}
                className="flex flex-col items-center gap-3 p-6 bg-card rounded-2xl border border-border hover:shadow-lg transition-all hover:scale-105 cursor-pointer"
              >
                <div
                  className={`w-14 h-14 ${category.color} rounded-2xl flex items-center justify-center`}
                >
                  <Icon size={28} />
                </div>
                <span className="text-sm font-medium text-center">
                  {category.label}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      <section
        id="activities"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16"
      >
        <h2 className="text-3xl font-bold mb-8">Trending Activities</h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {displayedActivities.map((activity) => (
            <ActivityCard
              key={activity._id}
              activity={activity}
              onClick={() => setSelectedActivity(activity)}
            />
          ))}
        </div>

        {featuredActivities.length > 3 && (
          <div className="flex justify-center mt-10">
            <button
              onClick={() => setShowAll(!showAll)}
              className="px-8 py-3   text-primary rounded-2xl font-semibold  transition-all hover:scale-105"
            >
              {showAll ? "Show Less" : "View All Activities"}
            </button>
          </div>
        )}
      </section>

      <section className="bg-gradient-to-br from-primary via-[#FF7F50] to-accent py-16 lg:py-20">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
            Ready to Connect?
          </h2>
          <p className="text-lg text-white/90 mb-8">
            Join thousands of international students making friends and creating
            memories in Korea
          </p>
          <a
            href="#join"
            className="inline-block px-8 py-4 bg-white text-primary rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-all hover:scale-105"
          >
            Get Started - It&apos;s Free
          </a>
        </div>
      </section>

      {selectedActivity && (
        <ActivityDetailModal
          activity={selectedActivity}
          onClose={() => setSelectedActivity(null)}
        />
      )}
    </div>
  );
}
