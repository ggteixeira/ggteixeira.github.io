import { createSignal, onMount, Show } from "solid-js";

type Indicator = "none" | "minor" | "major" | "critical";

const dotClass: Record<Indicator, string> = {
  none: "bg-status-ok",
  minor: "bg-status-minor",
  major: "bg-status-major",
  critical: "bg-status-critical",
};

const pingClass: Record<Indicator, string> = {
  none: "bg-status-ok/60",
  minor: "bg-status-minor/60",
  major: "bg-status-major/60",
  critical: "bg-status-critical/60",
};

const label: Record<Indicator, string> = {
  none: "GitHub operational",
  minor: "GitHub degraded",
  major: "GitHub degraded",
  critical: "GitHub outage",
};

export default function GitHubStatus() {
  const [indicator, setIndicator] = createSignal<Indicator | null>(null);

  onMount(async () => {
    try {
      const res = await fetch(
        "https://www.githubstatus.com/api/v2/status.json",
      );
      const data = await res.json();
      setIndicator(data.status.indicator as Indicator);
    } catch {
      // network failure — leave null (loading state stays)
    }
  });

  return (
    <div class="flex gap-2 justify-center sm:justify-end items-center">
      <Show
        when={indicator() !== null}
        fallback={
          <>
            <span class="relative flex h-3 w-3">
              <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-line/50" />
              <span class="relative inline-flex rounded-full h-3 w-3 bg-line" />
            </span>
            Checking status…
          </>
        }
      >
        <span class="relative flex h-3 w-3">
          <span
            class={`animate-ping absolute inline-flex h-full w-full rounded-full ${pingClass[indicator()!]}`}
          />
          <span
            class={`relative inline-flex rounded-full h-3 w-3 ${dotClass[indicator()!]}`}
          />
        </span>
        {label[indicator()!]}
      </Show>
    </div>
  );
}
