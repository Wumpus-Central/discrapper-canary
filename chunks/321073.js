var n = e(557939),
    o = e(250594),
    a = e(503199),
    i = e(496538),
    f = e(732376);
n(
    {
        target: "Array",
        proto: !0,
        arity: 1,
        forced:
            e(503628)(function () {
                return 0x100000001 !== [].push.call({ length: 0x100000000 }, 1);
            }) ||
            !(function () {
                try {
                    Object.defineProperty([], "length", { writable: !1 }).push();
                } catch (r) {
                    return r instanceof TypeError;
                }
            })(),
    },
    {
        push: function (r) {
            var t = o(this),
                e = a(t),
                n = arguments.length;
            f(e + n);
            for (var p = 0; p < n; p++) ((t[e] = arguments[p]), e++);
            return (i(t, e), e);
        },
    },
);
