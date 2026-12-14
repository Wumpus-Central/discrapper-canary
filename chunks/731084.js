var l = e(242779),
    r = e(258576),
    i = e(146587);
let a = [r.default["AX+5lk"], r.default.VAU6A7, r.default["1emysd"], r.default.EXHX3L, r.default.ChslmX];
function u(t) {
    return (
        t === i.intl.string(r.default.xCdlEF) ||
        t === i.intl.string(r.default["igiq+L"]) ||
        t === i.intl.string(r.default.Rhx0rn) ||
        t === i.intl.string(r.default.ygxMYI)
    );
}
function f(t) {
    let {
            activity: n,
            compacting: e = !1,
            retry: l = null,
            saving: i = !1,
            restoring: u = !1,
            remixing: f = !1,
            recalling: o = !1,
            controlling: d = !1,
            publishPending: c = !1,
            publishing: s = !1,
            publishAdds: m = !1,
        } = t,
        g = null != n && "end" !== n.phase;
    return d
        ? r.default["1jqaAc"]
        : c
          ? m
              ? r.default["igiq+L"]
              : r.default.xCdlEF
          : s
            ? m
                ? r.default.ygxMYI
                : r.default.Rhx0rn
            : u
              ? r.default.M4KI5F
              : f
                ? r.default.j8tmjK
                : o
                  ? a[0]
                  : i
                    ? r.default.mKK6wB
                    : null != l
                      ? r.default.rOmyii
                      : e
                        ? r.default.xnCAaP
                        : g
                          ? r.default.izrt52
                          : r.default.L9EDub;
}
function o(t, n) {
    let e = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now();
    if (t === r.default.rOmyii) {
        let l,
            a = n?.attempt ?? 1,
            u = null != n ? ((l = Math.min(n.backoffMs, n.retryAt - e)) > 0 ? Math.ceil(l / 1e3) : 0) : 0;
        return u > 0
            ? i.intl.formatToPlainString(t, { attempt: a, seconds: u })
            : i.intl.formatToPlainString(r.default.QCyJyp, { attempt: a });
    }
    return i.intl.string(t);
}
e.d(
    n,
    {},
    {
        Db: function (t) {
            switch (t) {
                case "connecting":
                    return i.intl.string(r.default["ECl+Dx"]);
                case "closed":
                    return i.intl.string(r.default.mQZSp1);
                case "failed":
                    return i.intl.string(r.default.xzJSZ6);
            }
        },
        Dy: function (t, n) {
            return o(f(t), t.retry, n);
        },
        E4: function (t, n) {
            return u(t) !== u(n);
        },
        E8: function (t) {
            return a.some((n) => i.intl.string(n) === t);
        },
        FC: function (t) {
            return i.intl.formatToPlainString(r.default.KlMGai, { attempt: t.attempt });
        },
        Ov: function (t) {
            return i.intl.string(a[t % a.length]);
        },
        e5: o,
        kx: a,
        uc: function (t) {
            let n = (0, l.a7)(t.cost_usd);
            return {
                text: i.intl.formatToPlainString(r.default.gMuw5d, { mp: n.toLocaleString() }),
                aria: i.intl.formatToPlainString(r.default.Z4LvGa, { mp: n, turns: t.turns }),
            };
        },
        xu: f,
    },
);
