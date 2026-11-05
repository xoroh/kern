/**
 * Legacy `/core/buttons` route — 301 redirects to the canonical Buttons family
 * hub at `/components/buttons`.
 */
import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/core/buttons")({
  beforeLoad: () => {
    throw redirect({
      to: "/components/buttons",
      statusCode: 301,
    });
  },
});
