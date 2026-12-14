(l.r(s), l.d(s, { default: () => Q }));
var t = l(477900),
    n = l(582128),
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
    A = l(43990),
    p = l(65593),
    v = l(775602),
    N = l(381991),
    g = l(281635),
    b = l(661470),
    y = l(233470),
    E = l(631631),
    C = l(186209),
    G = l(644220),
    k = l(230580),
    D = l(671326),
    I = l(655819),
    M = l(752289),
    _ = l(11260),
    Y = l(322303),
    q = l(698638),
    w = l(258576),
    L = l(146587),
    P = l(606128),
    R = l(584723);
function S(e) {
    let { guildId: s } = e,
        l = (0, i.bG)([d.A], () => d.A.getGuild(s)?.name, [s]),
        { participating: r, shared: a, fetchState: c } = (0, E.A)(s),
        o = r.length > 0 || a.length > 0,
        S = (0, g.A)(),
        H = n.useMemo(() => (0, M.H)().slice(0, 10), []),
        { canCreate: O, busy: Q, promptBoxProps: T, importInput: U, addDroppedFiles: W, copyPrompt: $ } = (0, _.A)(s),
        z = n.useRef(null),
        { ref: B, columns: F } = (0, Y.A)(),
        J = n.useCallback(
            (e) => {
                ($(e, { preventScroll: !0 }),
                    z.current?.scrollTo({ top: 0, behavior: v.Ay.useReducedMotion ? "auto" : "smooth" }));
            },
            [$],
        );
    return (0, t.jsx)("div", {
        className: u()(R.MY, P.TU),
        children: (0, t.jsxs)("main", {
            ref: B,
            className: R.iW,
            children: [
                Q || !O
                    ? null
                    : (0, t.jsx)(p.A, {
                          title: L.intl.string(w.default.gy7byi),
                          description: L.intl.string(w.default["dkv/WO"]),
                          icons: q.ir,
                          onDrop: W,
                      }),
                (0, t.jsx)(m.Ip, {
                    ref: z,
                    className: R.XG,
                    children: (0, t.jsxs)("div", {
                        className: R.Qs,
                        children: [
                            (0, t.jsx)(x.h, { color: "blue", className: R.D7, "aria-hidden": !0 }),
                            (0, t.jsx)("div", {
                                className: R.fi,
                                children: (0, t.jsxs)(h.F, {
                                    component: (0, t.jsxs)("div", {
                                        className: R.wx,
                                        children: [
                                            (0, t.jsxs)(j.D, {
                                                variant: "nitro-md",
                                                color: "text-muted",
                                                children: [
                                                    L.intl.string(w.default["t5Ls6/"]),
                                                    (0, t.jsx)(f.E, {
                                                        tag: "span",
                                                        variant: "nitro-md",
                                                        color: "text-default",
                                                        lineClamp: 2,
                                                        className: R.L5,
                                                        children: l,
                                                    }),
                                                ],
                                            }),
                                            (0, t.jsx)(f.E, {
                                                variant: "body-md/normal",
                                                color: "text-strong",
                                                className: R.h_,
                                                children: L.intl.string(w.default.pSeyOn),
                                            }),
                                        ],
                                    }),
                                    children: [
                                        O
                                            ? (0, t.jsxs)("div", {
                                                  className: R.DA,
                                                  children: [
                                                      (0, t.jsx)(k.A, { ...T, variant: "serverHome" }),
                                                      U,
                                                      (0, t.jsx)(f.E, {
                                                          variant: "footnote/normal",
                                                          color: "text-muted",
                                                          className: R.C5,
                                                          children: L.intl.string(w.default.hebdhA),
                                                      }),
                                                  ],
                                              })
                                            : (0, t.jsxs)("div", {
                                                  className: u()(R.DA, R.C5),
                                                  children: [
                                                      (0, t.jsx)(f.E, {
                                                          variant: "body-md/normal",
                                                          color: "text-default",
                                                          children: L.intl.string(w.default["+aodaP"]),
                                                      }),
                                                      (0, t.jsx)("div", {
                                                          children: (0, t.jsx)(A.$, {
                                                              variant: "primary",
                                                              text: L.intl.string(w.default.q5uYqG),
                                                              onClick: N.o,
                                                          }),
                                                      }),
                                                  ],
                                              }),
                                        null != S
                                            ? (0, t.jsx)("div", {
                                                  className: R.sc,
                                                  children: (0, t.jsx)(I.A, {
                                                      title: L.intl.string(w.default.CQoo1j),
                                                      action: (0, t.jsx)(b.D, { noteId: S.id }),
                                                      children: (0, t.jsx)(b.x, { note: S }, S.id),
                                                  }),
                                              })
                                            : null,
                                        o
                                            ? (0, t.jsx)(
                                                  D.A,
                                                  {
                                                      className: R.Nr,
                                                      guildId: s,
                                                      participating: r,
                                                      shared: a,
                                                      columns: F,
                                                  },
                                                  s,
                                              )
                                            : "success" !== c
                                              ? (0, t.jsx)("div", {
                                                    className: R.Nr,
                                                    children: (0, t.jsx)(G.A, {
                                                        failed: "error" === c,
                                                        onRetry: () => (0, y.EY)(s),
                                                    }),
                                                })
                                              : null,
                                        (0, t.jsx)("div", {
                                            className: u()(R.Nr, R.Nq),
                                            children: (0, t.jsx)(I.A, {
                                                title: L.intl.string(w.default.sJEboV),
                                                children: (0, t.jsx)(C.A, {
                                                    inspirations: H,
                                                    onCopyPrompt: O ? J : void 0,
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
var H = l(313537),
    O = l(652215);
function Q(e) {
    let { guildId: s, projectId: l } = e,
        o = (0, i.yK)([a.Ay], () => a.Ay.getSelfMember(s)?.roles ?? [], [s]),
        u = (0, i.bG)(
            [d.A, c.A],
            () => {
                let e = d.A.getGuild(s);
                return null != e && c.A.can(O.xBc.MANAGE_GUILD, e);
            },
            [s],
        ),
        m = l ?? null;
    return (
        n.useEffect(() => {
            (0, y.EY)(s);
        }, [s, o, u]),
        n.useEffect(() => {
            (0, y.dm)(s, null);
        }, [s, m]),
        n.useEffect(() => {
            null != m && (0, r.bG)({ pathname: (0, H.z$)(m), state: { conjureEntryPoint: "deep_link" } });
        }, [m]),
        (0, t.jsx)(S, { guildId: s })
    );
}
