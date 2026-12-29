(t.r(n), t.d(n, { default: () => es }));
var l = t(477900),
    r = t(582128),
    s = t(806163),
    i = t(499466),
    a = t(16619),
    c = t(751841),
    o = t(381991),
    d = t(503698),
    u = t.n(d),
    j = t(855986),
    p = t(534514),
    x = t(866665),
    h = t(408278),
    m = t(788120),
    g = t(81369),
    f = t(95362),
    b = t(683438),
    C = t(939249),
    A = t(499373),
    P = t(834730),
    v = t(95635),
    y = t(215380),
    I = t(146587);
function k(e) {
    let { importing: n, disabled: t = !1, icon: r = v.UploadIcon, onClick: s } = e,
        i = I.intl.string(y.default.tx8Azx);
    return (0, l.jsx)(x.m, {
        text: i,
        position: "bottom",
        asContainer: !0,
        ariaHidden: !0,
        children: (0, l.jsx)(h.K, {
            icon: r,
            variant: "icon-only",
            size: "sm",
            "aria-label": i,
            loading: n,
            disabled: t,
            onClick: s,
        }),
    });
}
var N = t(89310),
    w = t(602991),
    S = t(152367),
    E = t(328981);
function _() {
    return (0, l.jsxs)("div", {
        className: E.p,
        children: [
            (0, l.jsx)(S.MagicWandIcon, { size: "md", color: "var(--icon-muted)", "aria-hidden": !0 }),
            (0, l.jsx)(P.E, {
                variant: "body-sm/normal",
                color: "text-muted",
                children: I.intl.string(y.default["j3/Aai"]),
            }),
        ],
    });
}
var U = t(434279),
    z = t(260498),
    M = t(972013),
    G = t(927731);
t(321073);
var D = t(711014),
    W = t(281091),
    F = t(243065),
    K = t(860770),
    O = t(218866),
    X = t(313537),
    T = t(404778),
    Z = t(682163),
    q = t(976860),
    H = t(71393),
    J = t(287809),
    V = t(459501),
    $ = t(539606),
    L = t(814019),
    Q = t(141513),
    R = t(5127);
function B(e, n) {
    return r.useMemo(() => {
        let t = e.find((e) => e.id === n);
        return null != t ? [t] : null;
    }, [e, n]);
}
function Y(e) {
    let {
            guildId: n,
            projects: t,
            searching: s,
            selectedProjectId: i,
            renderProjectActions: a,
            onProjectContextMenu: o,
        } = e,
        d = (0, j.bG)([H.A], () => H.A.getGuild(n)),
        u = null != d,
        p = r.useCallback(
            (e) =>
                (0, q.pX)(u ? (0, c.Oj)(n, e.id) : (0, c.hU)(e.id), { state: { conjureEntryPoint: "project_list" } }),
            [u, n],
        ),
        x = r.useCallback((e) => a(e, n), [a, n]),
        h = r.useCallback((e, t) => o(e, t, n), [o, n]),
        m = B(t, i);
    function g(e) {
        return (0, l.jsx)(V.A, {
            projects: e,
            selectedProjectId: i,
            onSelect: p,
            renderProjectActions: x,
            onProjectContextMenu: h,
            wide: !0,
        });
    }
    return (0, l.jsx)(L.A, {
        groupKey: n,
        title: d?.name ?? I.intl.string(y.default["6bhivN"]),
        icon:
            null != d
                ? (0, l.jsx)(Z.Ay, { guild: d, size: Z.Ay.Sizes.MINI, active: !0, className: R.bQ, "aria-hidden": !0 })
                : void 0,
        projects: t,
        forceExpanded: s,
        peek: null != m ? g(m) : void 0,
        className: R.uW,
        children: g(t),
    });
}
function ee(e) {
    let { myProjects: n, query: t, ...s } = e,
        { projects: i, servers: a, hasProjects: c } = n,
        o = (0, j.bG)([J.default], () => J.default.getCurrentUser()?.id),
        d = r.useCallback((e) => e.owner_user_id === o, [o]),
        u = B(i, s.selectedProjectId),
        p = "" !== t.trim();
    if (0 === i.length && 0 === a.length) return (0, l.jsx)(Q.A, { hasProjects: c, searchEmptyClassName: R.WD });
    function x(e) {
        return (0, l.jsx)(V.A, { projects: e, ...s, hideOwner: d, wide: !0 });
    }
    return (0, l.jsxs)(l.Fragment, {
        children: [
            i.length > 0
                ? (0, l.jsx)(L.A, {
                      groupKey: $.y,
                      title: I.intl.string(y.default.FVmAxT),
                      projects: i,
                      forceExpanded: p,
                      peek: null != u ? x(u) : void 0,
                      className: R.uW,
                      children: x(i),
                  })
                : null,
            i.length > 0 && a.length > 0 ? (0, l.jsx)(T.c, { className: R.yF }) : null,
            a.map((e) =>
                (0, l.jsx)(
                    Y,
                    {
                        guildId: e.guildId,
                        projects: e.projects,
                        searching: p,
                        selectedProjectId: s.selectedProjectId,
                        renderProjectActions: s.renderProjectActions,
                        onProjectContextMenu: s.onProjectContextMenu,
                    },
                    e.guildId,
                ),
            ),
        ],
    });
}
var en = t(111582),
    et = t(101766);
function el(e) {
    let n,
        t,
        s,
        { selectedProjectId: i, workspaceGuildId: a, onNavigate: c } = e,
        [o, d] = r.useState(""),
        v = (0, et.A)("sidebar"),
        S =
            ((n = (0, W.U)(K._0)),
            (t = (0, K.EU)(n)),
            (s = (0, j.yK)([D.Ay], () => D.Ay.getFlattenedGuildIds())),
            r.useMemo(() => {
                let e = new Map();
                n.forEach((n, l) => {
                    e.set(n.id, t[l] ?? 0);
                });
                let l = [],
                    r = [];
                for (let e of n) (null == (0, X.fL)(e) ? l : r).push(e);
                return {
                    projects: (0, O.Z)(l, o),
                    servers: (0, F.u)((0, O.Z)(r, o), s, null, (n) => e.get(n.id) ?? 0).servers,
                    hasProjects: n.length > 0,
                };
            }, [n, t, s, o])),
        E = (0, j.bG)([z.Ay], () => "success" === z.Ay.getOwnedProjectsFetchState()) && !S.hasProjects,
        T = r.useCallback((e) => c(e.id, "project_list"), [c]),
        Z = r.useCallback(
            (e, n) => {
                let t = n ?? (0, U.wu)(e) ?? a;
                return null != t ? (0, l.jsx)(w.S, { project: e, guildId: t }) : null;
            },
            [a],
        ),
        q = r.useCallback(
            (e, n, t) => {
                let l = t ?? (0, U.wu)(n) ?? a;
                null != l && (0, w.V)(e, n, l);
            },
            [a],
        ),
        H = r.useCallback(() => {
            ((0, N.f)(), c(null));
        }, [c]),
        J = r.useCallback((e) => c(e, "create"), [c]),
        V = (0, en.A)(J),
        $ = (0, j.bG)([M.A], () => M.A.isPinned()),
        L = I.intl.string(y.default["DE7U+m"]),
        Q = null == i,
        B = I.intl.string(y.default.uk6jhJ);
    return (0, l.jsxs)("nav", {
        className: R.pz,
        "aria-label": B,
        children: [
            (0, l.jsxs)("header", {
                className: R.wx,
                children: [
                    (0, l.jsx)("div", {
                        className: R.DD,
                        children: (0, l.jsx)(p.D, {
                            variant: "body-md/semibold",
                            color: "text-strong",
                            lineClamp: 1,
                            children: B,
                        }),
                    }),
                    (0, l.jsxs)("div", {
                        className: R.$s,
                        children: [
                            $
                                ? null
                                : (0, l.jsx)(x.m, {
                                      text: L,
                                      position: "bottom",
                                      asContainer: !0,
                                      ariaHidden: !0,
                                      children: (0, l.jsx)(h.K, {
                                          icon: m.PinUprightIcon,
                                          variant: "icon-only",
                                          size: "sm",
                                          "aria-label": L,
                                          onClick: G._,
                                      }),
                                  }),
                            (0, l.jsx)(k, {
                                icon: g.FileUpIcon,
                                importing: V.importing,
                                disabled: null == a,
                                onClick: V.open,
                            }),
                            V.input,
                        ],
                    }),
                ],
            }),
            (0, l.jsxs)(f.Ip, {
                ref: v,
                className: R.XG,
                fade: !0,
                children: [
                    (0, l.jsx)("div", {
                        className: R.$P,
                        children: (0, l.jsx)(b.I, {
                            query: o,
                            onChange: d,
                            onClear: () => d(""),
                            size: "sm",
                            placeholder: I.intl.string(y.default["2y8sUh"]),
                            "aria-label": I.intl.string(y.default.u0kEN9),
                        }),
                    }),
                    (0, l.jsxs)(C.D, {
                        className: u()(R.ap, R.UO, { [R.Xw]: Q }),
                        "aria-current": Q ? "page" : void 0,
                        onClick: H,
                        children: [
                            (0, l.jsx)("span", {
                                className: R.DW,
                                children: (0, l.jsx)(A.PlusMediumIcon, { size: "md", color: "currentColor" }),
                            }),
                            (0, l.jsx)(P.E, {
                                variant: "body-md/medium",
                                color: "none",
                                children: I.intl.string(y.default["34+ZcS"]),
                            }),
                        ],
                    }),
                    (0, l.jsx)(ee, {
                        myProjects: S,
                        query: o,
                        selectedProjectId: i,
                        onSelect: T,
                        renderProjectActions: Z,
                        onProjectContextMenu: q,
                    }),
                ],
            }),
            E ? (0, l.jsx)(_, {}) : null,
        ],
    });
}
function er() {
    let e = (0, s.W5)({ path: c._g, exact: !0 }),
        n = (0, a.rX)("ConjureAppSidebar");
    return (0, l.jsx)(el, { selectedProjectId: e?.params.projectId ?? null, workspaceGuildId: n, onNavigate: o.A });
}
function es() {
    return (0, i.TW)("ConjureAppSidebar") ? (0, l.jsx)(er, {}) : null;
}
