import { useEffect, useState } from "react";
import { videoUrl } from "../content";

export type PageId = 1 | 2 | 3;

export type VideoPreload = {
  progress: number;
  blobUrls: Partial<Record<PageId, string>>;
  page1Ready: boolean;
  allReady: boolean;
};

const PAGES: PageId[] = [1, 2, 3];

function injectPreloadLinks(): void {
  for (const page of PAGES) {
    const href = videoUrl(page);
    if (document.querySelector(`link[rel="preload"][href="${href}"]`)) {
      continue;
    }
    const link = document.createElement("link");
    link.rel = "preload";
    link.as = "video";
    link.href = href;
    link.type = "video/mp4";
    document.head.appendChild(link);
  }
}

async function fetchWithProgress(
  url: string,
  onBytes: (loaded: number, total: number) => void,
): Promise<Blob> {
  const response = await fetch(url, { cache: "force-cache" });
  if (!response.ok) {
    throw new Error(`Failed to load ${url}: ${response.status}`);
  }

  const total = Number(response.headers.get("content-length")) || 0;
  if (!response.body) {
    const blob = await response.blob();
    onBytes(blob.size, blob.size);
    return blob;
  }

  const reader = response.body.getReader();
  const chunks: BlobPart[] = [];
  let loaded = 0;

  while (true) {
    const { done, value } = await reader.read();
    if (done) {
      break;
    }
    chunks.push(value);
    loaded += value.byteLength;
    onBytes(loaded, total || loaded);
  }

  return new Blob(chunks, { type: "video/mp4" });
}

export function useVideoPreload(): VideoPreload {
  const [state, setState] = useState<VideoPreload>({
    progress: 0,
    blobUrls: {},
    page1Ready: false,
    allReady: false,
  });

  useEffect(() => {
    injectPreloadLinks();

    const loaded = [0, 0, 0];
    const totals = [0, 0, 0];
    const blobUrls: Partial<Record<PageId, string>> = {};
    let cancelled = false;

    const publish = () => {
      if (cancelled) {
        return;
      }
      const received = loaded.reduce((sum, value) => sum + value, 0);
      const expected = totals.reduce((sum, value) => sum + value, 0);
      setState({
        progress: expected > 0 ? Math.min(1, received / expected) : 0,
        blobUrls: { ...blobUrls },
        page1Ready: Boolean(blobUrls[1]),
        allReady: Boolean(blobUrls[1] && blobUrls[2] && blobUrls[3]),
      });
    };

    const loadPage = async (page: PageId, index: number) => {
      const blob = await fetchWithProgress(videoUrl(page), (received, expected) => {
        loaded[index] = received;
        totals[index] = expected || received;
        publish();
      });
      if (cancelled) {
        return;
      }
      blobUrls[page] = URL.createObjectURL(blob);
      loaded[index] = Math.max(loaded[index], totals[index]);
      publish();
    };

    const run = async () => {
      try {
        await loadPage(1, 0);
        await Promise.all([loadPage(2, 1), loadPage(3, 2)]);
      } catch (error) {
        console.warn("Video preload failed; falling back to network playback", error);
        if (!cancelled) {
          setState((current) => ({
            ...current,
            page1Ready: true,
            progress: Math.max(current.progress, 1),
          }));
        }
      }
    };

    void run();

    return () => {
      cancelled = true;
    };
  }, []);

  return state;
}

export function srcForPage(preload: VideoPreload, page: PageId): string {
  return preload.blobUrls[page] ?? videoUrl(page);
}
