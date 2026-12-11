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
    m = t(866665),
    x = t(408278),
    h = t(788120),
    g = t(81369),
    f = t(95362),
    b = t(683438),
    A = t(939249),
    C = t(499373),
    v = t(834730),
    P = t(95635),
    y = t(258576),
    k = t(146587);
function I(e) {
    let { importing: n, disabled: t = !1, icon: r = P.UploadIcon, onClick: s } = e,
        i = k.intl.string(y.default.tx8Azx);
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
var N = t(89310),
    w = t(602991),
    z = t(152367),
    M = t(328981);
function S() {
    return (0, l.jsxs)("div", {
        className: M.p,
        children: [
            (0, l.jsx)(z.MagicWandIcon, { size: "md", color: "var(--icon-muted)", "aria-hidden": !0 }),
            (0, l.jsx)(v.E, {
                variant: "body-sm/normal",
                color: "text-muted",
                children: k.intl.string(y.default["j3/Aai"]),
            }),
        ],
    });
}
var U = t(434279),
    _ = t(260498),
    E = t(972013),
    G = t(927731);
t(321073);
var D = t(711014),
    W = t(615890),
    F = t(243065),
    O = t(860770),
    K = t(218866),
    X = t(313537),
    Z = t(404778),
    q = t(682163),
    H = t(976860),
    T = t(71393),
    V = t(287809),
    $ = t(364639),
    J = t(539606),
    L = t(814019),
    Q = t(141513),
    B = t(5127);
function R(e, n) {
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
        d = (0, j.bG)([T.A], () => T.A.getGuild(n)),
        u = null != d,
        p = r.useCallback(
            (e) =>
                (0, H.pX)(u ? (0, c.Oj)(n, e.id) : (0, c.hU)(e.id), { state: { conjureEntryPoint: "project_list" } }),
            [u, n],
        ),
        m = r.useCallback((e) => a(e, n), [a, n]),
        x = r.useCallback((e, t) => o(e, t, n), [o, n]),
        h = R(t, i);
    function g(e) {
        return (0, l.jsx)($.A, {
            projects: e,
            selectedProjectId: i,
            onSelect: p,
            renderProjectActions: m,
            onProjectContextMenu: x,
            ownerPlacement: "trailing",
            ownerAvatarOnly: !0,
        });
    }
    return (0, l.jsx)(L.A, {
        groupKey: n,
        title: d?.name ?? k.intl.string(y.default["6bhivN"]),
        icon:
            null != d
                ? (0, l.jsx)(q.Ay, { guild: d, size: q.Ay.Sizes.MINI, active: !0, className: B.bQ, "aria-hidden": !0 })
                : void 0,
        projects: t,
        forceExpanded: s,
        peek: null != h ? g(h) : void 0,
        className: B.uW,
        children: g(t),
    });
}
function ee(e) {
    let { myProjects: n, query: t, ...s } = e,
        { projects: i, servers: a, hasProjects: c } = n,
        o = (0, j.bG)([V.default], () => V.default.getCurrentUser()?.id),
        d = r.useCallback((e) => e.owner_user_id === o, [o]),
        u = R(i, s.selectedProjectId),
        p = "" !== t.trim();
    if (0 === i.length && 0 === a.length) return (0, l.jsx)(Q.A, { hasProjects: c, searchEmptyClassName: B.WD });
    function m(e) {
        return (0, l.jsx)($.A, { projects: e, ...s, hideOwner: d, ownerPlacement: "trailing", ownerAvatarOnly: !0 });
    }
    return (0, l.jsxs)(l.Fragment, {
        children: [
            i.length > 0
                ? (0, l.jsx)(L.A, {
                      groupKey: J.y,
                      title: k.intl.string(y.default.FVmAxT),
                      projects: i,
                      forceExpanded: p,
                      peek: null != u ? m(u) : void 0,
                      className: B.uW,
                      children: m(i),
                  })
                : null,
            i.length > 0 && a.length > 0 ? (0, l.jsx)(Z.c, { className: B.yF }) : null,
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
        { selectedProjectId: s, workspaceGuildId: i, onNavigate: a } = e,
        [c, o] = r.useState(""),
        d = (0, et.A)("sidebar"),
        P =
            ((n = (0, W.U)(O._)),
            (t = (0, j.yK)([D.Ay], () => D.Ay.getFlattenedGuildIds())),
            r.useMemo(
                () =>
                    (function (e, n, t) {
                        let l = [],
                            r = [];
                        for (let n of e) (null == (0, X.fL)(n) ? l : r).push(n);
                        return {
                            projects: (0, K.Z)(l, t),
                            servers: (0, F.u)((0, K.Z)(r, t), n, null).servers,
                            hasProjects: e.length > 0,
                        };
                    })(n, t, c),
                [n, t, c],
            )),
        z = (0, j.bG)([_.Ay], () => "success" === _.Ay.getOwnedProjectsFetchState()) && !P.hasProjects,
        M = r.useCallback((e) => a(e.id, "project_list"), [a]),
        Z = r.useCallback(
            (e, n) => {
                let t = n ?? (0, U.wu)(e) ?? i;
                return null != t ? (0, l.jsx)(w.S, { project: e, guildId: t }) : null;
            },
            [i],
        ),
        q = r.useCallback(
            (e, n, t) => {
                let l = t ?? (0, U.wu)(n) ?? i;
                null != l && (0, w.V)(e, n, l);
            },
            [i],
        ),
        H = r.useCallback(() => {
            ((0, N.f)(), a(null));
        }, [a]),
        T = r.useCallback((e) => a(e, "create"), [a]),
        V = (0, en.A)(T),
        $ = (0, j.bG)([E.A], () => E.A.isPinned()),
        J = k.intl.string(y.default["DE7U+m"]),
        L = null == s,
        Q = k.intl.string(y.default.uk6jhJ);
    return (0, l.jsxs)("nav", {
        className: B.pz,
        "aria-label": Q,
        children: [
            (0, l.jsxs)("header", {
                className: B.wx,
                children: [
                    (0, l.jsx)("div", {
                        className: B.DD,
                        children: (0, l.jsx)(p.D, {
                            variant: "body-md/semibold",
                            color: "text-strong",
                            lineClamp: 1,
                            children: Q,
                        }),
                    }),
                    (0, l.jsxs)("div", {
                        className: B.$s,
                        children: [
                            $
                                ? null
                                : (0, l.jsx)(m.m, {
                                      text: J,
                                      position: "bottom",
                                      asContainer: !0,
                                      ariaHidden: !0,
                                      children: (0, l.jsx)(x.K, {
                                          icon: h.PinUprightIcon,
                                          variant: "icon-only",
                                          size: "sm",
                                          "aria-label": J,
                                          onClick: G._,
                                      }),
                                  }),
                            (0, l.jsx)(I, {
                                icon: g.FileUpIcon,
                                importing: V.importing,
                                disabled: null == i,
                                onClick: V.open,
                            }),
                            V.input,
                        ],
                    }),
                ],
            }),
            (0, l.jsxs)(f.Ip, {
                ref: d,
                className: B.XG,
                fade: !0,
                children: [
                    (0, l.jsx)("div", {
                        className: B.$P,
                        children: (0, l.jsx)(b.I, {
                            query: c,
                            onChange: o,
                            onClear: () => o(""),
                            size: "sm",
                            placeholder: k.intl.string(y.default["2y8sUh"]),
                            "aria-label": k.intl.string(y.default.u0kEN9),
                        }),
                    }),
                    (0, l.jsxs)(A.D, {
                        className: u()(B.ap, B.UO, { [B.Xw]: L }),
                        "aria-current": L ? "page" : void 0,
                        onClick: H,
                        children: [
                            (0, l.jsx)("span", {
                                className: B.DW,
                                children: (0, l.jsx)(C.PlusMediumIcon, { size: "md", color: "currentColor" }),
                            }),
                            (0, l.jsx)(v.E, {
                                variant: "body-md/medium",
                                color: "none",
                                children: k.intl.string(y.default["34+ZcS"]),
                            }),
                        ],
                    }),
                    (0, l.jsx)(ee, {
                        myProjects: P,
                        query: c,
                        selectedProjectId: s,
                        onSelect: M,
                        renderProjectActions: Z,
                        onProjectContextMenu: q,
                    }),
                ],
            }),
            z ? (0, l.jsx)(S, {}) : null,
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
