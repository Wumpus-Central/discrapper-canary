let l = 221552 == n.j ? ["1564353503839784973", "1570573740985548912"] : null,
    u = 221552 == n.j ? 2592e5 : null,
    i = 221552 == n.j ? 12e4 : null,
    a = 221552 == n.j ? ["quality", "metExpectations", "speed"] : null;
n.d(
    e,
    {},
    {
        LJ: 6048e5,
        Wp: a,
        YR: function (t, e) {
            return Math.max(t.showAfter ?? t.createdAt + i, e + 1500);
        },
        hr: u,
        n_: l,
        tS: function (t, e) {
            return e - t.createdAt >= 6048e5;
        },
    },
);
