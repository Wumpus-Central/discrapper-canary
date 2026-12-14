let e = 221552 == l.j ? ["1564353503839784973", "1570573740985548912"] : null,
    u = 221552 == l.j ? 2592e5 : null,
    i = 221552 == l.j ? 12e4 : null,
    a = 221552 == l.j ? ["quality", "metExpectations", "speed"] : null;
l.d(
    n,
    {},
    {
        LJ: 6048e5,
        Wp: a,
        YR: function (t, n) {
            return Math.max(t.showAfter ?? t.createdAt + i, n + 1500);
        },
        hr: u,
        n_: e,
        tS: function (t, n) {
            return n - t.createdAt >= 6048e5;
        },
    },
);
