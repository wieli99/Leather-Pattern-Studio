import "./style.css";
import "./responsive.css";
import "./textFonts.css";
import { prepareDevelopmentStartup } from "./developmentStartup";
async function start() {
  if (import.meta.env.DEV && !(await prepareDevelopmentStartup())) return;
  // Choose the language before loading the editor singleton: it names the new project and its
  // first status message when created. Load it only after removing production worker control.
  const [{ i18n }, { startLanguage }] = await Promise.all([import("./i18n"), import("./i18n/language")]);
  startLanguage();
  const [{ createApp }, { default: App }] = await Promise.all([import("vue"), import("./vue/App.vue")]);
  await Promise.all(["PatternSans", "PatternSerif", "PatternMono"].flatMap(f => ["", "bold ", "italic ", "bold italic "].map(style => document.fonts.load(`${style}16px ${f}`))));
  const app = createApp(App);
  app.use(i18n);
  const { numericWheel } = await import("./vue/numericWheel");
  app.directive("numeric-wheel", numericWheel);
  const { variableHints } = await import("./vue/variableHints");
  app.directive("variable-hints", variableHints);
  app.mount("#root");
  // Plugins start after the interface exists, so a failing one cannot keep the editor from opening.
  const { pluginHost } = await import("./plugins/host");
  pluginHost.listenForRecovery();
  void pluginHost.start();
}
void start().catch((error) => {
  console.error("Editor startup failed", error);
  const root = document.getElementById("root");
  if (root) {
    root.setAttribute("role", "alert");
    root.textContent = error instanceof Error ? error.message : String(error);
    // Show where it failed so bug reports and test snapshots capture the cause.
    if (error instanceof Error && error.stack) {
      const stack = document.createElement("pre");
      stack.className = "startup-error-stack";
      stack.textContent = error.stack;
      root.append(stack);
    }
  }
});
