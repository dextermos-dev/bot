import { describe, expect, it } from "vitest";
import { IAM_AUTHORIZE_ENDPOINT, IAM_TOKEN_ENDPOINT } from "./iam-endpoints.js";

describe("iam-endpoints", () => {
  it("emits canonical https://hanzo.ai OIDC endpoints", () => {
    expect(IAM_AUTHORIZE_ENDPOINT).toBe("https://hanzo.ai/v1/iam/oauth/authorize");
    expect(IAM_TOKEN_ENDPOINT).toBe("https://hanzo.ai/v1/iam/oauth/token");
  });
});
