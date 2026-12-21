import { FLOWER_SYMBOLS } from "@/lib/flower-symbols";

/** The flower symbols and the wobble filter, placed once in the page (see root layout). Not display:none, so filters keep working. */
export default function FlowerDefs() {
  return (
    <svg aria-hidden width="0" height="0" style={{ position: "absolute", width: 0, height: 0, overflow: "hidden" }} dangerouslySetInnerHTML={{ __html: FLOWER_SYMBOLS }} />
  );
}
