import { expect } from 'chai';
import toNumber from '../src/toNumber.js';

describe ('toNumber', () => {
    describe('[valid]', () => {
        it('converts character to a number', () => {
        expect(toNumber('4')).to.equal(4);
        })

        it('converts string with a decimal to a number', () => {
        expect(toNumber('4.2')).to.equal(4.2);
        })

        it('converts number to a number', () => {
        expect(toNumber(5.22)).to.equal(5.22);
        })
    })

    describe('[edge]', () => {
        it('converts large negative number to a number', () => {
            expect(toNumber(-123456789)).to.equal(-123456789);
        })

        it('converts large string with numbers to a number', () => {
            expect(toNumber('987654321')).to.equal(987654321);
        })
    })

        describe('[invalid]', () => {
        it('returns NaN for non-numeric input', () => {
            expect(Number.isNaN(toNumber(NaN))).to.equal(true);
        })

        it('returns NaN for non-numeric string', () => {
            expect(Number.isNaN(toNumber('abcd'))).to.equal(true);
        })
    })
    
})