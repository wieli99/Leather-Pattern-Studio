// Unit tests assert English text whatever the locale of the machine running them.
import { i18n } from "./index";
i18n.global.locale.value = "en";
