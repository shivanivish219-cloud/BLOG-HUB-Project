import { useEffect, useRef } from "react";
import Hls from "hls.js";

const API_ORIGIN = (
  import.meta.env.VITE_API_URL || "http://localhost:5000/api"
).replace(/\/api\/?$/, "");
const HLS_URL = `${API_ORIGIN}/hls/playlist.m3u8`;

export default function HLSPlayer() {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;

    if (!video) return;

    // Safari / browsers with native HLS support
    if (video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = HLS_URL;

      return;
    }

    // Chrome / Edge / Firefox → HLS.js
    if (Hls.isSupported()) {
      const hls = new Hls();

      hls.loadSource(HLS_URL);
      hls.attachMedia(video);

      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        console.log("✅ HLS manifest loaded");
      });

      hls.on(Hls.Events.ERROR, (event, data) => {
        console.error("❌ HLS error:", data);
      });

      return () => {
        hls.destroy();
      };
    }

    console.error("❌ HLS is not supported in this browser");
  }, []);

  return (
    <div style={{ maxWidth: "900px", margin: "40px auto" }}>
      <h2>🎬 HLS Video Test</h2>

      <video
        ref={videoRef}
        controls
        playsInline
        style={{
          width: "100%",
          borderRadius: "12px",
          background: "#000",
        }}
      />
    </div>
  );
}
