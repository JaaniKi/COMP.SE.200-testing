import { expect } from 'chai';
import defaultTo from '../src/defaultTo.js';

describe ('defaultTo', () => {
    describe('[valid]', () => {
        it('checks if value is returned', () => {
        expect(defaultTo(1, 10)).to.equal(1);
        })

        it('checks if the default value is returned', () => {
        expect(defaultTo(undefined, 20)).to.equal(20);
        })

    })

    describe('[edge]', () => {
        it('checks if default value is returned if both values are same', () => {
        expect(defaultTo(30, 30)).to.equal(30);
        })

        it('checks if default value is returned if both values are null', () => {
        expect(defaultTo(null, null)).to.equal(null);
        })

    })

    describe('[invalid]', () => {
       it('throws an error is there is no values', () => {
        expect(defaultTo()).to.throw;
        })

        it('throws an error if there are multiple values', () => {
            expect(() => defaultTo(1,2,3)).to.throw;
        })
    })
    
})