import { t } from "../i18n";

/** Headings and help shared by the Model and Print transform popovers. */
export type TransformTextTool = "move" | "rotate" | "scale" | "mirror" | "corner";
export const transformHeading = (tool: TransformTextTool) => t(`transform.heading.${tool}`);
export const transformHelp = (tool: TransformTextTool) => t(`transform.help.${tool}`);
