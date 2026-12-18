import { t } from "../i18n";
export type ImportedImage = {
  name: string;
  data: string;
  width: number;
  height: number;
};

export async function decodeImageFile(file: File): Promise<ImportedImage> {
  if (!file.type && /\.svg$/i.test(file.name))
    file = new File([file], file.name, { type: "image/svg+xml" });
  if (!["image/png", "image/jpeg", "image/webp", "image/svg+xml"].includes(file.type))
    throw Error(t("imageImport.errors.type"));
  if (file.size > 7_000_000)
    throw Error(t("imageImport.errors.tooLarge"));
  const data = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(Error(t("imageImport.errors.read")));
    reader.readAsDataURL(file);
  });
  const bitmap = new Image();
  bitmap.src = data;
  await bitmap.decode();
  if (!bitmap.naturalWidth || !bitmap.naturalHeight)
    throw Error(t("imageImport.errors.dimensions"));
  return { name: file.name.slice(0, 200), data,
    width: bitmap.naturalWidth, height: bitmap.naturalHeight };
}
