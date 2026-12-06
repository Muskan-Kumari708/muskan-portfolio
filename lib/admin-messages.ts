import type { SupabaseClient } from "@supabase/supabase-js";

export function updateMessageReadStatus(
  supabase: SupabaseClient,
  id: number,
  read: boolean,
) {
  return supabase.from("messages").update({ read }).eq("id", id);
}

export function deleteMessage(supabase: SupabaseClient, id: number) {
  return supabase.from("messages").delete().eq("id", id);
}
