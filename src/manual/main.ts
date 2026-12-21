import { createApp } from "vue";
import Manual from "./Manual.vue";
import { i18n } from "../i18n";
import "./style.css";
createApp(Manual).use(i18n).mount("#root");
