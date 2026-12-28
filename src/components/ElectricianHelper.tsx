import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import type { UIMessage } from "ai";
import { MessageCircle, Phone, X, Zap } from "lucide-react";
import { business } from "@/data/business";
import { services } from "@/data/services";
import { Conversation, ConversationContent, ConversationScrollButton } from "@/components/ai-elements/conversation";
import { Message, MessageContent, MessageResponse } from "@/components/ai-elements/message";
import { PromptInput, PromptInputTextarea, PromptInputFooter, PromptInputSubmit } from "@/components/ai-elements/prompt-input";
import { Shimmer } from "@/components/ai-elements/shimmer";
import { buildHelperEnquiry, helperEventSchema } from "@/lib/electrician-helper";
import { useHelperHandoff } from "@/lib/helper-handoff";

const textOf = (message: UIMessage) => message.parts.flatMap((part) => part.type === "text" ? [part.text] : []).join("");
export default function ElectricianHelper() {
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<UIMessage[]>([]);
  const [question, setQuestion] = useState("");
  const [service, setService] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const lock = useRef(false);
  const textarea = useRef<HTMLTextAreaElement>(null);
  const launcher = useRef<HTMLButtonElement>(null);
  const { setEnquiry } = useHelperHandoff();
  useEffect(() => setMounted(true), []);
  useEffect(() => { if (open && !pending) textarea.current?.focus(); }, [open, pending]);
  const close = () => { setOpen(false); launcher.current?.focus(); };

  const ask = async (text: string) => {
    const clean = text.trim();
    if (!clean || lock.current) return;
    lock.current = true;
    setPending(true); setError("");
    const user: UIMessage = { id: crypto.randomUUID(), role: "user", parts: [{ type: "text", text: clean }] };
    const assistant: UIMessage = { id: crypto.randomUUID(), role: "assistant", parts: [{ type: "text", text: "" }] };
    const history = [...messages, user].slice(-11).filter((item) => textOf(item).trim());
    setMessages([...messages, user, assistant]);
    setQuestion("");
    let answer = "";
    let done = false;
    try {
      const response = await fetch("/api/electrician-helper", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history.map((item) => ({ role: item.role, content: textOf(item).slice(0, 1600) })) }),
      });
      if (!response.ok || !response.body) throw new Error("The helper could not answer. Please call us or use the contact form.");
      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      const consume = (line: string) => {
        if (!line.trim()) return;
        const event = helperEventSchema.parse(JSON.parse(line));
        if (event.type === "error") {
          answer = "";
          setMessages((current) => current.filter((item) => item.id !== assistant.id));
          throw new Error(event.message);
        }
        if (event.type === "done") done = true;
        if (event.type === "delta") {
          answer += event.text;
          setMessages((current) => current.map((item) => item.id === assistant.id ? { ...item, parts: [{ type: "text", text: answer }] } : item));
        }
      };
      while (true) {
        const chunk = await reader.read();
        if (chunk.done) { buffer += decoder.decode(); break; }
        buffer += decoder.decode(chunk.value, { stream: true });
        const lines = buffer.split("\n"); buffer = lines.pop() ?? "";
        for (const line of lines) consume(line);
      }
      consume(buffer);
      if (!done || !answer) throw new Error("The answer did not finish. Please call us for help.");
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : "The helper is unavailable. Please call us.");
      setQuestion(clean);
      setMessages((current) => current.filter((item) => item.id !== assistant.id));
    } finally { lock.current = false; setPending(false); }
  };
  if (!mounted) return null;
  return <>
    {!open && <button ref={launcher} onClick={() => setOpen(true)} aria-label="Open Tucson electrician helper" className="fixed bottom-20 right-4 z-50 flex items-center gap-2 rounded-full border border-primary/40 bg-card px-4 py-3 font-semibold text-foreground shadow-card sm:bottom-5">
      <MessageCircle className="h-5 w-5 text-primary-bright" /> Ask an electrician
    </button>}
    {open && <section role="dialog" aria-label="Tucson electrician helper" onKeyDown={(event) => { if (event.key === "Escape") close(); }} className="fixed inset-x-3 bottom-20 z-50 flex h-[min(650px,calc(100dvh-110px))] flex-col overflow-hidden rounded-2xl border border-primary/40 bg-background text-foreground shadow-card sm:inset-x-auto sm:bottom-5 sm:right-5 sm:w-[390px]">
      <div className="flex items-center gap-3 border-b border-border bg-card p-4">
        <Zap className="h-7 w-7 shrink-0 text-primary-bright" />
        <div className="min-w-0 flex-1"><h2 className="text-base font-bold">Tucson Electrician Helper</h2><p className="text-xs text-muted-foreground">Felix Electric · AI service guide</p></div>
        <button onClick={close} aria-label="Close electrician helper" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg hover:bg-secondary"><X className="h-5 w-5" /></button>
      </div>
      <div className="border-b border-border px-4 py-3">
        <a href={`tel:${business.phoneRaw}`} className="btn-call w-full"><Phone className="h-4 w-4" /> Call {business.phoneDisplay}</a>
        <p className="mt-2 text-center text-xs text-muted-foreground">Talk directly to Felix Electric for a quote or booking.</p>
      </div>
      <Conversation className="min-h-0" aria-label="Helper conversation">
        <ConversationContent className="gap-4 p-4">
          <Message from="assistant"><MessageContent><MessageResponse>I can help with our electrical services and service areas. What do you need help with? For immediate danger, call 911. Please do not share personal details here.</MessageResponse></MessageContent></Message>
          {messages.length === 0 && <div className="flex flex-wrap gap-2">{["Do you install EV chargers?", "I need an electrical repair", "Do you serve Tucson?"].map((text) => <button key={text} onClick={() => void ask(text)} disabled={pending} className="rounded-lg border border-border px-3 py-2 text-left text-xs hover:border-primary disabled:opacity-50">{text}</button>)}</div>}
          {messages.map((message) => <Message key={message.id} from={message.role}><MessageContent className={message.role === "user" ? "group-[.is-user]:bg-primary group-[.is-user]:text-primary-foreground" : ""}>{textOf(message) && <MessageResponse>{textOf(message)}</MessageResponse>}</MessageContent></Message>)}
          {pending && <div role="status"><Shimmer>Checking our services…</Shimmer></div>}
          {error && <p role="alert" className="text-sm text-destructive-soft">{error}</p>}
        </ConversationContent><ConversationScrollButton />
      </Conversation>
      <div className="space-y-3 border-t border-border bg-card p-3">
        <div className="flex items-center gap-2"><label htmlFor="helper-service" className="shrink-0 text-xs">Service</label><select id="helper-service" value={service} onChange={(event) => setService(event.target.value)} className="min-w-0 flex-1 rounded-lg border border-input bg-background p-2 text-xs"><option value="">Not sure yet</option>{services.map((item) => <option key={item.slug}>{item.shortTitle}</option>)}</select></div>
        <Link to="/contact" onClick={() => { setEnquiry(buildHelperEnquiry(messages.map((item) => ({ role: item.role, content: textOf(item) })), service)); setOpen(false); }} className="block text-center text-sm font-semibold text-primary-bright underline">Prefer a callback? Send an enquiry</Link>
        <PromptInput onSubmit={async ({ text }) => { await ask(text); }} className="rounded-lg bg-background">
          <PromptInputTextarea ref={textarea} aria-label="Your electrical question" placeholder="Ask about your electrical project…" value={question} onChange={(event) => setQuestion(event.target.value)} maxLength={1600} disabled={pending} className="min-h-16 text-sm" />
          <PromptInputFooter className="justify-end"><PromptInputSubmit aria-label="Send question" status={pending ? "submitted" : "ready"} disabled={pending || !question.trim()} /></PromptInputFooter>
        </PromptInput>
        <p className="text-center text-[11px] text-muted-foreground">AI guidance, not a diagnosis. Chat is not saved.</p>
      </div>
    </section>}
  </>;
}
