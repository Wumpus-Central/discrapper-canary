var l = e(242779),
    r = e(258576),
    a = e(146587);
let i = [r.default["AX+5lk"], r.default.VAU6A7, r.default["1emysd"], r.default.EXHX3L, r.default.ChslmX];
function u(t) {
    return t === a.intl.string(r.default.xCdlEF) || t === a.intl.string(r.default.Rhx0rn);
}
function d(t) {
    let {
            activity: n,
            compacting: e = !1,
            saving: l = !1,
            restoring: a = !1,
            remixing: u = !1,
            recalling: d = !1,
            controlling: f = !1,
            publishPending: c = !1,
            publishing: s = !1,
        } = t,
        o = null != n && "end" !== n.phase;
    return f
        ? r.default["1jqaAc"]
        : c
          ? r.default.xCdlEF
          : s
            ? r.default.Rhx0rn
            : a
              ? r.default.M4KI5F
              : u
                ? r.default.j8tmjK
                : d
                  ? i[0]
                  : l
                    ? r.default.mKK6wB
                    : e
                      ? r.default.xnCAaP
                      : o
                        ? r.default.izrt52
                        : r.default.L9EDub;
}
e.d(
    n,
    {},
    {
        Db: function (t) {
            switch (t) {
                case "connecting":
                    return a.intl.string(r.default["ECl+Dx"]);
                case "closed":
                    return a.intl.string(r.default.mQZSp1);
                case "failed":
                    return a.intl.string(r.default.xzJSZ6);
            }
        },
        Dy: function (t) {
            return a.intl.string(d(t));
        },
        E4: function (t, n) {
            return u(t) !== u(n);
        },
        E8: function (t) {
            return i.some((n) => a.intl.string(n) === t);
        },
        Ov: function (t) {
            return a.intl.string(i[t % i.length]);
        },
        kx: i,
        uc: function (t) {
            let n = (0, l.a7)(t.cost_usd);
            return {
                text: a.intl.formatToPlainString(r.default.gMuw5d, { runes: n.toLocaleString() }),
                aria: a.intl.formatToPlainString(r.default.Z4LvGa, { runes: n, turns: t.turns }),
            };
        },
        xu: d,
    },
);
