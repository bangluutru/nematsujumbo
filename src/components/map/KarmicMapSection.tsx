import { useEffect, useMemo, useRef, useState } from 'react';
import * as maplibregl from 'maplibre-gl';
// maplibre-gl 6 loads its worker as a separate file; let Vite emit it and point MapLibre at it.
import maplibreWorkerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?url';
import { DICT, type Lang } from '../../i18n';
import {
  BOOTHS_47,
  MAJOR_CITY_ANCHORS,
  PREFECTURES_47,
  PREFECTURE_MAP,
} from '../../data/booths47';
import {
  EHO_2026_DEG,
  WEALTH_WEST_DEG,
  TAKARAKUJI_OFFICIAL_MAP_URL,
  buildAppleMapsDirectionsUrl,
  buildGoogleMapsDirectionsUrl,
  buildGoogleMapsNearbyLotteryUrl,
  scoreBoothKarmicMatch,
  type GeoPoint,
  type ScoredBooth,
} from '../../engine/karmicMap';
import type { NumerologyProfile } from '../../engine/numerology';
import {
  BoothPinIcon,
  SacredBoothCrownIcon,
  LocateCrosshairIcon,
  SearchBrushIcon,
  ArrowOutIcon,
  EhoCompassIcon,
} from '../icons';

interface KarmicMapSectionProps {
  lang: Lang;
  profile: NumerologyProfile;
}

type SortMode = 'karmic' | 'nearest' | 'sacred';

maplibregl.setWorkerUrl(maplibreWorkerUrl);

const OPENFREEMAP_STYLE = 'https://tiles.openfreemap.org/styles/positron';

export function KarmicMapSection({ lang, profile }: KarmicMapSectionProps) {
  const t = DICT[lang];
  const [origin, setOrigin] = useState<GeoPoint>({
    lat: 35.6895,
    lng: 139.6917,
    label: 'Tokyo (Shinjuku)',
  });
  const [locating, setLocating] = useState(false);
  const [geoStatus, setGeoStatus] = useState<string | null>(null);
  const [prefCode, setPrefCode] = useState<string>('ALL');
  const [sortMode, setSortMode] = useState<SortMode>('karmic');
  const [query, setQuery] = useState('');
  const [selectedBoothId, setSelectedBoothId] = useState<string>('tokyo-nishiginza');
  const [mapReady, setMapReady] = useState(false);
  const [mobileView, setMobileView] = useState<'map' | 'list'>('map');

  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const markersRef = useRef<maplibregl.Marker[]>([]);

  const scoredBooths = useMemo<ScoredBooth[]>(() => {
    const q = query.trim().toLowerCase();
    const list = BOOTHS_47.filter((b) => {
      if (prefCode !== 'ALL' && b.prefCode !== prefCode) return false;
      if (!q) return true;
      const pref = PREFECTURE_MAP.get(b.prefCode);
      const haystack = [
        b.nameJa,
        b.nameEn,
        b.cityJa,
        b.cityEn,
        pref?.ja ?? '',
        pref?.vi ?? '',
        pref?.en ?? '',
        b.specialties.join(' '),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    }).map((b) =>
      scoreBoothKarmicMatch(b, origin, profile.lifePath, profile.deity.preferredDirectionDeg)
    );

    list.sort((a, b) => {
      if (sortMode === 'nearest') return a.distanceKm - b.distanceKm;
      if (sortMode === 'sacred') {
        if (b.booth.isSacred !== a.booth.isSacred) return b.booth.isSacred ? 1 : -1;
        if (b.booth.reputationTier !== a.booth.reputationTier) {
          return b.booth.reputationTier - a.booth.reputationTier;
        }
        return b.karmicScore - a.karmicScore;
      }
      return b.karmicScore - a.karmicScore;
    });
    return list;
  }, [origin, prefCode, query, sortMode, profile.lifePath, profile.deity.preferredDirectionDeg]);

  const selectedScored = useMemo(() => {
    return scoredBooths.find((s) => s.booth.id === selectedBoothId) ?? scoredBooths[0] ?? null;
  }, [scoredBooths, selectedBoothId]);

  // Initialize MapLibre GL JS (free OpenFreeMap vector tiles, graceful fallback)
  useEffect(() => {
    const container = mapContainerRef.current;
    if (!container || mapRef.current) return;

    let map: maplibregl.Map | null = null;
    try {
      map = new maplibregl.Map({
        container,
        style: OPENFREEMAP_STYLE,
        center: [137.5, 36.2],
        zoom: 4.8,
        attributionControl: false,
      });
      map.addControl(new maplibregl.NavigationControl({ showCompass: true }), 'top-right');
      map.addControl(new maplibregl.AttributionControl({ compact: true }), 'bottom-right');
      map.on('load', () => setMapReady(true));
      mapRef.current = map;
    } catch {
      // Headless or WebGL-disabled environment gracefully falls back to card/compass view
      setMapReady(false);
    }

    return () => {
      markersRef.current.forEach((m) => m.remove());
      markersRef.current = [];
      map?.remove();
      mapRef.current = null;
    };
  }, []);

  // Sync booth pins onto MapLibre
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    markersRef.current.forEach((m) => m.remove());
    markersRef.current = [];

    // Origin marker
    const originEl = document.createElement('div');
    originEl.style.cssText =
      'width:16px;height:16px;border-radius:9999px;background:#1E4068;border:3px solid #FFFDF9;box-shadow:0 0 0 4px rgba(30,64,104,0.22);';
    const originMarker = new maplibregl.Marker({ element: originEl })
      .setLngLat([origin.lng, origin.lat])
      .addTo(map);
    markersRef.current.push(originMarker);

    for (const item of scoredBooths) {
      const { booth, karmicScore } = item;
      const isSelected = selectedScored?.booth.id === booth.id;
      const el = document.createElement('button');
      el.type = 'button';
      el.setAttribute('aria-label', `${booth.nameJa} (${karmicScore})`);
      el.style.cssText = `
        display:flex;align-items:center;justify-content:center;
        width:${isSelected ? '32px' : booth.isSacred ? '26px' : '20px'};
        height:${isSelected ? '32px' : booth.isSacred ? '26px' : '20px'};
        border-radius:9999px;
        border:2px solid #FFFDF9;
        background:${isSelected ? '#C82829' : booth.isSacred ? '#C68B00' : '#4A515B'};
        color:#FFFFFF;
        font-size:10px;
        font-weight:700;
        cursor:pointer;
        box-shadow:0 2px 8px rgba(26,29,33,0.28);
        transition:transform 140ms ease;
      `;
      el.textContent = booth.isSacred ? '★' : '';
      el.addEventListener('click', () => {
        setSelectedBoothId(booth.id);
      });

      const marker = new maplibregl.Marker({ element: el })
        .setLngLat([booth.lng, booth.lat])
        .addTo(map);
      markersRef.current.push(marker);
    }
  }, [scoredBooths, selectedScored, origin, mapReady]);

  // Resize MapLibre cleanly whenever mobile toggles back to map view
  useEffect(() => {
    if (mobileView !== 'map') return;
    const map = mapRef.current;
    if (!map) return;
    const id = requestAnimationFrame(() => map.resize());
    return () => cancelAnimationFrame(id);
  }, [mobileView]);

  // Smoothly fly map when selecting a booth
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !selectedScored) return;
    map.easeTo({
      center: [selectedScored.booth.lng, selectedScored.booth.lat],
      zoom: prefCode !== 'ALL' ? 11.5 : Math.max(map.getZoom(), 9.5),
      duration: 600,
    });
  }, [selectedScored, prefCode]);

  const handleGeolocate = () => {
    if (!navigator.geolocation) {
      setGeoStatus('GPS unavailable');
      return;
    }
    setLocating(true);
    setGeoStatus(null);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setOrigin({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
          label: 'GPS',
        });
        setLocating(false);
        setSortMode('nearest');
      },
      () => {
        setLocating(false);
        setGeoStatus(lang === 'ja' ? '位置情報が許可されませんでした' : lang === 'en' ? 'Location permission denied' : 'Chưa được cấp quyền GPS');
      },
      { enableHighAccuracy: false, timeout: 8000 }
    );
  };

  return (
    <section id="map" tabIndex={-1} className="scroll-mt-20 border-t border-[var(--seal-border)] py-8 sm:py-10">
      <div className="mb-5 sm:mb-6">
        <h2 className="font-display text-2xl font-bold text-[var(--ink)] sm:text-3xl">
          {t.map.sectionTitle}
        </h2>
        <p className="mt-1.5 max-w-3xl text-sm text-[var(--ink-secondary)]">
          {t.map.sectionSub}
        </p>
      </div>

      {/* Controls Bar */}
      <div className="washi-card p-3.5 sm:p-5">
        <div className="grid gap-3 md:grid-cols-12">
          {/* GPS + Quick City Anchors */}
          <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center md:col-span-7">
            <button
              type="button"
              onClick={handleGeolocate}
              disabled={locating}
              className="col-span-2 inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-[var(--aizome)] px-3.5 py-2 text-xs font-bold text-white transition hover:opacity-90 disabled:opacity-60 sm:w-auto"
            >
              <LocateCrosshairIcon size={16} className="text-white" />
              <span>{locating ? t.map.locatingBtn : t.map.locateBtn}</span>
            </button>

            <label htmlFor="anchor-city-select" className="sr-only">
              {t.map.anchorLabel}
            </label>
            <select
              id="anchor-city-select"
              value={`${origin.lat},${origin.lng}`}
              onChange={(e) => {
                const chosen = MAJOR_CITY_ANCHORS.find(
                  (c) => `${c.lat},${c.lng}` === e.target.value
                );
                if (chosen) {
                  setOrigin({
                    lat: chosen.lat,
                    lng: chosen.lng,
                    label: lang === 'ja' ? chosen.labelJa : lang === 'en' ? chosen.labelEn : chosen.labelVi,
                  });
                }
              }}
              className="w-full rounded-xl border border-[var(--seal-border-strong)] bg-[var(--washi-bg)] px-3 py-2 text-xs font-semibold text-[var(--ink)] sm:w-auto"
            >
              {MAJOR_CITY_ANCHORS.map((c) => (
                <option key={c.id} value={`${c.lat},${c.lng}`}>
                  {lang === 'ja' ? c.labelJa : lang === 'en' ? c.labelEn : c.labelVi}
                </option>
              ))}
            </select>

            <label htmlFor="pref-filter-select" className="sr-only">
              {t.map.prefFilterLabel}
            </label>
            <select
              id="pref-filter-select"
              value={prefCode}
              onChange={(e) => setPrefCode(e.target.value)}
              className="w-full rounded-xl border border-[var(--seal-border-strong)] bg-[var(--washi-bg)] px-3 py-2 text-xs font-semibold text-[var(--ink)] sm:w-auto"
            >
              <option value="ALL">{t.map.allPrefectures}</option>
              {PREFECTURES_47.map((p) => (
                <option key={p.code} value={p.code}>
                  {p.code}. {lang === 'ja' ? p.ja : `${p[lang]} (${p.ja})`}
                </option>
              ))}
            </select>
            {geoStatus && <span className="col-span-2 text-xs text-[var(--torii-text)]">{geoStatus}</span>}
          </div>

          {/* IME-Safe Search + Sort */}
          <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center md:col-span-5 md:justify-end">
            <div className="relative flex-1 min-w-[190px]">
              <SearchBrushIcon
                size={16}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--ink-muted)]"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  // Modern Web Guidance: IME-safe Enter handling for Japanese/Vietnamese
                  if (e.key === 'Enter') {
                    if (e.nativeEvent.isComposing || e.keyCode === 229) return;
                    e.preventDefault();
                  }
                }}
                placeholder={t.map.searchPlaceholder}
                aria-label={t.map.searchPlaceholder}
                className="w-full rounded-xl border border-[var(--seal-border-strong)] bg-[var(--washi-bg)] py-2 pl-9 pr-3 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)]"
              />
            </div>

            <div className="h-scroll-chips h-scroll-chips-md-wrap rounded-xl border border-[var(--seal-border)] bg-[var(--washi-bg)] p-1 text-xs">
              {(['karmic', 'nearest', 'sacred'] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setSortMode(mode)}
                  aria-pressed={sortMode === mode}
                  className={`min-h-[38px] rounded-lg px-3 py-1.5 font-semibold transition ${
                    sortMode === mode
                      ? 'bg-[var(--torii)] text-white'
                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                  }`}
                >
                  {mode === 'karmic'
                    ? t.map.sortKarmic
                    : mode === 'nearest'
                      ? t.map.sortNearest
                      : t.map.sortSacred}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile View Switcher (< 1024px): cleanly separates Map & Compass from Booth List */}
      <div className="mt-4 grid grid-cols-2 gap-2 rounded-xl border border-[var(--seal-border-strong)] bg-[var(--washi-muted)] p-1 lg:hidden">
        <button
          type="button"
          onClick={() => setMobileView('map')}
          aria-pressed={mobileView === 'map'}
          className={`inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg text-xs font-bold transition ${
            mobileView === 'map'
              ? 'bg-[var(--washi-card)] text-[var(--torii-text)] shadow-xs'
              : 'text-[var(--ink-secondary)]'
          }`}
        >
          <EhoCompassIcon size={16} />
          <span>{lang === 'ja' ? 'マップ・コンパス' : lang === 'en' ? 'Map & Compass' : 'Bản đồ & La bàn'}</span>
        </button>
        <button
          type="button"
          onClick={() => setMobileView('list')}
          aria-pressed={mobileView === 'list'}
          className={`inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg text-xs font-bold transition ${
            mobileView === 'list'
              ? 'bg-[var(--washi-card)] text-[var(--torii-text)] shadow-xs'
              : 'text-[var(--ink-secondary)]'
          }`}
        >
          <BoothPinIcon size={16} />
          <span>
            {lang === 'ja'
              ? `売り場一覧 (${scoredBooths.length})`
              : lang === 'en'
                ? `Booth List (${scoredBooths.length})`
                : `Danh sách (${scoredBooths.length})`}
          </span>
        </button>
      </div>

      {/* Main Split: Map + Compass on Left, Ranked Booth List on Right */}
      <div className="mt-4 grid gap-5 lg:mt-5 lg:grid-cols-12">
        <div className={`space-y-4 lg:col-span-7 ${mobileView === 'list' ? 'hidden lg:block' : ''}`}>
          {/* Interactive MapLibre Container */}
          <div className="washi-card relative overflow-hidden">
            <div
              ref={mapContainerRef}
              className="h-[290px] w-full bg-[#EFECE5] sm:h-[400px]"
              aria-label="Interactive Map of Japan Takarakuji Booths"
            />
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--seal-border)] bg-[var(--washi-card)] px-4 py-2.5 text-xs text-[var(--ink-muted)]">
              <span className="font-semibold text-[var(--ink)]">
                <strong className="font-ticket text-[var(--torii-text)]">{scoredBooths.length}</strong>{' '}
                {t.map.prefCountLabel}
              </span>
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#C68B00]" /> {t.map.sacredBadge}
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#1E4068]" /> Origin
                </span>
              </div>
            </div>
          </div>

          {/* Live 2026 Eho Compass & Selected Booth Detail */}
          {selectedScored && (
            <div className="washi-card p-5">
              <div className="grid items-center gap-5 sm:grid-cols-12">
                {/* Custom SVG Live Fortune Compass */}
                <div className="flex flex-col items-center sm:col-span-4">
                  <svg
                    viewBox="0 0 160 160"
                    className="h-36 w-36"
                    role="img"
                    aria-label={`${t.map.compassTitle} ${selectedScored.bearingDeg}°`}
                  >
                    <circle cx="80" cy="80" r="72" fill="#FAF7F2" stroke="#DDD4C6" strokeWidth="2" />
                    <circle cx="80" cy="80" r="56" fill="none" stroke="#E5DDD0" strokeDasharray="3 3" />
                    {/* Cardinal letters */}
                    <text x="80" y="21" textAnchor="middle" fontSize="11" fontWeight="700" fill="#4A515B">N</text>
                    <text x="142" y="84" textAnchor="middle" fontSize="11" fontWeight="700" fill="#4A515B">E</text>
                    <text x="80" y="148" textAnchor="middle" fontSize="11" fontWeight="700" fill="#4A515B">S</text>
                    <text x="18" y="84" textAnchor="middle" fontSize="11" fontWeight="700" fill="#7A5200">W</text>
                    {/* 2026 Eho 165° wedge */}
                    <g transform={`rotate(${EHO_2026_DEG} 80 80)`}>
                      <line x1="80" y1="80" x2="80" y2="24" stroke="#C68B00" strokeWidth="3" strokeDasharray="4 2" />
                      <circle cx="80" cy="24" r="4.5" fill="#C68B00" />
                    </g>
                    {/* Wealth West 270° marker */}
                    <g transform={`rotate(${WEALTH_WEST_DEG} 80 80)`}>
                      <circle cx="80" cy="28" r="3.5" fill="#1D6B4F" />
                    </g>
                    {/* Active Booth Bearing Needle */}
                    <g transform={`rotate(${selectedScored.bearingDeg} 80 80)`}>
                      <polygon points="80,22 86,80 74,80" fill="#C82829" />
                      <polygon points="80,118 85,80 75,80" fill="#1A1D21" opacity="0.25" />
                    </g>
                    <circle cx="80" cy="80" r="6" fill="#FFFDF9" stroke="#1A1D21" strokeWidth="2.5" />
                  </svg>
                  <div className="mt-1 text-center text-[11px] font-semibold text-[var(--ink-secondary)]">
                    <span className="font-ticket text-[var(--torii-text)]">{selectedScored.bearingDeg}°</span> ({selectedScored.compassSector}) ·{' '}
                    <span className="text-[var(--kinpaku-text)]">{t.map.eho2026Label}</span>
                  </div>
                </div>

                {/* Selected Booth Breakdown + Directions */}
                <div className="sm:col-span-8">
                  <div className="flex flex-wrap items-center gap-2">
                    {selectedScored.booth.isSacred && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[var(--kinpaku-soft)] px-2.5 py-0.5 text-[11px] font-bold text-[var(--kinpaku-text)]">
                        <SacredBoothCrownIcon size={13} />
                        {t.map.sacredBadge}
                      </span>
                    )}
                    <span className="rounded-full bg-[var(--torii-soft)] px-2.5 py-0.5 font-ticket text-xs font-bold text-[var(--torii-text)]">
                      {t.map.karmicScore}: {selectedScored.karmicScore}/100
                    </span>
                    <span className="font-ticket text-xs text-[var(--ink-muted)]">
                      {selectedScored.distanceKm} {t.map.distanceUnit}
                    </span>
                  </div>

                  <h3 className="mt-2 font-display text-lg font-bold text-[var(--ink)]">
                    {selectedScored.booth.nameJa}
                  </h3>
                  <p className="text-xs text-[var(--ink-muted)]">
                    {selectedScored.booth.nameEn} · {selectedScored.booth.cityJa} (〒{selectedScored.booth.postalCode})
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--ink-secondary)] sm:text-sm">
                    {selectedScored.booth.highlight[lang]}
                  </p>
                  <p className="mt-1.5 text-xs text-[var(--ink-muted)]">
                    {selectedScored.booth.access[lang]} · ⏰ {selectedScored.booth.hours}
                  </p>

                  {/* Transparent 4-part Karmic Breakdown */}
                  <div className="mt-3 grid grid-cols-4 gap-1.5 text-center text-[11px]">
                    <div className="rounded-lg bg-[var(--washi-bg)] px-2 py-1.5">
                      <div className="text-[var(--ink-muted)]">{t.map.breakdownDir}</div>
                      <div className="font-ticket font-bold text-[var(--torii-text)]">
                        {selectedScored.breakdown.directionPoints}/40
                      </div>
                    </div>
                    <div className="rounded-lg bg-[var(--washi-bg)] px-2 py-1.5">
                      <div className="text-[var(--ink-muted)]">{t.map.breakdownRep}</div>
                      <div className="font-ticket font-bold text-[var(--kinpaku-text)]">
                        {selectedScored.breakdown.reputationPoints}/30
                      </div>
                    </div>
                    <div className="rounded-lg bg-[var(--washi-bg)] px-2 py-1.5">
                      <div className="text-[var(--ink-muted)]">{t.map.breakdownNum}</div>
                      <div className="font-ticket font-bold text-[var(--aizome)]">
                        {selectedScored.breakdown.numerologyPoints}/20
                      </div>
                    </div>
                    <div className="rounded-lg bg-[var(--washi-bg)] px-2 py-1.5">
                      <div className="text-[var(--ink-muted)]">{t.map.breakdownProx}</div>
                      <div className="font-ticket font-bold text-[var(--matsuba)]">
                        {selectedScored.breakdown.proximityPoints}/10
                      </div>
                    </div>
                  </div>

                  {/* Transit Directions Buttons */}
                  <div className="mt-4 grid grid-cols-1 gap-2 sm:flex sm:flex-wrap">
                    <a
                      href={buildGoogleMapsDirectionsUrl(selectedScored.booth, origin)}
                      target="_blank"
                      rel="noreferrer"
                      className="touch-link inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-[var(--torii)] px-4 py-2 text-xs font-bold text-white no-underline transition hover:bg-[var(--torii-hover)]"
                    >
                      <EhoCompassIcon size={15} className="text-white" />
                      <span>{t.map.googleMapsBtn}</span>
                      <ArrowOutIcon size={13} className="text-white" />
                    </a>
                    <a
                      href={buildAppleMapsDirectionsUrl(selectedScored.booth)}
                      target="_blank"
                      rel="noreferrer"
                      className="touch-link inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-[var(--seal-border-strong)] bg-[var(--washi-card)] px-4 py-2 text-xs font-bold text-[var(--ink)] no-underline transition hover:border-[var(--torii)]"
                    >
                      <span>{t.map.appleMapsBtn}</span>
                      <ArrowOutIcon size={13} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Guaranteed Coverage Fallback Links (All small booths across Japan) */}
          <div className="rounded-xl border border-[var(--seal-border)] bg-[var(--washi-muted)]/70 p-4 text-xs">
            <p className="leading-relaxed text-[var(--ink-secondary)]">{t.map.osmNote}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <a
                href={buildGoogleMapsNearbyLotteryUrl(origin)}
                target="_blank"
                rel="noreferrer"
                className="touch-link inline-flex items-center gap-1.5 rounded-lg border border-[var(--aizome)]/30 bg-white px-3 py-1.5 font-bold text-[var(--aizome)] no-underline hover:bg-[var(--aizome-soft)]"
              >
                <BoothPinIcon size={15} />
                <span>{t.map.nearbyFallbackBtn}</span>
                <ArrowOutIcon size={13} />
              </a>
              <a
                href={TAKARAKUJI_OFFICIAL_MAP_URL}
                target="_blank"
                rel="noreferrer"
                className="touch-link inline-flex items-center gap-1.5 rounded-lg border border-[var(--seal-border-strong)] bg-white px-3 py-1.5 font-bold text-[var(--ink)] no-underline hover:border-[var(--torii)]"
              >
                <span>{t.map.officialMapBtn}</span>
                <ArrowOutIcon size={13} />
              </a>
            </div>
          </div>
        </div>

        {/* Right: Scrollable Ranked Booth Directory */}
        <div
          className={`washi-card flex max-h-[580px] flex-col overflow-hidden lg:col-span-5 lg:max-h-[680px] ${
            mobileView === 'map' ? 'hidden lg:flex' : 'flex'
          }`}
        >
          <div className="border-b border-[var(--seal-border)] bg-[var(--washi-muted)]/60 px-4 py-3 text-xs font-bold text-[var(--ink-secondary)]">
            {sortMode === 'karmic'
              ? t.map.sortKarmic
              : sortMode === 'nearest'
                ? t.map.sortNearest
                : t.map.sortSacred}{' '}
            ({scoredBooths.length})
          </div>

          <div className="flex-1 divide-y divide-[var(--seal-border)] overflow-y-auto overscroll-contain">
            {scoredBooths.length === 0 ? (
              <p className="p-6 text-center text-sm text-[var(--ink-muted)]">{t.map.emptyState}</p>
            ) : (
              scoredBooths.map((item) => {
                const active = selectedScored?.booth.id === item.booth.id;
                const pref = PREFECTURE_MAP.get(item.booth.prefCode);
                return (
                  <button
                    key={item.booth.id}
                    type="button"
                    onClick={() => {
                      setSelectedBoothId(item.booth.id);
                      if (typeof window !== 'undefined' && window.innerWidth < 1024) {
                        setMobileView('map');
                      }
                    }}
                    className={`flex min-h-[64px] w-full items-start justify-between gap-3 px-4 py-3.5 text-left transition ${
                      active
                        ? 'bg-[var(--torii-soft)]/70'
                        : 'bg-transparent hover:bg-[var(--washi-bg)]'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5">
                        {item.booth.isSacred && (
                          <SacredBoothCrownIcon size={14} className="shrink-0" />
                        )}
                        <span className="truncate text-sm font-bold text-[var(--ink)]">
                          {item.booth.nameJa}
                        </span>
                      </div>
                      <div className="mt-0.5 text-xs text-[var(--ink-muted)]">
                        {pref ? (lang === 'ja' ? pref.ja : `${pref[lang]} · ${pref.ja}`) : ''} ·{' '}
                        {item.booth.cityEn}
                      </div>
                      <div className="mt-1.5 flex flex-wrap gap-1">
                        {item.booth.specialties.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="rounded border border-[var(--seal-border)] bg-[var(--washi-card)] px-1.5 py-0.5 text-[10px] font-medium text-[var(--ink-secondary)]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="shrink-0 text-right">
                      <div className="font-ticket text-base font-bold text-[var(--torii-text)]">
                        {item.karmicScore}
                      </div>
                      <div className="font-ticket text-[11px] text-[var(--ink-muted)]">
                        {item.distanceKm} {t.map.distanceUnit}
                      </div>
                      <div className="font-ticket text-[10px] font-semibold text-[var(--kinpaku-text)]">
                        {item.compassSector}
                      </div>
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
