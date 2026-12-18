/** Dotted paths of every message in a catalogue (sub)tree, such as `"settings.themes.dark"`. */
export type LeafKeys<T, Prefix extends string = ""> = {
  [K in keyof T & string]: T[K] extends string ? `${Prefix}${K}` : LeafKeys<T[K], `${Prefix}${K}.`>;
}[keyof T & string];

/** Dotted paths of every section (non-message node) in a catalogue tree, such as `"hint.actions"`. */
export type SectionKeys<T, Prefix extends string = ""> = {
  [K in keyof T & string]: T[K] extends string ? never : `${Prefix}${K}` | SectionKeys<T[K], `${Prefix}${K}.`>;
}[keyof T & string];
