const React = require("react")

// Applies the saved (or system) theme before first paint to avoid a flash
// of the wrong mode. Must stay in sync with src/components/theme-toggle.js.
const themeScript = `
(function () {
  try {
    var t = localStorage.getItem("theme")
    if (t === "dark" || (!t && window.matchMedia("(prefers-color-scheme: dark)").matches)) {
      document.documentElement.classList.add("dark")
    }
  } catch (e) {}
})();
`

exports.onRenderBody = ({
  setHtmlAttributes,
  setHeadComponents,
  setPreBodyComponents,
}) => {
  setHtmlAttributes({ lang: "en" })
  // Browser chrome follows the page paper colour (keep in sync with global.css).
  setHeadComponents([
    React.createElement("meta", {
      key: "theme-color-light",
      name: "theme-color",
      content: "#FFFFFF",
      media: "(prefers-color-scheme: light)",
    }),
    React.createElement("meta", {
      key: "theme-color-dark",
      name: "theme-color",
      content: "#0B1020",
      media: "(prefers-color-scheme: dark)",
    }),
  ])
  setPreBodyComponents([
    React.createElement("script", {
      key: "theme-init",
      dangerouslySetInnerHTML: { __html: themeScript },
    }),
  ])
}
