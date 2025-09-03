import { scoreBowling } from "./index";
import { ZodError } from "zod";
import * as readline from "node:readline";

type IO = {
  in: NodeJS.ReadableStream;
  out: NodeJS.WritableStream;
  err: NodeJS.WritableStream;
};

function printUsage(out: NodeJS.WritableStream) {
  out.write(
    [
      "",
      "Welcome to Bowling Score CLI 🎳",
      "Enter your frames as JSON: '[[5,3],[10],[4,6]]'",
      ""
    ].join("\n")
  );
}

export async function run(args: string[], io: IO): Promise<number> {
  const [arg] = args;

  const handleError = (err: unknown): number => {
    if (err instanceof ZodError) {
      io.err.write(`Invalid game: ${err.issues[0]?.message ?? "validation error"}\n`);
      return 2;
    }
    if (err instanceof SyntaxError) {
      io.err.write("Could not parse input. Provide valid JSON (e.g. [[5,3],[10],[4,6]]).\n");
      return 3;
    }
    io.err.write(String(err) + "\n");
    return 1;
  };

  if (!arg || arg === "-h" || arg === "--help") {
    printUsage(io.out);
    if (!arg) {
      const rl = readline.createInterface({ input: io.in, output: io.out });
      const ask = (q: string) => new Promise<string>((res) => rl.question(q, res));
      try {
        const raw = await ask("Enter frames as JSON: ");
        rl.close();
        const frames = JSON.parse(raw);
        const s = scoreBowling(frames);
        io.out.write(`Score: ${s}\n`);
        return 0;
      } catch (e) {
        rl.close();
        return handleError(e);
      }
    }
    return 0;
  }

  try {
    const frames = JSON.parse(arg);
    const s = scoreBowling(frames);
    io.out.write(String(s) + "\n");
    return 0;
  } catch (e) {
    return handleError(e);
  }
}

if (require.main === module) {
  run(process.argv.slice(2), {
    in: process.stdin,
    out: process.stdout,
    err: process.stderr
  }).then((code) => process.exit(code));
}
