import { isTopicDone } from "./progress.jsx";

// Aggregate Lekt. totals/done counts for an arbitrary list of {topic} entries.
export function aggregate(items, getTopicState) {
  let total = 0;
  let done = 0;
  items.forEach(({ topic }) => {
    total += topic.lekt;
    if (isTopicDone(topic, getTopicState(topic.id))) done += topic.lekt;
  });
  const pct = total ? Math.round((done / total) * 100) : 0;
  return { total, done, pct };
}
