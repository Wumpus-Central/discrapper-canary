var i = n(477900),
    r = n(582128),
    s = n(503698),
    a = n.n(s),
    l = n(115560),
    o = n(116903),
    c = n(837381),
    u = n(834730),
    d = n(417454),
    E = n(7864),
    m = n(652215),
    g = n(146587),
    p = n(203120);
n.d(
    e,
    {},
    {
        A: function (t) {
            let { guild: e, roles: n, className: s } = t,
                f = r.useMemo(() => `invite-roles-${(0, l.A)()}`, []),
                I = (0, o.Ay)({ id: f, isEnabled: !0, scrollToStart: m.js$, scrollToEnd: m.js$, wrap: !0 }),
                h = r.useMemo(
                    () =>
                        null == e || null == n || 0 === n.length
                            ? []
                            : [...n].sort(E.d6).map((t) => (0, E.ZW)(e.id, t)),
                    [e, n],
                );
            if (null == e || 0 === h.length) return null;
            let P = h.length,
                N = g.intl.formatToPlainString(g.t.PCs0oo, { numRoles: P });
            return (0, i.jsx)(c.hD, {
                navigator: I,
                children: (0, i.jsx)(c.PR, {
                    children: (t) => {
                        let { ref: n, ...r } = t;
                        return (0, i.jsxs)("div", {
                            className: a()(p.zr, s),
                            children: [
                                (0, i.jsx)(u.E, {
                                    variant: "body-sm/semibold",
                                    color: "text-default",
                                    className: p.Ed,
                                    children: g.intl.string(g.t.stcSfI),
                                }),
                                (0, i.jsx)("div", {
                                    className: p.Ei,
                                    "aria-label": N,
                                    ref: n,
                                    ...r,
                                    children: h.map((t) =>
                                        (0, i.jsx)(
                                            d.b_,
                                            {
                                                className: p.Yq,
                                                role: t,
                                                canRemove: !1,
                                                onRemove: () => {},
                                                guildId: e.id,
                                                guild: e,
                                                disableBorderColor: !1,
                                            },
                                            t.id,
                                        ),
                                    ),
                                }),
                            ],
                        });
                    },
                }),
            });
        },
    },
);
