import { CURRICULUM } from "./curriculum.js";

// Flat lookup: topic id -> { topic, semester }
export const TOPIC_BY_ID = {};
CURRICULUM.forEach((sem) => {
  sem.topics.forEach((t) => {
    TOPIC_BY_ID[t.id] = { topic: t, semester: sem };
  });
});

export function getTopic(id) {
  return TOPIC_BY_ID[id] || null;
}

export function allTopicsForTbs(tbs) {
  const out = [];
  CURRICULUM.forEach((sem) => {
    sem.topics.forEach((t) => {
      if (tbs.includes(t.tb)) out.push({ topic: t, semester: sem });
    });
  });
  return out;
}

export { CURRICULUM } from "./curriculum.js";
export { TB_NAMES } from "./curriculum.js";
