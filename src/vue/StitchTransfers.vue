<script setup lang="ts">
import { computed } from "vue";
import { t, errorText } from "../i18n";
import { editor } from "../editor/instance";
import { useEditor } from "./useEditor";
import { receivingStitches } from "../model/stitchLayers";
const e=useEditor();
const rows=computed(()=>(e.value.document.stitchTransfers ?? []).filter(transfer=>e.value.stitchSelected.includes(transfer.masterId)||e.value.stitchSelected.includes(transfer.id)).map(transfer=>{
  const target=e.value.document.shapes.find(s=>s.id===transfer.targetId);
  try{return {transfer,name:target?.name ?? t("stitch.transfers.missingPiece"),result:receivingStitches(e.value.document,transfer),error:""};}
  catch(reason){return {transfer,name:target?.name ?? t("stitch.transfers.missingPiece"),result:undefined,error:errorText(reason)};}
}));
</script>
<template>
  <details v-if="rows.length" class="transfer-list">
    <summary>{{ $t("stitch.transfers.summary", { n: rows.length }) }}</summary>
    <article v-for="(row,index) in rows" :key="row.transfer.id" @mouseenter="editor.stitchTransferHighlight=row.transfer.id; editor.notify()" @mouseleave="editor.stitchTransferHighlight=null; editor.notify()" @focusin="editor.stitchTransferHighlight=row.transfer.id; editor.notify()" @focusout="editor.stitchTransferHighlight=null; editor.notify()">
      <strong>{{ $t("stitch.transfers.heading", { number: row.transfer.number, name: editor.displayName(row.name) }) }}</strong>
      <p v-if="row.error" role="alert">{{ row.error }}</p>
      <small v-else>{{ $t("stitch.transfers.result", { included: row.result!.included, excluded: row.result!.excluded, contacts: row.result!.edgeHits.length }) }}</small>
      <div class="actions"><button type="button" :disabled="e.busy || !row.result?.included || editor.isLocked(row.transfer.targetId)" @click="editor.removeStitchTransfer(row.transfer.id,true)">{{ $t("stitch.transfers.detach") }}</button><button type="button" :disabled="e.busy || editor.isLocked(row.transfer.targetId)" @click="editor.removeStitchTransfer(row.transfer.id)">{{ $t("stitch.transfers.remove") }}</button></div>
    </article>
  </details>
</template>
<style scoped>
article{display:grid;gap:6px;padding-block:8px;border-top:1px solid var(--border);}summary{cursor:pointer;font-size:12px;font-weight:600;padding-block:4px;}.actions{display:flex;gap:6px;flex-wrap:wrap;}
</style>
