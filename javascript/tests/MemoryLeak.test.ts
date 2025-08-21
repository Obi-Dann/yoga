import {Document, Page, Text, View, renderToBuffer} from '@react-pdf/renderer';
import React from 'react';

// Create Document Component
const MyDocument = () => {
  return React.createElement(
    Document,
    null,
    React.createElement(
      Page,
      {size: 'A4'},
      React.createElement(
        View,
        null,
        React.createElement(Text, null, '1'),
        React.createElement(Text, null, '1'),
        React.createElement(Text, null, '1'),
        React.createElement(Text, null, '1'),
        React.createElement(Text, null, '1'),
        React.createElement(Text, null, '1'),
        React.createElement(Text, null, '1'),
        React.createElement(Text, null, '1'),
      ),
    ),
  );
};

// eslint-disable-next-line jest/expect-expect
test('memory_bench', async () => {
  await bench(async () => {
    await renderToBuffer(React.createElement(MyDocument));
  });
}, 60000);

async function bench(fn: (i: number) => Promise<void>, iterations = 1000) {
  // warmup
  getMemory();
  for (let i = 0; i < 10; i++) {
    await fn(i);
  }

  const memoryBefore = getMemory();
  for (let i = 0; i < iterations; i++) {
    await fn(i);
  }
  const memoryAfter = getMemory();
  const deltaMemory = memoryAfter - memoryBefore;
  console.log('memory', {deltaMemory, memoryBefore, memoryAfter});
}

function getMemory() {
  gc?.();
  return process.memoryUsage().heapUsed / 1024 / 1024;
}
