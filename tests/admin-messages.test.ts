import { describe, expect, it, vi } from "vitest";
import type { SupabaseClient } from "@supabase/supabase-js";
import {
  deleteMessage,
  updateMessageReadStatus,
} from "../lib/admin-messages";

function createMessagesClient() {
  const eq = vi.fn().mockResolvedValue({ error: null });
  const update = vi.fn(() => ({ eq }));
  const deleteQuery = vi.fn(() => ({ eq }));
  const from = vi.fn(() => ({ update, delete: deleteQuery }));

  return {
    client: { from } as unknown as SupabaseClient,
    from,
    update,
    deleteQuery,
    eq,
  };
}

describe("admin message actions", () => {
  it.each([true, false])("updates message read status to %s", async (read) => {
    const mock = createMessagesClient();

    await updateMessageReadStatus(mock.client, 42, read);

    expect(mock.from).toHaveBeenCalledWith("messages");
    expect(mock.update).toHaveBeenCalledWith({ read });
    expect(mock.eq).toHaveBeenCalledWith("id", 42);
  });

  it("deletes the selected message", async () => {
    const mock = createMessagesClient();

    await deleteMessage(mock.client, 73);

    expect(mock.from).toHaveBeenCalledWith("messages");
    expect(mock.deleteQuery).toHaveBeenCalledOnce();
    expect(mock.eq).toHaveBeenCalledWith("id", 73);
  });
});
