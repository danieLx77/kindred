import { screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { paths } from "./routes";
import { renderApp } from "./test/renderApp";

function mainNav() {
  return screen.getByRole("navigation", { name: "Navegação principal" });
}

describe("rotas", () => {
  it("renderiza cada rota conhecida", async () => {
    const { unmount } = renderApp({ route: "/", language: "pt-BR" });
    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Grandes mudanças começam com pequenas conexões.",
      }),
    ).toBeInTheDocument();
    unmount();

    const second = renderApp({ route: "/explore", language: "pt-BR" });
    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Descubra iniciativas que transformam realidades.",
      }),
    ).toBeInTheDocument();
    second.unmount();

    renderApp({ route: "/projects/42", language: "pt-BR" });
    expect(
      screen.getByRole("heading", { level: 1, name: "Detalhes do projeto" }),
    ).toBeInTheDocument();
    expect(await screen.findByText("Projeto não encontrado.")).toBeInTheDocument();
  });

  it("trata um id inválido mesmo quando a URL está codificada", () => {
    renderApp({ route: paths.project("a b/c"), language: "pt-BR" });

    expect(screen.getByText("O identificador deste projeto é inválido.")).toBeInTheDocument();
  });

  it("mostra a página 404 numa rota desconhecida, mantendo o shell", () => {
    renderApp({ route: "/isto/nao/existe", language: "pt-BR" });

    expect(
      screen.getByRole("heading", { level: 1, name: "Página não encontrada" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
  });

  it.each(["/projects", "/projects/1/extra", "/explore/algo"])(
    "trata %s como rota desconhecida",
    (route) => {
      renderApp({ route, language: "pt-BR" });

      expect(
        screen.getByRole("heading", { level: 1, name: "Página não encontrada" }),
      ).toBeInTheDocument();
    },
  );

  it("permite sair da 404 para o início", async () => {
    const { user } = renderApp({ route: "/nada", language: "pt-BR" });

    await user.click(screen.getByRole("link", { name: "Voltar para o início" }));

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Grandes mudanças começam com pequenas conexões.",
      }),
    ).toBeInTheDocument();
  });
});

describe("navegação", () => {
  it("navega entre Início e Explorar pelo menu e marca a página atual", async () => {
    const { user } = renderApp({ language: "pt-BR" });
    const nav = within(mainNav());

    expect(nav.getByRole("link", { name: "Início" })).toHaveAttribute("aria-current", "page");

    await user.click(nav.getByRole("link", { name: "Explorar" }));

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Descubra iniciativas que transformam realidades.",
      }),
    ).toBeInTheDocument();
    expect(nav.getByRole("link", { name: "Explorar projetos" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    expect(nav.getByRole("link", { name: "Início" })).not.toHaveAttribute("aria-current");

    await user.click(nav.getByRole("link", { name: "Início" }));

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Grandes mudanças começam com pequenas conexões.",
      }),
    ).toBeInTheDocument();
  });

  it("o botão da Home leva a Explorar", async () => {
    const { user } = renderApp({ language: "pt-BR" });

    await user.click(screen.getByRole("link", { name: "Explorar projetos" }));

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Descubra iniciativas que transformam realidades.",
      }),
    ).toBeInTheDocument();
  });

  it("navega da Explore às seções institucionais da landing e entrega o foco", async () => {
    const { user } = renderApp({ route: "/explore", language: "pt-BR" });
    const about = within(mainNav()).getByRole("link", { name: "Sobre o Kindred" });
    expect(about).toHaveAttribute("href", "/#impacto");
    const finalCta = within(screen.getByRole("main")).getByRole("link", {
      name: "Começar a explorar",
    });
    expect(finalCta).toHaveAttribute("href", "/#como-funciona");
    await user.click(about);
    expect(document.getElementById("impacto")).toHaveFocus();
  });

  it("a página de projeto volta para Explorar", async () => {
    const { user } = renderApp({ route: "/projects/7", language: "pt-BR" });

    await user.click(screen.getByRole("link", { name: "Voltar para Explorar" }));

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Descubra iniciativas que transformam realidades.",
      }),
    ).toBeInTheDocument();
  });

  it("não marca nenhum item do menu como atual numa rota desconhecida", () => {
    renderApp({ route: "/nada", language: "pt-BR" });
    const nav = within(mainNav());

    expect(nav.getByRole("link", { name: "Início" })).not.toHaveAttribute("aria-current");
    expect(nav.getByRole("link", { name: "Explorar" })).not.toHaveAttribute("aria-current");
  });

  it("atualiza o título do documento a cada rota", async () => {
    const { user } = renderApp({ language: "pt-BR" });
    expect(document.title).toBe("Início · Kindred");

    await user.click(within(mainNav()).getByRole("link", { name: "Explorar" }));
    expect(document.title).toBe("Explorar · Kindred");
  });

  it("usa o título da página 404 numa rota desconhecida", () => {
    renderApp({ route: "/nada", language: "pt-BR" });

    expect(document.title).toBe("Página não encontrada · Kindred");
  });
});

describe("paths", () => {
  it("constrói links de projeto com o id codificado", () => {
    expect(paths.project(42)).toBe("/projects/42");
    expect(paths.project("a b/c")).toBe("/projects/a%20b%2Fc");
  });
});
