import { useState } from "react";
import { X, Image, Globe, Users, Lock, Heart } from "lucide-react";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";
import { Label } from "./ui/label";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Checkbox } from "./ui/checkbox";

interface CreatePostModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CreatePostModal({ isOpen, onClose }: CreatePostModalProps) {
  const [content, setContent] = useState("");
  const [privacy, setPrivacy] = useState("public");
  const [shareToSocial, setShareToSocial] = useState({
    instagram: false,
    facebook: false,
    tiktok: false,
    linkedin: false,
  });

  const handlePost = () => {
    // Handle post creation
    onClose();
    setContent("");
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md rounded-3xl">
        <DialogHeader>
          <DialogTitle className="text-2xl bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
            Share Your Journey ✨
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {/* Content */}
          <div>
            <Textarea
              placeholder="Share your volunteer experience..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="min-h-32 rounded-2xl border-2 border-purple-200 focus:border-purple-400 resize-none"
            />
          </div>

          {/* Privacy Settings */}
          <div>
            <Label className="text-gray-700 mb-3 block">Privacy</Label>
            <RadioGroup value={privacy} onValueChange={setPrivacy}>
              <div className="space-y-2">
                <div className="flex items-center space-x-2 p-3 rounded-xl hover:bg-purple-50 cursor-pointer">
                  <RadioGroupItem value="public" id="public" />
                  <Globe className="w-4 h-4 text-purple-500" />
                  <Label htmlFor="public" className="cursor-pointer flex-1">
                    Public - Everyone can see
                  </Label>
                </div>
                <div className="flex items-center space-x-2 p-3 rounded-xl hover:bg-purple-50 cursor-pointer">
                  <RadioGroupItem value="friends" id="friends" />
                  <Users className="w-4 h-4 text-purple-500" />
                  <Label htmlFor="friends" className="cursor-pointer flex-1">
                    Friends Only
                  </Label>
                </div>
                <div className="flex items-center space-x-2 p-3 rounded-xl hover:bg-purple-50 cursor-pointer">
                  <RadioGroupItem value="volunteers" id="volunteers" />
                  <Heart className="w-4 h-4 text-purple-500" />
                  <Label htmlFor="volunteers" className="cursor-pointer flex-1">
                    Volunteers Only
                  </Label>
                </div>
                <div className="flex items-center space-x-2 p-3 rounded-xl hover:bg-purple-50 cursor-pointer">
                  <RadioGroupItem value="private" id="private" />
                  <Lock className="w-4 h-4 text-purple-500" />
                  <Label htmlFor="private" className="cursor-pointer flex-1">
                    Private - Only me
                  </Label>
                </div>
              </div>
            </RadioGroup>
          </div>

          {/* Social Media Sharing */}
          <div className="border-t-2 border-purple-100 pt-4">
            <Label className="text-gray-700 mb-3 block">
              Share to Social Media
            </Label>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="instagram"
                  checked={shareToSocial.instagram}
                  onCheckedChange={(checked) =>
                    setShareToSocial({ ...shareToSocial, instagram: !!checked })
                  }
                />
                <Label htmlFor="instagram" className="cursor-pointer">
                  Instagram
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="facebook"
                  checked={shareToSocial.facebook}
                  onCheckedChange={(checked) =>
                    setShareToSocial({ ...shareToSocial, facebook: !!checked })
                  }
                />
                <Label htmlFor="facebook" className="cursor-pointer">
                  Facebook
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="tiktok"
                  checked={shareToSocial.tiktok}
                  onCheckedChange={(checked) =>
                    setShareToSocial({ ...shareToSocial, tiktok: !!checked })
                  }
                />
                <Label htmlFor="tiktok" className="cursor-pointer">
                  TikTok
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="linkedin"
                  checked={shareToSocial.linkedin}
                  onCheckedChange={(checked) =>
                    setShareToSocial({ ...shareToSocial, linkedin: !!checked })
                  }
                />
                <Label htmlFor="linkedin" className="cursor-pointer">
                  LinkedIn
                </Label>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-2">
            <Button
              variant="outline"
              className="flex-1 rounded-full border-2 border-purple-300"
              onClick={onClose}
            >
              Cancel
            </Button>
            <Button
              className="flex-1 rounded-full bg-gradient-to-r from-pink-400 to-purple-500 hover:from-pink-500 hover:to-purple-600 text-white"
              onClick={handlePost}
            >
              Post
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
