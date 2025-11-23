import { defineConfig } from "vitepress";

export default defineConfig({
  lang: "ru-RU",
  title: "AutoParts API",
  description: "Документация E-commerce Core API для интернет-магазина автозапчастей.",
  cleanUrls: true,
  lastUpdated: true,
  sitemap: {
    hostname: "https://docs-shop.sqzes.szx.su"
  },
  themeConfig: {
    siteTitle: "AutoParts API",
    search: {
      provider: "local"
    },
    nav: [
      { text: "Главная", link: "/" },
      { text: "Auth", link: "/auth" },
      { text: "Catalog", link: "/catalog" },
      { text: "Cart", link: "/cart" },
      { text: "Orders", link: "/orders" }
    ],
    sidebar: [
      {
        text: "Начало работы",
        items: [
          { text: "Overview", link: "/" }
        ]
      },
      {
        text: "API Reference",
        items: [
          { text: "Authentication", link: "/auth" },
          { text: "Catalog", link: "/catalog" },
          { text: "Cart", link: "/cart" },
          { text: "Orders", link: "/orders" }
        ]
      }
    ],
    footer: {
      message: "AutoParts API Documentation",
      copyright: "Copyright © 2026 SQZES"
    }
  }
});
