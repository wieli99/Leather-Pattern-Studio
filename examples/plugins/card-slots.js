/**
 * @plugin card-slots
 * @name Card slots
 * @version 1.0.0
 * @api 1
 * @author Leather Pattern Studio
 * @description Adds a column of overlapping card pockets.
 */
export default function activate(api) {
  api.tools.add({
    id: "slots",
    name: "Card slots",
    aliases: "wallet pocket holder",
    description: "Overlapping pockets, placed below the selection.",
    icon: "M4 9h16v11H4zM4 6.5h16M4 4h16",
    shortcut: "Shift+C",
    rail: true,
    settings: {
      count: { type: "number", integer: true, label: "Pockets", value: 3, min: 1, max: 12 },
      width: { type: "length", label: "Width", value: 95, min: 10, step: 1 },
      height: { type: "length", label: "Height", value: 60, min: 10, step: 1 },
      overlap: { type: "length", label: "Visible edge", value: 12, min: 1, step: 1 },
      corners: { type: "choice", label: "Corners", value: "round", options: { round: "Rounded", sharp: "Sharp" } },
      label: { type: "text", label: "Name", value: "Pocket" },
    },
    preview(draft, settings) {
      if (settings.overlap >= settings.height) throw Error("The visible edge must be smaller than the height.");
      const selected = api.project.selection();
      const box = selected.length ? api.shapes.bounds(selected) : { x: 0, y: -10, height: 0 };
      const top = box.y + box.height + 10;
      for (let i = 0; i < settings.count; i++) {
        draft.shapes.push(
          api.shapes.rectangle(box.x, top + i * settings.overlap, settings.width, settings.height, {
            name: `${settings.label} ${i + 1}`,
            radius: settings.corners === "round" ? 3 : 0,
          }),
        );
      }
    },
  });
}
