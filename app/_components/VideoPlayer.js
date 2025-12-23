"use client";

import MuxPlayer from "@mux/mux-player-react";

export default function VideoPlayer({ videoId, title }) {
  return (
    <div className="aspect-video w-full overflow-hidden bg-black">
      <MuxPlayer
        playbackId={videoId}
        accentColor="#3b82f6"
        autoPlay={false}
        streamType="on-demand"
        metadata={{ video_title: title }}
        style={{ height: "100%", width: "100%" }}
      />
    </div>
  );
}
