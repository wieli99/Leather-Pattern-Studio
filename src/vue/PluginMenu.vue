<script setup lang="ts">
/** Header menu for the file formats plugins add; it exists only while a plugin adds one. */
import { DropdownMenuContent, DropdownMenuItem, DropdownMenuPortal, DropdownMenuRoot, DropdownMenuTrigger } from "reka-ui";
import { usePluginFileActions } from "./usePluginFileActions";
const actions = usePluginFileActions();
</script>
<template>
  <DropdownMenuRoot v-if="actions.length" :modal="false">
    <DropdownMenuTrigger as-child>
      <button class="header-plugins" :title="$t('plugins.menuTitle')">{{ $t("plugins.menu") }}</button>
    </DropdownMenuTrigger>
    <DropdownMenuPortal>
      <DropdownMenuContent class="object-context-menu header-menu" align="end" :side-offset="6" :collision-padding="8">
        <DropdownMenuItem v-for="action in actions" :key="action.id" :disabled="action.disabled" @select="action.run()">
          {{ action.label }}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenuPortal>
  </DropdownMenuRoot>
</template>
