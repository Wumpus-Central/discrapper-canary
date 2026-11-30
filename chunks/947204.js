var e = n(557939),
    o = n(410323),
    c = n(321727),
    u = n(120394),
    a = n(304880),
    i = n(503628),
    p = o("".charAt);
e(
    {
        target: "String",
        proto: !0,
        forced: i(function () {
            return "\uD842" !== "\uD842\uDFB7".at(-2);
        }),
    },
    {
        at: function (t) {
            var r = a(c(this)),
                n = r.length,
                e = u(t),
                o = e >= 0 ? e : n + e;
            return o < 0 || o >= n ? void 0 : p(r, o);
        },
    },
);
