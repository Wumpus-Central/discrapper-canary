(n.r(e), n.d(e, { default: () => $ }));
var s = n(477900),
    t = n(582128),
    i = n(806163),
    r = n(834730),
    a = n(534514),
    c = n(289873),
    d = n(976860),
    o = n(200789),
    u = n(536392),
    j = n(404373),
    x = n(499466),
    h = n(503698),
    f = n.n(h),
    m = n(95362),
    p = n(315629),
    v = n(707554),
    A = n(65593),
    g = n(775602),
    N = n(101766),
    b = n(281635),
    y = n(661470),
    k = n(186209),
    E = n(164845),
    C = n(655819),
    w = n(917267),
    D = n(452334),
    G = n(698638),
    I = n(258576),
    P = n(792996),
    O = n(606128),
    Q = n(260024),
    B = n(584723);
function M() {
    let l = (0, N.A)("home"),
        e = (0, b.A)(),
        n = t.useMemo(() => (0, w.H)().slice(0, 6), []),
        { busy: i, promptBoxProps: c, importInput: d, addDroppedFiles: o, copyPrompt: u } = (0, D.A)(null),
        j = t.useCallback(
            (e) => {
                (u(e, { preventScroll: !0 }),
                    l.current?.scrollTo({ top: 0, behavior: g.Ay.useReducedMotion ? "auto" : "smooth" }));
            },
            [u, l],
        );
    return (0, s.jsx)("div", {
        className: f()(B.MY, O.T),
        children: (0, s.jsxs)("main", {
            className: B.iW,
            children: [
                i
                    ? null
                    : (0, s.jsx)(A.A, {
                          title: P.intl.string(I.default.gy7byi),
                          description: P.intl.string(I.default["dkv/WO"]),
                          icons: G.ir,
                          onDrop: o,
                      }),
                (0, s.jsx)(m.Ip, {
                    ref: l,
                    className: B.XG,
                    children: (0, s.jsxs)("div", {
                        className: B.Qs,
                        children: [
                            (0, s.jsx)(p.h, { color: "blue", className: B.D7, "aria-hidden": !0 }),
                            (0, s.jsx)("div", {
                                className: B.fi,
                                children: (0, s.jsxs)(v.F, {
                                    component: (0, s.jsxs)("div", {
                                        className: B.wx,
                                        children: [
                                            (0, s.jsx)(a.D, {
                                                variant: "nitro-md",
                                                color: "text-default",
                                                className: Q.D,
                                                children: P.intl.string(I.default.ykCgos),
                                            }),
                                            (0, s.jsx)(r.E, {
                                                variant: "body-md/normal",
                                                color: "text-strong",
                                                className: B.h_,
                                                children: P.intl.string(I.default.uCQOro),
                                            }),
                                        ],
                                    }),
                                    children: [
                                        (0, s.jsxs)("div", {
                                            className: B.DA,
                                            children: [(0, s.jsx)(E.A, { ...c, variant: "serverHome" }), d],
                                        }),
                                        null != e
                                            ? (0, s.jsx)(C.A, {
                                                  title: P.intl.string(I.default.CQoo1j),
                                                  action: (0, s.jsx)(y.D, { noteId: e.id }),
                                                  children: (0, s.jsx)(y.x, { note: e }, e.id),
                                              })
                                            : null,
                                        (0, s.jsx)(C.A, {
                                            title: P.intl.string(I.default.sJEboV),
                                            children: (0, s.jsx)(k.A, { inspirations: n, onCopyPrompt: j }),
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
var T = n(233470),
    W = n(434279),
    _ = n(260498),
    F = n(16619),
    H = n(313537),
    L = n(168543),
    X = n(425853),
    Y = n(227007),
    z = n(398773),
    J = n(751841),
    R = n(374523),
    S = n(159308);
let U = "ConjurePage";
function V() {
    return (0, s.jsx)("div", {
        className: S.l,
        children: (0, s.jsx)(r.E, {
            variant: "body-md/normal",
            color: "text-muted",
            children: P.intl.string(I.default.BGh3xB),
        }),
    });
}
function q() {
    (0, d.bG)((0, J.hU)(null));
}
function K(l) {
    let { projectId: e, workspaceGuildId: n } = l,
        { project: r, settled: x, accessRefused: h } = (0, R.A)(e);
    (0, j.wB)(e);
    let f = (null != r ? (0, W.wu)(r) : null) ?? n,
        m = (0, i.zy)().state,
        p = (0, H.fL)(r),
        v = (0, L.A)(p, U),
        A = (0, o.r)(null == p ? e : null, m?.conjureEntryPoint);
    return (t.useEffect(() => {
        (0, z.jQ)(e);
    }, [e]),
    t.useEffect(() => {
        null != p && v && (0, d.bG)({ pathname: (0, J.Oj)(p, e), state: { ...m, conjureOpenTracked: A(e) } });
    }, [p, v, e, m, A]),
    null == p || v)
        ? null != p || (null == r && (!x || h))
            ? (0, s.jsx)("div", {
                  className: S.l,
                  children:
                      null == r && h
                          ? (0, s.jsx)(a.D, {
                                variant: "heading-lg/semibold",
                                children: P.intl.string(I.default.Y2sGrh),
                            })
                          : (0, s.jsx)(c.y, {}),
              })
            : null == f
              ? (0, s.jsx)(V, {})
              : (0, s.jsx)(Y.A.Provider, {
                    value: e,
                    children: (0, s.jsx)(u.A, { project: r, projectsLoaded: x, onBack: q, guildId: f }),
                })
        : (0, s.jsx)(X.A, {});
}
function Z(l) {
    let { projectId: e } = l,
        n = (0, F.rX)(U);
    return (t.useEffect(() => {
        _.Ay.hasFetchedOwnedProjects() || (0, T.listMyProjects)();
    }, []),
    t.useEffect(() => {
        null == e && (0, z.jQ)(null);
    }, [e]),
    t.useEffect(() => z.mE, []),
    null == e)
        ? (0, s.jsx)("div", { className: S.i, children: null == n ? (0, s.jsx)(V, {}) : (0, s.jsx)(M, {}) })
        : (0, s.jsx)(K, { projectId: e, workspaceGuildId: n }, e);
}
function $(l) {
    let { projectId: e } = l;
    return (0, x.TW)(U) ? (0, s.jsx)(Z, { projectId: e }) : null;
}
