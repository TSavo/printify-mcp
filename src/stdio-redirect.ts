/**
 * Import this module first from the CLI entry (`index.ts`) before other local code.
 *
 * MCP {@link https://modelcontextprotocol.io/ stdio} transports use **stdout** exclusively for
 * JSON-RPC. Forward {@link console.log} to **stderr** so existing debug logging cannot corrupt the
 * protocol stream.
 */
const forwardLog: typeof console.log = (...args) => {
  console.error(...args);
};

console.log = forwardLog;
