import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { expect, it } from "vitest";

it("onboards a fresh profile with a keyless local model from the CLI", () => {
  const home = fs.mkdtempSync(path.join(os.tmpdir(), "bot-local-onboard-"));
  const configPath = path.join(home, "bot.json");
  try {
    const result = spawnSync(
      process.execPath,
      [
        "--import",
        "tsx",
        path.resolve("src/entry.ts"),
        "onboard",
        "--non-interactive",
        "--accept-risk",
        "--mode",
        "local",
        "--auth-choice",
        "custom-api-key",
        "--custom-base-url",
        "http://127.0.0.1:1234/v1",
        "--custom-model-id",
        "default",
        "--custom-provider-id",
        "local-engine",
        "--skip-daemon",
        "--skip-channels",
        "--skip-skills",
        "--skip-health",
        "--skip-ui",
      ],
      {
        env: {
          PATH: process.env.PATH,
          BOT_HOME: home,
          BOT_STATE_DIR: home,
          BOT_CONFIG_PATH: configPath,
          BOT_NO_RESPAWN: "1",
        },
        encoding: "utf8",
        timeout: 30_000,
      },
    );
    const output = `${result.stdout}${result.stderr}`;
    expect(result.status, output).toBe(0);
    expect(output).not.toContain("Connecting your machine to Hanzo Cloud");
    const config = JSON.parse(fs.readFileSync(configPath, "utf8"));
    const provider = config.models.providers["local-engine"];
    expect(provider.baseUrl).toBe("http://127.0.0.1:1234/v1");
    expect(provider).not.toHaveProperty("apiKey");
    expect(config.agents.defaults.model.primary).toBe("local-engine/default");
  } finally {
    fs.rmSync(home, { recursive: true, force: true });
  }
}, 35_000);
