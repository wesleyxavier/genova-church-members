import { describe, expect, it } from "vitest";

describe("vitest smoke", () => {
  it("executa ambiente de testes unitários", () => {
    expect(typeof window).toBe("object");
  });
});
