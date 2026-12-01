(t.r(n), t.d(n, { default: () => el }));
var l = t(477900),
    r = t(582128),
    s = t(806163),
    i = t(499466),
    a = t(16619),
    o = t(751841),
    c = t(381991),
    d = t(503698),
    u = t.n(d),
    j = t(855986),
    p = t(534514),
    m = t(866665),
    x = t(408278),
    h = t(788120),
    f = t(81369),
    g = t(95362),
    b = t(683438),
    C = t(939249),
    A = t(499373),
    v = t(834730),
    P = t(95635),
    k = t(258576),
    y = t(792996);
function I(e) {
    let { importing: n, disabled: t = !1, icon: r = P.UploadIcon, onClick: s } = e,
        i = y.intl.string(k.default.tx8Azx);
    return (0, l.jsx)(m.m, {
        text: i,
        position: "bottom",
        asContainer: !0,
        ariaHidden: !0,
        children: (0, l.jsx)(x.K, {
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
var w = t(89310),
    N = t(602991),
    S = t(152367),
    U = t(328981);
function _() {
    return (0, l.jsxs)("div", {
        className: U.p,
        children: [
            (0, l.jsx)(S.MagicWandIcon, { size: "md", color: "var(--icon-muted)", "aria-hidden": !0 }),
            (0, l.jsx)(v.E, {
                variant: "body-sm/normal",
                color: "text-muted",
                children: y.intl.string(k.default["j3/Aai"]),
            }),
        ],
    });
}
var E = t(434279),
    M = t(260498),
    z = t(972013),
    D = t(927731);
t(321073);
var W = t(71393),
    G = t(615890),
    F = t(243065),
    K = t(860770),
    O = t(218866),
    X = t(313537),
    T = t(976860),
    V = t(287809),
    Z = t(685105),
    q = t(539606),
    H = t(814019),
    L = t(141513),
    $ = t(5127);
function B(e) {
    (0, T.pX)((0, o.hU)(e.id), { state: { conjureEntryPoint: "project_list" } });
}
function J(e, n) {
    return r.useMemo(() => {
        let t = e.find((e) => e.id === n);
        return null != t ? [t] : null;
    }, [e, n]);
}
function Q(e) {
    let {
            guildId: n,
            projects: t,
            searching: s,
            selectedProjectId: i,
            renderProjectActions: a,
            onProjectContextMenu: o,
        } = e,
        c = r.useCallback((e) => a(e, n), [a, n]),
        d = r.useCallback((e, t) => o(e, t, n), [o, n]),
        u = J(t, i);
    function j(e) {
        return (0, l.jsx)(Z.A, {
            projects: e,
            selectedProjectId: i,
            onSelect: B,
            renderProjectActions: c,
            onProjectContextMenu: d,
            ownerPlacement: "trailing",
            ownerAvatarOnly: !0,
        });
    }
    return (0, l.jsx)(H.A, {
        groupKey: n,
        title: y.intl.string(k.default["6bhivN"]),
        projects: t,
        forceExpanded: s,
        peek: null != u ? j(u) : void 0,
        className: $.uW,
        children: j(t),
    });
}
function R(e) {
    let { myProjects: n, query: t, ...s } = e,
        { projects: i, unavailableServers: a, hasProjects: o } = n,
        c = (0, j.bG)([V.default], () => V.default.getCurrentUser()?.id),
        d = r.useCallback((e) => e.owner_user_id === c, [c]),
        u = J(i, s.selectedProjectId),
        p = "" !== t.trim();
    if (0 === i.length && 0 === a.length) return (0, l.jsx)(L.A, { hasProjects: o, searchEmptyClassName: $.WD });
    function m(e) {
        return (0, l.jsx)(Z.A, { projects: e, ...s, hideOwner: d, ownerPlacement: "trailing", ownerAvatarOnly: !0 });
    }
    return (0, l.jsxs)(l.Fragment, {
        children: [
            i.length > 0
                ? (0, l.jsx)(H.A, {
                      groupKey: q.y,
                      title: y.intl.string(k.default.FVmAxT),
                      projects: i,
                      forceExpanded: p,
                      peek: null != u ? m(u) : void 0,
                      className: $.uW,
                      children: m(i),
                  })
                : null,
            a.map((e) =>
                (0, l.jsx)(
                    Q,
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
var Y = t(111582),
    ee = t(101766);
function en(e) {
    let n,
        t,
        { selectedProjectId: s, workspaceGuildId: i, onNavigate: a } = e,
        [o, c] = r.useState(""),
        d = (0, ee.A)("sidebar"),
        P =
            ((n = (0, G.U)(K._)),
            (t = (0, j.yK)(
                [W.A],
                () => {
                    let e = new Set();
                    for (let t of n) {
                        let n = (0, X.fL)(t);
                        null != n && null == W.A.getGuild(n) && e.add(n);
                    }
                    return Array.from(e);
                },
                [n],
            )),
            r.useMemo(
                () =>
                    (function (e, n, t) {
                        let l = [],
                            r = [];
                        for (let t of e) {
                            let e = (0, X.fL)(t);
                            null == e ? l.push(t) : n.includes(e) && r.push(t);
                        }
                        return {
                            projects: (0, O.Z)(l, t),
                            unavailableServers: (0, F.u)((0, O.Z)(r, t), [], null).servers,
                            hasProjects: l.length > 0 || r.length > 0,
                        };
                    })(n, t, o),
                [n, t, o],
            )),
        S = (0, j.bG)([M.Ay], () => "success" === M.Ay.getOwnedProjectsFetchState()) && !P.hasProjects,
        U = r.useCallback((e) => a(e.id, "project_list"), [a]),
        T = r.useCallback(
            (e, n) => {
                let t = n ?? (0, E.wu)(e) ?? i;
                return null != t ? (0, l.jsx)(N.S, { project: e, guildId: t }) : null;
            },
            [i],
        ),
        V = r.useCallback(
            (e, n, t) => {
                let l = t ?? (0, E.wu)(n) ?? i;
                null != l && (0, N.V)(e, n, l);
            },
            [i],
        ),
        Z = r.useCallback(() => {
            ((0, w.f)(), a(null));
        }, [a]),
        q = r.useCallback((e) => a(e, "create"), [a]),
        H = (0, Y.A)(q),
        L = (0, j.bG)([z.A], () => z.A.isPinned()),
        B = y.intl.string(k.default["DE7U+m"]),
        J = null == s,
        Q = y.intl.string(k.default.FVmAxT);
    return (0, l.jsxs)("nav", {
        className: $.pz,
        "aria-label": Q,
        children: [
            (0, l.jsxs)("header", {
                className: $.wx,
                children: [
                    (0, l.jsx)("div", {
                        className: $.DD,
                        children: (0, l.jsx)(p.D, {
                            variant: "body-md/semibold",
                            color: "text-strong",
                            lineClamp: 1,
                            children: Q,
                        }),
                    }),
                    (0, l.jsxs)("div", {
                        className: $.$s,
                        children: [
                            L
                                ? null
                                : (0, l.jsx)(m.m, {
                                      text: B,
                                      position: "bottom",
                                      asContainer: !0,
                                      ariaHidden: !0,
                                      children: (0, l.jsx)(x.K, {
                                          icon: h.PinUprightIcon,
                                          variant: "icon-only",
                                          size: "sm",
                                          "aria-label": B,
                                          onClick: D._,
                                      }),
                                  }),
                            (0, l.jsx)(I, {
                                icon: f.FileUpIcon,
                                importing: H.importing,
                                disabled: null == i,
                                onClick: H.open,
                            }),
                            H.input,
                        ],
                    }),
                ],
            }),
            (0, l.jsxs)(g.Ip, {
                ref: d,
                className: $.XG,
                fade: !0,
                children: [
                    (0, l.jsx)("div", {
                        className: $.$P,
                        children: (0, l.jsx)(b.I, {
                            query: o,
                            onChange: c,
                            onClear: () => c(""),
                            size: "sm",
                            placeholder: y.intl.string(k.default["2y8sUh"]),
                            "aria-label": y.intl.string(k.default.u0kEN9),
                        }),
                    }),
                    (0, l.jsxs)(C.D, {
                        className: u()($.ap, $.UO, { [$.Xw]: J }),
                        "aria-current": J ? "page" : void 0,
                        onClick: Z,
                        children: [
                            (0, l.jsx)("span", {
                                className: $.DW,
                                children: (0, l.jsx)(A.PlusMediumIcon, { size: "md", color: "currentColor" }),
                            }),
                            (0, l.jsx)(v.E, {
                                variant: "body-md/medium",
                                color: "none",
                                children: y.intl.string(k.default["34+ZcS"]),
                            }),
                        ],
                    }),
                    (0, l.jsx)(R, {
                        myProjects: P,
                        query: o,
                        selectedProjectId: s,
                        onSelect: U,
                        renderProjectActions: T,
                        onProjectContextMenu: V,
                    }),
                ],
            }),
            S ? (0, l.jsx)(_, {}) : null,
        ],
    });
}
function et() {
    let e = (0, s.W5)({ path: o._g, exact: !0 }),
        n = (0, a.rX)("ConjureAppSidebar");
    return (0, l.jsx)(en, { selectedProjectId: e?.params.projectId ?? null, workspaceGuildId: n, onNavigate: c.A });
}
function el() {
    return (0, i.TW)("ConjureAppSidebar") ? (0, l.jsx)(et, {}) : null;
}
