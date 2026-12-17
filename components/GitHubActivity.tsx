import { calendarUrl, parseCalendar } from "@/lib/github-calendar";
import snapshot from "@/lib/github-snapshot.json";
import { ContributionChart } from "./ContributionChart";

export async function GitHubActivity() {
  try {
    const response = await fetch(calendarUrl, {
      headers: { "Accept-Language": "en-US" },
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(6000),
    });
    if (!response.ok) throw new Error(`GitHub returned ${response.status}`);
    const calendar = parseCalendar(await response.text());
    return <ContributionChart calendar={calendar} />;
  } catch (error) {
    console.warn("Using dated GitHub activity snapshot.", error instanceof Error ? error.message : "");
    return <ContributionChart calendar={snapshot} saved />;
  }
}
