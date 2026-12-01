import { strict as assert } from 'node:assert'

import { expect } from 'chai'
import add from '../src/add.js'

describe('add [plan]', () => {
    // Oracle: test plan section 4.2
    it('returns 10 for add(6, 4)', () => {
        expect(add(6, 4)).to.equal(10)
    })

    it('throws "values must be numbers." when a value is a string', () => {
        expect(() => add('6', 10)).to.throw(Error, 'values must be numbers.')
    })

    it('returns -300 for add(-100, -200)', () => {
        expect(add(-100, -200)).to.equal(-300)
    })
})

describe('add [AI-generated]', () => {
    // Oracle: JSDoc of add.js ("Adds two numbers")
    describe('Basic addition', function () {
        it('should add two positive integers', function () {
            assert.equal(add(6, 4), 10)
        })

        it('should add two negative integers', function () {
            assert.equal(add(-6, -4), -10)
        })

        it('should add a positive and a negative integer', function () {
            assert.equal(add(10, -4), 6)
            assert.equal(add(-10, 4), -6)
        })

        it('should add zero to a positive number', function () {
            assert.equal(add(5, 0), 5)
        })

        it('should add zero to a negative number', function () {
            assert.equal(add(-5, 0), -5)
        })

        it('should add zero to zero', function () {
            assert.equal(add(0, 0), 0)
        })
    })

    describe('Decimal numbers', function () {
        it('should add two decimal numbers', function () {
            assert.equal(add(1.5, 2.5), 4)
        })

        it('should handle floating-point precision', function () {
            assert.ok(Math.abs(add(0.1, 0.2) - 0.3) < 1e-10)
        })

        it('should add decimal and integer numbers', function () {
            assert.equal(add(2.5, 3), 5.5)
        })

        it('should handle negative decimal numbers', function () {
            assert.equal(add(-1.5, -2.5), -4)
        })

        it('should handle very small decimal numbers', function () {
            assert.equal(add(0.001, 0.002), 0.003)
        })
    })

    describe('Large numbers', function () {
        it('should add large numbers', function () {
            assert.equal(add(1_000_000, 2_000_000), 3_000_000)
        })

        it('should handle maximum safe integers', function () {
            assert.equal(
                add(Number.MAX_SAFE_INTEGER - 1, 1),
                Number.MAX_SAFE_INTEGER
            )
        })

        it('should handle very large numbers', function () {
            assert.equal(add(1e100, 1e100), 2e100)
        })

        it('should handle very small numbers', function () {
            assert.equal(add(1e-100, 1e-100), 2e-100)
        })
    })

    describe('Special numeric values', function () {
        it('should return NaN when the first argument is NaN', function () {
            assert.ok(Number.isNaN(add(NaN, 5)))
        })

        it('should return NaN when the second argument is NaN', function () {
            assert.ok(Number.isNaN(add(5, NaN)))
        })

        it('should return NaN when both arguments are NaN', function () {
            assert.ok(Number.isNaN(add(NaN, NaN)))
        })

        it('should handle positive Infinity', function () {
            assert.equal(add(Infinity, 5), Infinity)
        })

        it('should handle negative Infinity', function () {
            assert.equal(add(-Infinity, 5), -Infinity)
        })

        it('should return NaN when adding positive and negative Infinity', function () {
            assert.ok(Number.isNaN(add(Infinity, -Infinity)))
        })

        it('should handle Infinity added to Infinity', function () {
            assert.equal(add(Infinity, Infinity), Infinity)
        })
    })

    describe('Type coercion', function () {
        it('should handle numeric strings', function () {
            assert.equal(add('5', 3), 8)
        })

        it('should handle two numeric strings', function () {
            assert.equal(add('5', '3'), 8)
        })

        it('should handle null values', function () {
            assert.equal(add(null, 5), 5)
            assert.equal(add(5, null), 5)
        })

        it('should handle undefined values', function () {
            assert.ok(Number.isNaN(add(undefined, 5)))
            assert.ok(Number.isNaN(add(5, undefined)))
        })

        it('should handle boolean values', function () {
            assert.equal(add(true, 5), 6)
            assert.equal(add(false, 5), 5)
        })

        it('should handle empty strings', function () {
            assert.equal(add('', 5), 5)
        })
    })

    describe('Return value', function () {
        it('should always return a number', function () {
            assert.equal(typeof add(5, 3), 'number')
        })

        it('should return a number when adding zero', function () {
            assert.equal(typeof add(0, 0), 'number')
        })

        it('should return negative zero when appropriate', function () {
            assert.ok(Object.is(add(-0, -0), -0))
        })
    })

    describe('Argument handling', function () {
        it('should use zero as the default result for missing arguments', function () {
            assert.equal(add(), 0)
        })

        it('should handle a missing first argument', function () {
            assert.ok(Number.isNaN(add(undefined, 5)))
        })

        it('should handle a missing second argument', function () {
            assert.ok(Number.isNaN(add(5)))
        })
    })
})