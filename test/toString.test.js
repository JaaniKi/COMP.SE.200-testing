import { expect } from 'chai'
import toString from '../src/toString.js'

describe('toString [plan]', () => {
    // Oracle: test plan section 4.2
    it('returns [1, 2, 3] as a string "1,2,3"', () => {
        expect(toString([1, 2, 3])).to.equal("1,2,3")
    })

    it('returns -0 as a string "-0"', () => {
        expect(toString(-0)).to.equal('-0')
    })
    
    it('throws error when a value is already a string', () => {
        expect(() => toString('Hello World!')).to.throw
    })

    it('tests what happens when value includes string and numbers', () => {
        expect(toString(abc12)).to.equal('abc12')
    })

describe('toString [AI-generated]', () => {
// Oracle: JSDoc of toString.js ("Converts `value` to a string. An empty string is returned for `null`
// and `undefined` values. The sign of `-0` is preserved.")

    it('returns an empty string for null', () => {
        expect(toString(null)).to.equal('')
    })

    it('returns an empty string for undefined', () => {
        expect(toString(undefined)).to.equal('')
    })

    it('returns a string value unchanged', () => {
        expect(toString('Hello World!')).to.equal('Hello World!')
    })

    it('converts a number to a string', () => {
        expect(toString(123)).to.equal('123')
    })

    it('converts a boolean to a string', () => {
        expect(toString(false)).to.equal('false')
    })

    it('converts nested arrays to comma-separated strings', () => {
        expect(toString([1, [2, 3]])).to.equal('1,2,3')
    })

    it('converts a symbol to a string', () => {
        expect(toString(Symbol('example'))).to.equal('Symbol(example)')
    })
    })
})
