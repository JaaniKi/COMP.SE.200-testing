import { expect } from 'chai';
import * as td from 'testdouble';

describe('chunk [isolated, testdouble stubs]', () => {
    let chunk, slice, toInteger;

    before(async () => {
        slice = td.func('slice');
        toInteger = td.func('toInteger');
        await td.replaceEsm('../src/slice.js', {}, slice);
        await td.replaceEsm('../src/toInteger.js', {}, toInteger);
        // chunk must be imported after the replacements
        chunk = (await import('../src/chunk.js')).default;
    });

    afterEach(() => td.reset());

    it('puts the slice stub result into the page', () => {
        td.when(toInteger(5)).thenReturn(5);
        td.when(slice(['a', 'b'], 0, 5)).thenReturn(['STUB']);
        expect(chunk(['a', 'b'], 5)).to.deep.equal([['STUB']]);
    });

    it('does not call slice for an empty array', () => {
        td.when(toInteger(2)).thenReturn(2);
        expect(chunk([], 2)).to.deep.equal([]);
        td.verify(slice(), { times: 0, ignoreExtraArgs: true });
    });

    it('returns [] and does not call slice when toInteger stub returns 0', () => {
        td.when(toInteger('abc')).thenReturn(0);
        expect(chunk(['a', 'b'], 'abc')).to.deep.equal([]);
        td.verify(slice(), { times: 0, ignoreExtraArgs: true });
    });
});
