import { expect } from 'chai';
import ceil from '../src/ceil.js';

describe('ceil', () => {
    describe('[valid]', () => {
        it('rounds a fraction up to the next integer', () => {
            expect(ceil(4.006)).to.equal(5);
        })

        it('rounds up to two decimals', () => {
            expect(ceil(6.004, 2)).to.equal(6.01);
        })

        it('rounds up with negative precision', () => {
            expect(ceil(6040, -2)).to.equal(6100);
        })

        it('rounds negative numbers up', () => {
            expect(ceil(-5.9)).to.equal(-5);
        })

    })

    describe('[edge]', () => {
        it('leaves an integer unchanged', () => {
            expect(ceil(8)).to.equal(8);
        })

        it('returns 0 for 0', () => {
            expect(ceil(0)).to.equal(0);
        })
    })

    describe('[invalid]', () => {
        it('returns NaN for non-numeric input', () => {
            expect(Number.isNaN(ceil(NaN))).to.equal(true);
        })

        it('returns NaN for non-numeric string', () => {
            expect(Number.isNaN(ceil('abcd'))).to.equal(true);
        })
    })
})