(l.r(t), l.d(t, { default: () => V }));
var s = l(477900),
    n = l(582128),
    i = l(855986),
    r = l(976860),
    a = l(696451),
    c = l(71393),
    d = l(576705),
    o = l(503698),
    u = l.n(o),
    x = l(834730),
    j = l(289873),
    h = l(821609),
    m = l(95362),
    f = l(315629),
    g = l(707554),
    v = l(534514),
    A = l(404778),
    p = l(65593),
    y = l(775602),
    b = l(381991),
    N = l(281635),
    C = l(661470),
    k = l(233470),
    P = l(260498),
    E = l(313537),
    G = l(615890),
    S = l(186209),
    D = l(164845),
    I = l(683438),
    M = l(575662),
    R = l(996485),
    $ = l(602991),
    F = l(685105),
    U = l(655819),
    _ = l(258576),
    w = l(792996),
    J = l(443884);
function q(e) {
    (0, b.A)(e.id, "home");
}
function z(e) {
    let { title: t, projects: l, guildId: i } = e,
        [r, a] = n.useState(""),
        [c, d] = n.useState(!1),
        o = l.length > 5,
        u = n.useMemo(() => (o ? (0, R.Z)(l, r) : l), [o, l, r]),
        j = u.length > 5,
        h = j && !c ? u.slice(0, 5) : u,
        m = n.useCallback((e) => (0, s.jsx)($.S, { project: e, guildId: i }), [i]),
        f = n.useCallback((e, t) => (0, $.V)(e, t, i), [i]);
    return 0 === l.length
        ? null
        : (0, s.jsx)(U.A, {
              title: t,
              count: l.length,
              children: (0, s.jsxs)("div", {
                  className: J.Nr,
                  children: [
                      o
                          ? (0, s.jsx)("div", {
                                className: J.$P,
                                children: (0, s.jsx)(I.I, {
                                    query: r,
                                    onChange: a,
                                    onClear: () => a(""),
                                    size: "sm",
                                    placeholder: w.intl.string(_.default["2y8sUh"]),
                                    "aria-label": w.intl.formatToPlainString(_.default.nDvxrU, { section: t }),
                                }),
                            })
                          : null,
                      u.length > 0
                          ? (0, s.jsx)(F.A, {
                                projects: h,
                                onSelect: q,
                                renderProjectActions: m,
                                onProjectContextMenu: f,
                                ownerPlacement: "trailing",
                            })
                          : (0, s.jsx)(x.E, {
                                variant: "body-sm/normal",
                                color: "text-subtle",
                                className: J.kc,
                                children: w.intl.string(_.default.X37fkR),
                            }),
                      j ? (0, s.jsx)(M.$, { expanded: c, onClick: () => d((e) => !e) }) : null,
                  ],
              }),
          });
}
var L = l(917267),
    O = l(452334),
    T = l(698638),
    W = l(606128),
    X = l(584723);
function B(e) {
    let { guildId: t, failed: l } = e;
    return (0, s.jsxs)("div", {
        className: X.co,
        children: [
            (0, s.jsx)("div", {
                role: "status",
                children: l
                    ? (0, s.jsx)(x.E, {
                          variant: "body-sm/normal",
                          color: "text-muted",
                          children: w.intl.string(_.default.DJAPMO),
                      })
                    : (0, s.jsx)(j.y, {}),
            }),
            l
                ? (0, s.jsx)(h.$, {
                      variant: "secondary",
                      size: "sm",
                      text: w.intl.string(_.default["WFJ/vb"]),
                      onClick: () => (0, k.listProjects)(t),
                  })
                : null,
        ],
    });
}
function H(e) {
    let t,
        { guildId: l } = e,
        r = (0, i.bG)([c.A], () => c.A.getGuild(l)?.name, [l]),
        {
            participating: a,
            shared: d,
            fetchState: o,
        } = ((t = (0, G.U)(() => (0, E.cR)(l).filter((e) => P.Ay.isRailProject(e)), [l])),
        {
            participating: t,
            shared: (0, G.U)(() => (0, E.cR)(l).filter((e) => !P.Ay.isRailProject(e)), [l]),
            fetchState: (0, i.bG)([P.Ay], () => P.Ay.getGuildProjectsFetchState(l), [l]),
        }),
        j = a.length > 0 || d.length > 0,
        k = (0, N.A)(),
        I = n.useMemo(() => (0, L.H)().slice(0, 6), []),
        { canCreate: M, busy: R, promptBoxProps: $, importInput: F, addDroppedFiles: J, copyPrompt: q } = (0, O.A)(l),
        H = n.useRef(null),
        Q = n.useCallback(
            (e) => {
                (q(e, { preventScroll: !0 }),
                    H.current?.scrollTo({ top: 0, behavior: y.Ay.useReducedMotion ? "auto" : "smooth" }));
            },
            [q],
        );
    return (0, s.jsx)("div", {
        className: u()(X.MY, W.T),
        children: (0, s.jsxs)("main", {
            className: X.iW,
            children: [
                R || !M
                    ? null
                    : (0, s.jsx)(p.A, {
                          title: w.intl.string(_.default.gy7byi),
                          description: w.intl.string(_.default["dkv/WO"]),
                          icons: T.ir,
                          onDrop: J,
                      }),
                (0, s.jsx)(m.Ip, {
                    ref: H,
                    className: X.XG,
                    children: (0, s.jsxs)("div", {
                        className: X.Qs,
                        children: [
                            (0, s.jsx)(f.h, { color: "blue", className: X.D7, "aria-hidden": !0 }),
                            (0, s.jsx)("div", {
                                className: X.fi,
                                children: (0, s.jsxs)(g.F, {
                                    component: (0, s.jsxs)("div", {
                                        className: X.wx,
                                        children: [
                                            (0, s.jsxs)(v.D, {
                                                variant: "nitro-md",
                                                color: "text-muted",
                                                children: [
                                                    w.intl.string(_.default["t5Ls6/"]),
                                                    (0, s.jsx)(x.E, {
                                                        tag: "span",
                                                        variant: "nitro-md",
                                                        color: "text-default",
                                                        lineClamp: 2,
                                                        className: X.L5,
                                                        children: r,
                                                    }),
                                                ],
                                            }),
                                            (0, s.jsx)(x.E, {
                                                variant: "body-md/normal",
                                                color: "text-strong",
                                                className: X.h_,
                                                children: w.intl.string(_.default.pSeyOn),
                                            }),
                                        ],
                                    }),
                                    children: [
                                        M
                                            ? (0, s.jsxs)("div", {
                                                  className: X.DA,
                                                  children: [
                                                      (0, s.jsx)(D.A, { ...$, variant: "serverHome" }),
                                                      F,
                                                      (0, s.jsx)(x.E, {
                                                          variant: "footnote/normal",
                                                          color: "text-muted",
                                                          className: X.C5,
                                                          children: w.intl.string(_.default.hebdhA),
                                                      }),
                                                  ],
                                              })
                                            : (0, s.jsxs)("div", {
                                                  className: u()(X.DA, X.C5),
                                                  children: [
                                                      (0, s.jsx)(x.E, {
                                                          variant: "body-md/normal",
                                                          color: "text-default",
                                                          children: w.intl.string(_.default["+aodaP"]),
                                                      }),
                                                      (0, s.jsx)("div", {
                                                          children: (0, s.jsx)(h.$, {
                                                              variant: "primary",
                                                              text: w.intl.string(_.default.q5uYqG),
                                                              onClick: b.o,
                                                          }),
                                                      }),
                                                  ],
                                              }),
                                        null != k
                                            ? (0, s.jsx)(U.A, {
                                                  title: w.intl.string(_.default.CQoo1j),
                                                  action: (0, s.jsx)(C.D, { noteId: k.id }),
                                                  children: (0, s.jsx)(C.x, { note: k }, k.id),
                                              })
                                            : null,
                                        j
                                            ? (0, s.jsxs)(s.Fragment, {
                                                  children: [
                                                      (0, s.jsx)(
                                                          z,
                                                          {
                                                              title: w.intl.string(_.default.edgGBJ),
                                                              projects: a,
                                                              guildId: l,
                                                          },
                                                          `${l}-participating`,
                                                      ),
                                                      (0, s.jsx)(
                                                          z,
                                                          {
                                                              title: w.intl.string(_.default["0A2hXa"]),
                                                              projects: d,
                                                              guildId: l,
                                                          },
                                                          `${l}-shared`,
                                                      ),
                                                  ],
                                              })
                                            : "success" !== o
                                              ? (0, s.jsx)(B, { guildId: l, failed: "error" === o })
                                              : null,
                                        j || "success" !== o ? (0, s.jsx)(A.c, { className: X.yF }) : null,
                                        (0, s.jsx)(U.A, {
                                            title: w.intl.string(_.default.sJEboV),
                                            children: (0, s.jsx)(S.A, {
                                                inspirations: I,
                                                onCopyPrompt: M ? Q : void 0,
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
var Q = l(652215);
function V(e) {
    let { guildId: t, projectId: l } = e,
        o = (0, i.yK)([a.Ay], () => a.Ay.getSelfMember(t)?.roles ?? [], [t]),
        u = (0, i.bG)(
            [c.A, d.A],
            () => {
                let e = c.A.getGuild(t);
                return null != e && d.A.can(Q.xBc.MANAGE_GUILD, e);
            },
            [t],
        ),
        x = l ?? null;
    return (
        n.useEffect(() => {
            (0, k.listProjects)(t);
        }, [t, o, u]),
        n.useEffect(() => {
            (0, k.dm)(t, null);
        }, [t, x]),
        n.useEffect(() => {
            null != x && (0, r.bG)({ pathname: (0, E.z$)(x), state: { conjureEntryPoint: "deep_link" } });
        }, [x]),
        (0, s.jsx)(H, { guildId: t })
    );
}
