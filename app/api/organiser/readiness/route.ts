import { getLaunchReadiness } from "../../../../lib/organiser-readiness";

export const dynamic = "force-dynamic";

export function GET() {
  return Response.json(
    {
      event: "EVOLVE Business Summit",
      mode: "pre-launch",
      readiness: getLaunchReadiness()
    },
    {
      headers: {
        "Cache-Control": "no-store, max-age=0",
        "X-Content-Type-Options": "nosniff"
      }
    }
  );
}
