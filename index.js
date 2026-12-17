// Holiday light show scheduler (demo app; all data is mock).
import dayjs from "dayjs";
import ms from "ms";
import pc from "picocolors";
import { pattern } from "@north-pole/twinkle";
import { wrap } from "@north-pole/wrapping";

export function schedule(start, durations) {
  let t = dayjs(start);
  return durations.map((d, i) => {
    const show = { at: t.format("HH:mm"), lasts: ms(ms(d), { long: true }), lights: pattern(i) };
    t = t.add(ms(d), "ms");
    return show;
  });
}

export function label(text) {
  return wrap(pc.bold(text));
}
