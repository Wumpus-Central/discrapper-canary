var e = l(73153),
    i = l(976860),
    u = l(751841);
let a = new Set(),
    r = null;
l.d(
    n,
    {},
    {
        Y4: function (t) {
            e.h.dispatch({ type: "CONJURE_RAIL_APP_UNPIN", projectId: t });
        },
        _9: function (t, n) {
            if (null == t) return () => {};
            r === t && ((r = null), n());
            let l = (l) => {
                l === t && ((r = null), n());
            };
            return (
                a.add(l),
                () => {
                    a.delete(l);
                }
            );
        },
        aJ: function (t) {
            e.h.dispatch({ type: "CONJURE_RAIL_APP_PIN", projectId: t });
        },
        gD: function (t, n) {
            if (n?.edit === !0) for (let n of ((r = t), a)) n(t);
            else r === t && (r = null);
            (0, i.pX)((0, u.Vl)(t));
        },
    },
);
