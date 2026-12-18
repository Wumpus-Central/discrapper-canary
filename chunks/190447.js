function i(t, ...e) {
    if (!(t instanceof Uint8Array || (null != t && "object" == typeof t && "Uint8Array" === t.constructor.name)))
        throw Error("Uint8Array expected");
    if (e.length > 0 && !e.includes(t.length))
        throw Error(`Uint8Array expected of length ${e}, not of length=${t.length}`);
}
s.d(
    e,
    {},
    {
        CG: function (t, e) {
            i(t);
            let s = e.outputLen;
            if (t.length < s) throw Error(`digestInto() expects output buffer of length at least ${s}`);
        },
        ee: i,
        t2: function (t, e = !0) {
            if (t.destroyed) throw Error("Hash instance has been destroyed");
            if (e && t.finished) throw Error("Hash#digest() has already been called");
        },
    },
);
