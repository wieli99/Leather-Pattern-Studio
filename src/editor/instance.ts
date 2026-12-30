import { Controller } from "./controller";
export const editor = new Controller();
/** Settles once the editor can be used, or has shown why it cannot. */
export const editorStarted = editor.initialize();
