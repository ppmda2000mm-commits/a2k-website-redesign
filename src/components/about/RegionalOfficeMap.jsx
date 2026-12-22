import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import {
  regionalOfficeShapes,
  regionalContextShapes,
} from "../../regionMapShapes.js";

const regionalOfficeCountries = [
  { name: "Singapore" },
  { name: "Malaysia" },
  { name: "Philippines" },
  { name: "India" },
  { name: "Myanmar" },
  { name: "Cambodia" },
];

export default function RegionalOfficeMap() {
  const [zoom, setZoom] = useState(0);
  const [selected, setSelected] = useState("");
  const scale = [1, 1.16, 1.34, 1.54][zoom];
  const zoomIn = () => setZoom((value) => Math.min(3, value + 1));
  const zoomOut = () => setZoom((value) => Math.max(0, value - 1));
  const selectOnKey = (event, name) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setSelected(name);
    }
  };
  return (
    <div className="regional-office-map">
      <div className="regional-map-toolbar" aria-label="Map controls">
        <button
          type="button"
          onClick={zoomIn}
          disabled={zoom === 3}
          aria-label="Zoom in on map"
        >
          <Plus size={18} aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={zoomOut}
          disabled={zoom === 0}
          aria-label="Zoom out on map"
        >
          <Minus size={18} aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => setZoom(0)}
          disabled={zoom === 0}
          aria-label="Reset map zoom"
        >
          Reset
        </button>
      </div>
      <div className="regional-map-frame">
        <svg
          className="regional-map-svg"
          viewBox="0 0 646 530"
          role="group"
          tabIndex="0"
          aria-label={`Interactive map of A2000 office regions in Asia. Zoom level ${zoom + 1} of 4. Use plus and minus keys to zoom.`}
          onKeyDown={(event) => {
            if (event.key === "+" || event.key === "=" || event.key === "Add") {
              event.preventDefault();
              zoomIn();
            } else if (
              event.key === "-" ||
              event.key === "_" ||
              event.key === "Subtract"
            ) {
              event.preventDefault();
              zoomOut();
            } else if (event.key === "0") {
              event.preventDefault();
              setZoom(0);
            }
          }}
        >
          <g
            className="regional-map-detail"
            style={{ transform: `scale(${scale})` }}
          >
            {regionalContextShapes.map((shape, index) => (
              <path
                key={`context-${index}`}
                className="regional-map-land"
                d={shape}
              />
            ))}
            {regionalOfficeCountries.map(({ name }) => (
              <g
                className={`regional-map-country${selected === name ? " is-selected" : ""}`}
                key={name}
                role="button"
                tabIndex="0"
                aria-label={`Select ${name}`}
                aria-pressed={selected === name}
                onClick={() => setSelected(name)}
                onFocus={() => setSelected(name)}
                onMouseEnter={() => setSelected(name)}
                onKeyDown={(event) => selectOnKey(event, name)}
              >
                <path d={regionalOfficeShapes[name]} />
                <title>{name}</title>
              </g>
            ))}
          </g>
        </svg>
        <div className="regional-map-legend">
          <span aria-hidden="true" />
          A2000 Office
        </div>
      </div>
      <div className="regional-map-readout" aria-live="polite">
        {selected
          ? `A2000 Office — ${selected}`
          : "Select a highlighted country to identify the location."}
      </div>
      <div
        className="regional-map-locations"
        aria-label="A2000 office locations"
      >
        {regionalOfficeCountries.map(({ name }) => (
          <button
            key={name}
            type="button"
            className={selected === name ? "is-selected" : ""}
            aria-pressed={selected === name}
            onClick={() => setSelected(name)}
          >
            {name}
          </button>
        ))}
      </div>
    </div>
  );
}
