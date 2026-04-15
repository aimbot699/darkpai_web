import React from 'react';

const BackgroundVideo = () => {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden bg-black pointer-events-none">
      <iframe
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 min-w-full min-h-full w-[177.77777778vh] h-[56.25vw] brightness-[0.7] contrast-[1.15] saturate-[1.1] pointer-events-none"
        src="https://www.youtube.com/embed/Ulm_Z646eBg?autoplay=1&mute=1&loop=1&controls=0&showinfo=0&autohide=1&modestbranding=1&rel=0&playlist=Ulm_Z646eBg&vq=hd2160&iv_load_policy=3&disablekb=1&fs=0"
        frameBorder="0"
        allow="autoplay; encrypted-media"
        allowFullScreen
        loading="eager"
        title="Background Video"
      ></iframe>
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30" />
    </div>
  );
};

export default BackgroundVideo;
