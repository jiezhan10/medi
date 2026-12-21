import { ICON_SYMBOLS } from "@/lib/icon-symbols";

/** The icon sprite (design system T5), placed once in the page (see root layout). Icons are drawn with <Icon name="..." />. */
export default function IconDefs() {
  return <svg aria-hidden width="0" height="0" style={{ position: "absolute", width: 0, height: 0, overflow: "hidden" }} dangerouslySetInnerHTML={{ __html: ICON_SYMBOLS }} />;
}
