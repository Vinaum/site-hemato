import { expect, test, type Page } from "@playwright/test";
import { heroPhotos } from "../../src/content/pages";
import { contact } from "../../src/content/site";
import { isMyMapsEmbedUrl } from "../../src/lib/content";
import { directionsUrl } from "../../src/lib/maps";
import { publications } from "../../src/content/publications";

const PREFIX = "/site-hematologista";
const pages = ["", "sobre/", "atuacao/", "publicacoes/", "consultas/", "privacidade/"];

// Formato aceito pelos links: 55 + DDD + número, só dígitos.
const BR_NUMBER = /^55\d{10,11}$/;
const hasWhatsapp = BR_NUMBER.test(contact.whatsapp ?? "");
const hasPhone = BR_NUMBER.test(contact.phone ?? "");

async function openMenuIfMobile(page: Page) {
  const toggle = page.getByRole("button", { name: "Abrir menu" });
  if (await toggle.isVisible()) await toggle.click();
}

for (const p of pages) {
  test(`página "${p || "inicial"}" responde 200 e tem um único h1`, async ({ page }) => {
    const res = await page.goto(p || "./");
    expect(res?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
  });
}

for (const [label, slug] of [
  ["Sobre", "sobre"],
  ["Atuação", "atuacao"],
  ["Consultas", "consultas"],
] as const) {
  test(`o menu leva a "${label}"`, async ({ page }) => {
    await page.goto("./");
    await openMenuIfMobile(page);
    await page
      .getByRole("navigation", { name: "Principal" })
      .getByRole("link", { name: label, exact: true })
      .click();
    await expect(page).toHaveURL(new RegExp(`${PREFIX}/${slug}/$`));
    await expect(page.locator("h1")).toBeVisible();
  });
}

test("menu móvel abre, mostra os links e fecha com Esc", async ({ page, isMobile }) => {
  test.skip(!isMobile, "apenas no projeto mobile");
  await page.goto("./");
  const nav = page.getByRole("navigation", { name: "Principal" });
  const toggle = page.getByRole("button", { name: "Abrir menu" });

  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await expect(nav).toBeHidden();

  await toggle.click();
  const close = page.getByRole("button", { name: "Fechar menu" });
  await expect(close).toHaveAttribute("aria-expanded", "true");
  await expect(nav.getByRole("link", { name: "Sobre", exact: true })).toBeVisible();

  await page.keyboard.press("Escape");
  await expect(page.getByRole("button", { name: "Abrir menu" })).toHaveAttribute(
    "aria-expanded",
    "false",
  );
  await expect(nav).toBeHidden();
});

test("links de contato seguem os dados cadastrados", async ({ page }) => {
  await page.goto("./");

  const wa = page.getByRole("link", { name: /WhatsApp/i });
  if (hasWhatsapp) {
    expect(await wa.count()).toBeGreaterThan(0);
    for (const link of await wa.all()) {
      await expect(link).toHaveAttribute(
        "href",
        new RegExp(`^https://wa\\.me/${contact.whatsapp}\\?text=.+$`),
      );
    }
  } else {
    await expect(wa).toHaveCount(0);
  }

  const tel = page.getByRole("link", { name: "Ligar", exact: true });
  if (hasPhone) {
    expect(await tel.count()).toBeGreaterThan(0);
    for (const link of await tel.all()) {
      await expect(link).toHaveAttribute("href", `tel:+${contact.phone}`);
    }
  } else {
    await expect(tel).toHaveCount(0);
  }
});

test("nenhum link contém placeholder ou 'undefined'", async ({ page }) => {
  for (const p of pages) {
    await page.goto(p || "./");

    const hrefs = await page.locator("a[href]").evaluateAll((els) =>
      els.map((e) => e.getAttribute("href") ?? ""),
    );

    for (const href of hrefs) {
      expect(href, `href suspeito em "${p}"`).not.toMatch(
        /PREENCHER|undefined|null/i,
      );
    }
  }
});

test("barra de contato segue os dados e aparece só no celular", async ({ page, isMobile }) => {
  await page.goto("./");
  const bar = page.getByTestId("contact-bar");

  if (!hasWhatsapp && !hasPhone) {
    await expect(bar).toHaveCount(0);
    return;
  }

  await expect(bar).toHaveCount(1);
  if (isMobile) await expect(bar).toBeVisible();
  else await expect(bar).toBeHidden();
});

test("o primeiro Tab foca o link 'Ir para o conteúdo'", async ({ page }) => {
  await page.goto("./");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Ir para o conteúdo" })).toBeFocused();
});

test("página inexistente devolve 404", async ({ page }) => {
  const res = await page.goto("nao-existe/");
  expect(res?.status()).toBe(404);
});

test("nenhum recurso falha ao carregar (CSS, JS, fontes, ícone)", async ({ page }) => {
  const bad: string[] = [];
  page.on("response", (r) => {
    const local = new URL(r.url()).hostname === "localhost";
    if (local && r.status() >= 400) bad.push(`${r.status()} ${r.url()}`);
  });
  for (const p of pages) await page.goto(p || "./", { waitUntil: "load" });
  expect(bad).toEqual([]);
});

test("imagens têm texto alternativo e carregam", async ({ page }) => {
  for (const p of pages) {
    await page.goto(p || "./");
    for (const img of await page.locator("img").all()) {
      await img.scrollIntoViewIfNeeded();
      const alt = await img.getAttribute("alt");
      expect(alt, "toda imagem precisa do atributo alt").not.toBeNull();
      if (alt === "") {
        const insideNamedLink = await img.evaluate(
          (el) => !!el.closest("a")?.textContent?.trim(),
        );
        expect(insideNamedLink, "alt vazio só em imagem decorativa dentro de link com texto").toBe(true);
      }
      await expect
        .poll(() => img.evaluate((el: HTMLImageElement) => el.naturalWidth))
        .toBeGreaterThan(0);
    }
  }
});

test("seção de publicações na inicial aparece só quando há publicações", async ({ page }) => {
  await page.goto("./");
  const heading = page.getByRole("heading", { name: "Publicações científicas" });

  if (publications.length === 0) {
    await expect(heading).toHaveCount(0);
    return;
  }

  await expect(heading).toBeVisible();
  await page.getByRole("link", { name: "Ver todas as publicações" }).click();
  await expect(page).toHaveURL(/\/publicacoes\/$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Publicações científicas");
});

test("consultórios na página Consultas: endereço, Como chegar e mapa opcional", async ({ page }) => {
  await page.goto("consultas/");
  for (const o of contact.offices) {
    const card = page.getByRole("listitem").filter({
      has: page.getByRole("heading", { name: o.name, exact: true }),
    });
    await expect(card.getByText(o.address, { exact: true })).toBeVisible();
    await expect(card.getByRole("link", { name: /Como chegar/ })).toHaveAttribute("href", directionsUrl(o.address));
  }

  const map = page.getByTestId("map-large");
  if (!isMyMapsEmbedUrl(contact.mapEmbedUrl)) {
    await expect(map).toHaveCount(0);
    return;
  }
  const iframe = map.locator("iframe");
  await expect(iframe).toHaveAttribute("src", contact.mapEmbedUrl);
  await expect(iframe).toHaveAttribute("title", /Mapa/);
});

test("vínculos institucionais: blocos com links externos", async ({ page }) => {
  await page.goto("./");
  const section = page.locator("section", {
    has: page.getByRole("heading", { name: "Vínculos institucionais" }),
  });
  await expect(section).toBeVisible();

  const links = section.getByRole("link");
  await expect(links).toHaveCount(4);
  for (const link of await links.all()) {
    await expect(link).toHaveAttribute("href", /^https:\/\//);
    await expect(link).toHaveAttribute("target", "_blank");
  }
});

test("HemoView na inicial: canal e vídeo em destaque", async ({ page }) => {
  await page.goto("./");
  const heading = page.getByRole("heading", { name: "HemoView" });
  await expect(heading).toBeVisible();

  await expect(page.getByRole("link", { name: /Ver o canal no YouTube/ })).toHaveAttribute(
    "href",
    "https://www.youtube.com/@PodcastHemoview",
  );
  await expect(page.getByTestId("hemoview-video").locator("iframe")).toHaveAttribute(
    "src",
    /^https:\/\/www\.youtube-nocookie\.com\/embed\/if2LETcdb8g/,
  );
});

test("ícone do site está declarado e carrega", async ({ page }) => {
  await page.goto("./");
  const href = await page.locator('link[rel="icon"]').first().getAttribute("href");
  expect(href, "nenhum <link rel=icon> na página").not.toBeNull();
  expect(href).toContain(PREFIX);
  const res = await page.request.get(new URL(href as string, page.url()).toString());
  expect(res.status()).toBe(200);
});

test("logomarca no cabeçalho leva à página inicial em todas as páginas", async ({ page }) => {
  for (const p of pages) {
    await page.goto(p || "./");
    const logo = page.getByRole("banner").getByRole("link", { name: /página inicial/ });
    await expect(logo).toBeVisible();
    await expect
      .poll(() => logo.locator("img").evaluate((el: HTMLImageElement) => el.naturalWidth))
      .toBeGreaterThan(0);
  }
  await page.goto("sobre/");
  await page.getByRole("banner").getByRole("link", { name: /página inicial/ }).click();
  await expect(page).toHaveURL(new RegExp(`${PREFIX}/$`));
});

test("foto do topo: primeira foto visível e navegação quando houver mais de uma", async ({ page }) => {
  await page.goto("./");
  const carousel = page.getByRole("region", { name: /Fotos do/ });
  const first = carousel.locator("img").first();
  await expect(first).toBeVisible();
  await expect.poll(() => first.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);

  const next = carousel.getByRole("button", { name: /Mostrar foto 2/ });
  if (heroPhotos.length < 2) {
    await expect(next).toHaveCount(0);
    return;
  }
  await next.click();
  await expect(carousel.locator('[aria-roledescription="slide"]').nth(1)).toHaveAttribute("aria-hidden", "false");
});

test("logomarca no rodapé com o nome do médico como texto alternativo", async ({ page }) => {
  await page.goto("./");
  const logo = page.getByRole("contentinfo").getByRole("img", { name: /Marco Aurélio/ });
  await logo.scrollIntoViewIfNeeded();
  await expect(logo).toBeVisible();
  await expect.poll(() => logo.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);
});

test("rodapé em duas áreas: menu em linha, contato e consultórios", async ({ page }) => {
  await page.goto("./");
  const footer = page.getByRole("contentinfo");
  await expect(footer.getByRole("navigation", { name: "Rodapé" }).getByRole("link")).not.toHaveCount(0);
  await expect(footer.getByRole("heading", { name: "Navegação" })).toHaveCount(0);
  await expect(footer.getByRole("heading", { name: "Contato" })).toBeVisible();
  if (contact.offices.length > 0) {
    await expect(footer.getByRole("heading", { name: /^Consultórios?$/ })).toBeVisible();
    for (const o of contact.offices) {
      await expect(footer.getByText(o.address, { exact: true })).toBeVisible();
    }
  }
  await expect(footer.getByText(/CRM-SP/)).toBeVisible();
});

test("área administrativa: não indexada e sem dados sem login", async ({ page }) => {
  const res = await page.goto("admin/login/");
  expect(res?.status()).toBe(200);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Área administrativa");

  await page.goto("admin/");
  await page.waitForLoadState("networkidle");
  await expect(page.getByLabel("WhatsApp", { exact: true })).toHaveCount(0);
});

test("faixa de aviso não aparece sem aviso ativo (testes usam o padrão do código)", async ({ page }) => {
  await page.goto("./");
  await expect(page.getByTestId("notice-banner")).toHaveCount(0);
});
