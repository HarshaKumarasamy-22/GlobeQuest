import { useCallback, useEffect, useRef, useState } from 'react';

import {
  DEFAULT_BATCH_SIZE,
  getFirstBatch,
  getNextBatch,
} from '../utils/pagination';

type Options<T> = {
  /** Full, already filtered list to reveal batch by batch. Keep it memoised. */
  source: T[];
  /** Stable id selector (define outside the component). */
  getId: (item: T) => string;
  batchSize?: number;
  /** Small artificial delay so the "loading more" footer is visible. */
  revealDelayMs?: number;
};

function hasSameItems<T>(
  a: T[],
  b: T[],
  getId: (item: T) => string,
): boolean {
  if (a.length !== b.length) {
    return false;
  }
  for (let i = 0; i < a.length; i += 1) {
    if (getId(a[i]) !== getId(b[i])) {
      return false;
    }
  }
  return true;
}

export function useInfiniteBatches<T>({
  source,
  getId,
  batchSize = DEFAULT_BATCH_SIZE,
  revealDelayMs = 350,
}: Options<T>) {
  const [items, setItems] = useState<T[]>(
    () => getFirstBatch(source, batchSize, getId).items,
  );
  const [hasMore, setHasMore] = useState<boolean>(
    () => getFirstBatch(source, batchSize, getId).hasMore,
  );
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  // Refs guard against overlapping onEndReached calls and stale closures.
  const itemsRef = useRef<T[]>(items);
  const hasMoreRef = useRef(hasMore);
  const isLoadingRef = useRef(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimer = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  const reset = useCallback(() => {
    clearTimer();
    isLoadingRef.current = false;
    setIsLoadingMore(prev => (prev ? false : prev));

    const first = getFirstBatch(source, batchSize, getId);
    if (!hasSameItems(itemsRef.current, first.items, getId)) {
      itemsRef.current = first.items;
      setItems(first.items);
    }
    if (hasMoreRef.current !== first.hasMore) {
      hasMoreRef.current = first.hasMore;
      setHasMore(first.hasMore);
    }
  }, [source, batchSize, getId]);

  // Search, filter or refreshed data -> start again from batch 1.
  useEffect(() => {
    reset();
  }, [reset]);

  useEffect(() => clearTimer, []);

  const loadMore = useCallback(() => {
    if (isLoadingRef.current || !hasMoreRef.current) {
      return;
    }
    isLoadingRef.current = true;
    setIsLoadingMore(true);

    timerRef.current = setTimeout(() => {
      const next = getNextBatch(source, itemsRef.current, batchSize, getId);
      itemsRef.current = next.items;
      hasMoreRef.current = next.hasMore;
      setItems(next.items);
      setHasMore(next.hasMore);
      setIsLoadingMore(false);
      isLoadingRef.current = false;
      timerRef.current = null;
    }, revealDelayMs);
  }, [source, batchSize, getId, revealDelayMs]);

  return {
    items,
    hasMore,
    isLoadingMore,
    loadMore,
    reset,
    totalCount: source.length,
  };
}
