// Live demos for the docs. Each demo is a small web page that lives in this repo and runs in an
// iframe, so it shows up in local preview and on PR preview links like any other docs change.
//
// To embed a demo in a page:
//
//   import { RadarDemo } from '/snippets/radar-demos.jsx';
//
//   <RadarDemo
//     label="Radar.ui.map()"
//     height={400}
//     html={`<div id="map" style="height: 100%"></div>`}
//     js={`
//       const map = Radar.ui.map({ container: 'map', style: mapStyle, center: [-73.9905, 40.7359], zoom: 14 });
//     `}
//   />
//
// Inside `js`, the Radar web SDK is loaded and initialized, and these are defined:
//   Radar     the SDK, with the maps and autocomplete plugins
//   dark      true when the docs are in dark mode
//   mapStyle  'radar-dark-v1' in dark mode, 'radar-default-v1' otherwise
//
// The demos use a publishable test key that is limited to these demos.

const RADAR_DEMO_KEY = 'org_test_pk_7e1e22718af02cb9ed4a01233556999c2c02c947';

// The demo iframe inherits the docs' Content Security Policy, which only allows workers from this
// site or from blobs. Maps plugin v1.2.0 loads its worker from js.radar.com, so stay on v1.1.0.
const RADAR_DEMO_ASSETS = {
  css: [
    'https://js.radar.com/maps/v1.1.0/radar-maps.css',
    'https://js.radar.com/autocomplete/v1.2.0/radar-autocomplete.css',
  ],
  js: [
    'https://js.radar.com/v5.3.0/radar.min.js',
    'https://js.radar.com/maps/v1.1.0/radar-maps.min.js',
    'https://js.radar.com/autocomplete/v1.2.0/radar-autocomplete.min.js',
  ],
};

// Styles every demo starts with. They follow the docs' colors in each theme.
const RADAR_DEMO_BASE_CSS = `
  html, body { margin: 0; padding: 0; height: 100%; }
  body {
    font: 400 14px/1.5 Graphik, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    -webkit-font-smoothing: antialiased;
    background: #F8F8F8;
    color: #000001;
  }
  .dark body { background: #131415; color: #F6FAFC; }
  .muted { color: #5F636C; }
  .dark .muted { color: #A8ABB0; }
  .error { padding: 24px 16px; }
  .radar-autocomplete-input { font-family: inherit; }
`;

// Build the page that runs inside the iframe.
const radarDemoDocument = ({ html, js, css, dark, autoHeight }) => {
  const end = '<' + '/script>';
  const links = RADAR_DEMO_ASSETS.css.map((href) => `<link rel="stylesheet" href="${href}">`).join('');
  const scripts = RADAR_DEMO_ASSETS.js.map((src) => `<script src="${src}">${end}`).join('');

  // Report the content height to the docs page, so that an auto-height demo fits its content,
  // including a dropdown that opens below the last element.
  const reportHeight = `
    const reportHeight = () => {
      let bottom = 0;
      document.body.querySelectorAll('*').forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.width && rect.height) bottom = Math.max(bottom, rect.bottom + window.scrollY);
      });
      parent.postMessage({ type: 'radar-demo-height', height: Math.ceil(bottom) }, '*');
    };
    new MutationObserver(reportHeight).observe(document.body, { childList: true, subtree: true, attributes: true, characterData: true });
    new ResizeObserver(reportHeight).observe(document.body);
    window.addEventListener('resize', reportHeight);
    reportHeight();
  `;

  return `<!doctype html>
<html lang="en" class="${dark ? 'dark' : ''}" style="color-scheme: ${dark ? 'dark' : 'light'}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
${links}
<style>${RADAR_DEMO_BASE_CSS}${autoHeight ? 'html, body { height: auto; }' : ''}${css || ''}</style>
</head>
<body>
${html || ''}
${scripts}
<script>
(async () => {
  const dark = ${dark ? 'true' : 'false'};
  const mapStyle = dark ? 'radar-dark-v1' : 'radar-default-v1';
  try {
    if (!window.Radar) throw new Error('The Radar SDK did not load.');
    Radar.initialize('${RADAR_DEMO_KEY}');
    ${js || ''}
  } catch (err) {
    console.error(err);
    document.body.innerHTML = '<p class="error muted">The demo could not load. Check your connection and reload the page.</p>';
  }
  ${autoHeight ? reportHeight : ''}
})();
${end}
</body>
</html>`;
};

// A demo in a labeled frame.
//   label    text shown at the top left of the frame, usually the method the demo shows
//   caption  optional text under the demo
//   height   a number of pixels, or "auto" to fit the content
//   html     the demo's markup
//   js       the demo's script (see the top of this file for what is defined)
//   css      optional extra styles
export const RadarDemo = ({ label, caption, height = 400, html = '', js = '', css = '' }) => {
  const iframeRef = useRef(null);
  const autoHeight = height === 'auto';
  const [dark, setDark] = useState(null);
  const [contentHeight, setContentHeight] = useState(120);

  // Follow the docs theme. The iframe is rebuilt when the theme changes.
  useEffect(() => {
    const root = document.documentElement;
    const update = () => setDark(root.classList.contains('dark'));
    update();
    const observer = new MutationObserver(update);
    observer.observe(root, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!autoHeight) return undefined;
    const onMessage = (event) => {
      if (!iframeRef.current || event.source !== iframeRef.current.contentWindow) return;
      if (!event.data || event.data.type !== 'radar-demo-height') return;
      const next = event.data.height;
      if (typeof next === 'number' && Number.isFinite(next)) {
        setContentHeight(Math.max(120, Math.min(1200, next)));
      }
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [autoHeight]);

  const frameHeight = autoHeight ? contentHeight : height;

  return (
    <div className="not-prose my-6 overflow-hidden rounded-xl border border-zinc-950/10 dark:border-white/10">
      <div className="flex items-center justify-between border-b border-zinc-950/10 px-4 py-2 text-xs text-zinc-950/60 dark:border-white/10 dark:text-white/60">
        <span>{label}</span>
        <span>Live demo</span>
      </div>
      {dark === null ? (
        <div style={{ height: frameHeight }} />
      ) : (
        <iframe
          ref={iframeRef}
          key={dark ? 'dark' : 'light'}
          title={label}
          srcDoc={radarDemoDocument({ html, js, css, dark, autoHeight })}
          width="100%"
          height={frameHeight}
          style={{ display: 'block', border: 0 }}
          allowFullScreen
        />
      )}
      {caption ? (
        <div className="border-t border-zinc-950/10 px-4 py-2 text-xs text-zinc-950/60 dark:border-white/10 dark:text-white/60">
          {caption}
        </div>
      ) : null}
    </div>
  );
};

// A map with one marker.
export const RadarMapDemo = ({
  center = [-73.9905, 40.7359],
  zoom = 14,
  markerText = 'Union Square',
  height = 400,
  label = 'Radar.ui.map()',
}) => (
  <RadarDemo
    label={label}
    height={height}
    html={`<div id="map" style="width: 100%; height: 100%"></div>`}
    js={`
      const center = ${JSON.stringify(center)};
      const map = Radar.ui.map({ container: 'map', style: mapStyle, center, zoom: ${JSON.stringify(zoom)} });
      Radar.ui.marker({ popup: { text: ${JSON.stringify(markerText)} } }).setLngLat(center).addTo(map);
    `}
  />
);

// An address field with autocomplete. Shows the fields of the selected address.
export const RadarAutocompleteDemo = ({
  placeholder = 'Start typing your address',
  label = 'Radar.ui.autocomplete()',
}) => (
  <RadarDemo
    label={label}
    height="auto"
    css={`
      .demo { padding: 16px; }
      #status { margin: 16px 0 0; }
      #fields { margin: 16px 0 0; display: grid; grid-template-columns: max-content minmax(0, 1fr); gap: 4px 16px; }
      #fields:empty { display: none; }
      #fields dt { font-family: 'Basis Grotesque Mono', ui-monospace, monospace; font-size: 12px; line-height: 21px; }
      #fields dd { margin: 0; overflow-wrap: anywhere; }
    `}
    html={`
      <section class="demo">
        <div id="address"></div>
        <p id="status" class="muted">Select a suggestion to see the fields Radar returns.</p>
        <dl id="fields"></dl>
      </section>
    `}
    js={`
      const names = ['formattedAddress', 'number', 'street', 'unit', 'city', 'stateCode', 'postalCode', 'countryCode', 'latitude', 'longitude'];
      const status = document.getElementById('status');
      const fields = document.getElementById('fields');
      Radar.ui.autocomplete({
        container: 'address',
        width: '100%',
        responsive: true,
        layers: ['address'],
        countryCode: 'US',
        placeholder: ${JSON.stringify(placeholder)},
        onSelection: (address) => {
          fields.replaceChildren();
          names.forEach((name) => {
            const value = address[name];
            if (value === undefined || value === null || value === '') return;
            const term = document.createElement('dt');
            term.className = 'muted';
            term.textContent = name;
            const description = document.createElement('dd');
            description.textContent = String(value);
            fields.append(term, description);
          });
          status.hidden = true;
        },
        onError: () => {
          status.hidden = false;
          status.textContent = 'Address search failed. Try again.';
        },
      });
    `}
  />
);

// A minimal locator: search for an address, then show nearby places on a map and in a list.
export const RadarStoreLocatorDemo = ({
  center = [-73.9905, 40.7359],
  zoom = 13,
  categories = 'cafe',
  height = 540,
  label = 'Radar.ui.autocomplete() + Radar.ui.map()',
  caption = 'This demo searches Places for cafes. Your locator searches your own locations with Radar.searchGeofences().',
}) => (
  <RadarDemo
    label={label}
    caption={caption}
    height={height}
    css={`
      .locator { display: flex; flex-direction: column; height: 100%; }
      .search { padding: 16px; position: relative; z-index: 2; }
      #map { flex: 1; min-height: 140px; }
      .results { flex-shrink: 0; padding: 12px 16px; max-height: 160px; overflow: auto; line-height: 20px; }
      .results p { margin: 0; }
      .results p:empty { display: none; }
      .results ul { margin: 0; padding: 0; list-style: none; display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: 4px; }
      .results li { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    `}
    html={`
      <section class="locator">
        <div class="search"><div id="search"></div></div>
        <div id="map"></div>
        <div class="results">
          <p id="status" class="muted">Loading nearby places</p>
          <ul id="places"></ul>
        </div>
      </section>
    `}
    js={`
      const center = ${JSON.stringify(center)};
      const zoom = ${JSON.stringify(zoom)};
      const status = document.getElementById('status');
      const list = document.getElementById('places');
      const map = Radar.ui.map({ container: 'map', style: mapStyle, center, zoom });
      let markers = [];
      let latest = 0;

      const search = async (lngLat) => {
        const request = ++latest;
        status.textContent = 'Searching';
        try {
          const result = await Radar.searchPlaces({
            near: { latitude: lngLat[1], longitude: lngLat[0] },
            radius: 2000,
            categories: [${JSON.stringify(categories)}],
            limit: 8,
          });
          if (request !== latest) return;
          markers.forEach((marker) => marker.remove());
          list.replaceChildren();
          const places = result.places || [];
          markers = places.map((place) => {
            const item = document.createElement('li');
            item.textContent = place.name;
            list.append(item);
            return Radar.ui.marker({ popup: { text: place.name } }).setLngLat(place.location.coordinates).addTo(map);
          });
          status.textContent = places.length ? '' : 'No places found near this address';
        } catch (err) {
          if (request === latest) status.textContent = 'The search failed. Try another address.';
        }
      };

      Radar.ui.autocomplete({
        container: 'search',
        width: '100%',
        responsive: true,
        placeholder: 'Address, city, or postal code',
        onSelection: (address) => {
          const lngLat = [address.longitude, address.latitude];
          map.flyTo({ center: lngLat, zoom });
          search(lngLat);
        },
      });
      search(center);
    `}
  />
);
