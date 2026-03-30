import { VideoCard, VideoCardSkeleton } from "@/components/VideoCard";
import { CATEGORIES, MOCK_VIDEOS } from "@/data/mockVideos";
import type { Category } from "@/data/mockVideos";
import { cn } from "@/lib/utils";
import { Flame } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";

interface HomePageProps {
  searchQuery: string;
}

const SKELETON_KEYS = Array.from({ length: 12 }, (_, i) => `sk-${i}`);

export function HomePage({ searchQuery }: HomePageProps) {
  const [activeCategory, setActiveCategory] = useState<Category>("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const filtered = MOCK_VIDEOS.filter((v) => {
    const matchesSearch =
      searchQuery.length === 0 ||
      v.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.channelName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      activeCategory === "All" || v.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const sectionTitle = searchQuery
    ? `Results for "${searchQuery}"`
    : activeCategory === "All"
      ? "Trending Now"
      : activeCategory;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="flex flex-col gap-6"
      data-ocid="home.page"
    >
      {/* Category chips */}
      <div className="flex gap-2 flex-wrap" data-ocid="home.filter.tab">
        {CATEGORIES.map((cat) => (
          <button
            type="button"
            key={cat}
            onClick={() => setActiveCategory(cat)}
            data-ocid={`category.${cat.toLowerCase().replace(" ", "_")}.tab`}
            className={cn(
              "px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-150",
              activeCategory === cat
                ? "bg-sv-chip text-sv-chipFg"
                : "bg-sv-bg3 text-sv-muted hover:text-sv-text hover:bg-sv-bg3/80",
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Section header */}
      <div className="flex items-center gap-2">
        <Flame size={20} className="text-sv-gold" />
        <h2 className="text-sv-text text-lg font-semibold">{sectionTitle}</h2>
        {!searchQuery && (
          <span className="text-sv-muted text-sm">
            · {filtered.length} videos
          </span>
        )}
      </div>

      {/* Video grid */}
      {loading ? (
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
          data-ocid="home.loading_state"
        >
          {SKELETON_KEYS.map((key) => (
            <VideoCardSkeleton key={key} />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div
          className="flex flex-col items-center justify-center py-24 text-center"
          data-ocid="home.empty_state"
        >
          <p className="text-sv-muted text-lg font-medium">No videos found</p>
          <p className="text-sv-muted/60 text-sm mt-1">
            Try a different search or category
          </p>
        </div>
      ) : (
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
          data-ocid="home.list"
        >
          {filtered.map((video, i) => (
            <VideoCard key={video.id} video={video} index={i} />
          ))}
        </div>
      )}
    </motion.div>
  );
}
