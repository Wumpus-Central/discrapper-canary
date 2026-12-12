var l = e(242779),
    i = e(258576),
    a = e(146587);
let r = [i.default["AX+5lk"], i.default.VAU6A7, i.default["1emysd"], i.default.EXHX3L, i.default.ChslmX];
function u(t) {
    return (
        t === a.intl.string(i.default.xCdlEF) ||
        t === a.intl.string(i.default["igiq+L"]) ||
        t === a.intl.string(i.default.Rhx0rn) ||
        t === a.intl.string(i.default.ygxMYI)
    );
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
            publishAdds: o = !1,
        } = t,
        g = null != n && "end" !== n.phase;
    return f
        ? i.default["1jqaAc"]
        : c
          ? o
              ? i.default["igiq+L"]
              : i.default.xCdlEF
          : s
            ? o
                ? i.default.ygxMYI
                : i.default.Rhx0rn
            : a
              ? i.default.M4KI5F
              : u
                ? i.default.j8tmjK
                : d
                  ? r[0]
                  : l
                    ? i.default.mKK6wB
                    : e
                      ? i.default.xnCAaP
                      : g
                        ? i.default.izrt52
                        : i.default.L9EDub;
}
e.d(
    n,
    {},
    {
        Db: function (t) {
            switch (t) {
                case "connecting":
                    return a.intl.string(i.default["ECl+Dx"]);
                case "closed":
                    return a.intl.string(i.default.mQZSp1);
                case "failed":
                    return a.intl.string(i.default.xzJSZ6);
            }
        },
        Dy: function (t) {
            return a.intl.string(d(t));
        },
        E4: function (t, n) {
            return u(t) !== u(n);
        },
        E8: function (t) {
            return r.some((n) => a.intl.string(n) === t);
        },
        Ov: function (t) {
            return a.intl.string(r[t % r.length]);
        },
        kx: r,
        uc: function (t) {
            let n = (0, l.a7)(t.cost_usd);
            return {
                text: a.intl.formatToPlainString(i.default.gMuw5d, { mp: n.toLocaleString() }),
                aria: a.intl.formatToPlainString(i.default.Z4LvGa, { mp: n, turns: t.turns }),
            };
        },
        xu: d,
    },
);
