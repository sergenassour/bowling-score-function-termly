import { z } from "zod";

const roll = z
  .number({ required_error: "Roll must be a number" })
  .finite("Roll must be a finite number")
  .int("Roll must be an integer")
  .min(0, "Roll cannot be negative")
  .max(10, "Roll cannot exceed 10");

const regularFrame = z
  .union([
    z.tuple([z.literal(10)]), // strike
    z
      .tuple([roll, roll])
      .refine(([a, b]) => a + b <= 10, "Regular frame total cannot exceed 10")
  ])
  .describe("Frames 1..9");

const tenthFrame = z
  .union([
    z
      .tuple([roll, roll])
      .refine(([a, b]) => a + b < 10, "10th open must be two rolls with total < 10"),
    z
      .tuple([z.literal(10), roll, roll])
      .refine(
        ([, b, c]) => b === 10 || b + c <= 10,
        "In 10th, if second roll isn't strike, second+third cannot exceed 10"
      ),
    z
      .tuple([roll, roll, roll])
      .refine(([a, b]) => a + b === 10, "10th spare must sum to 10 in first two rolls")
  ])
  .describe("10th frame");

export const GameSchema = z
  .array(z.array(roll))
  .min(1, "Game must contain at least one frame")
  .max(10, "Game cannot contain more than 10 frames")
  .superRefine((frames, ctx) => {
    if (frames.length < 10) {
      for (let i = 0; i < frames.length; i++) {
        const fr = frames[i];
        const r = regularFrame.safeParse(fr);
        if (!r.success) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: `Frame ${i + 1} invalid: ${r.error.issues[0]?.message ?? "invalid"}`
          });
        }
      }
      return;
    }

    for (let i = 0; i < 9; i++) {
      const fr = frames[i];
      const r = regularFrame.safeParse(fr);
      if (!r.success) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: `Frame ${i + 1} invalid: ${r.error.issues[0]?.message ?? "invalid"}`
        });
      }
    }
    const last = frames[9];
    const t = tenthFrame.safeParse(last);
    if (!t.success) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: `10th frame invalid: ${t.error.issues[0]?.message ?? "invalid"}`
      });
    }
  });

export type Game = z.infer<typeof GameSchema>;
