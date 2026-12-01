(s.r(l), s.d(l, { default: () => $ }));
var n = s(477900),
    t = s(582128),
    r = s(806163),
    i = s(834730),
    c = s(289873),
    a = s(976860),
    o = s(200789),
    d = s(750595),
    u = s(404373),
    j = s(499466),
    x = s(503698),
    h = s.n(x),
    f = s(95362),
    m = s(315629),
    p = s(707554),
    v = s(534514),
    A = s(65593),
    N = s(775602),
    g = s(101766),
    b = s(281635),
    y = s(661470),
    k = s(186209),
    E = s(164845),
    C = s(655819),
    w = s(917267),
    D = s(452334),
    I = s(698638),
    P = s(258576),
    G = s(792996),
    O = s(606128),
    Q = s(260024),
    B = s(584723);
function T() {
    let e = (0, g.A)("home"),
        l = (0, b.A)(),
        s = t.useMemo(() => (0, w.H)().slice(0, 6), []),
        { busy: r, promptBoxProps: c, importInput: a, addDroppedFiles: o, copyPrompt: d } = (0, D.A)(null),
        u = t.useCallback(
            (l) => {
                (d(l, { preventScroll: !0 }),
                    e.current?.scrollTo({ top: 0, behavior: N.Ay.useReducedMotion ? "auto" : "smooth" }));
            },
            [d, e],
        );
    return (0, n.jsx)("div", {
        className: h()(B.MY, O.T),
        children: (0, n.jsxs)("main", {
            className: B.iW,
            children: [
                r
                    ? null
                    : (0, n.jsx)(A.A, {
                          title: G.intl.string(P.default.gy7byi),
                          description: G.intl.string(P.default["dkv/WO"]),
                          icons: I.ir,
                          onDrop: o,
                      }),
                (0, n.jsx)(f.Ip, {
                    ref: e,
                    className: B.XG,
                    children: (0, n.jsxs)("div", {
                        className: B.Qs,
                        children: [
                            (0, n.jsx)(m.h, { color: "blue", className: B.D7, "aria-hidden": !0 }),
                            (0, n.jsx)("div", {
                                className: B.fi,
                                children: (0, n.jsxs)(p.F, {
                                    component: (0, n.jsxs)("div", {
                                        className: B.wx,
                                        children: [
                                            (0, n.jsx)(v.D, {
                                                variant: "nitro-md",
                                                color: "text-default",
                                                className: Q.D,
                                                children: G.intl.string(P.default.ykCgos),
                                            }),
                                            (0, n.jsx)(i.E, {
                                                variant: "body-md/normal",
                                                color: "text-strong",
                                                className: B.h_,
                                                children: G.intl.string(P.default.uCQOro),
                                            }),
                                        ],
                                    }),
                                    children: [
                                        (0, n.jsxs)("div", {
                                            className: B.DA,
                                            children: [(0, n.jsx)(E.A, { ...c, variant: "serverHome" }), a],
                                        }),
                                        null != l
                                            ? (0, n.jsx)(C.A, {
                                                  title: G.intl.string(P.default.CQoo1j),
                                                  action: (0, n.jsx)(y.D, { noteId: l.id }),
                                                  children: (0, n.jsx)(y.x, { note: l }, l.id),
                                              })
                                            : null,
                                        (0, n.jsx)(C.A, {
                                            title: G.intl.string(P.default.sJEboV),
                                            children: (0, n.jsx)(k.A, { inspirations: s, onCopyPrompt: u }),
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
var M = s(233470),
    W = s(434279),
    _ = s(260498),
    F = s(16619),
    H = s(313537),
    L = s(390924),
    X = s(425853),
    z = s(227007),
    J = s(398773),
    R = s(751841),
    S = s(374523),
    U = s(159308);
let V = "ConjurePage";
function Y() {
    return (0, n.jsx)("div", {
        className: U.l,
        children: (0, n.jsx)(i.E, {
            variant: "body-md/normal",
            color: "text-muted",
            children: G.intl.string(P.default.BGh3xB),
        }),
    });
}
function q() {
    (0, a.bG)((0, R.hU)(null));
}
function K(e) {
    let { projectId: l, workspaceGuildId: s } = e,
        { project: i, settled: j } = (0, S.A)(l);
    (0, u.wB)(l);
    let x = (null != i ? (0, W.wu)(i) : null) ?? s,
        h = (0, r.zy)().state,
        f = (0, H.fL)(i),
        m = (0, L.A)(f, V),
        p = (0, o.r)(null == f ? l : null, h?.conjureEntryPoint);
    return (t.useEffect(() => {
        (0, J.jQ)(l);
    }, [l]),
    t.useEffect(() => {
        null != f && m && (0, a.bG)({ pathname: (0, R.Oj)(f, l), state: { ...h, conjureOpenTracked: p(l) } });
    }, [f, m, l, h, p]),
    null == f || m)
        ? null == f && (null != i || j)
            ? null == x
                ? (0, n.jsx)(Y, {})
                : (0, n.jsx)(z.A.Provider, {
                      value: l,
                      children: (0, n.jsx)(d.A, { project: i, projectsLoaded: j, onBack: q, guildId: x }),
                  })
            : (0, n.jsx)("div", { className: U.l, children: (0, n.jsx)(c.y, {}) })
        : (0, n.jsx)(X.A, {});
}
function Z(e) {
    let { projectId: l } = e,
        s = (0, F.rX)(V);
    return (t.useEffect(() => {
        _.Ay.hasFetchedOwnedProjects() || (0, M.listProjects)();
    }, []),
    t.useEffect(() => {
        null == l && (0, J.jQ)(null);
    }, [l]),
    t.useEffect(() => J.mE, []),
    null == l)
        ? (0, n.jsx)("div", { className: U.i, children: null == s ? (0, n.jsx)(Y, {}) : (0, n.jsx)(T, {}) })
        : (0, n.jsx)(K, { projectId: l, workspaceGuildId: s }, l);
}
function $(e) {
    let { projectId: l } = e;
    return (0, j.TW)(V) ? (0, n.jsx)(Z, { projectId: l }) : null;
}
