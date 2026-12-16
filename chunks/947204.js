var n = e(557939),
    o = e(410323),
    c = e(321727),
    u = e(120394),
    i = e(304880),
    a = e(503628),
    p = o("".charAt);
n(
    {
        target: "String",
        proto: !0,
        forced: a(function () {
            return "\uD842" !== "\uD842\uDFB7".at(-2);
        }),
    },
    {
        at: function (t) {
            var r = i(c(this)),
                e = r.length,
                n = u(t),
                o = n >= 0 ? n : e + n;
            return o < 0 || o >= e ? void 0 : p(r, o);
        },
    },
);
