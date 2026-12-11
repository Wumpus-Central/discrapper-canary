var l = n(477900),
    i = n(582128),
    a = n(855986),
    r = n(404938),
    s = n(103557),
    o = n(150934),
    u = n(962378),
    d = n(778858),
    c = n(298702),
    g = n(266990),
    h = n(143133),
    m = n(504049),
    p = n(734057),
    C = n(427262),
    f = n(226698);
n(652215);
var x = n(964079),
    b = n(146587),
    k = n(290782),
    T = n(61578);
n.d(
    e,
    {},
    {
        default: function (t) {
            let { guildId: e, user: n, location: v, modReportId: j, ...y } = t,
                [A, I] = i.useState(""),
                [S, E] = i.useState(!1),
                P = (0, m.$9)(e, { location: v, targetUserId: n.id }),
                { isModReportClosed: U, isModReport: w } = (0, a.cf)([p.A], () => {
                    let t = p.A.getChannel(j);
                    return { isModReportClosed: t?.isArchivedThread(), isModReport: t?.isModeratorReportChannel() };
                }),
                K = i.useCallback(() => {
                    (d.A.kickUser(e, n.id, A, j).then(() => {
                        S && null != j && f.A.resolveFlag(j);
                    }),
                        P(m.Nj.KICK),
                        null != j && y.onClose?.());
                }, [e, n.id, A, P, j, S, y]),
                N = i.useCallback((t) => {
                    I(t);
                }, []),
                M = (0, c.iD)(e, n.bot ? (0, c.SJ)(n.id) : null),
                R = (0, l.jsx)(s.f, {
                    label: b.intl.string(b.t["+2QEPt"]),
                    maxLength: 512,
                    onChange: N,
                    value: A,
                    rows: 2,
                });
            return null != M && null == j
                ? (0, l.jsx)(g.VI, { ...y, app: M, onPlainConfirm: K })
                : null != j && w
                  ? (0, l.jsx)(r.a, {
                        ...y,
                        title: b.intl.formatToPlainString(b.t["1Ie87p"], { user: n.username }),
                        subtitle: b.intl.format(b.t["/yH0UT"], { user: `@${C.Ay.getName(n)}` }),
                        actions: [
                            { text: b.intl.string(b.t["3glT6Z"]), onClick: K, size: "sm", variant: "critical-primary" },
                        ],
                        actionBarInput: U
                            ? void 0
                            : (0, l.jsx)(o.S, {
                                  checked: S,
                                  onChange: (t) => {
                                      E(t);
                                  },
                                  label: b.intl.string((0, h.dU)(x.default["8yIKem"], k.default["1q35pq"])),
                              }),
                        children: (0, l.jsx)(s.f, {
                            label: b.intl.string(null != j ? b.t.hmKy8E : b.t["+2QEPt"]),
                            maxLength: 512,
                            onChange: N,
                            value: A,
                            rows: 2,
                        }),
                    })
                  : (0, l.jsx)(u.u, {
                        title: b.intl.formatToPlainString(b.t["1Ie87p"], { user: n.username }),
                        subtitle: b.intl.format(b.t["/yH0UT"], { user: `@${C.Ay.getName(n)}` }),
                        confirmText: b.intl.string(b.t["3glT6Z"]),
                        cancelText: b.intl.string(b.t["ETE/oC"]),
                        onConfirm: K,
                        ...y,
                        children: (0, l.jsx)("div", { className: T.Y, children: R }),
                    });
        },
    },
);
