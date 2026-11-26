import { expect } from 'chai';
import reduce from '../src/reduce.js';

describe('reduce', () => {
    describe('[valid]', () => {
        it('sums numbers in an array with an initial value', () => {
            expect(reduce([1, 2], (sum, n) => sum + n, 0)).to.equal(3);
        })

        it('uses the first element as the initial value when none is given', () => {
            expect(reduce([1, 2, 3], (sum, n) => sum + n)).to.equal(6);
        })

        it('returns the initial value for an empty array', () => {
            expect(reduce([], (sum, n) => sum + n, 10)).to.equal(10);
        })

        it('processes elements in order', () => {
            expect(reduce(['a', 'b', 'c'], (result, value) => result + value, '')).to.equal('abc');
        })
    })

    describe('[valid] objects', () => {
        it('groups keys by value', () => {
            const result = reduce({ a: 1, b: 2, c: 1 }, (acc, value, key) => {
                (acc[value] || (acc[value] = [])).push(key)
                return acc
            }, {})
            expect(result).to.deep.equal({ 1: ['a', 'c'], 2: ['b'] })
        })

        it('sums object values', () => {
            expect(reduce({ a: 1, b: 2 }, (sum, n) => sum + n, 0)).to.equal(3)
        })
    })

    describe('[edge]', () => {
        it('returns undefined for an empty array without an initial value', () => {
            expect(reduce([], (sum, n) => sum + n)).to.equal(undefined);
        })

        it('returns the only element for a single-element array without an initial value', () => {
            expect(reduce([22], (sum, n) => sum + n)).to.equal(22);
        })

        it('returns the initial value for null or undefined arrays', () => {
            expect(reduce(null, (sum, n) => sum + n, 5)).to.equal(5);
            expect(reduce(undefined, (sum, n) => sum + n, 10)).to.equal(10);
        })

        it('does not call the iteratee for an empty array', () => {
            let called = false;
            reduce([], () => { called = true; }, 0);
            expect(called).to.equal(false);
        })
    })
})