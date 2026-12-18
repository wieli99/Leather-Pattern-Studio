<script setup lang="ts">
import ToolField from "./ToolField.vue";
import { t, errorText } from "../i18n";
import { computed, ref, watch, nextTick } from "vue";
import { editor } from "../editor/instance";
import { useEditor } from "./useEditor";
import type { StitchSettings } from "../model/stitch";
import { validateStitchSettings } from "../model/stitch";
import { readStitchPresets, writeStitchPresets, parseStitchPresetBackup, exportStitchPresetBackup, mergeStitchPresets } from "../editor/stitchPresets";
import type { StitchPreset } from "../generated/StitchPreset";
const props = defineProps<{ settings: StitchSettings }>();
const e = useEditor(), chosen = ref(""), name = ref(""), action = ref<"save" | "rename" | null>(null), error = ref("");
const nameInput=ref<HTMLInputElement>();
watch(action, value => { if(value) void nextTick(() => nameInput.value?.focus()); });
function escape(event: KeyboardEvent) { if(action.value || incoming.value) { event.preventDefault(); event.stopPropagation(); action.value=null; incoming.value=null; error.value=""; void nextTick(()=>toggle.value?.focus()); } else if(open.value) { event.preventDefault(); event.stopPropagation(); close(); } }
const open = ref(false);
const toggle=ref<HTMLButtonElement>();
function close() { open.value=false; action.value=null; incoming.value=null; error.value=""; void nextTick(()=>toggle.value?.focus()); }
const library = ref<StitchPreset[]>([]);
try { library.value = readStitchPresets(); } catch { error.value = t("presets.errors.load"); }

const presets = computed(() => library.value);
async function store(presets: StitchPreset[]) {

  try {
    writeStitchPresets(presets);
    library.value=presets;
    return true;
  } catch { error.value=t("presets.errors.save"); return false; }
}
const signature=(s:StitchSettings)=>JSON.stringify([s.style,s.roundDiameter ?? .8,s.flatLength ?? 1.4,s.spacing,s.inset,s.alignment,s.reversed ?? false]);
const modified=computed(()=>selected.value && signature(props.settings)!==signature(selected.value.settings));
const selected = computed(() => presets.value.find(p => p.name === chosen.value));
function snapshot(): StitchSettings {
  const { holeCount: _, ...settings } = props.settings;
  return { ...settings, startClearance: 0, endClearance: 0 };
}
function apply(event: Event) {
  chosen.value = (event.target as HTMLSelectElement).value;
  if (selected.value) editor.setStitchSettings({ ...selected.value.settings, holeCount: props.settings.holeCount, startClearance: props.settings.startClearance, endClearance: props.settings.endClearance });
}
async function save(replace = false) {
  error.value = "";
  const nextName = replace ? chosen.value : name.value.trim();
  if (!nextName || nextName.length > 200) { error.value = t("presets.errors.nameLength"); return; }
  if (!replace && presets.value.some(p => p.name === nextName)) { error.value = t("presets.errors.nameUsed"); return; }
  try {
    validateStitchSettings(props.settings);
    const next = action.value === "rename" && selected.value ? { ...selected.value, name:nextName } : { name:nextName, settings:snapshot() };
    const previousName = replace || action.value === "rename" ? chosen.value : "";
    if (await store([...presets.value.filter(p => p.name !== previousName),next])) {
      chosen.value=nextName; action.value=null; name.value="";
    }
  } catch (reason) { error.value=errorText(reason); }
}
async function remove() {
  if (await store(presets.value.filter(p => p.name !== chosen.value))) chosen.value="";
}
const picker=ref<HTMLInputElement>();
const incoming=ref<StitchPreset[]|null>(null);
const importMode=ref("merge");
const status=ref("");
async function importFile(event:Event) {
  const input=event.target as HTMLInputElement;
  try {if(input.files?.[0])incoming.value=parseStitchPresetBackup(await input.files[0].text());}
  catch(reason){error.value=errorText(reason);}finally{input.value="";}
}
async function confirmImport() {
  if(!incoming.value)return;
  const next=importMode.value==="replace" ? incoming.value : mergeStitchPresets(library.value,incoming.value);
  if(await store(next)){status.value=t("presets.loaded", { loaded: t("presets.entries", { n: incoming.value.length }, incoming.value.length), total: t("presets.count", { n: next.length }, next.length) });incoming.value=null;chosen.value="";error.value="";}
}
function exportFile() {
  const url=URL.createObjectURL(new Blob([exportStitchPresetBackup(library.value)],{type:"application/json"}));
  const link=document.createElement("a");link.href=url;link.download="stitch-presets.json";link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
</script>
<template>
  <div class="stitch-presets" @keydown.enter.stop @keydown.esc="escape">
    <button ref="toggle" type="button" class="preset-toggle" :aria-expanded="open" aria-controls="stitch-preset-panel" @click="open ? close() : open=true"><span aria-hidden="true">{{ open ? "◂" : "▸" }}</span> <span>{{ $t("presets.toggle") }}</span></button>
    <Teleport defer to="#stitch-panel-anchor">
    <section tabindex="-1" v-if="open" @keydown.enter.stop @keydown.esc="escape" id="stitch-preset-panel" class="preset-panel transform-options" :aria-label="$t('presets.title')">
    <strong>{{ $t("presets.title") }}</strong>
    <ToolField :label="$t('presets.load')"><select :aria-label="$t('presets.loadLabel')" :value="chosen" :disabled="e.busy || !presets.length" @change="apply"><option value="">{{ $t("presets.choose") }}</option><option v-for="preset in presets" :key="preset.name">{{ preset.name }}</option></select></ToolField>
    <small v-if="!presets.length">{{ $t("presets.empty") }}</small>

    <div class="actions">
      <button type="button" :disabled="e.busy || !!e.stitch.error || !!action" @click="action='save'; name=''; error=''">{{ $t("presets.saveAs") }}</button>
      <button type="button" :disabled="e.busy || !selected || !!e.stitch.error || !!action" @click="save(true)">{{ $t("presets.update") }}</button>
      <button type="button" :disabled="e.busy || !selected || !!action" @click="action='rename'; name=chosen; error=''">{{ $t("presets.rename") }}</button>
      <button type="button" :disabled="e.busy || !selected || !!action" @click="remove">{{ $t("presets.delete") }}</button>
    </div>
    <form data-hint-edit="preset" v-if="action" @submit.prevent="save()">
      <ToolField :label="action === 'rename' ? $t('presets.newName') : $t('presets.name')"><input ref="nameInput" v-model="name" :aria-label="$t('presets.nameLabel')" maxlength="200" autofocus /></ToolField>
      <div class="actions"><button type="submit" :disabled="e.busy || !name.trim()">{{ action === 'rename' ? $t('presets.renameSubmit') : $t('presets.saveSubmit') }}</button><button type="button" @click="action=null; error=''">{{ $t("common.cancel") }}</button></div>
    </form>
    <small v-if="modified">{{ $t("presets.modified") }}</small>
    <small>{{ $t("presets.storageNote") }}</small>
    <div class="actions"><button type="button" @click="exportFile">{{ $t("presets.export") }}</button><button type="button" @click="picker?.click()">{{ $t("presets.import") }}</button><button v-if="e.document.stitchPresets?.length" type="button" @click="incoming=e.document.stitchPresets.map(p=>({...p,settings:{...p.settings}}))">{{ $t("presets.importLegacy") }}</button></div>
    <input ref="picker" type="file" accept="application/json,.json" hidden @change="importFile" />
    <form v-if="incoming" @submit.prevent="confirmImport">
      <p>{{ $t("presets.backupSummary", { n: incoming.length }, incoming.length) }}</p>
      <ToolField :label="$t('presets.importMode')"><select v-model="importMode" :aria-label="$t('presets.importModeLabel')"><option value="merge">{{ $t("presets.modes.merge") }}</option><option value="replace">{{ $t("presets.modes.replace") }}</option></select></ToolField>
      <button type="submit">{{ importMode==='replace' ? $t('presets.replaceSubmit') : $t('presets.mergeSubmit') }}</button><button type="button" @click="incoming=null">{{ $t("presets.cancelImport") }}</button>
    </form>

    <small v-if="status" role="status">{{ status }}</small>
    <p v-if="error" role="alert">{{ error }}</p>
    </section>
    </Teleport>
  </div>
</template>
<style scoped>
.preset-toggle {align-self:start;text-align:left;}
.preset-panel {position:absolute;right:calc(100% + 8px);top:0;box-sizing:border-box;width:302px;max-height:100%;}
@container stitch-panels (max-width: 620px) { .preset-panel {right:0;top:auto;bottom:calc(100% + 8px);max-height:30vh;max-width:100%;} }
.stitch-presets { display:grid; gap:8px; }
.actions { display:flex; flex-wrap:wrap; gap:6px; }
form { display:grid; gap:8px; }
</style>
