// Live demos run in the hosted app; docs only render the iframe wrappers.
const radarDemoFrame = (label, children, caption) => (
  <div className="not-prose my-6 overflow-hidden rounded-xl border border-zinc-950/10 dark:border-white/10">
    <div className="flex items-center justify-between border-b border-zinc-950/10 px-4 py-2 text-xs text-zinc-950/60 dark:border-white/10 dark:text-white/60">
      <span>{label}</span>
      <span>Live demo</span>
    </div>
    {children}
    {caption ? (
      <div className="border-t border-zinc-950/10 px-4 py-2 text-xs text-zinc-950/60 dark:border-white/10 dark:text-white/60">
        {caption}
      </div>
    ) : null}
  </div>
);

// Keep the iframe URL stable while forwarding subsequent theme changes.
const useRadarDemoTheme = (iframeSrc, iframeRef) => {
  const [src, setSrc] = useState(null);
  const sendTheme = () => {
    const theme = document.documentElement.classList.contains('dark') ? 'dark' : 'light';
    iframeRef.current?.contentWindow?.postMessage(
      { type: 'radar-demo-theme', theme },
      new URL(iframeSrc, window.location.href).origin,
    );
  };

  useEffect(() => {
    const url = new URL(iframeSrc, window.location.href);
    url.searchParams.set('theme', document.documentElement.classList.contains('dark') ? 'dark' : 'light');
    setSrc(url.href);
    const observer = new MutationObserver(sendTheme);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, [iframeSrc]);

  return { src, onLoad: sendTheme };
};

export const RadarMapDemo = ({
  height = 400,
  label = 'Radar.ui.map()',
  iframeSrc = 'https://maps-demo.radar.com/map',
}) => {
  const iframeRef = useRef(null);
  const { src, onLoad } = useRadarDemoTheme(iframeSrc, iframeRef);
  return radarDemoFrame(
    label,
    src ? <iframe
      className="bg-transparent dark:[color-scheme:dark]"
      ref={iframeRef}
      onLoad={onLoad}
      src={src}
      title={label}
      width="100%"
      height={height}
      style={{ display: 'block', border: 0 }}
      allowFullScreen
    /> : null,
  );
};

export const RadarAutocompleteDemo = ({
  label = 'Radar.ui.autocomplete()',
  iframeSrc = 'https://maps-demo.radar.com/autocomplete',
}) => {
  const containerRef = useRef(null);
  const [iframeHeight, setIframeHeight] = useState(400);
  const { src, onLoad } = useRadarDemoTheme(iframeSrc, containerRef);

  useEffect(() => {
    const handleHeight = (event) => {
      if (event.origin !== new URL(iframeSrc, window.location.href).origin ||
          event.source !== containerRef.current?.contentWindow ||
          event.data?.type !== 'radar-autocomplete-height') return;
      const height = event.data.height;
      if (typeof height === 'number' && Number.isFinite(height)) {
        setIframeHeight(Math.max(120, Math.min(1200, height)));
      }
    };
    window.addEventListener('message', handleHeight);
    return () => window.removeEventListener('message', handleHeight);
  }, [iframeSrc]);

  return radarDemoFrame(
    label,
    src ? <iframe
      className="bg-transparent dark:[color-scheme:dark]"
      ref={containerRef}
      onLoad={onLoad}
      src={src}
      title={label}
      width="100%"
      height={iframeHeight}
      style={{ display: 'block', border: 0 }}
    /> : null,
  );
};

export const RadarStoreLocatorDemo = ({
  height = 540,
  label = 'Radar.ui.autocomplete() + Radar.ui.map()',
  iframeSrc = 'https://maps-demo.radar.com/store-locator',
  caption = 'This demo searches Places for cafes. Your locator searches your own locations with Radar.searchGeofences().',
}) => {
  const iframeRef = useRef(null);
  const { src, onLoad } = useRadarDemoTheme(iframeSrc, iframeRef);
  return radarDemoFrame(
    label,
    src ? <iframe
      className="bg-transparent dark:[color-scheme:dark]"
      ref={iframeRef}
      onLoad={onLoad}
      src={src}
      title={label}
      width="100%"
      height={height}
      style={{ display: 'block', border: 0 }}
    /> : null,
    caption,
  );
};
