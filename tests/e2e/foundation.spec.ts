import { expect, test, type Page } from "@playwright/test";

const sidebar = (page: Page) => page.getByRole("navigation", { name: "Navegação principal" });
const bottomBar = (page: Page) => page.getByRole("navigation", { name: "Navegação móvel" });
const darkButton = (page: Page) => page.getByRole("button", { name: "Escuro" });
const html = (page: Page) => page.locator("html");

let errors: string[];

test.beforeEach(({ page }) => {
  errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
});

test.afterEach(() => {
  expect(errors).toEqual([]);
});

test("serve a página inicial sob /members com todos os arquivos sob o prefixo", async ({ page }) => {
  const staticAssets: string[] = [];
  const sameOriginRequests: string[] = [];
  const failedAssets: string[] = [];

  page.on("response", (response) => {
    const url = new URL(response.url());
    if (url.origin !== "http://localhost:3101") return;
    sameOriginRequests.push(url.pathname);
    const type = response.request().resourceType();
    if (type !== "document" && type !== "fetch") {
      staticAssets.push(url.pathname);
    }
    if (response.status() >= 400) {
      failedAssets.push(`${response.status()} ${url.pathname}`);
    }
  });

  const response = await page.goto("/members");
  expect(response?.status()).toBe(200);
  await expect(html(page)).toHaveAttribute("lang", "pt-BR");
  await expect(page).toHaveTitle("Membros");
  await expect(page.getByRole("heading", { level: 1, name: "Membros" })).toBeVisible();
  expect(failedAssets).toEqual([]);
  expect(staticAssets.length).toBeGreaterThan(0);
  expect(staticAssets.filter((path) => !path.startsWith("/members/"))).toEqual([]);
  expect(sameOriginRequests.filter((path) => !/^\/members(\/|$)/.test(path))).toEqual([]);
});

test("responde 404 em português para caminho inexistente sob /members", async ({ page }) => {
  const response = await page.goto("/members/nao-existe");
  expect(response?.status()).toBe(404);
  errors = errors.filter((message) => !message.includes("status of 404"));
  await expect(page.getByRole("heading", { name: "Página não encontrada" })).toBeVisible();
  const homeLink = page.getByRole("link", { name: "Voltar para o início" });
  await expect(homeLink).toHaveAttribute("href", "/members");
  await homeLink.click();
  await expect(page).toHaveURL(/\/members\/?$/);
});

test("desktop mostra o menu lateral com item Membros ativo e estilos do kit", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/members");
  await expect(sidebar(page)).toBeVisible();
  await expect(bottomBar(page)).toBeHidden();
  const current = sidebar(page).locator('[aria-current="page"]');
  await expect(current).toHaveCount(1);
  await expect(current).toContainText("Membros");
  await expect(page.locator("body")).toHaveCSS("background-color", "rgb(245, 245, 239)");
  await expect(page.getByRole("heading", { level: 1, name: "Membros" })).toHaveCSS("font-family", /Alata/);
});

test("celular mostra a barra inferior com item Membros ativo e sem overflow", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 667 });
  await page.goto("/members");
  await expect(bottomBar(page)).toBeVisible();
  await expect(sidebar(page)).toBeHidden();
  const current = bottomBar(page).locator('[aria-current="page"]');
  await expect(current).toHaveCount(1);
  await expect(current).toContainText("Membros");
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375);
});

test("Automático acompanha a mudança do sistema", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/members");
  await expect(html(page)).not.toHaveClass(/\bdark\b/);
  await page.emulateMedia({ colorScheme: "dark" });
  await expect(html(page)).toHaveClass(/\bdark\b/);
});

test("tema escuro persiste e é aplicado antes dos scripts do app", async ({ page }) => {
  await page.goto("/members");
  await darkButton(page).click();
  await expect(page.locator("body")).toHaveCSS("background-color", "rgb(13, 23, 21)");

  await page.route("**/*.js", (route) => route.fulfill({ body: "", contentType: "text/javascript" }));
  await page.reload();
  await expect(html(page)).toHaveClass(/\bdark\b/);
});

test("troca o tema com o armazenamento bloqueado", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, "localStorage", {
      get() {
        throw new Error("bloqueado");
      },
    });
  });
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/members");
  await expect(html(page)).not.toHaveClass(/\bdark\b/);
  await darkButton(page).click();
  await expect(html(page)).toHaveClass(/\bdark\b/);
});
