var l = n(73153),
    u = n(976860),
    i = n(751841);
let p = new Set(),
    c = null;
n.d(
    e,
    {},
    {
        Y4: function (t) {
            l.h.dispatch({ type: "CONJURE_RAIL_APP_UNPIN", projectId: t });
        },
        _9: function (t, e) {
            if (null == t) return () => {};
            c === t && ((c = null), e());
            let n = (n) => {
                n === t && ((c = null), e());
            };
            return (
                p.add(n),
                () => {
                    p.delete(n);
                }
            );
        },
        aJ: function (t) {
            l.h.dispatch({ type: "CONJURE_RAIL_APP_PIN", projectId: t });
        },
        gD: function (t, e) {
            if (e?.edit === !0) for (let e of ((c = t), p)) e(t);
            else c === t && (c = null);
            (0, u.pX)((0, i.Vl)(t));
        },
    },
);
