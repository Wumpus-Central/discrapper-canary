var t = n(477900),
    l = n(503698),
    a = n.n(l),
    i = n(855986),
    r = n(834730),
    c = n(659051),
    d = n(584283),
    o = n(915092),
    u = n(627363),
    m = n(823545),
    h = n(290863),
    x = n(248701),
    g = n(146587),
    j = n(326191);
function v(e) {
    let { activity: s, channel: n } = e,
        l = (0, d.em)({
            presenceActivity: s,
            channel: n,
            activityActionType: void 0,
            maxAvatars: 3,
            className: j._O,
            textLineClamp: 1,
        });
    return (0, t.jsx)("div", { className: j.yv, children: l });
}
n.d(
    s,
    {},
    {
        A: function (e) {
            let { channel: s, className: n, responsive: l = !1, firstMessage: A } = e,
                f = A?.application?.id,
                { data: N } = (0, u.YY)(f),
                y = (0, i.bG)(
                    [h.A],
                    () => {
                        let e = A?.author.id;
                        return null == e || null == f ? null : h.A.getApplicationActivity(e, f);
                    },
                    [A, f],
                ),
                p = (0, d.em)({ presenceActivity: y, channel: s, activityActionType: void 0 }),
                { primaryColor: b, secondaryColor: C } = (0, m.A)(N?.getIconURL(128));
            if (null == A || null == A.activity) return null;
            let M = (0, c.A)(y, A, N?.id),
                E = `linear-gradient(45deg, ${b}, ${C})`,
                S = null != y && M ? (y.details ?? y.name) : N?.name;
            return (0, t.jsxs)("div", {
                className: a()(n, j.Nr, { [j.no]: l }),
                style: { background: E },
                children: [
                    (0, t.jsx)(r.E, {
                        variant: "body-sm/semibold",
                        color: "text-overlay-light",
                        className: j.DD,
                        children: S,
                    }),
                    (0, t.jsx)("div", {
                        className: j.yu,
                        children: M
                            ? (0, t.jsxs)(t.Fragment, {
                                  children: [
                                      (0, t.jsx)("div", { className: a()(j.Hg, { [j.iV]: l }), children: p }),
                                      l && (0, t.jsx)(v, { activity: y, channel: s }),
                                      (0, t.jsx)(o.V, { className: j.$B, activity: y }),
                                  ],
                              })
                            : (0, t.jsx)(r.E, {
                                  variant: "body-xs/normal",
                                  color: "none",
                                  className: j.w5,
                                  children: g.intl.string(x.default["//c2Xn"]),
                              }),
                    }),
                ],
            });
        },
    },
);
