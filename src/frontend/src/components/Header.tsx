import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { MOCK_VIDEOS } from "@/data/mockVideos";
import { useNavigate } from "@tanstack/react-router";
import { Bell, Menu, Mic, Search, Upload, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { UploadModal } from "./UploadModal";

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onToggleSidebar: () => void;
  sidebarOpen: boolean;
}

export function Header({
  searchQuery,
  onSearchChange,
  onToggleSidebar,
  sidebarOpen,
}: HeaderProps) {
  const navigate = useNavigate();
  const [uploadOpen, setUploadOpen] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const suggestions =
    searchQuery.length > 0
      ? MOCK_VIDEOS.filter(
          (v) =>
            v.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            v.channelName.toLowerCase().includes(searchQuery.toLowerCase()),
        ).slice(0, 6)
      : [];

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (
        inputRef.current &&
        !inputRef.current
          .closest(".search-container")
          ?.contains(e.target as Node)
      ) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 h-14 bg-sv-bg2 border-b border-border flex items-center px-4 gap-4">
        {/* Left: Hamburger + Logo */}
        <div className="flex items-center gap-3 flex-shrink-0">
          <button
            type="button"
            onClick={onToggleSidebar}
            data-ocid="header.toggle.button"
            className="p-1.5 rounded-lg text-sv-muted hover:text-sv-text hover:bg-sv-bg3 transition-colors lg:hidden"
          >
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          <button
            type="button"
            onClick={() => navigate({ to: "/" })}
            data-ocid="header.logo.link"
            className="flex items-center gap-1.5 group"
          >
            <span className="text-xl font-black gradient-logo tracking-tight">
              ▶ STREAMVIBE
            </span>
          </button>
        </div>

        {/* Center: Search */}
        <div className="flex-1 flex justify-center px-2 sm:px-8">
          <div className="search-container relative w-full max-w-xl">
            <div className="flex items-center bg-sv-bg3 border border-border rounded-full px-4 py-1.5 gap-2 focus-within:border-sv-gold transition-colors duration-200">
              <Search size={16} className="text-sv-muted flex-shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  onSearchChange(e.target.value);
                  setShowSuggestions(true);
                }}
                onFocus={() => setShowSuggestions(true)}
                placeholder="Search videos, channels..."
                data-ocid="header.search_input"
                className="flex-1 bg-transparent text-sv-text placeholder:text-sv-muted/60 text-sm outline-none min-w-0"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => {
                    onSearchChange("");
                    setShowSuggestions(false);
                  }}
                  className="text-sv-muted hover:text-sv-text"
                >
                  <X size={14} />
                </button>
              )}
              <Mic
                size={15}
                className="text-sv-muted flex-shrink-0 hidden sm:block"
              />
            </div>

            {/* Suggestions dropdown */}
            <AnimatePresence>
              {showSuggestions && suggestions.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.15 }}
                  className="absolute top-full left-0 right-0 mt-2 bg-sv-bg2 border border-border rounded-xl shadow-card overflow-hidden z-50"
                  data-ocid="header.search.dropdown_menu"
                >
                  {suggestions.map((v) => (
                    <button
                      type="button"
                      key={v.id}
                      className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-sv-bg3 transition-colors text-left group"
                      onClick={() => {
                        navigate({ to: "/watch/$id", params: { id: v.id } });
                        setShowSuggestions(false);
                        onSearchChange("");
                      }}
                    >
                      <Search
                        size={13}
                        className="text-sv-muted flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sv-text text-sm truncate group-hover:text-sv-gold transition-colors">
                          {v.title}
                        </p>
                        <p className="text-sv-muted text-xs">{v.channelName}</p>
                      </div>
                      <img
                        src={v.thumbnail}
                        alt=""
                        className="h-9 w-16 object-cover rounded flex-shrink-0"
                      />
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <button
            type="button"
            className="p-2 rounded-full text-sv-muted hover:text-sv-text hover:bg-sv-bg3 transition-colors relative"
            data-ocid="header.notifications.button"
          >
            <Bell size={20} />
            <span className="absolute top-1 right-1 h-2 w-2 bg-sv-gold rounded-full" />
          </button>

          <Button
            type="button"
            size="sm"
            onClick={() => setUploadOpen(true)}
            data-ocid="header.upload.button"
            className="hidden sm:flex items-center gap-1.5 bg-sv-bg3 text-sv-text border border-border hover:border-sv-gold hover:text-sv-gold transition-all duration-150"
          >
            <Upload size={15} />
            <span className="text-xs font-medium">Upload</span>
          </Button>

          <Avatar className="h-8 w-8 cursor-pointer">
            <AvatarFallback className="bg-sv-gold text-sv-bg1 text-sm font-bold">
              U
            </AvatarFallback>
          </Avatar>
        </div>
      </header>

      <UploadModal open={uploadOpen} onClose={() => setUploadOpen(false)} />
    </>
  );
}
