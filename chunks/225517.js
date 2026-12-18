var i = s(190447);
new Uint8Array(new Uint32Array([0x11223344]).buffer)[0];
let r = Array.from({ length: 256 }, (t, e) => e.toString(16).padStart(2, "0"));
function n(t) {
    if ("string" != typeof t) throw Error(`utf8ToBytes expected string, got ${typeof t}`);
    return new Uint8Array(new TextEncoder().encode(t));
}
function h(t) {
    return ("string" == typeof t && (t = n(t)), (0, i.ee)(t), t);
}
s.d(
    e,
    {},
    {
        AI: n,
        My: function (t) {
            (0, i.ee)(t);
            let e = "";
            for (let s = 0; s < t.length; s++) e += r[t[s]];
            return e;
        },
        O8: (t) => new DataView(t.buffer, t.byteOffset, t.byteLength),
        Ow: (t, e) => (t << (32 - e)) | (t >>> e),
        Vw: class {
            clone() {
                return this._cloneInto();
            }
        },
        ZJ: h,
        ld: function (t) {
            let e = (e) => t().update(h(e)).digest(),
                s = t();
            return ((e.outputLen = s.outputLen), (e.blockLen = s.blockLen), (e.create = () => t()), e);
        },
    },
);
