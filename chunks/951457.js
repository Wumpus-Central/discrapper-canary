(l.r(t), l.d(t, { default: () => Q }));
var n = l(477900),
    s = l(582128),
    i = l(855986),
    r = l(976860),
    a = l(696451),
    c = l(71393),
    d = l(576705),
    o = l(503698),
    u = l.n(o),
    x = l(834730),
    j = l(289873),
    h = l(43990),
    m = l(95362),
    f = l(315629),
    g = l(707554),
    v = l(534514),
    A = l(404778),
    p = l(65593),
    b = l(775602),
    y = l(381991),
    N = l(281635),
    C = l(661470),
    k = l(233470);
l(591138);
var E = l(260498),
    P = l(313537),
    G = l(615890),
    S = l(186209),
    D = l(164845),
    I = l(683438),
    M = l(575662),
    R = l(218866),
    $ = l(602991),
    F = l(364639),
    U = l(655819),
    _ = l(258576),
    w = l(146587),
    J = l(443884);
function Y(e) {
    (0, y.A)(e.id, "home");
}
function q(e) {
    let { title: t, projects: l, guildId: i } = e,
        [r, a] = s.useState(""),
        c = l.length > 5,
        d = s.useMemo(() => (c ? (0, R.Z)(l, r) : l), [c, l, r]),
        {
            visibleProjects: o,
            collapsible: u,
            expanded: j,
            setExpanded: h,
        } = (function (e) {
            let [t, l] = s.useState(!1),
                n = e.length > 5;
            return { visibleProjects: n && !t ? e.slice(0, 5) : e, collapsible: n, expanded: t, setExpanded: l };
        })(d),
        m = s.useCallback((e) => (0, n.jsx)($.S, { project: e, guildId: i }), [i]),
        f = s.useCallback((e, t) => (0, $.V)(e, t, i), [i]);
    return 0 === l.length
        ? null
        : (0, n.jsx)(U.A, {
              title: t,
              count: l.length,
              children: (0, n.jsxs)("div", {
                  className: J.Nr,
                  children: [
                      c
                          ? (0, n.jsx)("div", {
                                className: J.$P,
                                children: (0, n.jsx)(I.I, {
                                    query: r,
                                    onChange: a,
                                    onClear: () => a(""),
                                    size: "sm",
                                    placeholder: w.intl.string(_.default["2y8sUh"]),
                                    "aria-label": w.intl.formatToPlainString(_.default.nDvxrU, { section: t }),
                                }),
                            })
                          : null,
                      d.length > 0
                          ? (0, n.jsx)(F.A, {
                                projects: o,
                                onSelect: Y,
                                renderProjectActions: m,
                                onProjectContextMenu: f,
                                ownerPlacement: "trailing",
                            })
                          : (0, n.jsx)(x.E, {
                                variant: "body-sm/normal",
                                color: "text-subtle",
                                className: J.kc,
                                children: w.intl.string(_.default.X37fkR),
                            }),
                      u ? (0, n.jsx)(M.$, { expanded: j, onClick: () => h((e) => !e) }) : null,
                  ],
              }),
          });
}
var z = l(917267),
    L = l(11260),
    O = l(698638),
    T = l(606128),
    W = l(584723);
function X(e) {
    let { guildId: t, failed: l } = e;
    return (0, n.jsxs)("div", {
        className: W.co,
        children: [
            (0, n.jsx)("div", {
                role: "status",
                children: l
                    ? (0, n.jsx)(x.E, {
                          variant: "body-sm/normal",
                          color: "text-muted",
                          children: w.intl.string(_.default.DJAPMO),
                      })
                    : (0, n.jsx)(j.y, {}),
            }),
            l
                ? (0, n.jsx)(h.$, {
                      variant: "secondary",
                      size: "sm",
                      text: w.intl.string(_.default["WFJ/vb"]),
                      onClick: () => (0, k.EY)(t),
                  })
                : null,
        ],
    });
}
function B(e) {
    let t,
        { guildId: l } = e,
        r = (0, i.bG)([c.A], () => c.A.getGuild(l)?.name, [l]),
        {
            participating: a,
            shared: d,
            fetchState: o,
        } = ((t = (0, G.U)(() => (0, P.cR)(l).filter((e) => E.Ay.isRailProject(e)), [l])),
        {
            participating: t,
            shared: (0, G.U)(() => (0, P.cR)(l).filter((e) => !E.Ay.isRailProject(e)), [l]),
            fetchState: (0, i.bG)([E.Ay], () => E.Ay.getGuildProjectsFetchState(l), [l]),
        }),
        j = a.length > 0 || d.length > 0,
        k = (0, N.A)(),
        I = s.useMemo(() => (0, z.H)().slice(0, 6), []),
        { canCreate: M, busy: R, promptBoxProps: $, importInput: F, addDroppedFiles: J, copyPrompt: Y } = (0, L.A)(l),
        B = s.useRef(null),
        H = s.useCallback(
            (e) => {
                (Y(e, { preventScroll: !0 }),
                    B.current?.scrollTo({ top: 0, behavior: b.Ay.useReducedMotion ? "auto" : "smooth" }));
            },
            [Y],
        );
    return (0, n.jsx)("div", {
        className: u()(W.MY, T.T),
        children: (0, n.jsxs)("main", {
            className: W.iW,
            children: [
                R || !M
                    ? null
                    : (0, n.jsx)(p.A, {
                          title: w.intl.string(_.default.gy7byi),
                          description: w.intl.string(_.default["dkv/WO"]),
                          icons: O.ir,
                          onDrop: J,
                      }),
                (0, n.jsx)(m.Ip, {
                    ref: B,
                    className: W.XG,
                    children: (0, n.jsxs)("div", {
                        className: W.Qs,
                        children: [
                            (0, n.jsx)(f.h, { color: "blue", className: W.D7, "aria-hidden": !0 }),
                            (0, n.jsx)("div", {
                                className: W.fi,
                                children: (0, n.jsxs)(g.F, {
                                    component: (0, n.jsxs)("div", {
                                        className: W.wx,
                                        children: [
                                            (0, n.jsxs)(v.D, {
                                                variant: "nitro-md",
                                                color: "text-muted",
                                                children: [
                                                    w.intl.string(_.default["t5Ls6/"]),
                                                    (0, n.jsx)(x.E, {
                                                        tag: "span",
                                                        variant: "nitro-md",
                                                        color: "text-default",
                                                        lineClamp: 2,
                                                        className: W.L5,
                                                        children: r,
                                                    }),
                                                ],
                                            }),
                                            (0, n.jsx)(x.E, {
                                                variant: "body-md/normal",
                                                color: "text-strong",
                                                className: W.h_,
                                                children: w.intl.string(_.default.pSeyOn),
                                            }),
                                        ],
                                    }),
                                    children: [
                                        M
                                            ? (0, n.jsxs)("div", {
                                                  className: W.DA,
                                                  children: [
                                                      (0, n.jsx)(D.A, { ...$, variant: "serverHome" }),
                                                      F,
                                                      (0, n.jsx)(x.E, {
                                                          variant: "footnote/normal",
                                                          color: "text-muted",
                                                          className: W.C5,
                                                          children: w.intl.string(_.default.hebdhA),
                                                      }),
                                                  ],
                                              })
                                            : (0, n.jsxs)("div", {
                                                  className: u()(W.DA, W.C5),
                                                  children: [
                                                      (0, n.jsx)(x.E, {
                                                          variant: "body-md/normal",
                                                          color: "text-default",
                                                          children: w.intl.string(_.default["+aodaP"]),
                                                      }),
                                                      (0, n.jsx)("div", {
                                                          children: (0, n.jsx)(h.$, {
                                                              variant: "primary",
                                                              text: w.intl.string(_.default.q5uYqG),
                                                              onClick: y.o,
                                                          }),
                                                      }),
                                                  ],
                                              }),
                                        null != k
                                            ? (0, n.jsx)(U.A, {
                                                  title: w.intl.string(_.default.CQoo1j),
                                                  action: (0, n.jsx)(C.D, { noteId: k.id }),
                                                  children: (0, n.jsx)(C.x, { note: k }, k.id),
                                              })
                                            : null,
                                        j
                                            ? (0, n.jsxs)(n.Fragment, {
                                                  children: [
                                                      (0, n.jsx)(
                                                          q,
                                                          {
                                                              title: w.intl.string(_.default.edgGBJ),
                                                              projects: a,
                                                              guildId: l,
                                                          },
                                                          `${l}-participating`,
                                                      ),
                                                      (0, n.jsx)(
                                                          q,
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
                                              ? (0, n.jsx)(X, { guildId: l, failed: "error" === o })
                                              : null,
                                        j || "success" !== o ? (0, n.jsx)(A.c, { className: W.yF }) : null,
                                        (0, n.jsx)(U.A, {
                                            title: w.intl.string(_.default.sJEboV),
                                            children: (0, n.jsx)(S.A, {
                                                inspirations: I,
                                                onCopyPrompt: M ? H : void 0,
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
var H = l(652215);
function Q(e) {
    let { guildId: t, projectId: l } = e,
        o = (0, i.yK)([a.Ay], () => a.Ay.getSelfMember(t)?.roles ?? [], [t]),
        u = (0, i.bG)(
            [c.A, d.A],
            () => {
                let e = c.A.getGuild(t);
                return null != e && d.A.can(H.xBc.MANAGE_GUILD, e);
            },
            [t],
        ),
        x = l ?? null;
    return (
        s.useEffect(() => {
            (0, k.EY)(t);
        }, [t, o, u]),
        s.useEffect(() => {
            (0, k.dm)(t, null);
        }, [t, x]),
        s.useEffect(() => {
            null != x && (0, r.bG)({ pathname: (0, P.z$)(x), state: { conjureEntryPoint: "deep_link" } });
        }, [x]),
        (0, n.jsx)(B, { guildId: t })
    );
}
