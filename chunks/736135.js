(t.r(n), t.d(n, { default: () => en }));
var r = t(477900),
    s = t(582128),
    l = t(806163),
    i = t(499466),
    a = t(16619),
    c = t(751841),
    d = t(381991),
    o = t(503698),
    u = t.n(o),
    j = t(855986),
    p = t(534514),
    h = t(866665),
    x = t(408278),
    m = t(788120),
    g = t(95362),
    f = t(683438),
    P = t(939249),
    A = t(499373),
    C = t(834730),
    b = t(89310),
    v = t(602991),
    y = t(152367),
    I = t(215380),
    N = t(146587),
    k = t(328981);
function w() {
    return (0, r.jsxs)("div", {
        className: k.p,
        children: [
            (0, r.jsx)(y.MagicWandIcon, { size: "md", color: "var(--icon-muted)", "aria-hidden": !0 }),
            (0, r.jsx)(C.E, {
                variant: "body-sm/normal",
                color: "text-muted",
                children: N.intl.string(I.default["j3/Aai"]),
            }),
        ],
    });
}
var S = t(434279),
    E = t(260498),
    M = t(972013),
    z = t(927731);
t(321073);
var _ = t(711014),
    D = t(281091),
    G = t(243065),
    U = t(860770),
    W = t(218866),
    F = t(313537),
    K = t(950305),
    O = t(404778),
    V = t(682163),
    T = t(71393),
    X = t(459501),
    Z = t(539606),
    q = t(814019),
    J = t(141513),
    Q = t(971197),
    $ = t(5127);
function H(e, n) {
    return s.useMemo(() => {
        let t = e.find((e) => e.id === n);
        return null != t ? [t] : null;
    }, [e, n]);
}
function L(e) {
    let {
            guildId: n,
            projects: t,
            searching: l,
            selectedProjectId: i,
            renderProjectActions: a,
            onProjectContextMenu: c,
        } = e,
        d = (0, j.bG)([T.A], () => T.A.getGuild(n)),
        o = s.useCallback((e) => (0, Q.D)(e, n), [n]),
        u = s.useCallback((e) => a(e, n), [a, n]),
        p = s.useCallback((e, t) => c(e, t, n), [c, n]),
        h = (0, Q.V)(),
        x = H(t, i);
    function m(e) {
        return (0, r.jsx)(X.A, {
            projects: e,
            selectedProjectId: i,
            onSelect: o,
            renderProjectActions: u,
            onProjectContextMenu: p,
            hideOwner: h,
            wide: !0,
        });
    }
    return (0, r.jsx)(q.A, {
        groupKey: n,
        title: d?.name ?? N.intl.string(I.default["6bhivN"]),
        icon:
            null != d
                ? (0, r.jsx)(V.Ay, { guild: d, size: V.Ay.Sizes.MINI, active: !0, className: $.bQ, "aria-hidden": !0 })
                : void 0,
        projects: t,
        forceExpanded: l,
        peek: null != x ? m(x) : void 0,
        className: $.uW,
        children: m(t),
    });
}
function R(e) {
    let { myProjects: n, query: t, ...s } = e,
        { projects: l, servers: i, hasProjects: a } = n,
        c = (0, Q.V)(),
        d = H(l, s.selectedProjectId),
        o = "" !== t.trim();
    if (0 === l.length && 0 === i.length) return (0, r.jsx)(J.A, { hasProjects: a, searchEmptyClassName: $.WD });
    function u(e) {
        return (0, r.jsx)(X.A, { projects: e, ...s, hideOwner: c, wide: !0 });
    }
    return (0, r.jsxs)(r.Fragment, {
        children: [
            l.length > 0
                ? (0, r.jsx)(q.A, {
                      groupKey: Z.y,
                      title: N.intl.string(I.default.FVmAxT),
                      icon: (0, r.jsx)(K.UserIcon, { size: "xs", color: "currentColor", className: $.bQ }),
                      projects: l,
                      forceExpanded: o,
                      peek: null != d ? u(d) : void 0,
                      className: $.uW,
                      children: u(l),
                  })
                : null,
            l.length > 0 && i.length > 0 ? (0, r.jsx)(O.c, { className: $.yF }) : null,
            i.map((e) =>
                (0, r.jsx)(
                    L,
                    {
                        guildId: e.guildId,
                        projects: e.projects,
                        searching: o,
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
var B = t(101766);
function Y(e) {
    let n,
        t,
        l,
        { selectedProjectId: i, workspaceGuildId: a, onNavigate: c } = e,
        [d, o] = s.useState(""),
        y = (0, B.A)("sidebar"),
        k =
            ((n = (0, D.U)(U._0)),
            (t = (0, U.EU)(n)),
            (l = (0, j.yK)([_.Ay], () => _.Ay.getFlattenedGuildIds())),
            s.useMemo(() => {
                let e = new Map();
                n.forEach((n, r) => {
                    e.set(n.id, t[r] ?? 0);
                });
                let r = [],
                    s = [];
                for (let e of n) (null == (0, F.fL)(e) ? r : s).push(e);
                return {
                    projects: (0, W.Z)(r, d),
                    servers: (0, G.u)((0, W.Z)(s, d), l, null, (n) => e.get(n.id) ?? 0).servers,
                    hasProjects: n.length > 0,
                };
            }, [n, t, l, d])),
        K = (0, j.bG)([E.Ay], () => "success" === E.Ay.getOwnedProjectsFetchState()) && !k.hasProjects,
        O = s.useCallback((e) => c(e.id, "project_list"), [c]),
        V = s.useCallback(
            (e, n) => {
                let t = n ?? (0, S.wu)(e) ?? a;
                return null != t ? (0, r.jsx)(v.S, { project: e, guildId: t }) : null;
            },
            [a],
        ),
        T = s.useCallback(
            (e, n, t) => {
                let r = t ?? (0, S.wu)(n) ?? a;
                null != r && (0, v.V)(e, n, r);
            },
            [a],
        ),
        X = s.useCallback(() => {
            ((0, b.f)(), c(null));
        }, [c]),
        Z = (0, j.bG)([M.A], () => M.A.isPinned()),
        q = N.intl.string(I.default["DE7U+m"]),
        J = null == i,
        Q = N.intl.string(I.default.uk6jhJ);
    return (0, r.jsxs)("nav", {
        className: $.pz,
        "aria-label": Q,
        children: [
            (0, r.jsxs)("header", {
                className: $.wx,
                children: [
                    (0, r.jsx)("div", {
                        className: $.DD,
                        children: (0, r.jsx)(p.D, {
                            variant: "body-md/semibold",
                            color: "text-strong",
                            lineClamp: 1,
                            children: Q,
                        }),
                    }),
                    Z
                        ? null
                        : (0, r.jsx)("div", {
                              className: $.$s,
                              children: (0, r.jsx)(h.m, {
                                  text: q,
                                  position: "bottom",
                                  asContainer: !0,
                                  ariaHidden: !0,
                                  children: (0, r.jsx)(x.K, {
                                      icon: m.PinUprightIcon,
                                      variant: "icon-only",
                                      size: "sm",
                                      "aria-label": q,
                                      onClick: z._,
                                  }),
                              }),
                          }),
                ],
            }),
            (0, r.jsxs)(g.Ip, {
                ref: y,
                className: $.XG,
                fade: !0,
                children: [
                    (0, r.jsx)("div", {
                        className: $.$P,
                        children: (0, r.jsx)(f.I, {
                            query: d,
                            onChange: o,
                            onClear: () => o(""),
                            size: "sm",
                            placeholder: N.intl.string(I.default["2y8sUh"]),
                            "aria-label": N.intl.string(I.default.u0kEN9),
                        }),
                    }),
                    (0, r.jsxs)(P.D, {
                        className: u()($.ap, $.UO, { [$.Xw]: J }),
                        "aria-current": J ? "page" : void 0,
                        onClick: X,
                        children: [
                            (0, r.jsx)("span", {
                                className: $.DW,
                                children: (0, r.jsx)(A.PlusMediumIcon, { size: "md", color: "currentColor" }),
                            }),
                            (0, r.jsx)(C.E, {
                                variant: "body-md/medium",
                                color: "none",
                                children: N.intl.string(I.default["34+ZcS"]),
                            }),
                        ],
                    }),
                    (0, r.jsx)(R, {
                        myProjects: k,
                        query: d,
                        selectedProjectId: i,
                        onSelect: O,
                        renderProjectActions: V,
                        onProjectContextMenu: T,
                    }),
                ],
            }),
            K ? (0, r.jsx)(w, {}) : null,
        ],
    });
}
function ee() {
    let e = (0, l.W5)({ path: c._g, exact: !0 }),
        n = (0, a.rX)("ConjureAppSidebar");
    return (0, r.jsx)(Y, { selectedProjectId: e?.params.projectId ?? null, workspaceGuildId: n, onNavigate: d.A });
}
function en() {
    return (0, i.TW)("ConjureAppSidebar") ? (0, r.jsx)(ee, {}) : null;
}
