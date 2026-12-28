"use client";

import { useCallback, useEffect, useRef, useState } from "react";

interface UseConstructionVideoOptions {
  src: string;
  enabled: boolean;
}

interface UseConstructionVideoResult {
  videoRef: React.RefObject<HTMLVideoElement | null>;
  videoSrc: string;
  loadProgress: number;
  isVideoReady: boolean;
  hasError: boolean;
  seekToProgress: (progress: number) => void;
}

/**
 * Efficiently preloads the construction MP4 as an in-memory Blob URL for instant,
 * zero-flicker random seeking in both forward and reverse scroll directions.
 * Uses a seeked-event pending queue so overlapping seeks never stutter or drop frames.
 */
export function useConstructionVideo({
  src,
  enabled,
}: UseConstructionVideoOptions): UseConstructionVideoResult {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [videoSrc, setVideoSrc] = useState<string>("");
  const [loadProgress, setLoadProgress] = useState<number>(0);
  const [isVideoReady, setIsVideoReady] = useState<boolean>(false);
  const [hasError, setHasError] = useState<boolean>(false);

  const objectUrlRef = useRef<string | null>(null);
  const durationRef = useRef<number>(0);
  const pendingTimeRef = useRef<number | null>(null);
  const latestProgressRef = useRef<number>(0);
  const unlockedRef = useRef<boolean>(false);

  // Preload video into Blob URL for zero-latency local scrubbing
  useEffect(() => {
    if (!enabled) return;

    const controller = new AbortController();
    let cancelled = false;

    async function preloadBlob() {
      try {
        const response = await fetch(src, { signal: controller.signal });
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }

        const contentLength = Number(response.headers.get("content-length") || 0);
        if (!response.body || !contentLength) {
          const blob = await response.blob();
          if (cancelled) return;
          const url = URL.createObjectURL(blob);
          objectUrlRef.current = url;
          setLoadProgress(1);
          setVideoSrc(url);
          return;
        }

        const reader = response.body.getReader();
        const chunks: BlobPart[] = [];
        let received = 0;

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          if (cancelled) return;
          chunks.push(value);
          received += value.byteLength;
          setLoadProgress(Math.min(0.99, received / contentLength));
        }

        if (cancelled) return;
        const blob = new Blob(chunks, { type: "video/mp4" });
        const url = URL.createObjectURL(blob);
        objectUrlRef.current = url;
        setLoadProgress(1);
        setVideoSrc(url);
      } catch (err) {
        if (controller.signal.aborted || cancelled) return;
        // Fallback smoothly to direct streaming URL
        console.warn("Falling back to direct video source:", err);
        setLoadProgress(1);
        setVideoSrc(src);
      }
    }

    preloadBlob();

    return () => {
      cancelled = true;
      controller.abort();
      if (objectUrlRef.current) {
        URL.revokeObjectURL(objectUrlRef.current);
        objectUrlRef.current = null;
      }
    };
  }, [src, enabled]);

  const applySeek = useCallback((targetTime: number) => {
    const video = videoRef.current;
    if (!video || !durationRef.current) return;

    const clamped = Math.max(0, Math.min(durationRef.current - 0.001, targetTime));
    if (Math.abs(video.currentTime - clamped) < 0.012) return;

    if (video.seeking) {
      pendingTimeRef.current = clamped;
      return;
    }

    pendingTimeRef.current = null;
    try {
      video.currentTime = clamped;
    } catch {
      pendingTimeRef.current = clamped;
    }
  }, []);

  const seekToProgress = useCallback(
    (progress: number) => {
      const clampedProgress = Math.max(0, Math.min(1, progress));
      latestProgressRef.current = clampedProgress;
      const video = videoRef.current;
      if (!video || !durationRef.current) return;
      if (!video.paused) video.pause();
      applySeek(clampedProgress * durationRef.current);
    },
    [applySeek]
  );

  // Bind metadata, frame-ready, seek queue, and mobile unlock handlers
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !videoSrc) return;

    const handleLoadedMetadata = () => {
      if (Number.isFinite(video.duration) && video.duration > 0) {
        durationRef.current = video.duration;
      }
      video.pause();
      // Immediately align with current scroll progress
      applySeek(latestProgressRef.current * (durationRef.current || 0));
    };

    const handleCanPlay = () => {
      video.pause();
      setIsVideoReady(true);
      applySeek(latestProgressRef.current * (durationRef.current || 0));
    };

    const handleSeeked = () => {
      if (pendingTimeRef.current !== null) {
        const next = pendingTimeRef.current;
        pendingTimeRef.current = null;
        if (Math.abs(video.currentTime - next) >= 0.012) {
          applySeek(next);
        }
      }
    };

    const handleError = () => {
      setHasError(true);
    };

    // Mobile Safari requires one user interaction gesture to prime frame decoding on paused video
    const unlockMobileDecode = () => {
      if (unlockedRef.current || !video) return;
      unlockedRef.current = true;
      const playPromise = video.play();
      if (playPromise && typeof playPromise.then === "function") {
        playPromise
          .then(() => {
            video.pause();
            applySeek(latestProgressRef.current * (durationRef.current || 0));
          })
          .catch(() => {
            // Silently ignore autoplay blocks; seeking still works on desktop & modern mobile
          });
      }
    };

    video.addEventListener("loadedmetadata", handleLoadedMetadata);
    video.addEventListener("loadeddata", handleCanPlay);
    video.addEventListener("canplay", handleCanPlay);
    video.addEventListener("seeked", handleSeeked);
    video.addEventListener("error", handleError);
    window.addEventListener("touchstart", unlockMobileDecode, { passive: true, once: true });

    if (video.readyState >= 1) {
      handleLoadedMetadata();
    }
    if (video.readyState >= 2) {
      handleCanPlay();
    }

    return () => {
      video.removeEventListener("loadedmetadata", handleLoadedMetadata);
      video.removeEventListener("loadeddata", handleCanPlay);
      video.removeEventListener("canplay", handleCanPlay);
      video.removeEventListener("seeked", handleSeeked);
      video.removeEventListener("error", handleError);
      window.removeEventListener("touchstart", unlockMobileDecode);
    };
  }, [videoSrc, applySeek]);

  return {
    videoRef,
    videoSrc,
    loadProgress,
    isVideoReady,
    hasError,
    seekToProgress,
  };
}
