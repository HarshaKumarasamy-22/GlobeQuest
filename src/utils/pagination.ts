/**
 * Client-side batching helpers for the Infinite Scroll twist.
 *
 * REST Countries has no server-side paging, so the full (already
 * de-duplicated) dataset is fetched once and revealed to the user in
 * fixed-size slices. These helpers are pure so they can be unit tested.
 */

export const DEFAULT_BATCH_SIZE = 15;

export type BatchResult<T> = {
  /** All items visible after this batch (previous + newly appended). */
  items: T[];
  /** Items appended by this batch only. */
  added: T[];
  /** True while unseen items remain in the source list. */
  hasMore: boolean;
};

/**
 * Returns the next slice of `source`, appending only items whose id has not
 * been loaded yet. Duplicate ids in `source` are skipped, so the same
 * country can never appear twice in the list.
 */
export function getNextBatch<T>(
  source: T[],
  loaded: T[],
  batchSize: number,
  getId: (item: T) => string,
): BatchResult<T> {
  const size = Math.max(1, Math.floor(batchSize));
  const seen = new Set(loaded.map(getId));
  const added: T[] = [];

  let index = 0;
  for (; index < source.length && added.length < size; index += 1) {
    const item = source[index];
    const id = getId(item);
    if (seen.has(id)) {
      continue;
    }
    seen.add(id);
    added.push(item);
  }

  let hasMore = false;
  for (; index < source.length; index += 1) {
    if (!seen.has(getId(source[index]))) {
      hasMore = true;
      break;
    }
  }

  return {
    items: added.length > 0 ? [...loaded, ...added] : loaded,
    added,
    hasMore,
  };
}

/** Convenience helper used when a search/filter/refresh resets the list. */
export function getFirstBatch<T>(
  source: T[],
  batchSize: number,
  getId: (item: T) => string,
): BatchResult<T> {
  return getNextBatch(source, [], batchSize, getId);
}
