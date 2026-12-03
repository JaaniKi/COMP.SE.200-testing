import { expect } from 'chai';
import isEmpty from '../src/isEmpty.js';

describe ('isEmpty', () => {
    describe('[valid]', () => {
        it('checks if a boolean value returns true', () => {
        expect(isEmpty(true)).to.be.true;
        })

        it('checks if a null value returns true', () => {
        expect(isEmpty(null)).to.be.true;
        })

        it('checks if a char value returns true', () => {
        expect(isEmpty(1)).to.be.true;
        })

        it('checks if a string value returns false', () => {
        expect(isEmpty('abc')).to.be.false;
        })

        it('checks if an array value returns false', () => {
        expect(isEmpty([6, 3, 9])).to.be.false;
        })
    })

    describe('[edge]', () => {
        it('checks if a numeric 0 value returns true', () => {
            expect(isEmpty(0)).to.be.true;
        })

        it('checks if whitespace value with length 1 returns false', () => {
            expect(isEmpty(' ')).to.be.false;
        })

       it('returns true for NaN', () => {
        expect(isEmpty(NaN)).to.be.true;
        })

        it('returns true for a missing value', () => {
            expect(isEmpty()).to.be.true;
        })
    })

    /*describe('[invalid]', () => {
       it('returns true for NaN', () => {
        expect(isEmpty(NaN)).to.be.true;
        })

        it('returns true for a missing value', () => {
            expect(() => isEmpty()).to.be.true;
        })
    })*/
    
})