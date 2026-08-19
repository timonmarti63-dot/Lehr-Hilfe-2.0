import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { getTopic } from "../data/index.js";

const STORAGE_KEY = "lehrhilfe2-progress-v1";

function loadState() {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return raw && typeof raw === "object" ? raw : {};
  } catch {
    return {};
  }
}

function emptyTopicState() {
  return { done: false, notes: "", flashKnown: {}, subDone: {}, subNotes: {} };
}

function normalize(ts) {
  const t = { ...emptyTopicState(), ...ts };
  t.flashKnown = t.flashKnown || {};
  t.subDone = t.subDone || {};
  t.subNotes = t.subNotes || {};
  return t;
}

// Completion model (same as v1): a topic with subtopics is done once every
// subtopic is done; a subtopic (or a topic without subtopics) is done once
// its Prüfung is passed, or marked complete manually.
export function isSubDone(ts, idx) {
  return !!ts.subDone[idx];
}
export function isTopicDone(topic, ts) {
  if (topic.subtopics && topic.subtopics.length) {
    return topic.subtopics.every((_, i) => isSubDone(ts, i));
  }
  return !!ts.done;
}

const ProgressContext = createContext(null);

export function ProgressProvider({ children }) {
  const [state, setState] = useState(loadState);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const getTopicState = useCallback(
    (id) => normalize(state[id] || {}),
    [state]
  );

  const updateTopicState = useCallback((id, updater) => {
    setState((prev) => {
      const current = normalize(prev[id] || {});
      const next = updater(current);
      return { ...prev, [id]: next };
    });
  }, []);

  const setSubDone = useCallback(
    (topicId, idx, val) => {
      const info = getTopic(topicId);
      updateTopicState(topicId, (ts) => {
        const subDone = { ...ts.subDone, [idx]: !!val };
        const next = { ...ts, subDone };
        next.done = info ? isTopicDone(info.topic, next) : next.done;
        return next;
      });
    },
    [updateTopicState]
  );

  const setTopicDone = useCallback(
    (topicId, val) => {
      updateTopicState(topicId, (ts) => ({ ...ts, done: !!val }));
    },
    [updateTopicState]
  );

  const setFlashKnown = useCallback(
    (topicId, cardIdx, val) => {
      updateTopicState(topicId, (ts) => {
        const flashKnown = { ...ts.flashKnown };
        if (val) flashKnown[cardIdx] = true;
        else delete flashKnown[cardIdx];
        return { ...ts, flashKnown };
      });
    },
    [updateTopicState]
  );

  const resetFlashKnown = useCallback(
    (topicId) => {
      updateTopicState(topicId, (ts) => ({ ...ts, flashKnown: {} }));
    },
    [updateTopicState]
  );

  const setNotes = useCallback(
    (topicId, value) => {
      updateTopicState(topicId, (ts) => ({ ...ts, notes: value }));
    },
    [updateTopicState]
  );

  const setSubNotes = useCallback(
    (topicId, idx, value) => {
      updateTopicState(topicId, (ts) => ({
        ...ts,
        subNotes: { ...ts.subNotes, [idx]: value }
      }));
    },
    [updateTopicState]
  );

  const resetAll = useCallback(() => setState({}), []);

  const value = useMemo(
    () => ({
      state,
      getTopicState,
      setSubDone,
      setTopicDone,
      setFlashKnown,
      resetFlashKnown,
      setNotes,
      setSubNotes,
      resetAll
    }),
    [state, getTopicState, setSubDone, setTopicDone, setFlashKnown, resetFlashKnown, setNotes, setSubNotes, resetAll]
  );

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error("useProgress must be used within a ProgressProvider");
  return ctx;
}
