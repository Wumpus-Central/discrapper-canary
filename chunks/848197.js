var f = n(115560),
    s = n(497685),
    e = n(594061),
    u = n(771177),
    E = n(355097);
n.d(
    i,
    {},
    {
        Uh: function (t, i, n) {
            e.bW.updateAsync("favoriteGifs", (f) => u.Uh(f, t, i, n), E.Sb.INFREQUENT_USER_ACTION);
        },
        YY: function (t) {
            e.bW.updateAsync("favoriteGifs", (i) => u.YY(i, t), E.Sb.FREQUENT_USER_ACTION);
        },
        gv: function (t, i) {
            let n = (0, f.A)();
            e.bW.updateAsync("favoriteGifs", (f) => u.Uo(f, n, t) && (0, s.y7)(f, i, n), E.Sb.INFREQUENT_USER_ACTION);
        },
        gx: function (t) {
            e.bW.updateAsync("favoriteGifs", (i) => u.gx(i, t), E.Sb.INFREQUENT_USER_ACTION);
        },
        j6: function (t, i) {
            e.bW.updateAsync("favoriteGifs", (n) => u.j6(n, t, i), E.Sb.INFREQUENT_USER_ACTION);
        },
        jv: function (t, i) {
            let n = (0, f.A)();
            e.bW.updateAsync(
                "favoriteGifs",
                (f) => {
                    if (!u.Uo(f, n, t)) return !1;
                    null != i && u.Uh(f, i, n, !0);
                },
                E.Sb.INFREQUENT_USER_ACTION,
            );
        },
    },
);
