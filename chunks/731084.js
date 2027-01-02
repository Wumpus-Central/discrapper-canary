var a = e(242779),
    i = e(215380),
    l = e(146587);
let r = [i.default["AX+5lk"], i.default.VAU6A7, i.default["1emysd"], i.default.EXHX3L, i.default.ChslmX];
function u(t) {
    return (
        t === l.intl.string(i.default.xCdlEF) ||
        t === l.intl.string(i.default["igiq+L"]) ||
        t === l.intl.string(i.default.Rhx0rn) ||
        t === l.intl.string(i.default.ygxMYI)
    );
}
function c(t) {
    let {
            activity: n,
            stopping: e = !1,
            compacting: a = !1,
            retry: l = null,
            saving: u = !1,
            restoring: c = !1,
            remixing: o = !1,
            recalling: s = !1,
            controlling: f = !1,
            publishPending: d = !1,
            publishing: p = !1,
            publishAdds: g = !1,
        } = t,
        m = null != n && "end" !== n.phase;
    return e
        ? i.default.NiqQKa
        : f
          ? i.default["1jqaAc"]
          : d
            ? g
                ? i.default["igiq+L"]
                : i.default.xCdlEF
            : p
              ? g
                  ? i.default.ygxMYI
                  : i.default.Rhx0rn
              : c
                ? i.default.M4KI5F
                : o
                  ? i.default.j8tmjK
                  : s
                    ? r[0]
                    : u
                      ? i.default.mKK6wB
                      : null != l
                        ? i.default.rOmyii
                        : a
                          ? i.default.xnCAaP
                          : m
                            ? i.default.izrt52
                            : i.default.L9EDub;
}
function o(t, n) {
    let e = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now();
    if (t === i.default.rOmyii) {
        let a,
            r = n?.attempt ?? 1,
            u = null != n ? ((a = Math.min(n.backoffMs, n.retryAt - e)) > 0 ? Math.ceil(a / 1e3) : 0) : 0;
        return u > 0
            ? l.intl.formatToPlainString(t, { attempt: r, seconds: u })
            : l.intl.formatToPlainString(i.default.QCyJyp, { attempt: r });
    }
    return l.intl.string(t);
}
e.d(
    n,
    {},
    {
        Db: function (t) {
            switch (t) {
                case "connecting":
                    return l.intl.string(i.default["ECl+Dx"]);
                case "closed":
                    return l.intl.string(i.default.mQZSp1);
                case "failed":
                    return l.intl.string(i.default.xzJSZ6);
            }
        },
        Dy: function (t, n) {
            return o(c(t), t.retry, n);
        },
        E4: function (t, n) {
            return u(t) !== u(n);
        },
        E8: function (t) {
            return r.some((n) => l.intl.string(n) === t);
        },
        FC: function (t) {
            return l.intl.formatToPlainString(i.default.KlMGai, { attempt: t.attempt });
        },
        Ov: function (t) {
            return l.intl.string(r[t % r.length]);
        },
        e5: o,
        kx: r,
        uc: function (t) {
            let n = (0, a.a7)(t.cost_usd);
            return {
                text: l.intl.formatToPlainString(i.default.gMuw5d, { mp: n.toLocaleString() }),
                aria: l.intl.formatToPlainString(i.default.Z4LvGa, { mp: n, turns: t.turns }),
            };
        },
        xu: c,
    },
);
