import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { CATEGORIES } from "@/data/mockVideos";
import { FileVideo, Upload, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

interface UploadModalProps {
  open: boolean;
  onClose: () => void;
}

export function UploadModal({ open, onClose }: UploadModalProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [dragOver, setDragOver] = useState(false);
  const [uploading, setUploading] = useState(false);

  const handleUpload = () => {
    if (!title.trim()) {
      toast.error("Please enter a video title");
      return;
    }
    setUploading(true);
    setTimeout(() => {
      setUploading(false);
      toast.success(
        "Video uploaded successfully! It will appear after processing.",
      );
      setTitle("");
      setDescription("");
      setCategory("");
      onClose();
    }, 1800);
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center"
          data-ocid="upload.modal"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ y: 60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 60, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 28 }}
            className="relative w-full max-w-lg mx-4 bg-sv-bg2 border border-border rounded-2xl p-6 shadow-card z-10"
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-sv-text text-lg font-bold">Upload Video</h2>
              <button
                type="button"
                onClick={onClose}
                data-ocid="upload.close_button"
                className="text-sv-muted hover:text-sv-text transition-colors p-1 rounded-lg hover:bg-sv-bg3"
              >
                <X size={20} />
              </button>
            </div>

            {/* Drop zone */}
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setDragOver(true);
              }}
              onDragLeave={() => setDragOver(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDragOver(false);
              }}
              data-ocid="upload.dropzone"
              className={`border-2 border-dashed rounded-xl p-10 text-center mb-5 transition-all duration-200 cursor-pointer ${
                dragOver
                  ? "border-sv-gold bg-sv-bg3"
                  : "border-border hover:border-sv-gold/50 hover:bg-sv-bg3/50"
              }`}
            >
              <FileVideo size={36} className="mx-auto mb-3 text-sv-muted" />
              <p className="text-sv-text font-medium mb-1">
                Drag and drop your video here
              </p>
              <p className="text-sv-muted text-sm mb-3">
                MP4, MOV, AVI up to 2GB
              </p>
              <Button
                type="button"
                variant="outline"
                size="sm"
                data-ocid="upload.upload_button"
                className="border-sv-gold text-sv-gold hover:bg-sv-gold hover:text-sv-bg1"
              >
                Browse Files
              </Button>
            </div>

            {/* Fields */}
            <div className="space-y-4">
              <div>
                <Label className="text-sv-muted text-sm mb-1.5 block">
                  Title *
                </Label>
                <Input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Enter video title"
                  data-ocid="upload.input"
                  className="bg-sv-bg3 border-border text-sv-text placeholder:text-sv-muted/60 focus-visible:ring-sv-gold"
                />
              </div>
              <div>
                <Label className="text-sv-muted text-sm mb-1.5 block">
                  Description
                </Label>
                <Textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe your video..."
                  rows={3}
                  data-ocid="upload.textarea"
                  className="bg-sv-bg3 border-border text-sv-text placeholder:text-sv-muted/60 resize-none focus-visible:ring-sv-gold"
                />
              </div>
              <div>
                <Label className="text-sv-muted text-sm mb-1.5 block">
                  Category
                </Label>
                <Select value={category} onValueChange={setCategory}>
                  <SelectTrigger
                    data-ocid="upload.select"
                    className="bg-sv-bg3 border-border text-sv-text focus:ring-sv-gold"
                  >
                    <SelectValue placeholder="Choose category" />
                  </SelectTrigger>
                  <SelectContent className="bg-sv-bg2 border-border">
                    {CATEGORIES.filter((c) => c !== "All").map((cat) => (
                      <SelectItem
                        key={cat}
                        value={cat}
                        className="text-sv-text hover:bg-sv-bg3 focus:bg-sv-bg3"
                      >
                        {cat}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Footer */}
            <div className="flex gap-3 mt-6">
              <Button
                type="button"
                variant="outline"
                className="flex-1 border-border text-sv-muted hover:text-sv-text hover:bg-sv-bg3"
                onClick={onClose}
                data-ocid="upload.cancel_button"
              >
                Cancel
              </Button>
              <Button
                type="button"
                className="flex-1 bg-sv-gold text-sv-bg1 hover:bg-sv-gold/90 font-semibold"
                onClick={handleUpload}
                disabled={uploading}
                data-ocid="upload.submit_button"
              >
                {uploading ? (
                  <span className="flex items-center gap-2">
                    <span className="h-4 w-4 border-2 border-sv-bg1/40 border-t-sv-bg1 rounded-full animate-spin" />
                    Uploading...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <Upload size={16} />
                    Upload Video
                  </span>
                )}
              </Button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
