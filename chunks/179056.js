(s.r(l), s.d(l, { default: () => et }));
var n = s(477900),
    t = s(582128),
    r = s(806163),
    i = s(834730),
    c = s(534514),
    a = s(289873),
    d = s(976860),
    o = s(200789),
    u = s(822986),
    j = s(404373),
    x = s(499466),
    h = s(503698),
    m = s.n(h),
    f = s(855986),
    p = s(95362),
    v = s(315629),
    A = s(707554),
    N = s(65593),
    g = s(775602),
    y = s(101766),
    b = s(281635),
    k = s(661470),
    E = s(860770),
    w = s(233470),
    C = s(260498),
    P = s(186209),
    D = s(644220),
    G = s(230580),
    I = s(671326),
    O = s(655819),
    M = s(752289),
    Q = s(11260),
    B = s(322303),
    T = s(698638),
    F = s(258576),
    W = s(146587),
    _ = s(606128),
    H = s(260024),
    L = s(584723);
function R() {
    let e = (0, y.A)("home"),
        l = (0, b.A)(),
        s = t.useMemo(() => (0, M.H)().slice(0, 10), []),
        { busy: r, promptBoxProps: a, importInput: d, addDroppedFiles: o, copyPrompt: u } = (0, Q.A)(null),
        { ref: j, columns: x } = (0, B.A)(),
        { personal: h } = (0, E.A)(""),
        R = (0, f.bG)([C.Ay], () => C.Ay.getOwnedProjectsFetchState()),
        S = t.useCallback(
            (l) => {
                (u(l, { preventScroll: !0 }),
                    e.current?.scrollTo({ top: 0, behavior: g.Ay.useReducedMotion ? "auto" : "smooth" }));
            },
            [u, e],
        );
    return (0, n.jsx)("div", {
        className: m()(L.MY, _.TU),
        children: (0, n.jsxs)("main", {
            ref: j,
            className: L.iW,
            children: [
                r
                    ? null
                    : (0, n.jsx)(N.A, {
                          title: W.intl.string(F.default.gy7byi),
                          description: W.intl.string(F.default["dkv/WO"]),
                          icons: T.ir,
                          onDrop: o,
                      }),
                (0, n.jsx)(p.Ip, {
                    ref: e,
                    className: L.XG,
                    children: (0, n.jsxs)("div", {
                        className: L.Qs,
                        children: [
                            (0, n.jsx)(v.h, { color: "blue", className: L.D7, "aria-hidden": !0 }),
                            (0, n.jsx)("div", {
                                className: L.fi,
                                children: (0, n.jsxs)(A.F, {
                                    component: (0, n.jsxs)("div", {
                                        className: L.wx,
                                        children: [
                                            (0, n.jsx)(c.D, {
                                                variant: "nitro-md",
                                                color: "text-default",
                                                className: H.D,
                                                children: W.intl.string(F.default.ykCgos),
                                            }),
                                            (0, n.jsx)(i.E, {
                                                variant: "body-md/normal",
                                                color: "text-strong",
                                                className: L.h_,
                                                children: W.intl.string(F.default.uCQOro),
                                            }),
                                        ],
                                    }),
                                    children: [
                                        (0, n.jsxs)("div", {
                                            className: L.DA,
                                            children: [(0, n.jsx)(G.A, { ...a, variant: "serverHome" }), d],
                                        }),
                                        null != l
                                            ? (0, n.jsx)("div", {
                                                  className: L.sc,
                                                  children: (0, n.jsx)(O.A, {
                                                      title: W.intl.string(F.default.CQoo1j),
                                                      action: (0, n.jsx)(k.D, { noteId: l.id }),
                                                      children: (0, n.jsx)(k.x, { note: l }, l.id),
                                                  }),
                                              })
                                            : null,
                                        h.length > 0
                                            ? (0, n.jsx)(I.A, {
                                                  className: L.Nr,
                                                  guildId: null,
                                                  participating: h,
                                                  columns: x,
                                                  hideOwner: !0,
                                              })
                                            : "success" !== R
                                              ? (0, n.jsx)("div", {
                                                    className: L.Nr,
                                                    children: (0, n.jsx)(D.A, {
                                                        failed: "error" === R,
                                                        onRetry: w.listMyProjects,
                                                    }),
                                                })
                                              : null,
                                        (0, n.jsx)("div", {
                                            className: m()(L.Nr, L.Nq),
                                            children: (0, n.jsx)(O.A, {
                                                title: W.intl.string(F.default.sJEboV),
                                                children: (0, n.jsx)(P.A, {
                                                    inspirations: s,
                                                    onCopyPrompt: S,
                                                    columns: x,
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
var S = s(434279),
    U = s(16619),
    X = s(313537),
    Y = s(168543),
    q = s(425853),
    z = s(227007),
    J = s(398773),
    V = s(751841),
    K = s(374523),
    Z = s(159308);
let $ = "ConjurePage";
function ee() {
    return (0, n.jsx)("div", {
        className: Z.l,
        children: (0, n.jsx)(i.E, {
            variant: "body-md/normal",
            color: "text-muted",
            children: W.intl.string(F.default.BGh3xB),
        }),
    });
}
function el() {
    (0, d.bG)((0, V.hU)(null));
}
function es(e) {
    let { projectId: l, workspaceGuildId: s } = e,
        { project: i, settled: x, accessRefused: h } = (0, K.A)(l);
    (0, j.wB)(l);
    let m = (null != i ? (0, S.wu)(i) : null) ?? s,
        f = (0, r.zy)().state,
        p = (0, X.fL)(i),
        v = (0, Y.A)(p, $),
        A = (0, o.r)(null == p ? l : null, f?.conjureEntryPoint);
    return (t.useEffect(() => {
        (0, J.jQ)(l);
    }, [l]),
    t.useEffect(() => {
        null != p && v && (0, d.bG)({ pathname: (0, V.Oj)(p, l), state: { ...f, conjureOpenTracked: A(l) } });
    }, [p, v, l, f, A]),
    null == p || v)
        ? null != p || (null == i && (!x || h))
            ? (0, n.jsx)("div", {
                  className: Z.l,
                  children:
                      null == i && h
                          ? (0, n.jsx)(c.D, {
                                variant: "heading-lg/semibold",
                                children: W.intl.string(F.default.Y2sGrh),
                            })
                          : (0, n.jsx)(a.y, {}),
              })
            : null == m
              ? (0, n.jsx)(ee, {})
              : (0, n.jsx)(z.A.Provider, {
                    value: l,
                    children: (0, n.jsx)(u.A, { project: i, projectsLoaded: x, onBack: el, guildId: m }),
                })
        : (0, n.jsx)(q.A, {});
}
function en(e) {
    let { projectId: l } = e,
        s = (0, U.rX)($);
    return (t.useEffect(() => {
        C.Ay.hasFetchedOwnedProjects() || (0, w.listMyProjects)();
    }, []),
    t.useEffect(() => {
        null == l && (0, J.jQ)(null);
    }, [l]),
    t.useEffect(() => J.mE, []),
    null == l)
        ? (0, n.jsx)("div", { className: Z.i, children: null == s ? (0, n.jsx)(ee, {}) : (0, n.jsx)(R, {}) })
        : (0, n.jsx)(es, { projectId: l, workspaceGuildId: s }, l);
}
function et(e) {
    let { projectId: l } = e;
    return (0, x.TW)($) ? (0, n.jsx)(en, { projectId: l }) : null;
}
