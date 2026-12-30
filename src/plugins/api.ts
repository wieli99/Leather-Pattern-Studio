/**
 * The plugin API, version 1. Plugin authors read `docs/plugins.md`; keep both in step.
 *
 * Plugins run in the page with full access, so nothing here is a security boundary. The API exists
 * so that plugins survive app updates, clean up after themselves and keep the editor's rules:
 * edits are validated and undoable, and tool previews are computed from the unchanged project.
 * Breaking changes need a new `API_VERSION`.
 */
import type { Doc, Point, Shape } from "../model/project";
import type { Bounds } from "../model/geometry";
import type { Controller } from "../editor/controller";

export const API_VERSION = 1;

export interface PluginInfo {
  id: string;
  name: string;
  version: string;
  description: string;
  author: string;
}
/** Undoes one registration. Everything a plugin registered is also undone when it is turned off. */
export type Disposer = () => void;
/** Changes the given copy of the project in place, or returns a changed one. */
export type Change = (draft: Doc) => unknown;

interface Setting<Type extends string, Value> { type: Type; label: string; value: Value }
interface NumericSetting<Type extends string> extends Setting<Type, number> { min?: number; max?: number; step?: number }
export type PluginSetting =
  /** Millimetres, shown and typed in the user's unit. */
  | NumericSetting<"length">
  | (NumericSetting<"number"> & { integer?: boolean })
  | Setting<"text", string>
  | Setting<"toggle", boolean>
  | (Setting<"choice", string> & { options: Record<string, string> });
export type SettingValue = number | string | boolean;
export type SettingValues = Record<string, SettingValue>;

interface ToolBase {
  id: string;
  name: string;
  /** Extra words that find the tool in tool search. */
  aliases?: string;
  /** Shown under Tool help while the tool is open. */
  description?: string;
  /** SVG path data drawn as an outline in a 24 × 24 box. */
  icon?: string;
  /** For example `Shift+C` or `Ctrl+Shift+K`. It wins over a built-in shortcut. */
  shortcut?: string;
  /** Also show the tool in the tool rail. */
  rail?: boolean;
  /** Return false to disable the tool, for example without a selection. */
  available?: () => boolean;
}
/** Runs once when chosen. */
export interface CommandTool extends ToolBase { run: () => unknown }
/** Opens a settings panel with a live preview; Apply commits it as one undo step. */
export interface PreviewTool extends ToolBase {
  settings?: Record<string, PluginSetting>;
  /** Called with a fresh copy of the unchanged project for every preview. Throw to show a problem. */
  preview: (draft: Doc, settings: SettingValues) => unknown;
}
export type PluginTool = CommandTool | PreviewTool;

export interface PluginPanel {
  id: string;
  title: string;
  /** Fills the element whenever the panel appears. A returned function runs when it goes away. */
  render: (element: HTMLElement) => unknown;
}
export interface PluginExporter {
  id: string;
  name: string;
  /** File extension without the dot. */
  extension: string;
  export: (project: Doc) => FileContent | Promise<FileContent>;
}
export type FileContent = string | Blob | ArrayBuffer | Uint8Array<ArrayBuffer>;
export interface PluginImporter {
  id: string;
  name: string;
  /** Accepted file extensions without the dot. */
  extensions: string[];
  /** Adds the file to the given copy of the project; the result is one undo step. */
  import: (file: File, draft: Doc) => unknown;
}

/** Parts of the interface whose items plugins can hide and reorder; see `docs/plugins.md`. */
export const arrangeAreas = ["rail", "sidebar", "header", "tools"] as const;
export type ArrangeArea = (typeof arrangeAreas)[number];
export type Arrange = (ids: string[]) => string[];

export interface ShapeOptions extends Partial<Omit<Shape, "id" | "kind" | "points">> {}
export interface PluginApi {
  readonly apiVersion: typeof API_VERSION;
  readonly appVersion: string;
  readonly plugin: Readonly<PluginInfo>;
  readonly project: {
    /** A copy of the project; changing it has no effect. */
    read(): Doc;
    readonly name: string;
    /** Copies of the selected objects. */
    selection(): Shape[];
    select(ids: string[]): void;
    /** Commits a change as one undo step. Resolves to false when it was refused. */
    edit(change: Change): Promise<boolean>;
    /** Runs after the project, its name, the selection or the unit changes. */
    onChange(listener: () => void): Disposer;
  };
  /** Builds and measures shapes. All lengths are millimetres. */
  readonly shapes: {
    rectangle(x: number, y: number, width: number, height: number, options?: ShapeOptions): Shape;
    circle(x: number, y: number, radius: number, options?: ShapeOptions): Shape;
    path(points: Point[], options?: ShapeOptions & { closed?: boolean }): Shape;
    text(x: number, y: number, text: string, options?: ShapeOptions): Shape;
    move(shape: Shape, x: number, y: number): Shape;
    /** A copy with its own id, to add beside the original. */
    copy(shape: Shape, options?: ShapeOptions): Shape;
    bounds(shapes: Shape[]): Bounds;
    /** Square millimetres, or null for open paths. */
    area(shape: Shape): number | null;
    /** Straight-line contours that follow the outline within the tolerance. */
    contours(shape: Shape, tolerance?: number): { points: Point[]; closed: boolean }[];
    /** SVG path data. */
    svgPath(shape: Shape): string;
  };
  readonly tools: { add(tool: PluginTool): Disposer };
  readonly panels: { add(panel: PluginPanel): Disposer };
  readonly files: {
    addExporter(exporter: PluginExporter): Disposer;
    addImporter(importer: PluginImporter): Disposer;
  };
  readonly ui: {
    /** Shows a message in the status bar. */
    message(text: string): void;
    /** The interface language, such as `en`. */
    readonly language: string;
    /** Formats millimetres in the user's unit, including its symbol. */
    formatLength(millimetres: number): string;
    /** Hides or reorders items: return the ids to show, in order. */
    arrange(area: ArrangeArea, arrange: Arrange): Disposer;
    /** Replaces interface text by its key in `src/i18n/en.ts`, in one language or in all. */
    text(messages: Record<string, string>, language?: string): Disposer;
    /** Adds a stylesheet. Theme colours are custom properties such as `--accent`. */
    style(css: string): Disposer;
  };
  /** Values kept on this device for this plugin, stored as JSON. */
  readonly storage: { get<T>(key: string, fallback: T): T; set(key: string, value: unknown): void };
  /** Runs when the plugin is turned off, reloaded or removed. */
  onDeactivate(cleanup: () => void): void;
  /** The editor itself. Not part of the stable API: it can change in every release. */
  readonly editor: Controller;
}
