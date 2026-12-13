import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import ErrorPage from "../../app/error";
import Loading from "../../app/loading";

afterEach(cleanup);

describe("ErrorPage", () => {
  it("exibe mensagem em português e chama retry ao clicar em Tentar novamente", async () => {
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});
    const retry = vi.fn();

    render(<ErrorPage error={new Error("falha simulada")} retry={retry} />);

    expect(screen.getByRole("alert")).toBeTruthy();
    expect(screen.getByRole("heading", { name: "Algo deu errado" })).toBeTruthy();
    await userEvent.click(screen.getByRole("button", { name: "Tentar novamente" }));
    expect(retry).toHaveBeenCalledOnce();

    consoleError.mockRestore();
  });
});

describe("Loading", () => {
  it("exibe o indicador de carregamento", () => {
    render(<Loading />);
    expect(screen.getByRole("status").textContent).toBe("Carregando");
  });
});
