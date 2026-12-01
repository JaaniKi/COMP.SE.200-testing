import { expect } from 'chai';
import filter from '../src/filter.js';

describe('filter', () => {
    describe('[valid]', () => {
        it('filters an array based on predicate', () => {
            expect(filter([1, 2, 3,], n => n > 1)).to.deep.equal([2, 3]);
        })

        it('returns all elements when all match the predicate', () => {
            expect(filter([1, 2, 3], () => true)).to.deep.equal([1, 2, 3]);
        })

        it('filters objects based on a property', () => {
            const users = [
                { 'user': 'barney', 'active': true },
                { 'user': 'fred',   'active': false }
            ];
            expect(filter(users, ({ active }) => active)).to.deep.equal([{ 'user': 'barney', 'active': true }]);
        })

        it('keeps original order of elements', () => {
            expect(filter([3, 1, 2], () => true)).to.deep.equal([3, 1, 2]);
        })

        it('does not modify the original array', () => {
            const input = [1, 2, 3];
            filter(input, n => n > 1);
            expect(input).to.deep.equal([1, 2, 3]);
        })
        it('passes value, index and array to the predicate', () => {
            const calls = []
            const input = ['a', 'b']
            filter(input, (value, index, array) => {
                calls.push([value, index, array])
                return true
            })
            expect(calls).to.deep.equal([['a', 0, input], ['b', 1, input]])
        })
    })

    describe('[edge]', () => {
        it('returns an empty array when no element matches', () => {
            expect(filter([1, 2, 3], () => false)).to.deep.equal([]);
        })

        it('returns an empty array for an empty input array', () => {
            expect(filter([], () => true)).to.deep.equal([]);
        })

        it('returns an empty array for null or undefined input', () => {
            expect(filter(null, () => true)).to.deep.equal([]);
            expect(filter(undefined, () => true)).to.deep.equal([]);
        })

        it('keeps falsy values in the result if they match the predicate', () => {
            expect(filter([0, false, '', null, undefined], () => true)).to.deep.equal([0, false, '', null, undefined]);
        })

        it('returns an empty array for non-array input', () => {
            expect(filter(42, () => true)).to.deep.equal([]);
            expect(filter('string', () => true)).to.deep.equal([]);
            expect(filter({}, () => true)).to.deep.equal([]);
        })
    })

    describe('[invalid]', () => {
        it('throws a TypeError if the predicate is not a function', () => {
            expect(() => filter([1, 2, 3], null)).to.throw(TypeError);
        })
    })

})