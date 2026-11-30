"use client";
import Image from "next/image";
import { useSyncExternalStore } from "react";
import { getPrefs } from "./prefs";
import type { IconType } from "react-icons";
import {
  FaBriefcase,
  FaCog,
  FaCommentDots,
  FaChartLine,
  FaStream,
  FaCube,
  FaTruck,
  FaTrophy,
  FaDesktop,
  FaHistory,
  FaEnvelope,
  FaFileAlt,
  FaFilePdf,
  FaFolder,
  FaFolderOpen,
  FaGithub,
  FaGraduationCap,
  FaHandshake,
  FaIdCard,
  FaImages,
  FaInfoCircle,
  FaLinkedin,
  FaMicrochip,
  FaMusic,
  FaPowerOff,
  FaQuestion,
  FaSatelliteDish,
  FaSyncAlt,
  FaTerminal,
  FaTrashAlt,
  FaUser,
  FaYoutube,
} from "react-icons/fa";
import { caseById } from "./cases/registry";
import type { AppKind, AppPayload } from "./types";

export const MENUBAR_H = 22;
export const SIDEBAR_W = 248;
/** Width of the collapsed sidebar (an icon rail). */
export const RAIL_W = 52;

/** The sidebar's current width on the desktop: full, or the rail when collapsed. */
export function sidebarWidth() {
  return getPrefs().sidebar ? SIDEBAR_W : RAIL_W;
}
export const DOCK_H = 84;
/** Phones: the iOS-style status bar and home-indicator strip (see PhoneShell.tsx). */
export const STATUSBAR_H = 36;
export const HOMEBAR_H = 22;
export const MOBILE_QUERY = "(max-width: 767px)";

export { EMAIL, LINKS } from "./socialLinks";

export function describe(kind: AppKind, payload?: AppPayload): { id: string; title: string } {
  switch (kind) {
    case "project":
      return { id: `project:${payload?.project?.name}`, title: payload?.project?.name ?? "Project" };
    case "demo":
      return { id: `demo:${payload?.project?.name}`, title: payload?.project?.name ?? "Demo" };
    case "work":
      return { id: `work:${payload?.work?.name}`, title: payload?.work?.name ?? "Work" };
    case "about":
      return { id: "about", title: "About Me.txt" };
    case "finder":
      return { id: "finder", title: "Shubh's Mac" };
    case "projects":
      return { id: "projects", title: "Projects" };
    case "experience":
      return { id: "experience", title: "Experience" };
    case "education":
      return { id: "education", title: "Education" };
    case "resume":
      return { id: "resume", title: "Résumé.pdf" };
    case "contact":
      return { id: "contact", title: "New Message" };
    case "trash":
      return { id: "trash", title: "Trash" };
    case "help":
      return { id: "help", title: "Portfolio Help" };
    case "photos":
      return { id: "photos", title: "Photos" };
    case "terminal":
      return { id: "terminal", title: "Terminal — zsh" };
    case "prefs":
      return { id: "prefs", title: "System Preferences" };
    case "music":
      return { id: "music", title: "Music" };
    case "folder":
      return { id: `folder:${payload?.label}`, title: payload?.label ?? "untitled folder" };
    case "shubhgpt":
      return { id: "shubhgpt", title: "ShubhGPT" };
    case "cases":
      return { id: "cases", title: "Case Files" };
    case "case":
      return {
        id: `case:${payload?.caseId}`,
        title: caseById(payload?.caseId)?.title ?? "Case File",
      };
    case "sysinfo":
      return { id: "sysinfo", title: "About This Developer" };
    case "sysreport":
      return { id: "sysreport", title: "System Report" };
    case "update":
      return { id: "update", title: "Software Update" };
    case "virtualpc":
      return { id: "virtualpc", title: "Virtual PC — Shubh's XP" };
    case "classic":
      return { id: "classic", title: "Classic — Personal Portfolio (Old)" };
    case "achievements":
      return { id: "achievements", title: "Trophies" };
    case "console":
      return { id: "console", title: "Console" };
    case "activity":
      return { id: "activity", title: "Activity Monitor" };
    case "contributions":
      return { id: "contributions", title: "GitHub Contributions" };
    case "info":
      return {
        id: `info:${payload?.label ?? "site"}`,
        title: `${payload?.label ?? "This Site"} Info`,
      };
  }
}

const SIZES: Record<AppKind, [number, number]> = {
  about: [540, 640],
  finder: [320, 600],
  projects: [640, 460],
  project: [640, 620],
  work: [600, 560],
  experience: [580, 560],
  education: [640, 520],
  resume: [660, 760],
  contact: [540, 460],
  demo: [560, 680],
  trash: [460, 300],
  help: [480, 440],
  photos: [780, 620],
  terminal: [660, 440],
  prefs: [580, 470],
  music: [580, 540],
  folder: [420, 300],
  info: [320, 400],
  shubhgpt: [460, 640],
  cases: [520, 380],
  case: [720, 720],
  sysinfo: [360, 520],
  sysreport: [740, 540],
  update: [600, 560],
  virtualpc: [960, 640],
  classic: [900, 600],
  achievements: [600, 580],
  console: [680, 460],
  activity: [640, 480],
  contributions: [800, 340],
};

export function defaultSize(kind: AppKind, payload?: AppPayload): [number, number] {
  // The search visualizer needs more room than the snake board.
  if (kind === "demo" && payload?.project?.name?.toLowerCase().includes("search")) return [660, 800];
  return SIZES[kind];
}

/** Name shown in bold in the menu bar for the focused window. */
export function appName(kind: AppKind | undefined, payload?: AppPayload): string {
  switch (kind) {
    case "about":
      return "TextEdit";
    case "resume":
      return "Preview";
    case "contact":
      return "Mail";
    case "help":
      return "Help Viewer";
    case "photos":
      return "Photos";
    case "terminal":
      return "Terminal";
    case "prefs":
      return "System Preferences";
    case "music":
      return "Music";
    case "shubhgpt":
      return "ShubhGPT";
    case "case":
      return "Case Files";
    case "sysreport":
      return "System Report";
    case "update":
      return "Software Update";
    case "virtualpc":
      return "Virtual PC";
    case "classic":
      return "Classic";
    case "achievements":
      return "Trophies";
    case "console":
      return "Console";
    case "activity":
      return "Activity Monitor";
    case "contributions":
      return "Contributions";
    case "demo":
      return payload?.project?.name ?? "Demo";
    case "project":
      return "Projects";
    case "work":
    case "experience":
      return "Experience";
    case "education":
      return "Education";
    default:
      return "Finder";
  }
}

/**
 * Topmate's logo, redrawn as a vector: a red disc with a black outline and an offset
 * black shadow, and a white "pac-man" opening to the right. Keeps its own colours.
 */
export function TopmateLogo({ className, ...rest }: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 100 100" className={`os-logo-topmate${className ? ` ${className}` : ""}`} aria-hidden {...rest}>
      <circle cx="53" cy="53" r="44" fill="#000" />
      <circle cx="47" cy="47" r="42" fill="#e8483a" stroke="#000" strokeWidth="5" />
      <path d="M49 48.5 L67.8 36.5 A24 24 0 1 0 67.8 60.5 Z" fill="#fff" />
    </svg>
  );
}

interface IconSpec {
  icon: IconType;
  c1: string;
  c2: string;
}

const ICONS: Record<string, IconSpec> = {
  cases: { icon: FaFolder, c1: "#ffe3a3", c2: "#c98a1b" },
  case: { icon: FaFileAlt, c1: "#b8f0e2", c2: "#1f7a68" },
  "case:incident-replay": { icon: FaSatelliteDish, c1: "#4ac8b0", c2: "#15435c" },
  "case:boot-order": { icon: FaPowerOff, c1: "#9be7a4", c2: "#1d6b3a" },
  "case:point-cloud-diet": { icon: FaCube, c1: "#c7b8ff", c2: "#4b2f9e" },
  "case:slanted-spots": { icon: FaTruck, c1: "#ffd2a1", c2: "#b4531a" },
  sysinfo: { icon: FaIdCard, c1: "#d6e4f5", c2: "#4a6a94" },
  sysreport: { icon: FaMicrochip, c1: "#c8f1d2", c2: "#2f7d4f" },
  update: { icon: FaSyncAlt, c1: "#bfe3ff", c2: "#1d5fae" },
  virtualpc: { icon: FaDesktop, c1: "#9fd0ff", c2: "#1f3f9e" },
  classic: { icon: FaHistory, c1: "#e4e0d6", c2: "#7a6f5a" },
  achievements: { icon: FaTrophy, c1: "#ffe79a", c2: "#c4861a" },
  console: { icon: FaStream, c1: "#d7dbe0", c2: "#4a5260" },
  activity: { icon: FaChartLine, c1: "#b8f0c2", c2: "#1f7a3a" },
  about: { icon: FaUser, c1: "#9fdcff", c2: "#1f6fd1" },
  finder: { icon: FaFolderOpen, c1: "#b5dcff", c2: "#2a6fd6" },
  projects: { icon: FaFolder, c1: "#a8d4ff", c2: "#2a7de1" },
  experience: { icon: FaBriefcase, c1: "#ffd796", c2: "#c9711f" },
  work: { icon: FaBriefcase, c1: "#ffd796", c2: "#c9711f" },
  education: { icon: FaGraduationCap, c1: "#d2c2ff", c2: "#5f43cf" },
  resume: { icon: FaFilePdf, c1: "#ffab9c", c2: "#c42d24" },
  contact: { icon: FaEnvelope, c1: "#b6ecaf", c2: "#2a9440" },
  trash: { icon: FaTrashAlt, c1: "#eef0f3", c2: "#8b95a3" },
  help: { icon: FaQuestion, c1: "#fff1a6", c2: "#cf9a12" },
  github: { icon: FaGithub, c1: "#8a929e", c2: "#161b22" },
  linkedin: { icon: FaLinkedin, c1: "#7cc0ff", c2: "#0a5cb8" },
  youtube: { icon: FaYoutube, c1: "#ff8a80", c2: "#c4100b" },
  topmate: { icon: TopmateLogo as IconType, c1: "#ffffff", c2: "#e6e8ec" },
  business: { icon: FaHandshake, c1: "#ffd9a8", c2: "#c2571a" },
  contributions: { icon: FaGithub, c1: "#9be9a8", c2: "#216e39" },
  photos: { icon: FaImages, c1: "#ffe08a", c2: "#e0631d" },
  terminal: { icon: FaTerminal, c1: "#5a5f66", c2: "#101215" },
  prefs: { icon: FaCog, c1: "#e2e5ea", c2: "#6b7480" },
  music: { icon: FaMusic, c1: "#ffb3e0", c2: "#8a3fd1" },
  folder: { icon: FaFolder, c1: "#a8d4ff", c2: "#2a7de1" },
  info: { icon: FaInfoCircle, c1: "#c9e3ff", c2: "#3a78c9" },
  shubhgpt: { icon: FaCommentDots, c1: "#9ff0e0", c2: "#1f7fd6" },
};

/** Glossy rounded tile icon. Project-backed windows use the project's screenshot. */
/**
 * ShubhGPT's mark: a glossy "thinking orb" (glass sphere, swirling colour, faint SV, a sparkle).
 * `thinking` adds a slow swirl and pulse while it's answering.
 */
export function Orb({ thinking = false, className = "" }: { thinking?: boolean; className?: string }) {
  return (
    <span className={`os-icon os-icon--orb${thinking ? " is-thinking" : ""} ${className}`} aria-hidden>
      <span className="os-orb-swirl" />
      <span className="os-orb-mark">SV</span>
      <span className="os-orb-spark">✦</span>
    </span>
  );
}

export function AppIcon({
  kind,
  payload,
  name,
}: {
  kind?: AppKind;
  payload?: AppPayload;
  /** Use a named icon from the table (e.g. "github") instead of an app kind. */
  name?: string;
}) {
  const image = payload?.project?.image;
  if (image && (kind === "project" || kind === "demo")) {
    return (
      <span className="os-icon os-icon--img" aria-hidden>
        <Image src={image} alt="" fill sizes="96px" />
      </span>
    );
  }
  if (kind === "shubhgpt" && !name) return <Orb />;
  const key = name ?? (kind === "case" && payload?.caseId ? `case:${payload.caseId}` : kind) ?? "projects";
  const spec = ICONS[key] ?? ICONS[kind ?? "projects"] ?? ICONS.projects;
  const Icon = spec.icon;
  return (
    <span
      className="os-icon"
      aria-hidden
      style={{ "--c1": spec.c1, "--c2": spec.c2 } as React.CSSProperties}
    >
      <Icon />
    </span>
  );
}

/** Hand-picked accent per project, matched to its screenshot. */
const ACCENTS: Record<string, string> = {
  "Forte Resume": "#6366f1",
  Arcfield: "#2fd27a",
  "AI Interviewer": "#0ea5e9",
  "UI Fun": "#ff5c8a",
  "Search Algorithm Viz": "#2f80ed",
  "Snake Game": "#34a853",
  "Moral-Fibre": "#d93838",
  PySvap: "#3776ab",
  "Windows XP Clone": "#1f6fd6",
  "Discord Bot": "#5865f2",
  "Personal Portfolio (Old)": "#64748b",
};

export function accentFor(payload?: AppPayload): string | undefined {
  const name = payload?.project?.name;
  return name ? (ACCENTS[name] ?? "#2f78de") : undefined;
}

export function isMobileNow() {
  return typeof window !== "undefined" && window.matchMedia(MOBILE_QUERY).matches;
}

export function useIsMobile() {
  return useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia(MOBILE_QUERY);
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    () => window.matchMedia(MOBILE_QUERY).matches,
    () => false,
  );
}

export function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}
