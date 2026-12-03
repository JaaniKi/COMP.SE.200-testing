import { expect } from 'chai';
import upperFirst from '../src/upperFirst.js';

describe ('upperFirst', () => {
    describe('[valid]', () => {
        it('converts first character to upper case', () => {
        expect(upperFirst('hello')).to.equal('Hello');
        })

        it('keeps first character as upper case', () => {
        expect(upperFirst('HELLO')).to.equal('HELLO');
        })

       it('converts first character to upper case and keeps rest as upper case', () => {
        expect(upperFirst('aBBA')).to.equal('ABBA');
        })

    })

    describe('[edge]', () => {
        it('converts first character of a small string', () => {
        expect(upperFirst('oy')).to.equal('Oy');
        })

        it('converts first character of a string with numbers', () => {
        expect(upperFirst('a4')).to.equal('A4');
        })
        
        it('returns an empty string if there is no value', () => {
            expect(upperFirst('')).to.equal('');
        })       

    })

    describe('[invalid]', () => {
       it('throws an error if value is a number', () => {
        expect(() => upperFirst(123)).to.throw(TypeError);
        })

        it('throws an error if value is char', () => {
            expect(() => upperFirst('a')).to.throw;
        })
    })
    
})