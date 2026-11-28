import * as z from "zod";

export const workSpaceSchema = z.object({
  title: z.string().min(10).max(30),
});
