var n = e(557939),
    o = e(250594),
    c = e(503199),
    u = e(120394),
    i = e(633228);
(n(
    { target: "Array", proto: !0 },
    {
        at: function (t) {
            var r = o(this),
                e = c(r),
                n = u(t),
                i = n >= 0 ? n : e + n;
            return i < 0 || i >= e ? void 0 : r[i];
        },
    },
),
    i("at"));
