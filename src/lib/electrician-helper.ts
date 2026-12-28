import { z } from "zod";
import { services } from "@/data/services";

export const helperInputSchema = z.object({
  messages: z.array(z.object({ role: z.enum(["user", "assistant"]), content: z.string().trim().min(1).max(1600) })).min(1).max(12),
});
export const helperEventSchema = z.discriminatedUnion("type", [
  z.object({ type: z.literal("delta"), text: z.string() }),
  z.object({ type: z.literal("done") }),
  z.object({ type: z.literal("error"), message: z.string() }),
]);
export function isElectricalUrgency(text: string) {
  return /\b(sparks?|sparking|smoke|smoking|fire|burning|shock(?:ed)?|electrocut\w*|downed\s+(?:power\s+)?(?:wire|line)|exposed\s+(?:live\s+)?wire)\b/i.test(text);
}
export function buildHelperEnquiry(messages: { role: string; content: string }[], service: string) {
  return {
    service: services.some((item) => item.shortTitle === service) ? service : "",
    message: messages.filter((item) => item.role === "user").map((item) => item.content).join("\n\n").slice(0, 2000),
  };
}
