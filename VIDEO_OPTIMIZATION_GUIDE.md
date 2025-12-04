# Video Optimization Guide for Portfolio

## 🎯 Current Status
Your videos are **25MB+ each**, which is too large for web. Here's how to optimize them before publishing.

## ✅ Code Optimizations (Already Implemented)

I've already added the following optimizations to your code:

1. **Lazy Loading** - Videos only load when they're about to enter the viewport (50px before)
2. **Preload="metadata"** - Only loads video metadata, not the full file
3. **Poster Image Support** - Can show a thumbnail while video loads
4. **Loading Spinner** - Shows a spinner while video is loading

## 📹 Video Compression Recommendations

### Option 1: Using FFmpeg (Recommended - Best Quality/Size Ratio)

```bash
# Install FFmpeg first: https://ffmpeg.org/download.html

# For MagicSketch video
ffmpeg -i magicSketchDemo.mp4 \
  -c:v libx264 \
  -preset slow \
  -crf 28 \
  -vf "scale=1080:2424:force_original_aspect_ratio=decrease" \
  -c:a aac \
  -b:a 128k \
  -movflags +faststart \
  -pix_fmt yuv420p \
  magicSketchDemo_optimized.mp4

# For Rootvestor video
ffmpeg -i RV_Mock_video.mp4 \
  -c:v libx264 \
  -preset slow \
  -crf 28 \
  -vf "scale=1080:2424:force_original_aspect_ratio=decrease" \
  -c:a aac \
  -b:a 128k \
  -movflags +faststart \
  -pix_fmt yuv420p \
  RV_Mock_video_optimized.mp4
```

**Settings Explained:**
- `crf 28`: Quality setting (18-28 is good, lower = better quality but larger file)
- `preset slow`: Better compression (slower encoding, smaller file)
- `scale=1080:2424`: Matches your video dimensions
- `movflags +faststart`: Enables progressive download (starts playing before fully loaded)
- `pix_fmt yuv420p`: Ensures compatibility with all browsers

**Expected Results:** Should reduce file size by **60-80%** (from 25MB to 5-10MB)

### Option 2: Using HandBrake (GUI Tool - Easier)

1. Download HandBrake: https://handbrake.fr/
2. Open your video
3. Use these settings:
   - **Preset:** Fast 1080p30 or Web/YouTube 1080p30
   - **Video Codec:** H.264 (x264)
   - **Quality:** RF 28 (or adjust slider to ~22-28)
   - **Framerate:** Same as source (or 30fps max)
   - **Dimensions:** 1080x2424 (or keep original)
   - **Web Optimized:** ✅ Check this box
4. Click "Start Encode"

### Option 3: Online Tools (Quick but less control)

- **CloudConvert**: https://cloudconvert.com/mp4-compressor
- **FreeConvert**: https://www.freeconvert.com/video-compressor
- **Clideo**: https://clideo.com/compress-video

**Note:** Online tools may have file size limits and privacy concerns.

## 🖼️ Create Poster Images (Recommended)

Create a thumbnail/poster image for each video to show while loading:

```bash
# Extract first frame as poster image
ffmpeg -i magicSketchDemo.mp4 -ss 00:00:01 -vframes 1 magicSketchDemo_poster.jpg
ffmpeg -i RV_Mock_video.mp4 -ss 00:00:01 -vframes 1 RV_Mock_video_poster.jpg

# Optimize the poster images
# Use TinyPNG or similar to compress them
```

Then add to your components:
```tsx
<AppShowcase
  phoneVideoSrc="/videos/magicSketchDemo_optimized.mp4"
  phoneVideoPoster="/screenshots/magicSketchDemo_poster.jpg"
  phoneVideoPlaybackRate={2}
/>
```

## 📊 Target File Sizes

| Video | Current | Target | Notes |
|-------|---------|--------|-------|
| MagicSketch | 25MB+ | 3-8MB | Short demo, can be more aggressive |
| Rootvestor | 25MB+ | 5-10MB | Longer video, may need higher quality |

**General Rule:** Aim for **< 10MB per video** for good web performance.

## 🚀 Additional Optimizations

### 1. Use Multiple Quality Levels (Advanced)

Create multiple versions and let the browser choose:
```html
<video>
  <source src="video-1080p.mp4" type="video/mp4" media="(min-width: 1920px)">
  <source src="video-720p.mp4" type="video/mp4" media="(min-width: 1280px)">
  <source src="video-480p.mp4" type="video/mp4">
</video>
```

### 2. Consider WebM Format (Modern Browsers)

WebM often provides better compression:
```bash
ffmpeg -i input.mp4 -c:v libvpx-vp9 -crf 30 -b:v 0 -c:a libopus output.webm
```

Then use:
```tsx
<video>
  <source src="video.webm" type="video/webm">
  <source src="video.mp4" type="video/mp4">
</video>
```

### 3. Host Videos on CDN (For Production)

For production, consider:
- **Cloudflare Stream** (free tier available)
- **Vimeo** (unlisted videos)
- **YouTube** (unlisted, embed)
- **AWS S3 + CloudFront**
- **Bunny.net** (affordable CDN)

## ✅ Pre-Publish Checklist

- [ ] Compress both videos to < 10MB each
- [ ] Test videos load and play correctly
- [ ] Create poster images for both videos
- [ ] Test on slow 3G connection (Chrome DevTools)
- [ ] Verify videos only load when scrolled into view
- [ ] Check mobile performance
- [ ] Test autoplay works (muted videos)

## 🧪 Testing Performance

1. **Chrome DevTools:**
   - Open DevTools → Network tab
   - Throttle to "Slow 3G"
   - Reload page and check video loading

2. **Lighthouse:**
   - Run Lighthouse audit
   - Check "Performance" score
   - Should be > 90 with optimized videos

3. **PageSpeed Insights:**
   - https://pagespeed.web.dev/
   - Test your deployed site

## 📝 Quick Start Commands

```bash
# Navigate to videos folder
cd client/public/videos

# Compress MagicSketch video
ffmpeg -i magicSketchDemo.mp4 -c:v libx264 -preset slow -crf 28 -vf "scale=1080:2424:force_original_aspect_ratio=decrease" -c:a aac -b:a 128k -movflags +faststart -pix_fmt yuv420p magicSketchDemo_optimized.mp4

# Compress Rootvestor video
ffmpeg -i RV_Mock_video.mp4 -c:v libx264 -preset slow -crf 28 -vf "scale=1080:2424:force_original_aspect_ratio=decrease" -c:a aac -b:a 128k -movflags +faststart -pix_fmt yuv420p RV_Mock_video_optimized.mp4

# Create poster images
ffmpeg -i magicSketchDemo_optimized.mp4 -ss 00:00:01 -vframes 1 -vf "scale=1080:2424" ../screenshots/magicSketchDemo_poster.jpg
ffmpeg -i RV_Mock_video_optimized.mp4 -ss 00:00:01 -vframes 1 -vf "scale=1080:2424" ../screenshots/RV_Mock_video_poster.jpg

# Replace original files (backup first!)
# mv magicSketchDemo.mp4 magicSketchDemo_original.mp4
# mv magicSketchDemo_optimized.mp4 magicSketchDemo.mp4
# mv RV_Mock_video.mp4 RV_Mock_video_original.mp4
# mv RV_Mock_video_optimized.mp4 RV_Mock_video.mp4
```

## 💡 Pro Tips

1. **Keep original videos** - Don't delete them, you might need them later
2. **Test on real devices** - Especially mobile devices with slower connections
3. **Monitor file sizes** - Keep them under 10MB for best performance
4. **Use poster images** - Makes the page feel faster even if video takes time to load
5. **Consider video length** - Shorter videos = smaller files. 10-15 seconds is ideal for demos

## 🆘 Troubleshooting

**Video looks pixelated after compression?**
- Lower the CRF value (try 24 instead of 28)
- Use `preset veryslow` instead of `slow` (takes longer but better quality)

**File size still too large?**
- Reduce resolution (try 720p instead of 1080p)
- Lower framerate (if video is 60fps, try 30fps)
- Increase CRF to 30-32 (more compression, lower quality)

**Video won't play?**
- Check browser console for errors
- Verify video codec is H.264
- Ensure `movflags +faststart` is included
- Test in different browsers

