/**
 * @plugin cut-list
 * @name Cut list
 * @version 1.0.0
 * @api 1
 * @author Leather Pattern Studio
 * @description Exports the sizes of all pieces as CSV and imports rectangles from the same format.
 */
const header = "name,width,height";

export default function activate(api) {
  api.files.addExporter({
    id: "csv",
    name: "Cut list (CSV)",
    extension: "csv",
    export(project) {
      const rows = project.shapes
        .filter((shape) => api.shapes.area(shape) !== null)
        .map((shape) => {
          const { width, height } = api.shapes.bounds([shape]);
          return [`"${shape.name.replaceAll('"', '""')}"`, width.toFixed(2), height.toFixed(2)].join(",");
        });
      return [header, ...rows].join("\n") + "\n";
    },
  });
  api.files.addImporter({
    id: "csv",
    name: "Cut list (CSV)",
    extensions: ["csv"],
    async import(file, draft) {
      const [first, ...rows] = (await file.text()).trim().split(/\r?\n/);
      if (first !== header) throw Error(`The first line must be "${header}".`);
      let x = 0;
      for (const row of rows) {
        const match = /^"((?:[^"]|"")*)",([\d.]+),([\d.]+)$/.exec(row);
        if (!match) throw Error(`This row cannot be read: ${row}`);
        const width = Number(match[2]);
        draft.shapes.push(api.shapes.rectangle(x, 0, width, Number(match[3]), { name: match[1].replaceAll('""', '"') }));
        x += width + 10;
      }
    },
  });
}
