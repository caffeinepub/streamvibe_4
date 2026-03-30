import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { MOCK_VIDEOS } from "@/data/mockVideos";
import { useNavigate, useParams } from "@tanstack/react-router";
import {
  ChevronDown,
  ChevronUp,
  Download,
  Maximize,
  Pause,
  Play,
  Share2,
  SkipBack,
  SkipForward,
  ThumbsDown,
  ThumbsUp,
  Volume2,
  VolumeX,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

function formatCount(n: number): string {
  if (n >= 1000000) return `${(n / 1000000).toFixed(1)}M`;
  if (n >= 1000) return `${(n / 1000).toFixed(0)}K`;
  return `${n}`;
}

export function WatchPage() {
  const { id } = useParams({ from: "/watch/$id" });
  const navigate = useNavigate();

  const video = MOCK_VIDEOS.find((v) => v.id === id);
  const suggested = MOCK_VIDEOS.filter((v) => v.id !== id).slice(0, 10);

  const videoRef = useRef<HTMLVideoElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [volume, setVolume] = useState(1);
  const [liked, setLiked] = useState(false);
  const [disliked, setDisliked] = useState(false);
  const [likeAnim, setLikeAnim] = useState(false);
  const [dislikeAnim, setDislikeAnim] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [autoplay, setAutoplay] = useState(true);
  const [comment, setComment] = useState("");
  const [comments, setComments] = useState(video?.comments ?? []);
  const [showControls, setShowControls] = useState(true);
  const controlsTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Reset state when video id changes
  useEffect(() => {
    setPlaying(false);
    setProgress(0);
    setCurrentTime(0);
    setLiked(false);
    setDisliked(false);
    setExpanded(false);
    const v = MOCK_VIDEOS.find((vid) => vid.id === id);
    setComments(v?.comments ?? []);
    if (videoRef.current) {
      videoRef.current.load();
    }
  }, [id]);

  const handleMouseMove = () => {
    setShowControls(true);
    if (controlsTimerRef.current) clearTimeout(controlsTimerRef.current);
    controlsTimerRef.current = setTimeout(() => setShowControls(false), 2500);
  };

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (playing) {
      videoRef.current.pause();
    } else {
      videoRef.current.play();
    }
    setPlaying(!playing);
  };

  const handleTimeUpdate = () => {
    if (!videoRef.current) return;
    const p = (videoRef.current.currentTime / videoRef.current.duration) * 100;
    setProgress(Number.isNaN(p) ? 0 : p);
    setCurrentTime(videoRef.current.currentTime);
  };

  const handleLoadedMetadata = () => {
    if (videoRef.current) setDuration(videoRef.current.duration);
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!videoRef.current || !progressRef.current) return;
    const rect = progressRef.current.getBoundingClientRect();
    const ratio = (e.clientX - rect.left) / rect.width;
    videoRef.current.currentTime = ratio * videoRef.current.duration;
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = Number.parseFloat(e.target.value);
    setVolume(v);
    if (videoRef.current) videoRef.current.volume = v;
    setMuted(v === 0);
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    const newMuted = !muted;
    videoRef.current.muted = newMuted;
    setMuted(newMuted);
  };

  const handleFullscreen = () => {
    const el = videoRef.current?.parentElement;
    if (el) {
      if (document.fullscreenElement) {
        document.exitFullscreen();
      } else {
        el.requestFullscreen();
      }
    }
  };

  const handleVideoEnd = () => {
    setPlaying(false);
    if (autoplay && suggested.length > 0) {
      setTimeout(
        () => navigate({ to: "/watch/$id", params: { id: suggested[0].id } }),
        1500,
      );
    }
  };

  const handleLike = () => {
    setLiked((p) => !p);
    if (disliked) setDisliked(false);
    setLikeAnim(true);
    setTimeout(() => setLikeAnim(false), 300);
  };

  const handleDislike = () => {
    setDisliked((p) => !p);
    if (liked) setLiked(false);
    setDislikeAnim(true);
    setTimeout(() => setDislikeAnim(false), 300);
  };

  const formatTime = (s: number) => {
    if (Number.isNaN(s)) return "0:00";
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60)
      .toString()
      .padStart(2, "0");
    return `${m}:${sec}`;
  };

  const handleAddComment = () => {
    if (!comment.trim()) return;
    setComments((prev) => [
      {
        id: `new-${Date.now()}`,
        author: "You",
        avatar: "",
        text: comment.trim(),
        timeAgo: "Just now",
      },
      ...prev,
    ]);
    setComment("");
  };

  const skipForward = () => {
    if (videoRef.current)
      videoRef.current.currentTime = Math.min(
        videoRef.current.currentTime + 10,
        videoRef.current.duration,
      );
  };

  const skipBack = () => {
    if (videoRef.current)
      videoRef.current.currentTime = Math.max(
        videoRef.current.currentTime - 10,
        0,
      );
  };

  if (!video) {
    return (
      <div
        className="flex items-center justify-center h-96"
        data-ocid="watch.error_state"
      >
        <p className="text-sv-muted text-lg">Video not found</p>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.35 }}
      className="flex flex-col lg:flex-row gap-6"
      data-ocid="watch.page"
    >
      {/* LEFT: Video + Info */}
      <div className="flex-1 min-w-0">
        {/* Video player */}
        <div
          className="relative bg-black rounded-xl overflow-hidden"
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setShowControls(false)}
        >
          {/* biome-ignore lint/a11y/useMediaCaption: demo video, no captions available */}
          <video
            ref={videoRef}
            src="https://www.w3schools.com/html/mov_bbb.mp4"
            className="w-full aspect-video cursor-pointer"
            onTimeUpdate={handleTimeUpdate}
            onLoadedMetadata={handleLoadedMetadata}
            onEnded={handleVideoEnd}
            onClick={togglePlay}
            onKeyDown={(e) => e.key === " " && togglePlay()}
            data-ocid="watch.canvas_target"
          />

          {/* Custom controls overlay */}
          <AnimatePresence>
            {showControls && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent px-4 pb-3 pt-10"
              >
                {/* Progress bar */}
                <div
                  ref={progressRef}
                  onClick={handleSeek}
                  onKeyDown={(e) => {
                    if (e.key === "ArrowRight") skipForward();
                    if (e.key === "ArrowLeft") skipBack();
                  }}
                  role="slider"
                  aria-label="Video progress"
                  aria-valuenow={Math.round(progress)}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  tabIndex={0}
                  data-ocid="watch.editor"
                  className="w-full h-1.5 bg-white/20 rounded-full cursor-pointer mb-3 group/progress hover:h-2.5 transition-all duration-150"
                >
                  <div
                    className="h-full bg-sv-gold rounded-full relative"
                    style={{ width: `${progress}%` }}
                  >
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 h-3 w-3 bg-sv-gold rounded-full opacity-0 group-hover/progress:opacity-100 transition-opacity" />
                  </div>
                </div>

                {/* Controls row */}
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={skipBack}
                    className="text-white/80 hover:text-white transition-colors"
                  >
                    <SkipBack size={18} />
                  </button>
                  <button
                    type="button"
                    onClick={togglePlay}
                    data-ocid="watch.toggle"
                    className="text-white hover:text-sv-gold transition-colors"
                  >
                    {playing ? <Pause size={22} /> : <Play size={22} />}
                  </button>
                  <button
                    type="button"
                    onClick={skipForward}
                    className="text-white/80 hover:text-white transition-colors"
                  >
                    <SkipForward size={18} />
                  </button>

                  {/* Time */}
                  <span className="text-white/70 text-xs font-mono">
                    {formatTime(currentTime)} / {formatTime(duration)}
                  </span>

                  <div className="flex-1" />

                  {/* Volume */}
                  <button
                    type="button"
                    onClick={toggleMute}
                    className="text-white/80 hover:text-white transition-colors"
                  >
                    {muted || volume === 0 ? (
                      <VolumeX size={18} />
                    ) : (
                      <Volume2 size={18} />
                    )}
                  </button>
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.05}
                    value={muted ? 0 : volume}
                    onChange={handleVolumeChange}
                    className="w-20 hidden sm:block accent-sv-gold cursor-pointer"
                  />

                  <button
                    type="button"
                    onClick={handleFullscreen}
                    data-ocid="watch.primary_button"
                    className="text-white/80 hover:text-white transition-colors"
                  >
                    <Maximize size={18} />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Video info */}
        <div className="mt-4">
          <h1 className="text-sv-text text-xl font-bold leading-snug">
            {video.title}
          </h1>

          <div className="flex flex-wrap items-center justify-between gap-4 mt-3">
            {/* Channel */}
            <div className="flex items-center gap-3">
              <Avatar className="h-10 w-10">
                <AvatarImage src={video.channelAvatar} />
                <AvatarFallback className="bg-sv-bg3 text-sv-text">
                  {video.channelName[0]}
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="text-sv-text font-semibold text-sm">
                  {video.channelName}
                </p>
                <p className="text-sv-muted text-xs">{video.views} views</p>
              </div>
              <Button
                type="button"
                size="sm"
                className="ml-2 bg-sv-text text-sv-bg1 hover:bg-sv-text/80 text-xs font-semibold"
              >
                Subscribe
              </Button>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2">
              <div className="flex items-center bg-sv-bg3 rounded-full overflow-hidden border border-border">
                <button
                  type="button"
                  onClick={handleLike}
                  data-ocid="watch.like.toggle"
                  className={`flex items-center gap-1.5 px-4 py-2 text-sm font-medium transition-colors duration-150 border-r border-border ${
                    liked ? "text-sv-gold" : "text-sv-muted hover:text-sv-text"
                  } ${likeAnim ? "animate-bounce-quick" : ""}`}
                >
                  <ThumbsUp size={16} />
                  <span>{formatCount(video.likes + (liked ? 1 : 0))}</span>
                </button>
                <button
                  type="button"
                  onClick={handleDislike}
                  data-ocid="watch.dislike.toggle"
                  className={`flex items-center gap-1.5 px-4 py-2 text-sm font-medium transition-colors duration-150 ${
                    disliked
                      ? "text-red-400"
                      : "text-sv-muted hover:text-sv-text"
                  } ${dislikeAnim ? "animate-bounce-quick" : ""}`}
                >
                  <ThumbsDown size={16} />
                  <span>{formatCount(video.dislikes)}</span>
                </button>
              </div>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="border-border text-sv-muted hover:text-sv-text gap-1.5"
              >
                <Share2 size={15} />
                <span className="hidden sm:inline">Share</span>
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="border-border text-sv-muted hover:text-sv-text gap-1.5"
              >
                <Download size={15} />
                <span className="hidden sm:inline">Save</span>
              </Button>
            </div>
          </div>

          <Separator className="my-4 bg-border" />

          {/* Description */}
          <div className="bg-sv-bg3 rounded-xl px-4 py-3">
            <p className="text-sv-muted text-sm">
              {video.views} views · {video.uploadedAgo}
            </p>
            <AnimatePresence initial={false}>
              <motion.p
                key={expanded ? "expanded" : "collapsed"}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-sv-text text-sm mt-2 leading-relaxed"
              >
                {expanded
                  ? video.description
                  : `${video.description.substring(0, 120)}${
                      video.description.length > 120 ? "..." : ""
                    }`}
              </motion.p>
            </AnimatePresence>
            <button
              type="button"
              onClick={() => setExpanded((p) => !p)}
              data-ocid="watch.description.toggle"
              className="flex items-center gap-1 text-sv-text text-sm font-semibold mt-2 hover:text-sv-gold transition-colors"
            >
              {expanded ? (
                <>
                  <ChevronUp size={15} /> Show less
                </>
              ) : (
                <>
                  <ChevronDown size={15} /> Show more
                </>
              )}
            </button>
          </div>

          <Separator className="my-5 bg-border" />

          {/* Comments */}
          <div data-ocid="watch.comments.section">
            <h3 className="text-sv-text font-semibold mb-4">
              {comments.length} Comments
            </h3>

            {/* Add comment */}
            <div className="flex gap-3 mb-6">
              <Avatar className="h-9 w-9 flex-shrink-0">
                <AvatarFallback className="bg-sv-gold text-sv-bg1 text-sm font-bold">
                  U
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <input
                  type="text"
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleAddComment()}
                  placeholder="Add a comment..."
                  data-ocid="watch.comment.input"
                  className="w-full bg-transparent border-b border-border text-sv-text placeholder:text-sv-muted/60 text-sm pb-1.5 outline-none focus:border-sv-gold transition-colors"
                />
                <div className="flex justify-end gap-2 mt-2">
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    onClick={() => setComment("")}
                    className="text-sv-muted text-xs"
                  >
                    Cancel
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    onClick={handleAddComment}
                    data-ocid="watch.comment.submit_button"
                    disabled={!comment.trim()}
                    className="bg-sv-gold text-sv-bg1 text-xs font-semibold hover:bg-sv-gold/90 disabled:opacity-40"
                  >
                    Comment
                  </Button>
                </div>
              </div>
            </div>

            {/* Comments list */}
            <div className="space-y-5" data-ocid="watch.comments.list">
              {comments.map((c, i) => (
                <div
                  key={c.id}
                  className="flex gap-3"
                  data-ocid={`watch.comments.item.${i + 1}`}
                >
                  <Avatar className="h-8 w-8 flex-shrink-0">
                    <AvatarImage src={c.avatar} />
                    <AvatarFallback className="bg-sv-bg3 text-sv-text text-xs">
                      {c.author[0]}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-sv-text text-sm font-semibold">
                        {c.author}
                      </span>
                      <span className="text-sv-muted text-xs">{c.timeAgo}</span>
                    </div>
                    <p className="text-sv-text text-sm mt-0.5 leading-relaxed">
                      {c.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT: Suggested */}
      <aside
        className="w-full lg:w-80 xl:w-96 flex-shrink-0"
        data-ocid="watch.suggestions.panel"
      >
        {/* Autoplay toggle */}
        <div className="flex items-center justify-between mb-4 bg-sv-bg3 rounded-xl px-4 py-3">
          <span className="text-sv-text text-sm font-medium">Autoplay</span>
          <Switch
            checked={autoplay}
            onCheckedChange={setAutoplay}
            data-ocid="watch.autoplay.switch"
            className="data-[state=checked]:bg-sv-gold"
          />
        </div>

        {/* Suggested list */}
        <div className="space-y-3">
          {suggested.map((v, i) => (
            <motion.button
              type="button"
              key={v.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: i * 0.04 }}
              onClick={() =>
                navigate({ to: "/watch/$id", params: { id: v.id } })
              }
              data-ocid={`watch.suggestions.item.${i + 1}`}
              className="w-full flex gap-3 p-2 rounded-xl hover:bg-sv-bg3 transition-colors group text-left"
            >
              <div className="relative flex-shrink-0 w-36 rounded-lg overflow-hidden aspect-video bg-sv-bg3">
                <img
                  src={v.thumbnail}
                  alt={v.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <span className="absolute bottom-1 right-1 bg-black/80 text-sv-text text-xs px-1 py-0.5 rounded">
                  {v.duration}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sv-text text-xs font-semibold line-clamp-2 leading-snug group-hover:text-sv-gold transition-colors">
                  {v.title}
                </p>
                <p className="text-sv-muted text-xs mt-1">{v.channelName}</p>
                <p className="text-sv-muted text-xs">{v.views} views</p>
              </div>
            </motion.button>
          ))}
        </div>
      </aside>
    </motion.div>
  );
}
