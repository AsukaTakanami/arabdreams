import React, { useEffect, useMemo, useRef, useState } from 'react';
import { geoNaturalEarth1, geoPath } from 'd3-geo';
import type { FeatureCollection, Geometry } from 'geojson';
import { Crosshair, Minus, Plus } from 'lucide-react';
import type { Topology } from 'topojson-specification';
import { COUNTRY_GEO_MARKERS } from '../data/isoCountryMap';
import { buildColdWarGeoFeatures, ColdWarFeature } from '../data/worldAtlasSplit';
import {
  CountryActionType,
  getCountryGuerrillas,
  GuerrillaActionType,
} from '../engine/gameEngine';
import { ActionReport, BlocStatus, GameState } from '../types/game';
import { CountryDossierModal } from './CountryDossierModal';

interface WorldMapProps {
  state: GameState;
  selectedCountryId: string | null;
  isModalOpen?: boolean;
  onSelectCountry: (id: string | null) => void;
  onCountryAction: (countryId: string, actionType: CountryActionType) => void;
  onGuerrillaAction?: (
    countryId: string,
    guerrillaIndex: number,
    actionType: GuerrillaActionType
  ) => ActionReport | null;
  onSwitchPolicy?: (track: 'foreign' | 'society' | 'economic', targetId: string) => void;
  onToggleRnD?: (projectId: string) => void;
}

interface ProjectedGeoFeature {
  key: string;
  gameCountryId: string;
  geoName: string;
  d: string;
}

const WORLD_ATLAS_CDN_URL =
  'https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json';
const WORLD_ATLAS_FALLBACK_URL = '/data/countries-110m.json';

const MAP_WIDTH = 1200;
const MAP_HEIGHT = 600;
const EDGE_PAN_ZONE_PX = 34;

const BLOC_FILL: Record<BlocStatus, string> = {
  USA_BLOC: '#3d63ad',
  USA_SPHERE: '#8da8d6',
  USSR_BLOC: '#b53224',
  USSR_SPHERE: '#d9877b',
  NON_ALIGNED: '#c9c5a8',
  PLAYER: '#2d7a58',
};

function clampCenter(cx: number, cy: number, z: number): [number, number] {
  const vw = MAP_WIDTH / z;
  const vh = MAP_HEIGHT / z;
  return [
    Math.max(vw / 2, Math.min(MAP_WIDTH - vw / 2, cx)),
    Math.max(vh / 2, Math.min(MAP_HEIGHT - vh / 2, cy)),
  ];
}

export const WorldMap: React.FC<WorldMapProps> = ({
  state,
  selectedCountryId,
  isModalOpen = false,
  onSelectCountry,
  onCountryAction,
  onGuerrillaAction,
  onSwitchPolicy,
  onToggleRnD,
}) => {
  const [topology, setTopology] = useState<Topology | null>(null);
  const [zoom, setZoom] = useState<number>(1.35);
  const [panCenter, setPanCenter] = useState<[number, number]>([640, 265]);
  const [showLegend, setShowLegend] = useState<boolean>(true);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [activeEdgeHint, setActiveEdgeHint] = useState<{
    left: boolean;
    right: boolean;
    top: boolean;
    bottom: boolean;
  }>({ left: false, right: false, top: false, bottom: false });

  const containerRef = useRef<HTMLDivElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const zoomRef = useRef<number>(zoom);
  const panRef = useRef<[number, number]>(panCenter);
  zoomRef.current = zoom;
  panRef.current = panCenter;

  const pressedKeysRef = useRef<Set<string>>(new Set());
  const edgeVectorRef = useRef<{ dx: number; dy: number }>({ dx: 0, dy: 0 });
  const dragState = useRef<{
    active: boolean;
    moved: boolean;
    startX: number;
    startY: number;
    origCenter: [number, number];
  }>({
    active: false,
    moved: false,
    startX: 0,
    startY: 0,
    origCenter: [MAP_WIDTH / 2, MAP_HEIGHT / 2],
  });

  // Load world-atlas countries-110m.json from jsDelivr CDN with local fallback
  useEffect(() => {
    let cancelled = false;
    async function loadAtlas() {
      try {
        const res = await fetch(WORLD_ATLAS_CDN_URL);
        if (!res.ok) throw new Error(`CDN HTTP ${res.status}`);
        const json = (await res.json()) as Topology;
        if (!cancelled) setTopology(json);
      } catch {
        try {
          const fallbackRes = await fetch(WORLD_ATLAS_FALLBACK_URL);
          if (!fallbackRes.ok) return;
          const json = (await fallbackRes.json()) as Topology;
          if (!cancelled) setTopology(json);
        } catch {
          // Atlas unavailable
        }
      }
    }
    loadAtlas();
    return () => {
      cancelled = true;
    };
  }, []);

  const { features, markerCoords } = useMemo(() => {
    if (!topology || !topology.objects.countries) {
      return {
        features: [] as ProjectedGeoFeature[],
        markerCoords: {} as Record<string, [number, number]>,
      };
    }

    const coldWarFeatures: ColdWarFeature[] = buildColdWarGeoFeatures(topology);
    const featureCollection: FeatureCollection<Geometry> = {
      type: 'FeatureCollection',
      features: coldWarFeatures,
    };

    const projection = geoNaturalEarth1().fitExtent(
      [
        [18, 28],
        [MAP_WIDTH - 18, MAP_HEIGHT - 24],
      ],
      featureCollection
    );

    const pathGenerator = geoPath(projection);
    const projected: ProjectedGeoFeature[] = [];
    const centroidsById: Record<string, [number, number]> = {};

    coldWarFeatures.forEach((feat, idx) => {
      const d = pathGenerator(feat);
      if (!d) return;
      const gameId = feat.properties.gameId;
      const c = pathGenerator.centroid(feat);
      if (Number.isFinite(c[0]) && Number.isFinite(c[1])) {
        centroidsById[gameId] = [c[0], c[1]];
      }
      projected.push({
        key: `${gameId}-${idx}`,
        gameCountryId: gameId,
        geoName: feat.properties.geoName,
        d,
      });
    });

    const coords: Record<string, [number, number]> = { ...centroidsById };
    for (const [id, lonLat] of Object.entries(COUNTRY_GEO_MARKERS)) {
      const pt = projection(lonLat);
      if (pt && Number.isFinite(pt[0]) && Number.isFinite(pt[1])) {
        coords[id] = [pt[0], pt[1]];
      }
    }

    return { features: projected, markerCoords: coords };
  }, [topology]);

  const countries = state.countries;
  const countryList = Object.values(countries);
  const hovered = hoveredId ? countries[hoveredId] : null;
  const selected = selectedCountryId ? countries[selectedCountryId] : null;
  const egyptPoint = markerCoords.egypt ?? [660, 260];
  const anyOverlayOpen = Boolean(selected || isModalOpen || state.activeEvent || state.outcome);

  // Keyboard listener: Arrow keys / WASD panning + +/- zoom
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (anyOverlayOpen) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      const key = e.key;
      if (
        key === 'ArrowUp' ||
        key === 'ArrowDown' ||
        key === 'ArrowLeft' ||
        key === 'ArrowRight' ||
        key === 'w' ||
        key === 'W' ||
        key === 'a' ||
        key === 'A' ||
        key === 's' ||
        key === 'S' ||
        key === 'd' ||
        key === 'D'
      ) {
        e.preventDefault();
        pressedKeysRef.current.add(key.toLowerCase());
      } else if (key === '+' || key === '=') {
        e.preventDefault();
        setZoom((z) => {
          const next = Math.min(4.5, Number((z + 0.5).toFixed(2)));
          if (z <= 1.05) {
            setPanCenter(clampCenter(egyptPoint[0] + 20, egyptPoint[1] + 10, next));
          }
          return next;
        });
      } else if (key === '-' || key === '_') {
        e.preventDefault();
        setZoom((z) => {
          const next = Math.max(1, Number((z - 0.5).toFixed(2)));
          if (next <= 1.05) {
            setPanCenter([MAP_WIDTH / 2, MAP_HEIGHT / 2]);
            return 1;
          }
          setPanCenter(([cx, cy]) => clampCenter(cx, cy, next));
          return next;
        });
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      pressedKeysRef.current.delete(e.key.toLowerCase());
    };

    const handleBlur = () => {
      pressedKeysRef.current.clear();
      edgeVectorRef.current = { dx: 0, dy: 0 };
      setActiveEdgeHint({ left: false, right: false, top: false, bottom: false });
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    window.addEventListener('blur', handleBlur);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      window.removeEventListener('blur', handleBlur);
    };
  }, [anyOverlayOpen, egyptPoint]);

  // Clear active pan vectors whenever a modal opens
  useEffect(() => {
    if (anyOverlayOpen) {
      pressedKeysRef.current.clear();
      edgeVectorRef.current = { dx: 0, dy: 0 };
      setActiveEdgeHint({ left: false, right: false, top: false, bottom: false });
    }
  }, [anyOverlayOpen]);

  // Smooth 60fps requestAnimationFrame loop for Arrow-key & Cursor-Edge panning
  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (!anyOverlayOpen && !dragState.current.active) {
        const keys = pressedKeysRef.current;
        let vx = 0;
        let vy = 0;

        if (keys.has('arrowleft') || keys.has('a')) vx -= 1;
        if (keys.has('arrowright') || keys.has('d')) vx += 1;
        if (keys.has('arrowup') || keys.has('w')) vy -= 1;
        if (keys.has('arrowdown') || keys.has('s')) vy += 1;

        if (vx === 0 && vy === 0) {
          vx = edgeVectorRef.current.dx;
          vy = edgeVectorRef.current.dy;
        }

        if (vx !== 0 || vy !== 0) {
          let currentZoom = zoomRef.current;
          // Auto-nudge zoom gently if fully zoomed out so arrow/edge pan immediately moves
          if (currentZoom <= 1.05) {
            currentZoom = 1.45;
            zoomRef.current = currentZoom;
            setZoom(currentZoom);
          }

          const speed = (340 / currentZoom) * dt;
          const [curX, curY] = panRef.current;
          const [nx, ny] = clampCenter(curX + vx * speed, curY + vy * speed, currentZoom);
          if (nx !== curX || ny !== curY) {
            panRef.current = [nx, ny];
            setPanCenter([nx, ny]);
          }
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [anyOverlayOpen]);

  const viewWidth = MAP_WIDTH / zoom;
  const viewHeight = MAP_HEIGHT / zoom;
  const [clampedCenterX, clampedCenterY] = clampCenter(panCenter[0], panCenter[1], zoom);
  const viewX = clampedCenterX - viewWidth / 2;
  const viewY = clampedCenterY - viewHeight / 2;

  const isFocusedMidEast =
    zoom >= 2.6 &&
    Math.hypot(clampedCenterX - (egyptPoint[0] + 24), clampedCenterY - (egyptPoint[1] + 6)) < 70;

  const handleZoomIn = () => {
    setZoom((z) => {
      const next = Math.min(4.5, Number((z + 0.6).toFixed(2)));
      if (z <= 1.05) {
        setPanCenter(clampCenter(egyptPoint[0] + 20, egyptPoint[1] + 10, next));
      } else {
        setPanCenter(([cx, cy]) => clampCenter(cx, cy, next));
      }
      return next;
    });
  };

  const handleZoomOut = () => {
    setZoom((z) => {
      const next = Math.max(1, Number((z - 0.6).toFixed(2)));
      if (next <= 1.05) {
        setPanCenter([MAP_WIDTH / 2, MAP_HEIGHT / 2]);
        return 1;
      }
      setPanCenter(([cx, cy]) => clampCenter(cx, cy, next));
      return next;
    });
  };

  const handleToggleFocusMidEast = () => {
    if (isFocusedMidEast) {
      setZoom(1);
      setPanCenter([MAP_WIDTH / 2, MAP_HEIGHT / 2]);
    } else {
      setZoom(3.1);
      setPanCenter(clampCenter(egyptPoint[0] + 24, egyptPoint[1] + 6, 3.1));
    }
  };

  const handleWheel = (e: React.WheelEvent<SVGSVGElement>) => {
    e.preventDefault();
    const delta = e.deltaY < 0 ? 0.45 : -0.45;
    const rect = svgRef.current?.getBoundingClientRect();
    const relX = rect ? (e.clientX - rect.left) / Math.max(1, rect.width) : 0.5;
    const relY = rect ? (e.clientY - rect.top) / Math.max(1, rect.height) : 0.5;
    const cursorMapX = viewX + relX * viewWidth;
    const cursorMapY = viewY + relY * viewHeight;

    setZoom((z) => {
      const next = Math.max(1, Math.min(4.5, Number((z + delta).toFixed(2))));
      if (next <= 1.02) {
        setPanCenter([MAP_WIDTH / 2, MAP_HEIGHT / 2]);
        return 1;
      }
      // Keep the geographic point under the cursor anchored smoothly
      const nextVW = MAP_WIDTH / next;
      const nextVH = MAP_HEIGHT / next;
      const nextCenterX = cursorMapX - (relX - 0.5) * nextVW;
      const nextCenterY = cursorMapY - (relY - 0.5) * nextVH;
      setPanCenter(clampCenter(nextCenterX, nextCenterY, next));
      return next;
    });
  };

  const handleContainerMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (anyOverlayOpen || dragState.current.active || !containerRef.current) {
      edgeVectorRef.current = { dx: 0, dy: 0 };
      return;
    }

    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const w = rect.width;
    const h = rect.height;

    // Ignore HUD button zones (top 48px bar left/right buttons, left medallion rail)
    const target = e.target as HTMLElement | null;
    if (target?.closest('button, nav, header, footer')) {
      edgeVectorRef.current = { dx: 0, dy: 0 };
      setActiveEdgeHint({ left: false, right: false, top: false, bottom: false });
      return;
    }

    let dx = 0;
    let dy = 0;
    if (x <= EDGE_PAN_ZONE_PX) {
      dx = -((EDGE_PAN_ZONE_PX - x) / EDGE_PAN_ZONE_PX + 0.35);
    } else if (x >= w - EDGE_PAN_ZONE_PX) {
      dx = (x - (w - EDGE_PAN_ZONE_PX)) / EDGE_PAN_ZONE_PX + 0.35;
    }

    if (y <= EDGE_PAN_ZONE_PX) {
      dy = -((EDGE_PAN_ZONE_PX - y) / EDGE_PAN_ZONE_PX + 0.35);
    } else if (y >= h - EDGE_PAN_ZONE_PX) {
      dy = (y - (h - EDGE_PAN_ZONE_PX)) / EDGE_PAN_ZONE_PX + 0.35;
    }

    edgeVectorRef.current = { dx, dy };
    setActiveEdgeHint({
      left: dx < 0,
      right: dx > 0,
      top: dy < 0,
      bottom: dy > 0,
    });
  };

  const handleContainerMouseLeave = () => {
    edgeVectorRef.current = { dx: 0, dy: 0 };
    setActiveEdgeHint({ left: false, right: false, top: false, bottom: false });
  };

  const handlePointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    if (zoom <= 1) return;
    dragState.current = {
      active: true,
      moved: false,
      startX: e.clientX,
      startY: e.clientY,
      origCenter: [clampedCenterX, clampedCenterY],
    };
  };

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!dragState.current.active || !svgRef.current) return;
    const dxPx = e.clientX - dragState.current.startX;
    const dyPx = e.clientY - dragState.current.startY;
    if (Math.hypot(dxPx, dyPx) > 4) {
      dragState.current.moved = true;
    }
    const rect = svgRef.current.getBoundingClientRect();
    const scaleX = viewWidth / Math.max(1, rect.width);
    const scaleY = viewHeight / Math.max(1, rect.height);
    setPanCenter(
      clampCenter(
        dragState.current.origCenter[0] - dxPx * scaleX,
        dragState.current.origCenter[1] - dyPx * scaleY,
        zoom
      )
    );
  };

  const handlePointerUp = () => {
    dragState.current.active = false;
  };

  const handleFeatureClick = (gameCountryId: string) => {
    if (dragState.current.moved) {
      dragState.current.moved = false;
      return;
    }
    onSelectCountry(selectedCountryId === gameCountryId ? null : gameCountryId);
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleContainerMouseMove}
      onMouseLeave={handleContainerMouseLeave}
      className="relative w-full h-full bg-[#182538] select-none overflow-hidden"
    >
      {/* Subtle Edge-Pan Visual Cues */}
      {activeEdgeHint.left && (
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-4 z-10 bg-gradient-to-r from-[#fbbf24]/25 to-transparent" />
      )}
      {activeEdgeHint.right && (
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-4 z-10 bg-gradient-to-l from-[#fbbf24]/25 to-transparent" />
      )}
      {activeEdgeHint.top && (
        <div className="pointer-events-none absolute top-0 left-0 right-0 h-4 z-10 bg-gradient-to-b from-[#fbbf24]/25 to-transparent" />
      )}
      {activeEdgeHint.bottom && (
        <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-4 z-10 bg-gradient-to-t from-[#fbbf24]/25 to-transparent" />
      )}

      {/* Zoom + / - & Middle East Focus Controls */}
      <div className="absolute top-20 left-5 z-20 flex flex-col gap-1.5">
        <button
          type="button"
          onClick={handleZoomIn}
          aria-label="Zoom in map"
          title="Zoom in (+)"
          className="w-7 h-7 rounded bg-[#212b38] border border-[#8e856d] text-[#ebe4d4] hover:bg-[#2d3b4d] flex items-center justify-center cursor-pointer shadow"
        >
          <Plus className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={handleZoomOut}
          aria-label="Zoom out map"
          title="Zoom out (-)"
          className="w-7 h-7 rounded bg-[#212b38] border border-[#8e856d] text-[#ebe4d4] hover:bg-[#2d3b4d] flex items-center justify-center cursor-pointer shadow"
        >
          <Minus className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={handleToggleFocusMidEast}
          aria-label="Focus Middle East and Africa"
          title="Focus Middle East & North Africa"
          className={`w-7 h-7 rounded border flex items-center justify-center cursor-pointer shadow ${
            isFocusedMidEast
              ? 'bg-[#c63527] border-[#f2eee4] text-white'
              : 'bg-[#212b38] border-[#8e856d] text-[#ebe4d4] hover:bg-[#2d3b4d]'
          }`}
        >
          <Crosshair className="w-4 h-4" />
        </button>
      </div>

      {/* Main Geographic SVG World Map (Cold War Merged/Split Borders via d3-geo + world-atlas) */}
      <svg
        ref={svgRef}
        viewBox={`${viewX} ${viewY} ${viewWidth} ${viewHeight}`}
        onWheel={handleWheel}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
        className={`w-full h-full block ${zoom > 1 ? 'cursor-grab active:cursor-grabbing' : ''}`}
        preserveAspectRatio="xMidYMid slice"
        role="img"
        aria-label="Arab Dreams Cold War World Map"
      >
        <rect x="0" y="0" width={MAP_WIDTH} height={MAP_HEIGHT} fill="#182538" />

        <g>
          {features.map((feat) => {
            const country = countries[feat.gameCountryId];
            const isSelected = Boolean(country && country.id === selectedCountryId);
            const isHovered = Boolean(country && country.id === hoveredId);
            const isPlayer = country?.bloc === 'PLAYER';
            const fill = country ? BLOC_FILL[country.bloc] : '#3a424d';

            return (
              <path
                key={feat.key}
                d={feat.d}
                fill={fill}
                fillOpacity={isHovered ? 0.84 : 1}
                stroke={
                  isSelected
                    ? '#fde68a'
                    : isPlayer
                      ? '#f59e0b'
                      : country?.inEgyptSphere
                        ? '#5eead4'
                        : '#141d2b'
                }
                strokeWidth={
                  (isSelected ? 1.8 : isPlayer ? 1.3 : country?.inEgyptSphere ? 0.9 : 0.55) /
                  Math.sqrt(zoom)
                }
                strokeLinejoin="round"
                className={country ? 'cursor-pointer transition-opacity' : ''}
                onClick={() => country && handleFeatureClick(country.id)}
                onMouseEnter={() => country && setHoveredId(country.id)}
                onMouseLeave={() => setHoveredId(null)}
              />
            );
          })}
        </g>

        {/* Guerrilla & Alert Shield Markers */}
        <g>
          {countryList
            .filter(
              (c) => (c.hasAlert || getCountryGuerrillas(c).length > 0) && markerCoords[c.id]
            )
            .map((country) => {
              const [cx, cy] = markerCoords[country.id];
              const scale = 1 / Math.sqrt(zoom);
              const hasGuerrillas = getCountryGuerrillas(country).length > 0;
              return (
                <g
                  key={`alert-${country.id}`}
                  transform={`translate(${cx}, ${cy}) scale(${scale})`}
                  onClick={() => handleFeatureClick(country.id)}
                  onMouseEnter={() => setHoveredId(country.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  className="cursor-pointer"
                >
                  <path
                    d="M -5.5,-7 L 5.5,-7 L 5.5,1.5 L 0,7 L -5.5,1.5 Z"
                    fill={hasGuerrillas ? '#f59e0b' : '#d8d1b8'}
                    stroke="#18202c"
                    strokeWidth="1"
                  />
                  <text
                    y="2"
                    textAnchor="middle"
                    className="font-display text-[9px] font-bold fill-[#141a24] pointer-events-none"
                  >
                    !
                  </text>
                </g>
              );
            })}
        </g>

        {/* Highlight Pin on Egypt / UAR */}
        {countries.egypt && markerCoords.egypt && (
          <g
            transform={`translate(${egyptPoint[0]}, ${egyptPoint[1]}) scale(${1 / Math.sqrt(zoom)})`}
            className="pointer-events-none"
          >
            <circle r="3.6" fill="#f59e0b" stroke="#0e141d" strokeWidth="1.2" />
            <text
              y="-7"
              textAnchor="middle"
              className="font-display text-[9px] font-bold fill-[#fde68a] tracking-wider"
              style={{ textShadow: '0 1px 3px rgba(0,0,0,0.95)' }}
            >
              {state.egypt.nationName === 'United Arab Republic' ? 'UAR' : 'EGYPT'}
            </text>
          </g>
        )}
      </svg>

      {/* Hover Tooltip */}
      {hovered && !selected && (
        <div className="absolute top-20 right-6 z-20 bg-[#12161c]/95 border border-[#524b3d] px-3.5 py-2 rounded-sm text-xs pointer-events-none shadow-lg max-w-xs">
          <div className="font-display text-sm font-semibold text-[#f2eee4] flex items-center gap-2">
            <span>{hovered.flag}</span>
            <span>{hovered.name}</span>
          </div>
          <div className="font-mono text-[11px] text-[#c2b8a3] tabular-nums mt-0.5">
            {hovered.government === 'Colony' && hovered.colonialMaster
              ? `Colony (${hovered.colonialMaster})`
              : hovered.government}{' '}
            · Stability {hovered.stability}/10 · Rel{' '}
            {hovered.relationWithEgypt > 0
              ? `+${hovered.relationWithEgypt}`
              : hovered.relationWithEgypt}
          </div>
          {(hovered.inEgyptSphere ||
            hovered.isProtectorate ||
            getCountryGuerrillas(hovered).length > 0) && (
            <div className="font-mono text-[11px] text-[#fbbf24] mt-1">
              {[
                hovered.isProtectorate ? `UAR Province (${hovered.neglect}% Neglect)` : null,
                hovered.inEgyptSphere && !hovered.isProtectorate ? 'In Egypt Sphere' : null,
                getCountryGuerrillas(hovered).length > 0
                  ? getCountryGuerrillas(hovered)
                      .map((g) => `${g.name} (${g.strength}/${g.maxStrength})`)
                      .join(', ')
                  : null,
              ]
                .filter(Boolean)
                .join(' · ')}
            </div>
          )}
        </div>
      )}

      {/* Full-Width Cold War II Country / Player Dossier Modal */}
      {selected && (
        <CountryDossierModal
          country={selected}
          state={state}
          onClose={() => onSelectCountry(null)}
          onSelectCountry={(id) => onSelectCountry(id)}
          onAction={onCountryAction}
          onGuerrillaAction={onGuerrillaAction}
          onSwitchPolicy={onSwitchPolicy}
          onToggleRnD={onToggleRnD}
        />
      )}

      {/* Bottom-Left Collapsible Legend Box */}
      {showLegend ? (
        <div className="absolute bottom-14 left-14 z-20 bg-[#14171d]/92 border border-[#3e3a31] p-2.5 text-[11px] text-[#dfd9cc] shadow-lg">
          <div className="flex items-center justify-between gap-4 mb-1">
            <span className="font-mono text-[9px] text-[#8f9cab]">
              Pan: Drag · Arrows/WASD · Screen Edge
            </span>
            <button
              type="button"
              onClick={() => setShowLegend(false)}
              aria-label="Hide map legend"
              className="w-4 h-4 bg-[#e5dcc5] text-[#14171d] font-bold text-[10px] leading-none flex items-center justify-center cursor-pointer"
            >
              ×
            </button>
          </div>
          <div className="grid grid-cols-2 gap-x-4 gap-y-1.5">
            <div className="flex items-center gap-2">
              <span className="w-4 h-3.5 bg-[#3d63ad] inline-block shrink-0" />
              <span>United States Bloc</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-4 h-3.5 bg-[#8da8d6] inline-block shrink-0" />
              <span>United States Sphere</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-4 h-3.5 bg-[#b53224] inline-block shrink-0" />
              <span>USSR Bloc</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-4 h-3.5 bg-[#d9877b] inline-block shrink-0" />
              <span>USSR Sphere</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-4 h-3.5 bg-[#c9c5a8] inline-block shrink-0" />
              <span>Non-Aligned</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-4 h-3.5 bg-[#2d7a58] border border-[#f59e0b] inline-block shrink-0" />
              <span>Egypt / UAR</span>
            </div>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setShowLegend(true)}
          className="absolute bottom-14 left-14 z-20 bg-[#14171d]/90 border border-[#3e3a31] px-2.5 py-1 text-[11px] text-[#dfd9cc] hover:text-white cursor-pointer"
        >
          Show Legend
        </button>
      )}
    </div>
  );
};
