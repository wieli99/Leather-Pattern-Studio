/**
 * @plugin leather-calculator
 * @name Leather calculator
 * @version 1.0.0
 * @api 1
 * @author Leather Pattern Studio
 * @description Shows the area and cost of the selected pieces, or of all pieces.
 */
export default function activate(api) {
  api.panels.add({
    id: "calculator",
    title: "Leather needed",
    render(element) {
      const result = document.createElement("p");
      const label = document.createElement("label");
      label.className = "field";
      const caption = document.createElement("span");
      caption.textContent = "Price per dm²";
      const price = document.createElement("input");
      price.type = "number";
      price.min = "0";
      price.step = "0.01";
      price.value = String(api.storage.get("price", 0.25));
      label.append(caption, price);
      element.append(result, label);

      function update() {
        const selected = api.project.selection();
        const pieces = selected.length ? selected : api.project.read().shapes;
        const areas = pieces.map((shape) => api.shapes.area(shape)).filter((area) => area !== null);
        const total = areas.reduce((sum, area) => sum + area, 0) / 10000;
        const cost = total * (price.valueAsNumber || 0);
        result.textContent = `${areas.length} pieces, ${total.toFixed(2)} dm², ${cost.toFixed(2)} in total`;
      }
      price.addEventListener("input", () => {
        if (price.validity.valid && price.value) api.storage.set("price", price.valueAsNumber);
        update();
      });
      update();
      return api.project.onChange(update);
    },
  });
}
