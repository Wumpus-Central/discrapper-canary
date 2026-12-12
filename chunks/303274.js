(s.r(l), s.d(l, { default: () => O }));
var t = s(477900),
    i = s(582128),
    n = s(855986),
    r = s(976860),
    a = s(696451),
    c = s(71393),
    d = s(576705),
    o = s(503698),
    u = s.n(o),
    h = s(95362),
    m = s(315629),
    x = s(707554),
    j = s(534514),
    f = s(834730),
    A = s(43990),
    p = s(65593),
    v = s(775602),
    g = s(381991),
    N = s(281635),
    y = s(661470),
    b = s(233470),
    E = s(260498),
    G = s(313537),
    C = s(615890),
    k = s(186209),
    D = s(644220),
    R = s(164845),
    P = s(671326),
    I = s(655819),
    M = s(752289),
    S = s(11260),
    _ = s(322303),
    Y = s(698638),
    q = s(258576),
    w = s(146587),
    L = s(606128),
    U = s(584723);
function F(e) {
    let l,
        { guildId: s } = e,
        r = (0, n.bG)([c.A], () => c.A.getGuild(s)?.name, [s]),
        {
            participating: a,
            shared: d,
            fetchState: o,
        } = ((l = (0, C.U)(() => (0, G.cR)(s).filter((e) => E.Ay.isRailProject(e)), [s])),
        {
            participating: l,
            shared: (0, C.U)(() => (0, G.cR)(s).filter((e) => !E.Ay.isRailProject(e)), [s]),
            fetchState: (0, n.bG)([E.Ay], () => E.Ay.getGuildProjectsFetchState(s), [s]),
        }),
        F = a.length > 0 || d.length > 0,
        H = (0, N.A)(),
        O = i.useMemo(() => (0, M.H)().slice(0, 10), []),
        { canCreate: Q, busy: T, promptBoxProps: W, importInput: $, addDroppedFiles: z, copyPrompt: B } = (0, S.A)(s),
        J = i.useRef(null),
        { ref: K, columns: V } = (0, _.A)(),
        X = i.useCallback(
            (e) => {
                (B(e, { preventScroll: !0 }),
                    J.current?.scrollTo({ top: 0, behavior: v.Ay.useReducedMotion ? "auto" : "smooth" }));
            },
            [B],
        );
    return (0, t.jsx)("div", {
        className: u()(U.MY, L.T),
        children: (0, t.jsxs)("main", {
            ref: K,
            className: U.iW,
            children: [
                T || !Q
                    ? null
                    : (0, t.jsx)(p.A, {
                          title: w.intl.string(q.default.gy7byi),
                          description: w.intl.string(q.default["dkv/WO"]),
                          icons: Y.ir,
                          onDrop: z,
                      }),
                (0, t.jsx)(h.Ip, {
                    ref: J,
                    className: U.XG,
                    children: (0, t.jsxs)("div", {
                        className: U.Qs,
                        children: [
                            (0, t.jsx)(m.h, { color: "blue", className: U.D7, "aria-hidden": !0 }),
                            (0, t.jsx)("div", {
                                className: U.fi,
                                children: (0, t.jsxs)(x.F, {
                                    component: (0, t.jsxs)("div", {
                                        className: U.wx,
                                        children: [
                                            (0, t.jsxs)(j.D, {
                                                variant: "nitro-md",
                                                color: "text-muted",
                                                children: [
                                                    w.intl.string(q.default["t5Ls6/"]),
                                                    (0, t.jsx)(f.E, {
                                                        tag: "span",
                                                        variant: "nitro-md",
                                                        color: "text-default",
                                                        lineClamp: 2,
                                                        className: U.L5,
                                                        children: r,
                                                    }),
                                                ],
                                            }),
                                            (0, t.jsx)(f.E, {
                                                variant: "body-md/normal",
                                                color: "text-strong",
                                                className: U.h_,
                                                children: w.intl.string(q.default.pSeyOn),
                                            }),
                                        ],
                                    }),
                                    children: [
                                        Q
                                            ? (0, t.jsxs)("div", {
                                                  className: U.DA,
                                                  children: [
                                                      (0, t.jsx)(R.A, { ...W, variant: "serverHome" }),
                                                      $,
                                                      (0, t.jsx)(f.E, {
                                                          variant: "footnote/normal",
                                                          color: "text-muted",
                                                          className: U.C5,
                                                          children: w.intl.string(q.default.hebdhA),
                                                      }),
                                                  ],
                                              })
                                            : (0, t.jsxs)("div", {
                                                  className: u()(U.DA, U.C5),
                                                  children: [
                                                      (0, t.jsx)(f.E, {
                                                          variant: "body-md/normal",
                                                          color: "text-default",
                                                          children: w.intl.string(q.default["+aodaP"]),
                                                      }),
                                                      (0, t.jsx)("div", {
                                                          children: (0, t.jsx)(A.$, {
                                                              variant: "primary",
                                                              text: w.intl.string(q.default.q5uYqG),
                                                              onClick: g.o,
                                                          }),
                                                      }),
                                                  ],
                                              }),
                                        null != H
                                            ? (0, t.jsx)("div", {
                                                  className: U.sc,
                                                  children: (0, t.jsx)(I.A, {
                                                      title: w.intl.string(q.default.CQoo1j),
                                                      action: (0, t.jsx)(y.D, { noteId: H.id }),
                                                      children: (0, t.jsx)(y.x, { note: H }, H.id),
                                                  }),
                                              })
                                            : null,
                                        F
                                            ? (0, t.jsx)(
                                                  P.A,
                                                  {
                                                      className: U.Nr,
                                                      guildId: s,
                                                      participating: a,
                                                      shared: d,
                                                      columns: V,
                                                  },
                                                  s,
                                              )
                                            : "success" !== o
                                              ? (0, t.jsx)("div", {
                                                    className: U.Nr,
                                                    children: (0, t.jsx)(D.A, {
                                                        failed: "error" === o,
                                                        onRetry: () => (0, b.EY)(s),
                                                    }),
                                                })
                                              : null,
                                        (0, t.jsx)("div", {
                                            className: u()(U.Nr, U.Nq),
                                            children: (0, t.jsx)(I.A, {
                                                title: w.intl.string(q.default.sJEboV),
                                                children: (0, t.jsx)(k.A, {
                                                    inspirations: O,
                                                    onCopyPrompt: Q ? X : void 0,
                                                    columns: V,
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
var H = s(652215);
function O(e) {
    let { guildId: l, projectId: s } = e,
        o = (0, n.yK)([a.Ay], () => a.Ay.getSelfMember(l)?.roles ?? [], [l]),
        u = (0, n.bG)(
            [c.A, d.A],
            () => {
                let e = c.A.getGuild(l);
                return null != e && d.A.can(H.xBc.MANAGE_GUILD, e);
            },
            [l],
        ),
        h = s ?? null;
    return (
        i.useEffect(() => {
            (0, b.EY)(l);
        }, [l, o, u]),
        i.useEffect(() => {
            (0, b.dm)(l, null);
        }, [l, h]),
        i.useEffect(() => {
            null != h && (0, r.bG)({ pathname: (0, G.z$)(h), state: { conjureEntryPoint: "deep_link" } });
        }, [h]),
        (0, t.jsx)(F, { guildId: l })
    );
}
