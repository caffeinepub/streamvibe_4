import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { Video } from "@/data/mockVideos";
import { useNavigate } from "@tanstack/react-router";
import { motion } from "motion/react";

interface VideoCardProps {
  video: Video;
  index?: number;
}

export function VideoCard({ video, index = 0 }: VideoCardProps) {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.04 }}
      className="group cursor-pointer"
      onClick={() => navigate({ to: "/watch/$id", params: { id: video.id } })}
      data-ocid={`video.item.${index + 1}`}
    >
      {/* Thumbnail */}
      <div className="relative rounded-lg overflow-hidden mb-3 aspect-video bg-sv-bg3 transition-all duration-200 group-hover:shadow-gold group-hover:scale-[1.02]">
        <img
          src={video.thumbnail}
          alt={video.title}
          className="w-full h-full object-cover"
          loading="lazy"
        />
        {/* Duration badge */}
        <span className="absolute bottom-2 right-2 bg-black/80 text-sv-text text-xs font-medium px-1.5 py-0.5 rounded">
          {video.duration}
        </span>
      </div>

      {/* Info row */}
      <div className="flex gap-2">
        <Avatar className="h-8 w-8 flex-shrink-0 mt-0.5">
          <AvatarImage src={video.channelAvatar} alt={video.channelName} />
          <AvatarFallback className="bg-sv-bg3 text-sv-text text-xs">
            {video.channelName[0]}
          </AvatarFallback>
        </Avatar>
        <div className="flex-1 min-w-0">
          <p className="text-sv-text text-[14px] font-semibold leading-snug line-clamp-2 group-hover:text-sv-gold transition-colors duration-150">
            {video.title}
          </p>
          <p className="text-sv-muted text-xs mt-1">{video.channelName}</p>
          <p className="text-sv-muted text-xs">
            {video.views} views · {video.uploadedAgo}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export function VideoCardSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="aspect-video rounded-lg bg-sv-bg3 mb-3" />
      <div className="flex gap-2">
        <div className="h-8 w-8 rounded-full bg-sv-bg3 flex-shrink-0" />
        <div className="flex-1 space-y-2">
          <div className="h-3.5 bg-sv-bg3 rounded w-full" />
          <div className="h-3.5 bg-sv-bg3 rounded w-3/4" />
          <div className="h-3 bg-sv-bg3 rounded w-1/2" />
        </div>
      </div>
    </div>
  );
}
