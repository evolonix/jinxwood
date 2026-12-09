import { useState } from "react";
import type { Device, Shot } from "../_lib/types";
import { DeviceFrame } from "./device-frame";

interface ScreenshotGalleryProps {
  /** Every screenshot, each tagged with its device. */
  shots: readonly Shot[];
  /** The devices to choose from, in order; the first is shown to start. */
  devices: readonly Device[];
}

export function ScreenshotGallery({
  shots: all,
  devices,
}: ScreenshotGalleryProps) {
  const [device, setDevice] = useState<Device>(devices[0]);
  const shots = all.filter((s) => s.device === device);

  return (
    <div>
      {/* A row of toggle buttons. They were marked up as tabs, but tabs
          promise a tab panel and arrow-key movement that are not here; a
          pressed button says the same thing and works with Tab and Enter. */}
      <div
        role="group"
        aria-label="Choose a device"
        className="mb-8 flex flex-wrap gap-2"
      >
        {devices.map((d) => {
          const active = d === device;
          return (
            <button
              key={d}
              type="button"
              aria-pressed={active}
              onClick={() => setDevice(d)}
              className={[
                "rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
                active
                  ? "bg-ember text-night"
                  : "bg-night-raised text-parchment-muted ring-night-line hover:text-parchment ring-1",
              ].join(" ")}
            >
              {d}
            </button>
          );
        })}
      </div>

      {/* Upright shots (the iPhone tab, 2.0) sit three across — two would make
          each frame a whole screen tall. */}
      <div
        className={
          shots[0] && shots[0].ratio < 1
            ? "grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3"
            : "grid gap-6 sm:grid-cols-2"
        }
      >
        {shots.map((shot) => (
          <DeviceFrame key={shot.file} shot={shot} />
        ))}
      </div>
    </div>
  );
}
