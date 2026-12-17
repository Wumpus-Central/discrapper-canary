(l.r(s), l.d(s, { default: () => R }));
var n = l(477900),
    t = l(582128),
    i = l(855986),
    r = l(976860),
    a = l(696451),
    d = l(71393),
    c = l(576705),
    o = l(503698),
    u = l.n(o),
    m = l(95362),
    x = l(315629),
    h = l(707554),
    j = l(534514),
    f = l(834730),
    A = l(65593),
    p = l(281635),
    N = l(661470),
    g = l(233470),
    v = l(631631),
    b = l(186209),
    E = l(644220),
    y = l(230580),
    G = l(671326),
    k = l(655819),
    C = l(443322),
    D = l(11260),
    I = l(942393),
    _ = l(322303),
    M = l(698638),
    w = l(258576),
    L = l(146587),
    Y = l(606128),
    H = l(584723);
function O(e) {
    let { guildId: s } = e,
        l = (0, i.bG)([d.A], () => d.A.getGuild(s)?.name, [s]),
        { participating: r, shared: a, fetchState: c } = (0, v.A)(s),
        o = r.length > 0 || a.length > 0,
        O = (0, p.A)(),
        P = t.useMemo(() => (0, C.H)().slice(0, 10), []),
        { canCreate: Q, busy: R, promptBoxProps: S, importInput: U, addDroppedFiles: W, copyPrompt: q } = (0, D.A)(s),
        z = t.useRef(null),
        { ref: B, columns: F } = (0, _.A)(),
        J = (0, I.A)(q, z);
    return (0, n.jsx)("div", {
        className: u()(H.MY, Y.TU),
        children: (0, n.jsxs)("main", {
            ref: B,
            className: H.iW,
            children: [
                R || !Q
                    ? null
                    : (0, n.jsx)(A.A, {
                          title: L.intl.string(w.default.gy7byi),
                          description: L.intl.string(w.default["dkv/WO"]),
                          icons: M.ir,
                          onDrop: W,
                      }),
                (0, n.jsx)(m.Ip, {
                    ref: z,
                    className: H.XG,
                    children: (0, n.jsxs)("div", {
                        className: H.Qs,
                        children: [
                            (0, n.jsx)(x.h, { color: "blue", className: H.D7, "aria-hidden": !0 }),
                            (0, n.jsx)("div", {
                                className: H.fi,
                                children: (0, n.jsxs)(h.F, {
                                    component: (0, n.jsxs)("div", {
                                        className: H.wx,
                                        children: [
                                            (0, n.jsxs)(j.D, {
                                                variant: "nitro-md",
                                                color: "text-muted",
                                                children: [
                                                    L.intl.string(w.default["t5Ls6/"]),
                                                    (0, n.jsx)(f.E, {
                                                        tag: "span",
                                                        variant: "nitro-md",
                                                        color: "text-default",
                                                        lineClamp: 2,
                                                        className: H.L5,
                                                        children: l,
                                                    }),
                                                ],
                                            }),
                                            (0, n.jsx)(f.E, {
                                                variant: "body-md/normal",
                                                color: "text-strong",
                                                className: H.h_,
                                                children: L.intl.string(w.default.pSeyOn),
                                            }),
                                        ],
                                    }),
                                    children: [
                                        Q
                                            ? (0, n.jsxs)("div", {
                                                  className: H.DA,
                                                  children: [
                                                      (0, n.jsx)(y.A, { ...S, variant: "serverHome" }),
                                                      U,
                                                      (0, n.jsx)(f.E, {
                                                          variant: "footnote/normal",
                                                          color: "text-muted",
                                                          className: H.C5,
                                                          children: L.intl.string(w.default.hebdhA),
                                                      }),
                                                  ],
                                              })
                                            : null,
                                        null != O
                                            ? (0, n.jsx)("div", {
                                                  className: H.sc,
                                                  children: (0, n.jsx)(k.A, {
                                                      title: L.intl.string(w.default.CQoo1j),
                                                      action: (0, n.jsx)(N.D, { noteId: O.id }),
                                                      children: (0, n.jsx)(N.x, { note: O }, O.id),
                                                  }),
                                              })
                                            : null,
                                        o
                                            ? (0, n.jsx)(
                                                  G.A,
                                                  {
                                                      className: H.Nr,
                                                      guildId: s,
                                                      participating: r,
                                                      shared: a,
                                                      columns: F,
                                                  },
                                                  s,
                                              )
                                            : "success" !== c
                                              ? (0, n.jsx)("div", {
                                                    className: H.Nr,
                                                    children: (0, n.jsx)(E.A, {
                                                        failed: "error" === c,
                                                        onRetry: () => (0, g.EY)(s),
                                                    }),
                                                })
                                              : null,
                                        (0, n.jsx)("div", {
                                            className: u()(H.Nr, H.Nq),
                                            children: (0, n.jsx)(k.A, {
                                                title: L.intl.string(w.default.sJEboV),
                                                children: (0, n.jsx)(b.A, {
                                                    inspirations: P,
                                                    onCopyPrompt: Q ? J : void 0,
                                                    columns: F,
                                                }),
                                            }),
                                        }),
                                    ],
                                }),
                            }),
                        ],
                    }),
                }),
            ],
        }),
    });
}
var P = l(313537),
    Q = l(652215);
function R(e) {
    let { guildId: s, projectId: l } = e,
        o = (0, i.yK)([a.Ay], () => a.Ay.getSelfMember(s)?.roles ?? [], [s]),
        u = (0, i.bG)(
            [d.A, c.A],
            () => {
                let e = d.A.getGuild(s);
                return null != e && c.A.can(Q.xBc.MANAGE_GUILD, e);
            },
            [s],
        ),
        m = l ?? null;
    return (
        t.useEffect(() => {
            (0, g.EY)(s);
        }, [s, o, u]),
        t.useEffect(() => {
            (0, g.dm)(s, null);
        }, [s, m]),
        t.useEffect(() => {
            null != m && (0, r.bG)({ pathname: (0, P.z$)(m), state: { conjureEntryPoint: "deep_link" } });
        }, [m]),
        (0, n.jsx)(O, { guildId: s })
    );
}
