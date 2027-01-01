'use strict';

const assert = require('assert').strict;
const { Children } = require('react');
const { encode } = require('@darthmaim/barcode');
const { Barcode } = require('..');

for (const value of ['01234565', '4003994155486']) {
  for (const flat of [false, true]) {
    const { width, groups } = encode(value);
    const svg = Barcode({ value, flat });
    const elements = Children.toArray(svg.props.children)
      .flatMap(group => Children.toArray(group.props.children));
    const bars = elements.filter(element => element.type === 'rect');

    // Each encoded digit uses two bars. The start, middle and end guards add six.
    assert.strictEqual(bars.length, value.length === 8 ? 22 : 30);
    const heights = Array(width).fill(0);
    for (const bar of bars) {
      const { x, y, width, height } = bar.props;
      assert.strictEqual(y, 0);
      heights.fill(height, x, x + width);
    }

    const expected = groups.flatMap(group => {
      if (group.type === 'quietZone') return Array(group.width).fill(0);
      const height = group.type === 'marker' && !flat ? 66 : 60;
      return Array.from(group.data, bit => bit === '1' ? height : 0);
    });
    assert.deepStrictEqual(heights, expected);
  }
}
console.info("reactBarcode tests passed");
