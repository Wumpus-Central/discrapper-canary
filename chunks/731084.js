var l = n(242779),
    i = n(215380),
    r = n(146587);
let a = [i.default["AX+5lk"], i.default.VAU6A7, i.default["1emysd"], i.default.EXHX3L, i.default.ChslmX];
function u(t) {
    return (
        t === r.intl.string(i.default.xCdlEF) ||
        t === r.intl.string(i.default["igiq+L"]) ||
        t === r.intl.string(i.default.Rhx0rn) ||
        t === r.intl.string(i.default.ygxMYI)
    );
}
function o(t) {
    let {
            activity: e,
            compacting: n = !1,
            retry: l = null,
            saving: r = !1,
            restoring: u = !1,
            remixing: o = !1,
            recalling: d = !1,
            controlling: c = !1,
            publishPending: s = !1,
            publishing: f = !1,
            publishAdds: p = !1,
        } = t,
        g = null != e && "end" !== e.phase;
    return c
        ? i.default["1jqaAc"]
        : s
          ? p
              ? i.default["igiq+L"]
              : i.default.xCdlEF
          : f
            ? p
                ? i.default.ygxMYI
                : i.default.Rhx0rn
            : u
              ? i.default.M4KI5F
              : o
                ? i.default.j8tmjK
                : d
                  ? a[0]
                  : r
                    ? i.default.mKK6wB
                    : null != l
                      ? i.default.rOmyii
                      : n
                        ? i.default.xnCAaP
                        : g
                          ? i.default.izrt52
                          : i.default.L9EDub;
}
function d(t, e) {
    let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now();
    if (t === i.default.rOmyii) {
        let l,
            a = e?.attempt ?? 1,
            u = null != e ? ((l = Math.min(e.backoffMs, e.retryAt - n)) > 0 ? Math.ceil(l / 1e3) : 0) : 0;
        return u > 0
            ? r.intl.formatToPlainString(t, { attempt: a, seconds: u })
            : r.intl.formatToPlainString(i.default.QCyJyp, { attempt: a });
    }
    return r.intl.string(t);
}
n.d(
    e,
    {},
    {
        Db: function (t) {
            switch (t) {
                case "connecting":
                    return r.intl.string(i.default["ECl+Dx"]);
                case "closed":
                    return r.intl.string(i.default.mQZSp1);
                case "failed":
                    return r.intl.string(i.default.xzJSZ6);
            }
        },
        Dy: function (t, e) {
            return d(o(t), t.retry, e);
        },
        E4: function (t, e) {
            return u(t) !== u(e);
        },
        E8: function (t) {
            return a.some((e) => r.intl.string(e) === t);
        },
        FC: function (t) {
            return r.intl.formatToPlainString(i.default.KlMGai, { attempt: t.attempt });
        },
        Ov: function (t) {
            return r.intl.string(a[t % a.length]);
        },
        e5: d,
        kx: a,
        uc: function (t) {
            let e = (0, l.a7)(t.cost_usd);
            return {
                text: r.intl.formatToPlainString(i.default.gMuw5d, { mp: e.toLocaleString() }),
                aria: r.intl.formatToPlainString(i.default.Z4LvGa, { mp: e, turns: t.turns }),
            };
        },
        xu: o,
    },
);
