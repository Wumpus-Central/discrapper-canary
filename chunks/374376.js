n.d(t, { i: () => o });
let r = new URL(n(609218), n.b),
    i = new URL(n(186558), n.b);
async function o() {
    let e = (await (async () =>
        WebAssembly.validate(
            new Uint8Array([
                0, 97, 115, 109, 1, 0, 0, 0, 1, 5, 1, 96, 0, 1, 123, 3, 2, 1, 0, 10, 10, 1, 8, 0, 65, 0, 253, 15, 253,
                98, 11,
            ]),
        ))())
        ? r
        : i;
    return WebAssembly.compileStreaming(fetch(e));
}
