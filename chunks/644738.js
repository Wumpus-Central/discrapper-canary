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
function N(e) {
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
var k = t(89310),
    w = t(602991),
    S = t(152367),
    E = t(328981);
function z() {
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
var M = t(434279),
    U = t(260498),
    _ = t(972013),
    D = t(927731);
t(321073);
var G = t(711014),
    W = t(281091),
    F = t(243065),
    K = t(860770),
    O = t(218866),
    V = t(313537),
    T = t(950305),
    X = t(404778),
    Z = t(682163),
    q = t(71393),
    H = t(459501),
    J = t(539606),
    Q = t(814019),
    $ = t(141513),
    L = t(971197),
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
            onProjectContextMenu: c,
        } = e,
        o = (0, j.bG)([q.A], () => q.A.getGuild(n)),
        d = r.useCallback((e) => (0, L.D)(e, n), [n]),
        u = r.useCallback((e) => a(e, n), [a, n]),
        p = r.useCallback((e, t) => c(e, t, n), [c, n]),
        x = (0, L.V)(),
        h = B(t, i);
    function m(e) {
        return (0, l.jsx)(H.A, {
            projects: e,
            selectedProjectId: i,
            onSelect: d,
            renderProjectActions: u,
            onProjectContextMenu: p,
            hideOwner: x,
            wide: !0,
        });
    }
    return (0, l.jsx)(Q.A, {
        groupKey: n,
        title: o?.name ?? I.intl.string(y.default["6bhivN"]),
        icon:
            null != o
                ? (0, l.jsx)(Z.Ay, { guild: o, size: Z.Ay.Sizes.MINI, active: !0, className: R.bQ, "aria-hidden": !0 })
                : void 0,
        projects: t,
        forceExpanded: s,
        peek: null != h ? m(h) : void 0,
        className: R.uW,
        children: m(t),
    });
}
function ee(e) {
    let { myProjects: n, query: t, ...r } = e,
        { projects: s, servers: i, hasProjects: a } = n,
        c = (0, L.V)(),
        o = B(s, r.selectedProjectId),
        d = "" !== t.trim();
    if (0 === s.length && 0 === i.length) return (0, l.jsx)($.A, { hasProjects: a, searchEmptyClassName: R.WD });
    function u(e) {
        return (0, l.jsx)(H.A, { projects: e, ...r, hideOwner: c, wide: !0 });
    }
    return (0, l.jsxs)(l.Fragment, {
        children: [
            s.length > 0
                ? (0, l.jsx)(Q.A, {
                      groupKey: J.y,
                      title: I.intl.string(y.default.FVmAxT),
                      icon: (0, l.jsx)(T.UserIcon, { size: "xs", color: "currentColor", className: R.bQ }),
                      projects: s,
                      forceExpanded: d,
                      peek: null != o ? u(o) : void 0,
                      className: R.uW,
                      children: u(s),
                  })
                : null,
            s.length > 0 && i.length > 0 ? (0, l.jsx)(X.c, { className: R.yF }) : null,
            i.map((e) =>
                (0, l.jsx)(
                    Y,
                    {
                        guildId: e.guildId,
                        projects: e.projects,
                        searching: d,
                        selectedProjectId: r.selectedProjectId,
                        renderProjectActions: r.renderProjectActions,
                        onProjectContextMenu: r.onProjectContextMenu,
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
            (s = (0, j.yK)([G.Ay], () => G.Ay.getFlattenedGuildIds())),
            r.useMemo(() => {
                let e = new Map();
                n.forEach((n, l) => {
                    e.set(n.id, t[l] ?? 0);
                });
                let l = [],
                    r = [];
                for (let e of n) (null == (0, V.fL)(e) ? l : r).push(e);
                return {
                    projects: (0, O.Z)(l, o),
                    servers: (0, F.u)((0, O.Z)(r, o), s, null, (n) => e.get(n.id) ?? 0).servers,
                    hasProjects: n.length > 0,
                };
            }, [n, t, s, o])),
        E = (0, j.bG)([U.Ay], () => "success" === U.Ay.getOwnedProjectsFetchState()) && !S.hasProjects,
        T = r.useCallback((e) => c(e.id, "project_list"), [c]),
        X = r.useCallback(
            (e, n) => {
                let t = n ?? (0, M.wu)(e) ?? a;
                return null != t ? (0, l.jsx)(w.S, { project: e, guildId: t }) : null;
            },
            [a],
        ),
        Z = r.useCallback(
            (e, n, t) => {
                let l = t ?? (0, M.wu)(n) ?? a;
                null != l && (0, w.V)(e, n, l);
            },
            [a],
        ),
        q = r.useCallback(() => {
            ((0, k.f)(), c(null));
        }, [c]),
        H = r.useCallback((e) => c(e, "create"), [c]),
        J = (0, en.A)(H),
        Q = (0, j.bG)([_.A], () => _.A.isPinned()),
        $ = I.intl.string(y.default["DE7U+m"]),
        L = null == i,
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
                            Q
                                ? null
                                : (0, l.jsx)(x.m, {
                                      text: $,
                                      position: "bottom",
                                      asContainer: !0,
                                      ariaHidden: !0,
                                      children: (0, l.jsx)(h.K, {
                                          icon: m.PinUprightIcon,
                                          variant: "icon-only",
                                          size: "sm",
                                          "aria-label": $,
                                          onClick: D._,
                                      }),
                                  }),
                            (0, l.jsx)(N, {
                                icon: g.FileUpIcon,
                                importing: J.importing,
                                disabled: null == a,
                                onClick: J.open,
                            }),
                            J.input,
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
                        className: u()(R.ap, R.UO, { [R.Xw]: L }),
                        "aria-current": L ? "page" : void 0,
                        onClick: q,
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
                        renderProjectActions: X,
                        onProjectContextMenu: Z,
                    }),
                ],
            }),
            E ? (0, l.jsx)(z, {}) : null,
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
