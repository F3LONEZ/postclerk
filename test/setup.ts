import { mock } from "bun:test"

// The Workers runtime's own module, which Bun doesn't have: a Durable Object keeps the state Cloudflare gives it.
mock.module("cloudflare:workers", () => ({
  DurableObject: class {
    constructor(
      readonly ctx: unknown,
      readonly env: unknown,
    ) {}
  },
}))
