/**
 * @plugin focused-workspace
 * @name Focused workspace
 * @version 1.0.0
 * @api 1
 * @author Leather Pattern Studio
 * @description Hides rarely used tools, moves Properties to the top and changes the accent color.
 */
export default function activate(api) {
  const hidden = ["polygon", "image-import"];
  api.ui.arrange("rail", (ids) => ids.filter((id) => !hidden.includes(id)));
  api.ui.arrange("tools", (ids) => ids.filter((id) => id !== "exclude"));
  api.ui.arrange("sidebar", (ids) => ["properties", ...ids.filter((id) => id !== "properties")]);
  api.ui.text({ "app.modelObjects": "Pieces", "tools.rectangle": "Panel" }, "en");
  api.ui.style(":root:root { --accent: #7fc8a9; }");
}
