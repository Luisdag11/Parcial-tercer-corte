import { sum } from '../index';

test('sum returns the addition of two numbers', () => {
  expect(sum(1, 2)).toBe(3);
});
