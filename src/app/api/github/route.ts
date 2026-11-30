import { parseContributions } from "@/components/os/contributions";
import { GITHUB_USER as user } from "@/components/os/socialLinks";

/**
 * The GitHub contribution graph, as JSON. Reads GitHub's public calendar fragment
 * (github.com/users/<name>/contributions, the HTML the profile page loads), so no token
 * is needed. Private contributions only count if "Include private contributions on my
 * profile" is on in GitHub. Cached for 6 hours.
 */

const TTL = 6 * 60 * 60;

export async function GET() {
  try {
    const res = await fetch(`https://github.com/users/${user}/contributions`, {
      headers: { "User-Agent": "portfolio-contributions", Accept: "text/html" },
      next: { revalidate: TTL },
    });
    if (!res.ok) throw new Error(`GitHub answered ${res.status}`);
    const data = parseContributions(await res.text(), user);
    if (!data.weeks.length) throw new Error("No contribution cells found");
    return Response.json(data, {
      headers: { "Cache-Control": `public, s-maxage=${TTL}, stale-while-revalidate=${TTL * 4}` },
    });
  } catch (err) {
    return Response.json({ error: err instanceof Error ? err.message : "Couldn't read GitHub" }, { status: 502 });
  }
}
