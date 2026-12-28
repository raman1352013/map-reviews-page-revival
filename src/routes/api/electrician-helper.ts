import { createFileRoute } from "@tanstack/react-router";
import { answerElectricianQuestion } from "@/lib/electrician-helper.server";
export const Route = createFileRoute("/api/electrician-helper")({
  server: { handlers: { POST: ({ request }) => answerElectricianQuestion(request) } },
});
