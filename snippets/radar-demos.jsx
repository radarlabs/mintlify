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

// The demo app renders its base map in radar-dark-v1 when the URL has ?theme=dark.
// Returns null until the page has mounted, so the iframe loads once with the right theme,
// and follows the docs theme switch after that.
const useRadarDemoSrc = (iframeSrc) => {
  const [dark, setDark] = useState(null);

  useEffect(() => {
    const root = document.documentElement;
    const update = () => setDark(root.classList.contains('dark'));
    update();
    const observer = new MutationObserver(update);
    observer.observe(root, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  if (dark === null) return undefined;
  return dark ? `${iframeSrc}?theme=dark` : iframeSrc;
};

export const RadarMapDemo = ({
  height = 400,
  label = 'Radar.ui.map()',
  iframeSrc = 'https://maps-demo.radar.com/map',
}) => {
  const src = useRadarDemoSrc(iframeSrc);
  return radarDemoFrame(
    label,
    <iframe
      src={src}
      title={label}
      width="100%"
      height={height}
      style={{ display: 'block', border: 0 }}
      allowFullScreen
    />,
  );
};

export const RadarAutocompleteDemo = ({
  label = 'Radar.ui.autocomplete()',
  iframeSrc = 'https://maps-demo.radar.com/autocomplete',
}) => {
  const containerRef = useRef(null);
  const [iframeHeight, setIframeHeight] = useState(400);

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
    <iframe
      ref={containerRef}
      src={iframeSrc}
      title={label}
      width="100%"
      height={iframeHeight}
      style={{ display: 'block', border: 0 }}
    />,
  );
};

export const RadarStoreLocatorDemo = ({
  height = 540,
  label = 'Radar.ui.autocomplete() + Radar.ui.map()',
  iframeSrc = 'https://maps-demo.radar.com/store-locator',
  caption = 'This demo searches Places for cafes. Your locator searches your own locations with Radar.searchGeofences().',
}) => {
  const src = useRadarDemoSrc(iframeSrc);
  return radarDemoFrame(
    label,
    <iframe
      src={src}
      title={label}
      width="100%"
      height={height}
      style={{ display: 'block', border: 0 }}
    />,
    caption,
  );
};
