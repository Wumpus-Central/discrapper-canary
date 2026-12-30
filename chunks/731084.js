var l = e(242779),
    i = e(215380),
    u = e(146587);
let r = [i.default["AX+5lk"], i.default.VAU6A7, i.default["1emysd"], i.default.EXHX3L, i.default.ChslmX];
function a(t) {
    return (
        t === u.intl.string(i.default.xCdlEF) ||
        t === u.intl.string(i.default["igiq+L"]) ||
        t === u.intl.string(i.default.Rhx0rn) ||
        t === u.intl.string(i.default.ygxMYI)
    );
}
function f(t) {
    let {
            activity: n,
            compacting: e = !1,
            retry: l = null,
            saving: u = !1,
            restoring: a = !1,
            remixing: f = !1,
            recalling: d = !1,
            controlling: o = !1,
            publishPending: s = !1,
            publishing: c = !1,
            publishAdds: g = !1,
        } = t,
        m = null != n && "end" !== n.phase;
    return o
        ? i.default["1jqaAc"]
        : s
          ? g
              ? i.default["igiq+L"]
              : i.default.xCdlEF
          : c
            ? g
                ? i.default.ygxMYI
                : i.default.Rhx0rn
            : a
              ? i.default.M4KI5F
              : f
                ? i.default.j8tmjK
                : d
                  ? r[0]
                  : u
                    ? i.default.mKK6wB
                    : null != l
                      ? i.default.rOmyii
                      : e
                        ? i.default.xnCAaP
                        : m
                          ? i.default.izrt52
                          : i.default.L9EDub;
}
function d(t, n) {
    let e = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now();
    if (t === i.default.rOmyii) {
        let l,
            r = n?.attempt ?? 1,
            a = null != n ? ((l = Math.min(n.backoffMs, n.retryAt - e)) > 0 ? Math.ceil(l / 1e3) : 0) : 0;
        return a > 0
            ? u.intl.formatToPlainString(t, { attempt: r, seconds: a })
            : u.intl.formatToPlainString(i.default.QCyJyp, { attempt: r });
    }
    return u.intl.string(t);
}
e.d(
    n,
    {},
    {
        Db: function (t) {
            switch (t) {
                case "connecting":
                    return u.intl.string(i.default["ECl+Dx"]);
                case "closed":
                    return u.intl.string(i.default.mQZSp1);
                case "failed":
                    return u.intl.string(i.default.xzJSZ6);
            }
        },
        Dy: function (t, n) {
            return d(f(t), t.retry, n);
        },
        E4: function (t, n) {
            return a(t) !== a(n);
        },
        E8: function (t) {
            return r.some((n) => u.intl.string(n) === t);
        },
        FC: function (t) {
            return u.intl.formatToPlainString(i.default.KlMGai, { attempt: t.attempt });
        },
        Ov: function (t) {
            return u.intl.string(r[t % r.length]);
        },
        e5: d,
        kx: r,
        uc: function (t) {
            let n = (0, l.a7)(t.cost_usd);
            return {
                text: u.intl.formatToPlainString(i.default.gMuw5d, { mp: n.toLocaleString() }),
                aria: u.intl.formatToPlainString(i.default.Z4LvGa, { mp: n, turns: t.turns }),
            };
        },
        xu: f,
    },
);
