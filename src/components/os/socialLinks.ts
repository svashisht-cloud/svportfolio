/** Contact links. A plain module (no "use client") so server code — API routes, ShubhGPT's knowledge — can share them. */

export const EMAIL = "shubhv2@gmail.com";
export const LINKS = {
  github: "https://github.com/svashisht-cloud",
  linkedin: "https://www.linkedin.com/in/shubh-vashisht/",
  youtube: "https://www.youtube.com/@shubhy_vashisht",
  /** Book a 1:1 call. */
  topmate: "https://topmate.io/shubhvashisht",
  /** Freelance business site: AI features, dashboards and MVPs. */
  business: "https://svashisht-business.vercel.app/",
};

/** The GitHub username, from the profile link. */
export const GITHUB_USER = new URL(LINKS.github).pathname.split("/").filter(Boolean)[0];
