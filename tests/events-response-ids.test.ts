import assert from "node:assert/strict"
import { test } from "vitest"
import { validateEventsResponse } from "../lib/events-core/response-schema"

test("accepts previously stored event cursors and rejects malformed IDs", () => {
  const accepts = (next_cursor: string) =>
    validateEventsResponse("/v1/events", "GET", { events: [], next_cursor })

  assert.equal(accepts("12345678-1234-0234-1234-123456789abc"), true)
  assert.equal(accepts("12345678-1234-0234-1234-123456789abz"), false)
})
