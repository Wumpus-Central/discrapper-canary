e.d(
    n,
    {},
    {
        LJ: 6048e5,
        Wp: ["quality", "metExpectations", "speed"],
        YR: function (t, n) {
            return Math.max(t.showAfter ?? t.createdAt + 12e4, n + 1500);
        },
        hr: 2592e5,
        tS: function (t, n) {
            return n - t.createdAt >= 6048e5;
        },
    },
);
