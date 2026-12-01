import { expect } from 'chai';
import chunk from '../src/chunk.js';

describe('chunk', () => {
    describe('[valid]', () => {
        it('splits an array into chunks of specified size', () => {
            expect(chunk(['a', 'b', 'c', 'd'], 2)).to.deep.equal([['a', 'b'], ['c', 'd']]);
        })

        it('puts the remaining elements in the last chunk', () => {
            expect(chunk(['a', 'b', 'c', 'd'], 3)).to.deep.equal([['a', 'b', 'c'], ['d']]);
        })

        it('uses chunk size of 1 when size is not specified', () => {
            expect(chunk(['a', 'b', 'c'])).to.deep.equal([['a'], ['b'], ['c']]);
        })

        it('splits products into pages', () => {
            const products = ['apple', 'banana', 'cherry', 'potato', 'strawberry', 'blueberry', 'lingonberry'];
            const pageSize = 2;
            const pages = chunk(products, pageSize);
            expect(pages).to.deep.equal([['apple', 'banana'], ['cherry', 'potato'], ['strawberry', 'blueberry'], ['lingonberry']]);
        })
    })

    describe('[edge]', () => {
        it('returns an empty array for an empty input array', () => {
            expect(chunk([], 2)).to.deep.equal([]);
        })

        it('returns one chunk when size is larger than the array length', () => {
            expect(chunk([1, 2, 3], 10)).to.deep.equal([[1, 2, 3]]);
        })

        it('returns an empty array for null and undefined', () => {
            expect(chunk(null, 2)).to.deep.equal([]);
            expect(chunk(undefined, 2)).to.deep.equal([]);
        })

        it('truncates a decimal size to an integer', () => {
            expect(chunk([1, 2, 3, 4], 2.5)).to.deep.equal([[1, 2], [3, 4]]);
        })
    })

    describe('[invalid]', () => {
        it('returns an empty array when size is 0', () => {
            expect(chunk([1, 2, 3], 0)).to.deep.equal([]);
        })

        it('returns an empty array when size is negative', () => {
            expect(chunk([1, 2, 3], -1)).to.deep.equal([]);
        })
    })
})