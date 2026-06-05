import { useState, useEffect } from "react";
import axios from "axios";
import {
  MapPin,
  Calendar,
  Users,
  Heart,
  Share2,
  MessageCircle,
  ChevronLeft,
  Clock,
} from "lucide-react";

export function ActivityDetailModal({ activity, onClose }) {
  const [detail, setDetail] = useState(null);
  const [isJoined, setIsJoined] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get(`http://localhost:5001/api/activities/${activity._id}`)
      .then((res) => {
        setDetail(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [activity._id]);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [onClose]);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  const handleJoin = async () => {
    const action = isJoined ? "leave" : "join";
    const member = { name: "Bayarjavkhlan", avatar: "😊", country: "Mongolia" };

    try {
      const res = await axios.post(
        `http://localhost:5001/api/activities/${detail._id}/join`,
        { member, action },
      );
      setDetail(res.data);
      setIsJoined(!isJoined);
    } catch (error) {
      console.error("Join error:", error);
    }
  };

  const handleComment = async () => {
    if (!comment.trim()) return;
    try {
      const res = await axios.post(
        `http://localhost:5001/api/activities/${detail._id}/comments`,
        {
          user: { name: "Bayarjavhlan", avatar: "😊" },
          text: comment,
        },
      );
      setDetail((prev) => ({ ...prev, comments: res.data }));
      setComment("");
    } catch (error) {
      console.error("Comment error:", error);
    }
  };

  if (loading || !detail) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center">
        <div
          className="absolute inset-0 bg-black/50 backdrop-blur-sm"
          onClick={onClose}
        />
        <div className="relative bg-background rounded-3xl p-12 shadow-2xl">
          <p className="text-muted-foreground animate-pulse">Loading...</p>
        </div>
      </div>
    );
  }

  const spotsLeft = detail.maxParticipants - detail.participants;

  const formatTime = (time) => {
    if (!time) return "";
    const diff = Math.floor((Date.now() - new Date(time)) / 60000);
    if (diff < 1) return "just now";
    if (diff < 60) return `${diff} minutes ago`;
    if (diff < 1440) return `${Math.floor(diff / 60)} hours ago`;
    return `${Math.floor(diff / 1440)} days ago`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="relative bg-background w-full max-w-5xl max-h-[92vh] overflow-y-auto rounded-3xl shadow-2xl mx-4">
        <div className="relative h-56 sm:h-64 lg:h-80 bg-muted flex-shrink-0 rounded-t-3xl overflow-hidden">
          <div
            className="w-full h-full bg-cover bg-center"
            style={{ backgroundImage: `url(${detail.image})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

          <button
            onClick={onClose}
            className="absolute top-4 left-4 w-10 h-10 bg-card/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:scale-110 transition-transform"
          >
            <ChevronLeft size={20} className="text-foreground" />
          </button>

          <div className="absolute top-4 right-4 flex gap-2">
            <button
              onClick={() => setIsFavorite(!isFavorite)}
              className="w-10 h-10 bg-card/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:scale-110 transition-transform"
            >
              <Heart
                size={20}
                className={`${isFavorite ? "fill-primary text-primary" : "text-muted-foreground"} transition-colors`}
              />
            </button>
            <button className="w-10 h-10 bg-card/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:scale-110 transition-transform">
              <Share2 size={20} className="text-muted-foreground" />
            </button>
          </div>

          <div className="absolute bottom-4 left-4 px-4 py-2 bg-primary text-primary-foreground rounded-full text-sm font-medium">
            {detail.category}
          </div>
        </div>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-card rounded-2xl p-6 border border-border">
                <h1 className="text-2xl lg:text-3xl font-bold mb-4">
                  {detail.title}
                </h1>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-secondary rounded-xl flex items-center justify-center flex-shrink-0">
                      <MapPin size={20} className="text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">{detail.location}</p>
                      <p className="text-sm text-muted-foreground">
                        Seoul, Korea
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-secondary rounded-xl flex items-center justify-center flex-shrink-0">
                      <Calendar size={20} className="text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">{detail.date}</p>
                      <p className="text-sm text-muted-foreground">
                        {detail.time}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-secondary rounded-xl flex items-center justify-center flex-shrink-0">
                      <Clock size={20} className="text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">Duration</p>
                      <p className="text-sm text-muted-foreground">2–3 hours</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-secondary rounded-xl flex items-center justify-center flex-shrink-0">
                      <Users size={20} className="text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">
                        {detail.participants}/{detail.maxParticipants} Joined
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {spotsLeft} spots left
                      </p>
                    </div>
                  </div>
                </div>

                <div className="h-px bg-border my-4" />

                <div>
                  <h2 className="font-semibold mb-3">About this activity</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Join us for a fun and interactive session where
                    international and local students come together to practice
                    languages, share cultures, and make new friends. All levels
                    are welcome!
                  </p>
                </div>
              </div>

              <div className="bg-card rounded-2xl p-6 border border-border">
                <h2 className="font-semibold mb-4">Organizer</h2>
                <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center text-3xl flex-shrink-0">
                    {detail.organizer.avatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-lg">
                      {detail.organizer.name}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-1">
                      Passionate about connecting international students
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Organized 12 activities
                    </p>
                  </div>
                  <button className="px-4 py-2 border border-primary text-primary rounded-xl hover:bg-primary hover:text-primary-foreground transition-all text-sm flex-shrink-0">
                    Message
                  </button>
                </div>
              </div>

              <div className="bg-card rounded-2xl p-6 border border-border">
                <h2 className="font-semibold mb-4 flex items-center gap-2">
                  <MessageCircle size={20} />
                  Comments ({detail.comments?.length || 0})
                </h2>

                <div className="space-y-4 mb-4">
                  {detail.comments?.map((c, i) => (
                    <div key={i} className="space-y-3">
                      <div className="flex gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center text-lg flex-shrink-0">
                          {c.user.avatar}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-medium">{c.user.name}</span>
                            <span className="text-xs text-muted-foreground">
                              {formatTime(c.time)}
                            </span>
                          </div>
                          <p className="text-muted-foreground">{c.text}</p>
                        </div>
                      </div>

                      {c.replies?.map((reply, j) => (
                        <div key={j} className="flex gap-3 ml-12">
                          <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center flex-shrink-0">
                            {reply.user.avatar}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="font-medium text-sm">
                                {reply.user.name}
                              </span>
                              <span className="text-xs text-muted-foreground">
                                {formatTime(reply.time)}
                              </span>
                            </div>
                            <p className="text-sm text-muted-foreground">
                              {reply.text}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>

                <div className="flex gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center text-lg flex-shrink-0">
                    😊
                  </div>
                  <input
                    type="text"
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") handleComment();
                    }}
                    placeholder="Add a comment..."
                    className="flex-1 px-4 py-2 bg-muted rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50"
                  />
                  <button
                    onClick={handleComment}
                    className="px-4 py-2 bg-primary text-primary-foreground rounded-xl text-sm font-medium hover:opacity-90 transition-opacity"
                  >
                    Send
                  </button>
                </div>
              </div>
            </div>

            <div className="lg:col-span-1 space-y-6">
              <div className="hidden lg:block bg-card rounded-2xl p-6 border border-border sticky top-4">
                <button
                  onClick={handleJoin}
                  className={`w-full py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all ${
                    isJoined
                      ? "bg-muted text-foreground border border-border"
                      : "bg-primary text-primary-foreground hover:scale-[1.02]"
                  }`}
                >
                  {isJoined ? "Leave Activity" : "Join Activity"}
                </button>
                <p className="text-xs text-center text-muted-foreground mt-3">
                  {spotsLeft} spots remaining
                </p>
              </div>

              {/* Members */}
              <div className="bg-card rounded-2xl p-6 border border-border">
                <h2 className="font-semibold mb-4">
                  Participants ({detail.participants})
                </h2>
                <div className="space-y-3">
                  {detail.members?.map((m, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center text-lg">
                        {m.avatar}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium truncate">{m.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {m.country}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:hidden sticky bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-background via-background to-transparent">
          <button
            onClick={handleJoin}
            className={`w-full py-4 rounded-2xl font-semibold shadow-2xl transition-all ${
              isJoined
                ? "bg-muted text-foreground border-2 border-border"
                : "bg-primary text-primary-foreground"
            }`}
          >
            {isJoined ? "Leave Activity" : "Join Activity"}
          </button>
        </div>
      </div>
    </div>
  );
}
