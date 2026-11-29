import { describe, test, expect, afterEach } from "bun:test";
import documentation from "../../src/pillars/documentation.js";
import {
  createTestDir,
  cleanup,
  writeFixtures,
  mockProjectInfo,
  getCheck,
} from "../helpers.js";

let dirs: string[] = [];

async function make(name: string, fixtures: Record<string, string> = {}) {
  const dir = await createTestDir(name);
  dirs.push(dir);
  if (Object.keys(fixtures).length > 0) {
    await writeFixtures(dir, fixtures);
  }
  return dir;
}

afterEach(async () => {
  for (const d of dirs) await cleanup(d);
  dirs = [];
});

const aiContextCheck = getCheck(documentation, "ai-context");

describe("ai-context", () => {
  test("AGENTS.md passes", async () => {
    const dir = await make("ai-agents", { "AGENTS.md": "# Agents" });
    const r = await aiContextCheck(dir, mockProjectInfo());
    expect(r.pass).toBe(true);
    expect(r.message).toContain("AGENTS.md");
  });

  test("CLAUDE.md passes", async () => {
    const dir = await make("ai-claude", { "CLAUDE.md": "# Claude" });
    const r = await aiContextCheck(dir, mockProjectInfo());
    expect(r.pass).toBe(true);
  });

  test("empty dir fails", async () => {
    const dir = await make("ai-empty");
    const r = await aiContextCheck(dir, mockProjectInfo());
    expect(r.pass).toBe(false);
  });
});
