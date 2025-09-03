import { describe, expect, test } from "bun:test";
import { run } from "../src/cli";
import { Readable, Writable } from "node:stream";

function makeIO(input?: string) {
  const outBuf: Buffer[] = [];
  const errBuf: Buffer[] = [];
  const out = new Writable({
    write(chunk, _enc, cb) {
      outBuf.push(Buffer.from(chunk)); cb();
    }
  });
  const err = new Writable({
    write(chunk, _enc, cb) {
      errBuf.push(Buffer.from(chunk)); cb();
    }
  });
  const inp = Readable.from([input ?? ""]);
  return {
    io: { in: inp, out, err },
    readOut: () => Buffer.concat(outBuf).toString("utf8"),
    readErr: () => Buffer.concat(errBuf).toString("utf8")
  };
}

describe("cli", () => {
  test("prints score for valid JSON arg and exits 0", async () => {
    const { io, readOut, readErr } = makeIO();
    const code = await run(["[[5,3],[10],[4,6]]"], io as any);
    expect(code).toBe(0);
    expect(readOut().trim()).toBe("38");
    expect(readErr()).toBe("");
  });

  test("interactive mode reads stdin and prints Score", async () => {
    const { io, readOut } = makeIO("[[5,3],[10],[4,6]]\n");
    const code = await run([], io as any);
    expect(code).toBe(0);
    const out = readOut();
    expect(out).toMatch(/Welcome to Bowling Score CLI/);
    expect(out).toMatch(/Score:\s*38/);
  });

  test("invalid JSON returns code 3", async () => {
    const { io, readErr } = makeIO();
    const code = await run(["not-json"], io as any);
    expect(code).toBe(3);
    expect(readErr()).toMatch(/Could not parse input/);
  });
});
