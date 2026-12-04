import type { Command } from "commander";
import type { Context } from "../context.js";

/**
 * The number of vowels in `text`: the ASCII letters a, e, i, o and u, in
 * either case. `y` is not a vowel here, and no other character counts. The
 * class lists both cases explicitly, so no non-ASCII letter folds into one.
 */
export function vowels(text: string): number {
  return text.match(/[aeiouAEIOU]/g)?.length ?? 0;
}

/** Adds `vowels TEXT`, which prints the number of vowels in `TEXT`. */
export function register(program: Command, { io }: Context): void {
  program
    .command("vowels")
    .description("print the number of vowels in TEXT")
    .argument("<text>", "the text to scan")
    .action((text: string) => {
      io.out(`${vowels(text)}\n`);
    });
}
