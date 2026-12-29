(s.r(l), s.d(l, { default: () => et }));
var n = s(477900),
    t = s(582128),
    i = s(806163),
    r = s(834730),
    c = s(534514),
    a = s(289873),
    d = s(976860),
    u = s(691157),
    o = s(775712),
    j = s(404373),
    x = s(499466),
    h = s(503698),
    m = s.n(h),
    f = s(855986),
    p = s(95362),
    A = s(315629),
    v = s(707554),
    g = s(65593),
    y = s(101766),
    N = s(281635),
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
    F = s(322303),
    H = s(698638),
    M = s(215380),
    _ = s(146587),
    T = s(606128),
    W = s(260024),
    L = s(584723);
function U() {
    let e = (0, y.A)("home"),
        l = (0, N.A)(),
        s = t.useMemo(() => (0, O.H)().slice(0, 10), []),
        { busy: i, promptBoxProps: a, importInput: d, addDroppedFiles: u, copyPrompt: o } = (0, Q.A)(null),
        { ref: j, columns: x } = (0, F.A)(),
        { personal: h } = (0, E.Ay)(""),
        U = (0, f.bG)([w.Ay], () => w.Ay.getOwnedProjectsFetchState()),
        X = (0, B.A)(o, e);
    return (0, n.jsx)("div", {
        className: m()(L.MY, T.TU),
        children: (0, n.jsxs)("main", {
            ref: j,
            className: L.iW,
            children: [
                i
                    ? null
                    : (0, n.jsx)(g.A, {
                          title: _.intl.string(M.default.gy7byi),
                          description: _.intl.string(M.default["dkv/WO"]),
                          icons: H.ir,
                          onDrop: u,
                      }),
                (0, n.jsx)(p.Ip, {
                    ref: e,
                    className: L.XG,
                    children: (0, n.jsxs)("div", {
                        className: L.Qs,
                        children: [
                            (0, n.jsx)(A.h, { color: "blue", className: L.D7, "aria-hidden": !0 }),
                            (0, n.jsx)("div", {
                                className: m()(L.fi, { [L.j_]: i }),
                                children: (0, n.jsxs)(v.F, {
                                    component: (0, n.jsxs)("div", {
                                        className: L.wx,
                                        children: [
                                            (0, n.jsx)(c.D, {
                                                variant: "nitro-md",
                                                color: "text-default",
                                                className: W.D,
                                                children: _.intl.string(M.default.ykCgos),
                                            }),
                                            (0, n.jsx)(r.E, {
                                                variant: "body-md/normal",
                                                color: "text-strong",
                                                className: L.h_,
                                                children: _.intl.string(M.default.uCQOro),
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
                                                      title: _.intl.string(M.default.CQoo1j),
                                                      action: (0, n.jsx)(b.D, { noteId: l.id }),
                                                      children: (0, n.jsx)(b.x, { note: l }, l.id),
                                                  }),
                                              })
                                            : null,
                                        (0, n.jsxs)("div", {
                                            className: L.Au,
                                            children: [
                                                h.length > 0
                                                    ? (0, n.jsx)(G.A, {
                                                          guildId: null,
                                                          participating: h,
                                                          columns: x,
                                                          hideOwner: !0,
                                                      })
                                                    : "success" !== U
                                                      ? (0, n.jsx)(C.A, {
                                                            failed: "error" === U,
                                                            onRetry: k.listMyProjects,
                                                        })
                                                      : null,
                                                h.length > 0 || "success" !== U
                                                    ? (0, n.jsx)("div", { className: L.yF, "aria-hidden": !0 })
                                                    : null,
                                                (0, n.jsx)(I.A, {
                                                    projectHeader: !0,
                                                    title: _.intl.string(M.default.sJEboV),
                                                    children: (0, n.jsx)(P.A, {
                                                        isHome: !0,
                                                        inspirations: s,
                                                        onCopyPrompt: X,
                                                        columns: x,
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
var X = s(434279),
    Y = s(16619),
    z = s(313537),
    J = s(168543),
    R = s(425853),
    S = s(227007),
    V = s(398773),
    q = s(751841),
    K = s(374523),
    Z = s(159308);
let $ = "ConjurePage";
function ee() {
    return (0, n.jsx)("div", {
        className: Z.l,
        children: (0, n.jsx)(r.E, {
            variant: "body-md/normal",
            color: "text-muted",
            children: _.intl.string(M.default.BGh3xB),
        }),
    });
}
function el() {
    (0, d.bG)((0, q.hU)(null));
}
function es(e) {
    let { projectId: l, workspaceGuildId: s } = e,
        { project: r, settled: x, accessRefused: h } = (0, K.A)(l);
    (0, j.wB)(l);
    let m = (null != r ? (0, X.wu)(r) : null) ?? s,
        f = (0, i.zy)().state,
        p = (0, z.fL)(r),
        A = (0, J.A)(p, $),
        v = (0, u.r)(null == p ? l : null, f?.conjureEntryPoint);
    return (t.useEffect(() => {
        (0, V.jQ)(l);
    }, [l]),
    t.useEffect(() => {
        null != p && A && (0, d.bG)({ pathname: (0, q.Oj)(p, l), state: { ...f, conjureOpenTracked: v(l) } });
    }, [p, A, l, f, v]),
    null == p || A)
        ? null != p || (null == r && (!x || h))
            ? (0, n.jsx)("div", {
                  className: Z.l,
                  children:
                      null == r && h
                          ? (0, n.jsx)(c.D, {
                                variant: "heading-lg/semibold",
                                children: _.intl.string(M.default.Y2sGrh),
                            })
                          : (0, n.jsx)(a.y, {}),
              })
            : null == m
              ? (0, n.jsx)(ee, {})
              : (0, n.jsx)(S.A.Provider, {
                    value: l,
                    children: (0, n.jsx)(o.A, { project: r, projectsLoaded: x, onBack: el, guildId: m }),
                })
        : (0, n.jsx)(R.A, {});
}
function en(e) {
    let { projectId: l } = e,
        s = (0, Y.rX)($);
    return (t.useEffect(() => {
        w.Ay.hasFetchedOwnedProjects() || (0, k.listMyProjects)();
    }, []),
    t.useEffect(() => {
        null == l && (0, V.jQ)(null);
    }, [l]),
    t.useEffect(() => V.mE, []),
    null == l)
        ? (0, n.jsx)("div", { className: Z.i, children: null == s ? (0, n.jsx)(ee, {}) : (0, n.jsx)(U, {}) })
        : (0, n.jsx)(es, { projectId: l, workspaceGuildId: s }, l);
}
function et(e) {
    let { projectId: l } = e;
    return (0, x.TW)($) ? (0, n.jsx)(en, { projectId: l }) : null;
}
