import { mkdirSync, writeFileSync } from "node:fs";

// The One-Sentence Apology Your Agent Owes You
// u-pucuys-the-one-sentence-apology-your-agent-owes-you-fc9786a0
// One sentence, 127 characters: the agent summarised the wrong document
// and applied business language to a marriage ending. The laugh is the
// sharp turn at the end; the apology is plain and embarrassed, not a macro.
const entry =
  "I'm sorry I summarised your divorce papers as a quarterly report and told you the marriage showed 'strong year-on-year growth.'";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
