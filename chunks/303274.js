(l.r(s), l.d(s, { default: () => Y }));
var t = l(477900),
    i = l(582128),
    n = l(855986),
    a = l(976860),
    r = l(696451),
    c = l(71393),
    d = l(576705),
    o = l(503698),
    u = l.n(o),
    h = l(95362),
    m = l(315629),
    x = l(707554),
    j = l(534514),
    f = l(834730),
    A = l(65593),
    p = l(281635),
    g = l(661470),
    v = l(233470),
    y = l(260498),
    N = l(313537),
    b = l(615890),
    E = l(817784),
    G = l(146587),
    k = l(186209),
    C = l(644220),
    D = l(230580),
    R = l(671326),
    I = l(655819),
    P = l(443322),
    _ = l(11260),
    H = l(942393),
    M = l(322303),
    S = l(698638),
    U = l(606128),
    w = l(584723);
function F(e) {
    let s,
        { guildId: l } = e,
        a = (0, n.bG)([c.A], () => c.A.getGuild(l)?.name, [l]),
        {
            participating: r,
            shared: d,
            fetchState: o,
        } = ((s = (0, b.U)(() => (0, N.cR)(l).filter((e) => y.Ay.isRailProject(e)), [l])),
        {
            participating: s,
            shared: (0, b.U)(() => (0, N.cR)(l).filter((e) => !y.Ay.isRailProject(e)), [l]),
            fetchState: (0, n.bG)([y.Ay], () => y.Ay.getGuildProjectsFetchState(l), [l]),
        }),
        F = r.length > 0 || d.length > 0,
        L = (0, p.A)(),
        Y = i.useMemo(() => (0, P.H)().slice(0, 10), []),
        { canCreate: O, busy: Q, promptBoxProps: W, importInput: z, addDroppedFiles: B, copyPrompt: J } = (0, _.A)(l),
        K = i.useRef(null),
        { ref: T, columns: V } = (0, M.A)(),
        X = (0, H.A)(J, K);
    return (0, t.jsx)("div", {
        className: u()(w.MY, U.TU),
        children: (0, t.jsxs)("main", {
            ref: T,
            className: w.iW,
            children: [
                Q || !O
                    ? null
                    : (0, t.jsx)(A.A, {
                          title: G.intl.string(E.default.gy7byi),
                          description: G.intl.string(E.default["dkv/WO"]),
                          icons: S.ir,
                          onDrop: B,
                      }),
                (0, t.jsx)(h.Ip, {
                    ref: K,
                    className: w.XG,
                    children: (0, t.jsxs)("div", {
                        className: w.Qs,
                        children: [
                            (0, t.jsx)(m.h, { color: "blue", className: w.D7, "aria-hidden": !0 }),
                            (0, t.jsx)("div", {
                                className: w.fi,
                                children: (0, t.jsxs)(x.F, {
                                    component: (0, t.jsxs)("div", {
                                        className: w.wx,
                                        children: [
                                            (0, t.jsxs)(j.D, {
                                                variant: "nitro-md",
                                                color: "text-muted",
                                                children: [
                                                    G.intl.string(E.default["t5Ls6/"]),
                                                    (0, t.jsx)(f.E, {
                                                        tag: "span",
                                                        variant: "nitro-md",
                                                        color: "text-default",
                                                        lineClamp: 2,
                                                        className: w.L5,
                                                        children: a,
                                                    }),
                                                ],
                                            }),
                                            (0, t.jsx)(f.E, {
                                                variant: "body-md/normal",
                                                color: "text-strong",
                                                className: w.h_,
                                                children: G.intl.string(E.default.pSeyOn),
                                            }),
                                        ],
                                    }),
                                    children: [
                                        O
                                            ? (0, t.jsxs)("div", {
                                                  className: w.DA,
                                                  children: [
                                                      (0, t.jsx)(D.A, { ...W, variant: "serverHome" }),
                                                      z,
                                                      (0, t.jsx)(f.E, {
                                                          variant: "footnote/normal",
                                                          color: "text-muted",
                                                          className: w.C5,
                                                          children: G.intl.string(E.default.hebdhA),
                                                      }),
                                                  ],
                                              })
                                            : null,
                                        null != L
                                            ? (0, t.jsx)("div", {
                                                  className: w.sc,
                                                  children: (0, t.jsx)(I.A, {
                                                      title: G.intl.string(E.default.CQoo1j),
                                                      action: (0, t.jsx)(g.D, { noteId: L.id }),
                                                      children: (0, t.jsx)(g.x, { note: L }, L.id),
                                                  }),
                                              })
                                            : null,
                                        (0, t.jsxs)("div", {
                                            className: w.Au,
                                            children: [
                                                F
                                                    ? (0, t.jsx)(
                                                          R.A,
                                                          { guildId: l, participating: r, shared: d, columns: V },
                                                          l,
                                                      )
                                                    : "success" !== o
                                                      ? (0, t.jsx)(C.A, {
                                                            failed: "error" === o,
                                                            onRetry: () => (0, v.EY)(l),
                                                        })
                                                      : null,
                                                F || "success" !== o
                                                    ? (0, t.jsx)("div", { className: w.yF, "aria-hidden": !0 })
                                                    : null,
                                                (0, t.jsx)(I.A, {
                                                    projectHeader: !0,
                                                    title: G.intl.string(E.default.sJEboV),
                                                    children: (0, t.jsx)(k.A, {
                                                        isHome: !0,
                                                        inspirations: Y,
                                                        onCopyPrompt: O ? X : void 0,
                                                        columns: V,
                                                    }),
                                                }),
                                            ],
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
var L = l(652215);
function Y(e) {
    let { guildId: s, projectId: l } = e,
        o = (0, n.yK)([r.Ay], () => r.Ay.getSelfMember(s)?.roles ?? [], [s]),
        u = (0, n.bG)(
            [c.A, d.A],
            () => {
                let e = c.A.getGuild(s);
                return null != e && d.A.can(L.xBc.MANAGE_GUILD, e);
            },
            [s],
        ),
        h = l ?? null;
    return (
        i.useEffect(() => {
            (0, v.EY)(s);
        }, [s, o, u]),
        i.useEffect(() => {
            (0, v.dm)(s, null);
        }, [s, h]),
        i.useEffect(() => {
            null != h && (0, a.bG)({ pathname: (0, N.z$)(h), state: { conjureEntryPoint: "deep_link" } });
        }, [h]),
        (0, t.jsx)(F, { guildId: s })
    );
}
