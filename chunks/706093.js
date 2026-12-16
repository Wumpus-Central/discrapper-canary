(l.r(s), l.d(s, { default: () => U }));
var n = l(477900),
    i = l(582128),
    t = l(855986),
    a = l(976860),
    r = l(696451),
    d = l(71393),
    c = l(576705),
    o = l(503698),
    u = l.n(o),
    m = l(95362),
    x = l(315629),
    h = l(707554),
    j = l(534514),
    A = l(834730),
    f = l(65593),
    p = l(381991),
    N = l(281635),
    v = l(661470),
    g = l(233470),
    b = l(631631),
    E = l(186209),
    y = l(565039),
    G = l(644220),
    k = l(230580),
    C = l(671326),
    D = l(655819),
    I = l(443322),
    M = l(11260),
    _ = l(942393),
    w = l(322303),
    L = l(698638),
    P = l(258576),
    Y = l(146587),
    H = l(606128),
    O = l(584723);
function Q(e) {
    let { guildId: s } = e,
        l = (0, t.bG)([d.A], () => d.A.getGuild(s)?.name, [s]),
        { participating: a, shared: r, fetchState: c } = (0, b.A)(s),
        o = a.length > 0 || r.length > 0,
        Q = (0, N.A)(),
        R = i.useMemo(() => (0, I.H)().slice(0, 10), []),
        { canCreate: S, busy: U, promptBoxProps: W, importInput: q, addDroppedFiles: z, copyPrompt: B } = (0, M.A)(s),
        F = i.useRef(null),
        { ref: J, columns: K } = (0, w.A)(),
        T = (0, _.A)(B, F);
    return (0, n.jsx)("div", {
        className: u()(O.MY, H.TU),
        children: (0, n.jsxs)("main", {
            ref: J,
            className: O.iW,
            children: [
                U || !S
                    ? null
                    : (0, n.jsx)(f.A, {
                          title: Y.intl.string(P.default.gy7byi),
                          description: Y.intl.string(P.default["dkv/WO"]),
                          icons: L.ir,
                          onDrop: z,
                      }),
                (0, n.jsx)(m.Ip, {
                    ref: F,
                    className: O.XG,
                    children: (0, n.jsxs)("div", {
                        className: O.Qs,
                        children: [
                            (0, n.jsx)(x.h, { color: "blue", className: O.D7, "aria-hidden": !0 }),
                            (0, n.jsx)("div", {
                                className: O.fi,
                                children: (0, n.jsxs)(h.F, {
                                    component: (0, n.jsxs)("div", {
                                        className: O.wx,
                                        children: [
                                            (0, n.jsxs)(j.D, {
                                                variant: "nitro-md",
                                                color: "text-muted",
                                                children: [
                                                    Y.intl.string(P.default["t5Ls6/"]),
                                                    (0, n.jsx)(A.E, {
                                                        tag: "span",
                                                        variant: "nitro-md",
                                                        color: "text-default",
                                                        lineClamp: 2,
                                                        className: O.L5,
                                                        children: l,
                                                    }),
                                                ],
                                            }),
                                            (0, n.jsx)(A.E, {
                                                variant: "body-md/normal",
                                                color: "text-strong",
                                                className: O.h_,
                                                children: Y.intl.string(P.default.pSeyOn),
                                            }),
                                        ],
                                    }),
                                    children: [
                                        S
                                            ? (0, n.jsxs)("div", {
                                                  className: O.DA,
                                                  children: [
                                                      (0, n.jsx)(k.A, { ...W, variant: "serverHome" }),
                                                      q,
                                                      (0, n.jsx)(A.E, {
                                                          variant: "footnote/normal",
                                                          color: "text-muted",
                                                          className: O.C5,
                                                          children: Y.intl.string(P.default.hebdhA),
                                                      }),
                                                  ],
                                              })
                                            : (0, n.jsx)("div", {
                                                  className: u()(O.sc, O.C5),
                                                  children: (0, n.jsx)(y.A, { onMakePersonalApp: p.o }),
                                              }),
                                        null != Q
                                            ? (0, n.jsx)("div", {
                                                  className: O.sc,
                                                  children: (0, n.jsx)(D.A, {
                                                      title: Y.intl.string(P.default.CQoo1j),
                                                      action: (0, n.jsx)(v.D, { noteId: Q.id }),
                                                      children: (0, n.jsx)(v.x, { note: Q }, Q.id),
                                                  }),
                                              })
                                            : null,
                                        o
                                            ? (0, n.jsx)(
                                                  C.A,
                                                  {
                                                      className: O.Nr,
                                                      guildId: s,
                                                      participating: a,
                                                      shared: r,
                                                      columns: K,
                                                  },
                                                  s,
                                              )
                                            : "success" !== c
                                              ? (0, n.jsx)("div", {
                                                    className: O.Nr,
                                                    children: (0, n.jsx)(G.A, {
                                                        failed: "error" === c,
                                                        onRetry: () => (0, g.EY)(s),
                                                    }),
                                                })
                                              : null,
                                        (0, n.jsx)("div", {
                                            className: u()(O.Nr, O.Nq),
                                            children: (0, n.jsx)(D.A, {
                                                title: Y.intl.string(P.default.sJEboV),
                                                children: (0, n.jsx)(E.A, {
                                                    inspirations: R,
                                                    onCopyPrompt: S ? T : void 0,
                                                    columns: K,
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
var R = l(313537),
    S = l(652215);
function U(e) {
    let { guildId: s, projectId: l } = e,
        o = (0, t.yK)([r.Ay], () => r.Ay.getSelfMember(s)?.roles ?? [], [s]),
        u = (0, t.bG)(
            [d.A, c.A],
            () => {
                let e = d.A.getGuild(s);
                return null != e && c.A.can(S.xBc.MANAGE_GUILD, e);
            },
            [s],
        ),
        m = l ?? null;
    return (
        i.useEffect(() => {
            (0, g.EY)(s);
        }, [s, o, u]),
        i.useEffect(() => {
            (0, g.dm)(s, null);
        }, [s, m]),
        i.useEffect(() => {
            null != m && (0, a.bG)({ pathname: (0, R.z$)(m), state: { conjureEntryPoint: "deep_link" } });
        }, [m]),
        (0, n.jsx)(Q, { guildId: s })
    );
}
