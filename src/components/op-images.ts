import type { StaticImageData } from "next/image";
import plus from "@/assets/numbers/plus.webp";
import minus from "@/assets/numbers/minus.webp";
import times from "@/assets/numbers/times.webp";
import divide from "@/assets/numbers/divide.webp";
import type { Operation } from "@/lib/questions";

export const OP_IMAGES: Record<Operation, StaticImageData> = {
  add: plus,
  sub: minus,
  mul: times,
  div: divide,
};
