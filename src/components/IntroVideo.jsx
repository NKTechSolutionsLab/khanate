
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import vid from "../videos/intro_video1.mp4";

function IntroVideo({ onComplete }) {
  const overlayRef = useRef(null);
  const videoRef = useRef(null);
  const completedRef = useRef(false);

  useEffect(() => {
    const overlay = overlayRef.current;
    const video = videoRef.current;

    if (!overlay || !video) return;

    if (sessionStorage.getItem("khanate-intro")) {
      gsap.set(overlay, { display: "none" });
      onComplete?.();
      return;
    }

    let cancelled = false;

    const finishIntro = () => {
      if (completedRef.current) return;
      completedRef.current = true;

      sessionStorage.setItem("khanate-intro", "true");

      gsap.to(overlay, {
        opacity: 0,
        duration: 0.8,
        ease: "power2.inOut",
        onComplete: () => {
          gsap.set(overlay, { display: "none" });
          onComplete?.();
        },
      });
    };

    const startVideo = async () => {
      if (cancelled) return;

      video.volume = 1;
      video.muted = false;

      try {
        await video.play();
        console.log("Intro playing with sound");
      } catch (error) {
        if (cancelled) return;

        console.warn("Audible autoplay blocked:", error);

        video.muted = true;

        try {
          await video.play();
          console.log("Intro playing muted");
        } catch (playError) {
          console.error("Video playback failed:", playError);
          finishIntro();
        }
      }
    };

    video.addEventListener("ended", finishIntro);

    if (video.readyState >= 2) {
      startVideo();
    } else {
      video.addEventListener("canplay", startVideo, { once: true });
      video.load();
    }

    return () => {
      cancelled = true;
      video.removeEventListener("ended", finishIntro);
    };
  }, [onComplete]);

  if (sessionStorage.getItem("khanate-intro")) {
    return null;
  }

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[9999] flex h-[100dvh] w-screen items-center justify-center overflow-hidden bg-[#130207]"
    >
      <video
        ref={videoRef}
        src={vid}
        autoPlay
        muted
        playsInline
        preload="auto"
        controls={false}
        disablePictureInPicture
        className="h-auto w-full max-h-full object-contain md:h-full md:w-full md:object-cover lg:h-[calc(100dvh-32px)] lg:w-[calc(100vw-32px)] lg:rounded-2xl lg:object-contain"
      />
    </div>
  );
}

export default IntroVideo;
