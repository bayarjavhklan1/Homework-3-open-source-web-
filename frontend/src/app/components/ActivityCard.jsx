import { useState } from "react";
import { Users, MapPin, Calendar, Heart } from "lucide-react";

export function ActivityCard({ activity, onClick }) {
  const [isFavorite, setIsFavorite] = useState(false);
  const pct = Math.round(
    (activity.participants / activity.maxParticipants) * 100,
  );

  return (
    <div
      className="group bg-card rounded-2xl overflow-hidden border border-border hover:shadow-xl transition-all cursor-pointer"
      onClick={onClick}
    >
      {/* Image */}
      <div className="relative h-48 overflow-hidden bg-muted">
        <div
          className="w-full h-full bg-cover bg-center group-hover:scale-110 transition-transform duration-300"
          style={{ backgroundImage: `url(${activity.image})` }}
        />
        <div className="absolute top-3 left-3 px-3 py-1 bg-card/90 backdrop-blur-sm rounded-full text-xs font-medium">
          {activity.category}
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation();
            setIsFavorite(!isFavorite);
          }}
          className="absolute top-3 right-3 w-9 h-9 bg-card/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:scale-110 transition-transform"
        >
          <Heart
            size={18}
            className={`${isFavorite ? "fill-primary text-primary" : "text-muted-foreground"} transition-colors`}
          />
        </button>
      </div>

      {/* Body */}
      <div className="p-4">
        <h3 className="font-semibold text-lg mb-3 group-hover:text-primary transition-colors line-clamp-2">
          {activity.title}
        </h3>

        <div className="space-y-2 text-sm text-muted-foreground mb-4">
          <div className="flex items-center gap-2">
            <MapPin size={16} className="flex-shrink-0" />
            <span className="truncate">{activity.location}</span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar size={16} className="flex-shrink-0" />
            <span>
              {activity.date} • {activity.time}
            </span>
          </div>
        </div>

        {/* Progress bar */}
        <div className="mb-4">
          <div className="flex items-center justify-between text-sm mb-2">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Users size={16} />
              <span>
                {activity.participants}/{activity.maxParticipants} joined
              </span>
            </div>
            <span className="text-xs font-medium">{pct}%</span>
          </div>
          <div className="h-2 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-primary to-accent transition-all"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
