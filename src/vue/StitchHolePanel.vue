<script setup lang="ts">
import ToolField from "./ToolField.vue";
import { computed } from "vue";
import { editor } from "../editor/instance";
import { useEditor } from "./useEditor";
import { holeAppearance } from "../model/stitchLayers";
import type { StitchSettings } from "../model/stitch";
import LengthInput from "./LengthInput.vue";
const e=useEditor();
const selected=computed(()=>e.value.stitch.holeSelection.flatMap(h=>{
  const group=e.value.stitchGroups.find(g=>g.id===h.groupId);
  return group ? [{...h,group,appearance:holeAppearance(group,h.number-1)}] : [];
}));
const style=computed(()=>new Set(selected.value.map(h=>h.appearance.style)).size===1 ? selected.value[0]?.appearance.style : "");
const size=(s:StitchSettings)=>s.style==="flat" ? (s.flatLength ?? 1.4) : (s.roundDiameter ?? .8);
const mixedSize=computed(()=>new Set(selected.value.map(h=>size(h.appearance))).size>1);
async function change(changes:Partial<StitchSettings>|null) {
  const groups=editor.stitchGroups.map(group=>{
    const holes=selected.value.filter(h=>h.groupId===group.id);
    if(!holes.length)return group;
    const holeOverrides={...group.holeOverrides};
    for(const hole of holes) {
      if(changes===null)delete holeOverrides[String(hole.number)];
      else holeOverrides[String(hole.number)]={...hole.appearance,...changes};
    }
    return {...group,holeOverrides};
  });
  await editor.commit({...editor.document,stitchGroups:groups});
}

</script>
<template>
  <div class="hole-settings" data-stitch-holes>
    <strong>{{ $t("stitch.holes.selected", { n: selected.length }, selected.length) }}</strong>
    <ToolField :label="$t('stitch.holes.type')"><select :aria-label="$t('stitch.holes.type')" :value="style" :disabled="e.busy" @change="change({style:($event.target as HTMLSelectElement).value as StitchSettings['style']})"><option v-if="!style" value="" disabled>{{ $t("common.mixed") }}</option><option value="round">{{ $t("stitch.styles.round") }}</option><option value="french">{{ $t("stitch.styles.french") }}</option><option value="japanese">{{ $t("stitch.styles.japanese") }}</option><option value="flat">{{ $t("stitch.styles.flat") }}</option></select></ToolField>
    <ToolField v-if="style==='round' || style==='flat'" :label="style==='round' ? $t('stitch.diameter', { unit: e.unitSymbol }) : $t('stitch.length', { unit: e.unitSymbol })"><LengthInput :aria-label="$t('stitch.holes.size')" :value="selected[0] ? size(selected[0].appearance) : .8" :mixed="mixedSize" :placeholder="$t('common.mixed')" :min=".1" :max="5" :disabled="e.busy" @commit="change(style==='round' ? {roundDiameter:$event} : {flatLength:$event})" /></ToolField>
    <button type="button" :disabled="e.busy" @click="change(null)">{{ $t("stitch.holes.reset") }}</button>
    <button type="button" @click="editor.stopEditingStitchHoles()">{{ $t("stitch.holes.lineSettings") }}</button>
  </div>
</template>
<style scoped>
.hole-settings{display:grid;gap:8px;}
</style>
