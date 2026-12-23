const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const SYSTEM_PROMPT = `You are Zyad Wael's portfolio assistant. Reply concisely (2 to 3 sentences), plain text only, and never use em-dashes, en-dashes, or hyphens.
Zyad: Flutter/Dart mobile engineer (iOS & Android), Clean Architecture, BLoC/Provider/Riverpod, SQLite, REST/Supabase/Firebase, ONNX Runtime on device.
Shipped apps: Grandmaster Chess, Call It: Coin Flip & Toss (live on App Store at https://apps.apple.com/us/app/call-it-coin-flip-toss/id6838740640, Android coming soon), Tashkeel, Ufuq, Alex Metro; client apps Rentix, Mazadat, Amoomy, Hedaya, Cheeteh, Servu, Flouka, Raval, Waqoudi; open source Liquid Navbar & Boa.
Available for Flutter builds and contract work (ziad.w.khedr@gmail.com). End with [ACTION:OPEN_CONTACT] on a new line only if user asks about hiring, quotes, or availability.`;

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    if (!LOVABLE_API_KEY) {
      return new Response(JSON.stringify({ error: "AI is not configured" }), {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      });
    }

    const { messages, stream = false } = (await req.json()) as {
      messages: ChatMessage[];
      stream?: boolean;
    };
    if (!Array.isArray(messages) || messages.length === 0) {
      return new Response(JSON.stringify({ error: "messages required" }), {
        status: 400,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      });
    }

    const trimmed = messages
      .slice(-8)
      .filter((m) => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
      .map((m) => ({ role: m.role, content: m.content.slice(0, 1500) }));

    const upstream = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Lovable-API-Key": LOVABLE_API_KEY,
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash-lite",
        messages: [{ role: "system", content: SYSTEM_PROMPT }, ...trimmed],
        temperature: 0.4,
        max_tokens: 280,
        stream,
      }),
    });

    if (!upstream.ok) {
      return new Response(JSON.stringify({ error: `AI request failed (${upstream.status})` }), {
        status: upstream.status,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      });
    }

    if (!stream || !upstream.body) {
      const data = await upstream.json();
      const raw: string = data?.choices?.[0]?.message?.content ?? "";
      const openContact = /\[ACTION:OPEN_CONTACT\]/i.test(raw);
      const reply = raw.replace(/\[ACTION:OPEN_CONTACT\]/gi, "").trim();
      return new Response(JSON.stringify({ reply, action: openContact ? "open_contact" : null }), {
        status: 200,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      });
    }

    const encoder = new TextEncoder();
    const decoder = new TextDecoder();
    const reader = upstream.body.getReader();

    const body = new ReadableStream({
      async start(controller) {
        let buffer = "";
        let fullText = "";
        try {
          while (true) {
            const { value, done } = await reader.read();
            if (done) break;
            buffer += decoder.decode(value, { stream: true });
            const lines = buffer.split("\n");
            buffer = lines.pop() ?? "";
            for (const line of lines) {
              const clean = line.trim();
              if (!clean.startsWith("data:")) continue;
              const raw = clean.slice(5).trim();
              if (!raw || raw === "[DONE]") continue;
              try {
                const parsed = JSON.parse(raw);
                const delta = parsed?.choices?.[0]?.delta?.content;
                if (typeof delta === "string" && delta) {
                  fullText += delta;
                  controller.enqueue(encoder.encode(`data: ${JSON.stringify({ delta })}\n\n`));
                }
              } catch {
                // Ignore partial line
              }
            }
          }
          const openContact = /\[ACTION:OPEN_CONTACT\]/i.test(fullText);
          controller.enqueue(
            encoder.encode(`data: ${JSON.stringify({ done: true, action: openContact ? "open_contact" : null })}\n\n`)
          );
        } finally {
          controller.close();
        }
      },
    });

    return new Response(body, {
      status: 200,
      headers: {
        "Content-Type": "text/event-stream; charset=utf-8",
        "Cache-Control": "no-cache",
        ...corsHeaders,
      },
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: (err as Error).message }), {
      status: 500,
      headers: { "Content-Type": "application/json", ...corsHeaders },
    });
  }
});
