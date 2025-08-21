import Yoga from 'yoga-layout';

// eslint-disable-next-line jest/expect-expect
test('memory_bench', () => {
  bench(() => {
    const root = Yoga.Node.create();
    root.setWidth(100);
    root.setHeight(100);

    for (let i = 0; i < 100; i++) {
      const child = Yoga.Node.create();
      child.setMeasureFunc(() => ({width: NaN, height: NaN}));
      root.insertChild(child, 0);
    }

    root.calculateLayout(undefined, undefined, Yoga.DIRECTION_LTR);
    root.freeRecursive();
  });
}, 60000);

function bench(fn: (i: number) => void, iterations = 100) {
  // warmup
  getMemory();
  for (let i = 0; i < Math.pow(iterations, 1 / 2); i++) {
    fn(i);
  }

  const memoryBefore = getMemory();
  for (let i = 0; i < iterations; i++) {
    fn(i);
  }
  const memoryAfter = getMemory();
  const deltaMemory = memoryAfter - memoryBefore;
  console.log('memory', {deltaMemory, memoryBefore, memoryAfter});
}

function getMemory() {
  gc?.();
  return process.memoryUsage().heapUsed / 1024 / 1024;
}
