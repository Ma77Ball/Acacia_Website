"use client";

import { useEffect, useState } from "react";
import { geoNaturalEarth1, geoPath } from "d3-geo";
import { feature } from "topojson-client";
import { PLACES, VISITED } from "./content";

// Coordinate space the SVG draws in (scaled responsively via viewBox).
const W = 980;
const H = 496;

type Country = { d: string; name: string; visited: boolean };
type Pin = { label: string; x: number; y: number };

/**
 * Animated world map for the home hero: an outline map that draws itself in,
 * with labelled pins for the places Acacia has travelled. (Inspired by the
 * place-map on parkerziegler.com: d3-geo + topojson, here a world projection
 * instead of the US.) The draw-in is pure CSS so it animates reliably and
 * degrades to a fully visible map if animations are off.
 */
export function TravelMap() {
  const [countries, setCountries] = useState<Country[]>([]);
  const [pins, setPins] = useState<Pin[]>([]);
  const [hovered, setHovered] = useState<number | null>(null);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const res = await fetch("/geo/countries-110m.json");
        const topo = await res.json();
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const geo: any = feature(topo, topo.objects.countries);
        const projection = geoNaturalEarth1().fitExtent(
          [
            [14, 14],
            [W - 14, H - 14],
          ],
          geo
        );
        const path = geoPath(projection);
        const visited = new Set(VISITED);
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const cs: Country[] = geo.features.map((f: any) => ({
          d: path(f) ?? "",
          name: f.properties?.name ?? "",
          visited: visited.has(f.properties?.name ?? ""),
        }));
        const ps: Pin[] = PLACES.map((p) => {
          const xy = projection(p.coords);
          return { label: p.label, x: xy?.[0] ?? 0, y: xy?.[1] ?? 0 };
        });
        if (alive) {
          setCountries(cs);
          setPins(ps);
        }
      } catch {
        /* map data unavailable; the hero copy still stands on its own */
      }
    })();
    return () => {
      alive = false;
    };
  }, []);

  return (
    <figure className="travel-map">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="travel-map-svg"
        role="img"
        aria-label="World map of the places Acacia has travelled"
      >
        <g className="map-countries">
          {countries.map((c, i) => (
            <path
              key={c.name + i}
              d={c.d}
              pathLength={1}
              className={c.visited ? "country country--visited" : "country"}
              style={{ animationDelay: `${0.1 + Math.min(i * 0.004, 0.6)}s` }}
            />
          ))}
        </g>

        {/* Dots only. Hovering/focusing one sets `hovered`; the names live in
            a separate layer below so they always paint above every dot. The
            dots never move, so their pop-in animation is never restarted. */}
        <g className="map-pins">
          {pins.map((p, i) => (
            <g
              key={p.label}
              className="pin"
              tabIndex={0}
              role="img"
              aria-label={p.label}
              style={{ animationDelay: `${0.95 + i * 0.13}s` }}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered((h) => (h === i ? null : h))}
              onFocus={() => setHovered(i)}
              onBlur={() => setHovered((h) => (h === i ? null : h))}
            >
              {/* Transparent, enlarged target so the dot is easy to hover/focus. */}
              <circle cx={p.x} cy={p.y} r={15} className="pin-hit" />
              <circle cx={p.x} cy={p.y} r={8} className="pin-halo" />
              <circle cx={p.x} cy={p.y} r={3.5} className="pin-dot" />
            </g>
          ))}
        </g>

        {/* Label layer, painted after every dot so the active name is on top. */}
        <g className="map-labels" aria-hidden="true">
          {pins.map((p, i) => (
            <text
              key={p.label}
              x={p.x + 10}
              y={p.y + 5}
              className={`pin-label${hovered === i ? " pin-label--on" : ""}`}
            >
              {p.label}
            </text>
          ))}
        </g>
      </svg>

      <figcaption className="travel-map-cap">
        <span className="travel-map-count">15+</span> countries and counting.
        Every place has shaped how I care for people.
      </figcaption>
    </figure>
  );
}
