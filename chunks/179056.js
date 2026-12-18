(s.r(l), s.d(l, { default: () => et }));
var n = s(477900),
    t = s(582128),
    i = s(806163),
    r = s(834730),
    c = s(534514),
    a = s(289873),
    d = s(976860),
    u = s(200789),
    o = s(510777),
    j = s(404373),
    x = s(499466),
    h = s(503698),
    m = s.n(h),
    f = s(855986),
    p = s(95362),
    v = s(315629),
    A = s(707554),
    N = s(65593),
    g = s(101766),
    y = s(281635),
    b = s(661470),
    E = s(860770),
    k = s(233470),
    w = s(260498),
    P = s(186209),
    C = s(644220),
    D = s(230580),
    G = s(671326),
    I = s(655819),
    O = s(443322),
    Q = s(11260),
    B = s(942393),
    M = s(322303),
    F = s(698638),
    T = s(817784),
    W = s(146587),
    _ = s(606128),
    H = s(260024),
    L = s(584723);
function U() {
    let e = (0, g.A)("home"),
        l = (0, y.A)(),
        s = t.useMemo(() => (0, O.H)().slice(0, 10), []),
        { busy: i, promptBoxProps: a, importInput: d, addDroppedFiles: u, copyPrompt: o } = (0, Q.A)(null),
        { ref: j, columns: x } = (0, M.A)(),
        { personal: h } = (0, E.A)(""),
        U = (0, f.bG)([w.Ay], () => w.Ay.getOwnedProjectsFetchState()),
        X = (0, B.A)(o, e);
    return (0, n.jsx)("div", {
        className: m()(L.MY, _.TU),
        children: (0, n.jsxs)("main", {
            ref: j,
            className: L.iW,
            children: [
                i
                    ? null
                    : (0, n.jsx)(N.A, {
                          title: W.intl.string(T.default.gy7byi),
                          description: W.intl.string(T.default["dkv/WO"]),
                          icons: F.ir,
                          onDrop: u,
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
                                                children: W.intl.string(T.default.ykCgos),
                                            }),
                                            (0, n.jsx)(r.E, {
                                                variant: "body-md/normal",
                                                color: "text-strong",
                                                className: L.h_,
                                                children: W.intl.string(T.default.uCQOro),
                                            }),
                                        ],
                                    }),
                                    children: [
                                        (0, n.jsxs)("div", {
                                            className: L.DA,
                                            children: [(0, n.jsx)(D.A, { ...a, variant: "serverHome" }), d],
                                        }),
                                        null != l
                                            ? (0, n.jsx)("div", {
                                                  className: L.sc,
                                                  children: (0, n.jsx)(I.A, {
                                                      title: W.intl.string(T.default.CQoo1j),
                                                      action: (0, n.jsx)(b.D, { noteId: l.id }),
                                                      children: (0, n.jsx)(b.x, { note: l }, l.id),
                                                  }),
                                              })
                                            : null,
                                        h.length > 0
                                            ? (0, n.jsx)(G.A, {
                                                  className: L.Nr,
                                                  guildId: null,
                                                  participating: h,
                                                  columns: x,
                                                  hideOwner: !0,
                                              })
                                            : "success" !== U
                                              ? (0, n.jsx)("div", {
                                                    className: L.Nr,
                                                    children: (0, n.jsx)(C.A, {
                                                        failed: "error" === U,
                                                        onRetry: k.listMyProjects,
                                                    }),
                                                })
                                              : null,
                                        (0, n.jsx)("div", {
                                            className: m()(L.Nr, L.Nq),
                                            children: (0, n.jsx)(I.A, {
                                                title: W.intl.string(T.default.sJEboV),
                                                children: (0, n.jsx)(P.A, {
                                                    inspirations: s,
                                                    onCopyPrompt: X,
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
var X = s(434279),
    Y = s(16619),
    q = s(313537),
    z = s(168543),
    J = s(425853),
    R = s(227007),
    S = s(398773),
    V = s(751841),
    K = s(374523),
    Z = s(159308);
let $ = "ConjurePage";
function ee() {
    return (0, n.jsx)("div", {
        className: Z.l,
        children: (0, n.jsx)(r.E, {
            variant: "body-md/normal",
            color: "text-muted",
            children: W.intl.string(T.default.BGh3xB),
        }),
    });
}
function el() {
    (0, d.bG)((0, V.hU)(null));
}
function es(e) {
    let { projectId: l, workspaceGuildId: s } = e,
        { project: r, settled: x, accessRefused: h } = (0, K.A)(l);
    (0, j.wB)(l);
    let m = (null != r ? (0, X.wu)(r) : null) ?? s,
        f = (0, i.zy)().state,
        p = (0, q.fL)(r),
        v = (0, z.A)(p, $),
        A = (0, u.r)(null == p ? l : null, f?.conjureEntryPoint);
    return (t.useEffect(() => {
        (0, S.jQ)(l);
    }, [l]),
    t.useEffect(() => {
        null != p && v && (0, d.bG)({ pathname: (0, V.Oj)(p, l), state: { ...f, conjureOpenTracked: A(l) } });
    }, [p, v, l, f, A]),
    null == p || v)
        ? null != p || (null == r && (!x || h))
            ? (0, n.jsx)("div", {
                  className: Z.l,
                  children:
                      null == r && h
                          ? (0, n.jsx)(c.D, {
                                variant: "heading-lg/semibold",
                                children: W.intl.string(T.default.Y2sGrh),
                            })
                          : (0, n.jsx)(a.y, {}),
              })
            : null == m
              ? (0, n.jsx)(ee, {})
              : (0, n.jsx)(R.A.Provider, {
                    value: l,
                    children: (0, n.jsx)(o.A, { project: r, projectsLoaded: x, onBack: el, guildId: m }),
                })
        : (0, n.jsx)(J.A, {});
}
function en(e) {
    let { projectId: l } = e,
        s = (0, Y.rX)($);
    return (t.useEffect(() => {
        w.Ay.hasFetchedOwnedProjects() || (0, k.listMyProjects)();
    }, []),
    t.useEffect(() => {
        null == l && (0, S.jQ)(null);
    }, [l]),
    t.useEffect(() => S.mE, []),
    null == l)
        ? (0, n.jsx)("div", { className: Z.i, children: null == s ? (0, n.jsx)(ee, {}) : (0, n.jsx)(U, {}) })
        : (0, n.jsx)(es, { projectId: l, workspaceGuildId: s }, l);
}
function et(e) {
    let { projectId: l } = e;
    return (0, x.TW)($) ? (0, n.jsx)(en, { projectId: l }) : null;
}
