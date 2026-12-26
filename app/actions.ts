"use server";

import { createClient } from "@supabase/supabase-js";
import { events } from "@/lib/wedding";

function text(data: FormData, key: string) {
  const field = data.get(key);
  return typeof field === "string" ? field.trim() : "";
}

export async function saveReply(data: FormData) {
  const name = text(data, "name");
  const attendance = text(data, "attendance");
  const blessing = text(data, "blessing");
  const attending = attendance === "yes";
  const partySize = attending ? Number(text(data, "partySize")) : 0;
  const selected = attending ? data.getAll("events") : [];

  if (!name || name.length > 100) return "Please enter your name (up to 100 characters).";
  if (!["yes", "no", "blessing"].includes(attendance)) return "Please choose how you’d like to reply.";
  if (attendance === "blessing" && !blessing) return "Please write a blessing for the couple.";
  if (blessing.length > 1000) return "Please limit your message to 1,000 characters.";
  if (attending) {
    if (!selected.length || new Set(selected).size !== selected.length ||
        selected.some((id) => !events.some((event) => event.id === id))) {
      return "Please select the celebrations you’ll attend.";
    }
    if (!Number.isInteger(partySize) || partySize < 1 || partySize > 100) {
      return "Please enter a party size between 1 and 100.";
    }
  }

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) return "Online replies aren’t available yet. Please try again later.";

  const failure = "We couldn’t save your reply. Please try again.";
  try {
    const supabase = createClient(url, key, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const { error } = await supabase.from("rsvps").insert({
      guest_name: name,
      attendance,
      events: selected,
      party_size: partySize,
      blessing: blessing || null,
    });
    return error ? failure : null;
  } catch {
    return failure;
  }
}
