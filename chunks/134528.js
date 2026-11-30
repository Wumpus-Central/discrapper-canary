var e = n(557939),
    o = n(250594),
    c = n(503199),
    u = n(120394),
    a = n(633228);
(e(
    { target: "Array", proto: !0 },
    {
        at: function (t) {
            var r = o(this),
                n = c(r),
                e = u(t),
                a = e >= 0 ? e : n + e;
            return a < 0 || a >= n ? void 0 : r[a];
        },
    },
),
    a("at"));
