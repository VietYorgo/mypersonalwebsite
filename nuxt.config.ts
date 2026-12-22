// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  devtools: { enabled: true },
  css: ["~/assets/css/main.css"],
  postcss: {
    plugins: {
      tailwindcss: {},
      autoprefixer: {},
    },
  },
  modules: ["@nuxt/content"],
  routeRules: {
    "/": { prerender: true },
    // Old address still linked from YouTube
    "/Mediopassive.html": { redirect: "/mypersonalwebsite/lresources/greekr/mediopassive" },
  },
  nitro: {
    prerender: {
      // Pages that are not in the menu, so the crawler would miss them
      routes: [
        "/Mediopassive.html",
        "/news",
        "/newstoday",
        "/philevents",
        "/humour/dad-jokes",
        "/humour/derrida",
        "/humour/foucault",
        "/humour/generic_philosophy_memes",
        "/humour/hegel_memes",
        "/humour/memes-about-the-human-condition",
        "/humour/posadas",
        "/humour/schopenhauer",
        "/humour/zizek",
      ],
    },
  },
  compatibilityDate: "2025-01-10",
});
