import type { Device, PlatformIcon, Shot } from "./types";

/** One screenshot scene: its key in the game's store tools, and its words. */
export interface Scene {
  /** The scene's name in the game's tools/store-scenes.zsh: "classic". */
  key: string;
  label: string;
  /** What it shows; the device is added. */
  alt: string;
}

/**
 * The store sizes a card-kit game captures (its tools/store-shots.zsh), as the
 * site shows them: the upright iPhone set, as the store does, and each size's
 * file prefix and aspect ratio. TVs skip the guided first game, whose tips
 * talk about tapping, as the stores' sets do.
 */
const DEVICES: readonly {
  device: Device;
  icon: PlatformIcon;
  prefix: string;
  ratio: number;
  apple: boolean;
  tv: boolean;
}[] = [
  {
    device: "iPhone",
    icon: "iphone",
    prefix: "iphone69p",
    ratio: 1320 / 2868,
    apple: true,
    tv: false,
  },
  {
    device: "iPad",
    icon: "ipad",
    prefix: "ipad13",
    ratio: 2752 / 2064,
    apple: true,
    tv: false,
  },
  {
    device: "Mac",
    icon: "mac",
    prefix: "mac",
    ratio: 2880 / 1800,
    apple: true,
    tv: false,
  },
  {
    device: "Apple TV",
    icon: "appletv",
    prefix: "appletv",
    ratio: 3840 / 2160,
    apple: true,
    tv: true,
  },
  {
    device: "Android",
    icon: "android",
    prefix: "android-phone",
    ratio: 1080 / 1920,
    apple: false,
    tv: false,
  },
  {
    device: "Android tablet",
    icon: "android",
    prefix: "android-tab10",
    ratio: 2560 / 1600,
    apple: false,
    tv: false,
  },
  {
    device: "Chromebook",
    icon: "chromebook",
    prefix: "chromebook",
    ratio: 1920 / 1080,
    apple: false,
    tv: false,
  },
  {
    device: "Android TV",
    icon: "androidtv",
    prefix: "androidtv",
    ratio: 1920 / 1080,
    apple: false,
    tv: true,
  },
];

/** The scene a TV leaves out. */
const GUIDED = "tutorial";

/**
 * Every screenshot of a card-kit game, from the scenes it uploads to each
 * store, in the stores' order: files under public/media/<game>/img/shots/,
 * named `<size>-<scene>.webp` as the game's raw captures are.
 */
export function kitShots(
  apple: readonly Scene[],
  android: readonly Scene[],
): { shots: Shot[]; devices: Device[] } {
  const shots = DEVICES.flatMap((d) =>
    (d.apple ? apple : android)
      .filter((scene) => !(d.tv && scene.key === GUIDED))
      .map((scene) => ({
        device: d.device,
        platformIcon: d.icon,
        label: scene.label,
        file: `${d.prefix}-${scene.key}`,
        alt: `${scene.alt}, on ${d.device}`,
        ratio: d.ratio,
      })),
  );
  return { shots, devices: DEVICES.map((d) => d.device) };
}

/** The devices a card-kit game is made for, as the support form lists them. */
export function kitDevices(): Device[] {
  return DEVICES.map((d) => d.device);
}

/** The hero's screenshot: the sideways iPhone capture of a scene. */
export function kitHeroShot(scene: Scene): Shot {
  return {
    device: "iPhone",
    platformIcon: "iphone",
    label: scene.label,
    file: `iphone69-${scene.key}`,
    alt: `${scene.alt}, on iPhone`,
    ratio: 2868 / 1320,
  };
}
