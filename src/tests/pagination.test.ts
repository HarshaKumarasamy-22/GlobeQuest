import { getFirstBatch, getNextBatch } from '../utils/pagination';

type Item = { cca3: string };

const getId = (item: Item) => item.cca3;
const makeItems = (count: number): Item[] =>
  Array.from({ length: count }, (_, i) => ({
    cca3: `C${String(i).padStart(2, '0')}`,
  }));

describe('Infinite scroll client-side batching', () => {
  it('returns exactly one batch-sized slice for the first batch', () => {
    const source = makeItems(40);
    const result = getFirstBatch(source, 15, getId);

    expect(result.items).toHaveLength(15);
    expect(result.items[0].cca3).toBe('C00');
    expect(result.hasMore).toBe(true);
  });

  it('appends only unseen ids and never duplicates loaded items', () => {
    const source = makeItems(40);
    const first = getFirstBatch(source, 15, getId);
    const second = getNextBatch(source, first.items, 15, getId);

    expect(second.items).toHaveLength(30);
    expect(second.added).toHaveLength(15);
    const ids = second.items.map(getId);
    expect(new Set(ids).size).toBe(ids.length);
    expect(second.added[0].cca3).toBe('C15');
  });

  it('skips duplicate ids that appear in the source list', () => {
    const source: Item[] = [
      { cca3: 'IND' },
      { cca3: 'IND' },
      { cca3: 'LKA' },
      { cca3: 'FRA' },
    ];
    const result = getFirstBatch(source, 10, getId);

    expect(result.items.map(getId)).toEqual(['IND', 'LKA', 'FRA']);
    expect(result.hasMore).toBe(false);
  });

  it('sets hasMore to false once the final partial batch is loaded', () => {
    const source = makeItems(32);
    const b1 = getFirstBatch(source, 15, getId);
    const b2 = getNextBatch(source, b1.items, 15, getId);
    const b3 = getNextBatch(source, b2.items, 15, getId);

    expect(b2.hasMore).toBe(true);
    expect(b3.added).toHaveLength(2);
    expect(b3.items).toHaveLength(32);
    expect(b3.hasMore).toBe(false);
  });

  it('returns the same list without changes when nothing is left', () => {
    const source = makeItems(5);
    const b1 = getFirstBatch(source, 15, getId);
    const b2 = getNextBatch(source, b1.items, 15, getId);

    expect(b2.added).toHaveLength(0);
    expect(b2.items).toBe(b1.items);
    expect(b2.hasMore).toBe(false);
  });
});
