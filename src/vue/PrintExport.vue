<script setup lang="ts">
import { ref, watch, onUnmounted, nextTick } from "vue";
import { errorText } from "../i18n";
import {
  DialogRoot,
  DialogPortal,
  DialogOverlay,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogClose,
} from "reka-ui";
import {
  generatePrint,
  svgImage,
  downloadArtifact,
  type PrintArtifact,
  type PrintFormat,
} from "../editor/printExport";
import { allDxfLayers, dxfLayers, type DxfLayer } from "../editor/printDxf";
import { editor } from "../editor/instance";
import type { Doc } from "../model/project";
import type { PrintLayout } from "../model/printLayout";
import pdfWorkerUrl from "pdfjs-dist/build/pdf.worker.min.mjs?url";
const props = defineProps<{
  open: boolean;
  document: Doc;
  layout: PrintLayout;
  revision: number;
}>();
const emit = defineEmits<{ close: [] }>();
const format = ref<PrintFormat>("pdf"),
  busy = ref(false),
  error = ref(""),
  artifact = ref<PrintArtifact>(),
  page = ref(0),
  zoom = ref(0),
  layers = ref<DxfLayer[]>([...allDxfLayers]),
  canvas = ref<HTMLCanvasElement>();
let generation = 0,
  renderGeneration = 0;
let pdf: import("pdfjs-dist").PDFDocumentProxy | undefined;
let task: import("pdfjs-dist").PDFDocumentLoadingTask | undefined;
let renderTask: import("pdfjs-dist").RenderTask | undefined;
async function build() {
  const token = ++generation;
  artifact.value = undefined;
  error.value = "";
  busy.value = true;
  page.value = 0;
  renderTask?.cancel();
  const previousTask = task;
  task = undefined;
  pdf = undefined;
  try {
    await previousTask?.destroy();
    if (token !== generation || !props.open) return;
    const result = await generatePrint(
      structuredClone(props.document),
      structuredClone(props.layout),
      format.value,
      [...layers.value],
    );
    if (token !== generation || !props.open) return;
    if (result.pdf) {
      const lib = await import("pdfjs-dist");
      if (token !== generation || !props.open) return;
      lib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;
      const loading = lib.getDocument({ data: result.pdf.slice() });
      task = loading;
      const document = await loading.promise;
      if (token !== generation || !props.open) {
        await loading.destroy();
        return;
      }
      pdf = document;
    }
    if (token !== generation) return;
    artifact.value = result;
    await nextTick();
    await paint();
  } catch (reason) {
    if (token === generation) error.value = errorText(reason);
  } finally {
    if (token === generation) busy.value = false;
  }
}
async function paint() {
  const token = ++renderGeneration;
  const previousRender = renderTask;
  previousRender?.cancel();
  renderTask = undefined;
  if (!artifact.value || !canvas.value) return;
  try {
    await previousRender?.promise.catch(() => {});
    if (token !== renderGeneration) return;
    const el = canvas.value;
    if (pdf) {
      const p = await pdf.getPage(page.value + 1);
      if (token !== renderGeneration) return;
      const base = p.getViewport({ scale: 1 });
      const scale = zoom.value
        ? zoom.value * 1.2
        : Math.min(
            (el.parentElement!.clientWidth - 32) / base.width,
            (el.parentElement!.clientHeight - 32) / base.height,
          );
      const v = p.getViewport({ scale: Math.max(0.05, scale) });
      el.width = v.width;
      el.height = v.height;
      renderTask = p.render({ canvas: el, viewport: v });
      await renderTask.promise;
    } else {
      const entry = artifact.value.pages[page.value];
      const image = entry.png
        ? await createImageBitmap(entry.png)
        : await svgImage(entry.svg);
      if (token !== renderGeneration) {
        if ("close" in image) image.close();
        return;
      }
      const scale =
        zoom.value ||
        Math.min(
          (el.parentElement!.clientWidth - 32) / ((artifact.value.previewWidth ?? props.layout.width) * 3),
          (el.parentElement!.clientHeight - 32) / ((artifact.value.previewHeight ?? props.layout.height) * 3),
        );
      el.width = (artifact.value.previewWidth ?? props.layout.width) * 3 * scale;
      el.height = (artifact.value.previewHeight ?? props.layout.height) * 3 * scale;
      el.getContext("2d")!.drawImage(image, 0, 0, el.width, el.height);
      if ("close" in image) image.close();
    }
  } catch (reason) {
    if (
      token === renderGeneration &&
      !String(reason).includes("RenderingCancelled")
    )
      error.value = errorText(reason);
  }
}
watch(
  () => [props.open, props.revision, props.layout.id, format.value, layers.value.join()],
  () => {
    if (props.open) void build();
    else {
      generation++;
      renderGeneration++;
      renderTask?.cancel();
      void task?.destroy();
      task = undefined;
      pdf = undefined;
      artifact.value = undefined;
    }
  },
  { immediate: true },
);
watch([page, zoom, canvas], () => void paint());
onUnmounted(() => {
  generation++;
  renderTask?.cancel();
  void task?.destroy();
});
</script>
<template>
  <DialogRoot :open="open" @update:open="!$event && emit('close')"
    ><DialogPortal
      ><DialogOverlay class="print-dialog-overlay" /><DialogContent
        class="print-dialog export-dialog"
        :aria-label="$t('printExport.title')"
        ><DialogTitle>{{ $t("printExport.title") }}</DialogTitle
        ><DialogDescription
          >{{ $t("printExport.description") }}</DialogDescription
        >
        <div class="export-controls">
          <label
            >{{ $t("printExport.format") }}
            <select v-model="format" :aria-label="$t('printExport.format')">
              <option value="pdf">PDF</option>
              <option value="svg">SVG</option>
              <option value="dxf">{{ $t("printExport.formats.dxf") }}</option>
              <option value="png">{{ $t("printExport.formats.png") }}</option>
            </select></label
          ><button
            :disabled="busy || !artifact"
            @click="artifact && downloadArtifact(artifact, (blob, name) => editor.saveExport(blob, name))"
          >
            {{ $t("printExport.export") }}</button
          ><DialogClose>{{ $t("common.close") }}</DialogClose>
        </div>
        <p v-if="format === 'dxf'">{{ $t("printExport.dxfNote") }}</p>
        <div v-if="format === 'dxf'" class="export-controls dxf-layers" role="group" :aria-label="$t('printExport.dxfLayers')">
          <label v-for="layer in [...dxfLayers].reverse()" :key="layer.id"
            ><input v-model="layers" type="checkbox" :value="layer.id" /><span
              class="layer-swatch"
              :style="{ background: layer.preview }"
              aria-hidden="true"
            />{{ $t(`printExport.layers.${layer.id}`) }}</label
          >
        </div>
        <p v-if="busy" role="status">{{ $t("printExport.generating") }}</p>
        <p v-if="error" role="alert">{{ error }}</p>
        <p v-for="warning in artifact?.warnings ?? []" :key="warning" role="status">{{ warning }}</p>
        <div class="export-controls">
          <button v-if="format !== 'dxf'" :disabled="page === 0 || busy" @click="page--">
            {{ $t("printExport.previous") }}</button
          ><span v-if="format !== 'dxf'">{{ $t("printExport.pageOf", { n: page + 1, total: artifact?.pages.length ?? "…" }) }}</span
          ><button
            v-if="format !== 'dxf'" :disabled="!artifact || page >= artifact.pages.length - 1 || busy"
            @click="page++"
          >
            {{ $t("printExport.next") }}</button
          ><label
            >{{ $t("printExport.zoom") }}
            <select v-model="zoom" :aria-label="$t('printExport.zoom')">
              <option :value="0">{{ $t("printExport.fit") }}</option>
              <option :value="0.5">50%</option>
              <option :value="1">100%</option>
              <option :value="1.5">150%</option>
            </select></label
          >
        </div>
        <div class="generated-preview">
          <canvas ref="canvas" :aria-label="$t('printExport.preview')" />
        </div> </DialogContent></DialogPortal
  ></DialogRoot>
</template>
<style scoped>
.export-dialog {
  width: min(1000px, 94vw);
  height: 90vh;
  display: flex;
  flex-direction: column;
}
.export-controls {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  padding: 10px 0;
}
.dxf-layers {
  padding-top: 0;
}
.dxf-layers label {
  display: inline-flex;
  white-space: nowrap;
  align-items: center;
  gap: 6px;
}
.dxf-layers input[type="checkbox"] {
  accent-color: var(--accent);
}
.layer-swatch {
  width: 10px;
  height: 10px;
  border-radius: 2px;
}
.generated-preview {
  flex: 1;
  min-height: 0;
  overflow: auto;
  background: #35383c;
  padding: 16px;
}
.generated-preview canvas {
  width: auto;
  height: auto;
  max-width: none;
  margin: auto;
  touch-action: auto;
}
</style>
