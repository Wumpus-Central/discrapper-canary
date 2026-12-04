var i = n(391973),
    r = n(934058),
    l = n(83880),
    s = n(531685),
    a = n(5463),
    o = n(365971),
    d = n(897720),
    u = n(667419),
    c = n(545807),
    h = n(856988),
    m = n(644434),
    g = n(652215);
function p(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : l.A;
    for (let n of t.getWidgetsByTypeAndLayout(g.uss.CONJURE, m.GJ))
        if ((0, d.Du)(n) && n.meta.applicationId === e) return n;
}
function f(e, t) {
    let n = p(e);
    if (null != n) {
        ((0, i.sx)([n.id], t), t || (0, i.uD)(n.id));
        return;
    }
    if (!t) return;
    let l = r.A.getProject(e);
    null != l && x(l, !0);
}
function x(e, t, n) {
    let r = l.A.getWidgetDefaultSettings(g.uss.CONJURE);
    if (null == r) return;
    (0, u.j$)();
    let d = s.A.windowSize((0, o.Q2)((0, c.b)())),
        { create: p } = (0, h.c3)({
            layoutId: m.GJ,
            listed: [e],
            existing: [],
            layoutSize: d,
            defaultSettings: r,
            removable: { owned: !1, server: !1 },
        });
    (0, i.uF)(
        p.map((e) => {
            var i, r;
            let { width: s, height: o } = e.size,
                u =
                    null != n &&
                    "number" == typeof s &&
                    "number" == typeof o &&
                    n.top >= 0 &&
                    n.left >= 0 &&
                    n.top + o <= d.height &&
                    n.left + s <= d.width &&
                    ((i = n.top),
                    (r = n.left),
                    !l.A.getWidgetsForLayout(m.GJ).some((e) => {
                        if (e.hidden || "number" != typeof e.size.width || "number" != typeof e.size.height) return !1;
                        let t = (0, a.NR)(e.anchor, e.size, d),
                            n = d.width - t.right,
                            l = d.height - t.bottom;
                        return r < n && t.left < r + s && i < l && t.top < i + o;
                    }))
                        ? (0, a.NO)(n, d)
                        : e.anchor;
            return { ...e, anchor: u, hidden: t };
        }),
    );
}
n.d(
    t,
    {},
    {
        $5: function (e) {
            let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : l.A;
            return p(e, t)?.hidden === !0;
        },
        $x: function (e, t) {
            let n = e.application_id;
            null != p(n) ? f(n, !1) : x(e, !1, t);
        },
        ht: f,
    },
);
