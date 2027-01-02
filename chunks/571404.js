(s.r(n), s.d(n, { default: () => q }));
var a = s(477900),
    i = s(582128),
    t = s(806163),
    r = s(499466),
    l = s(751841),
    d = s(381991),
    c = s(503698),
    o = s.n(c),
    u = s(855986),
    j = s(534514),
    m = s(866665),
    h = s(408278),
    p = s(788120),
    x = s(95362),
    v = s(683438),
    C = s(939249),
    N = s(499373),
    b = s(834730),
    f = s(89310),
    g = s(152367),
    P = s(215380),
    y = s(146587),
    A = s(328981);
function S() {
    return (0, a.jsxs)("div", {
        className: A.p,
        children: [
            (0, a.jsx)(g.MagicWandIcon, { size: "md", color: "var(--icon-muted)", "aria-hidden": !0 }),
            (0, a.jsx)(b.E, {
                variant: "body-sm/normal",
                color: "text-muted",
                children: y.intl.string(P.default["j3/Aai"]),
            }),
        ],
    });
}
var k = s(543332),
    D = s(884085),
    I = s(971197),
    E = s(260498),
    _ = s(313537),
    w = s(972013),
    z = s(927731),
    U = s(101766),
    W = s(5127);
function G(e) {
    let { selectedProjectId: n, onNavigate: s } = e,
        [t, r] = i.useState(""),
        l = (0, U.A)("sidebar"),
        d = (0, k.A)(t),
        c = (0, u.bG)([E.Ay], () => "success" === E.Ay.getOwnedProjectsFetchState()) && !d.hasProjects,
        g = i.useCallback(
            (e, n) => {
                let a = n ?? (0, _.fL)(e);
                null != a ? (0, I.D)(e, a) : s(e.id, "project_list");
            },
            [s],
        ),
        A = i.useCallback(() => {
            ((0, f.f)(), s(null));
        }, [s]),
        G = (0, u.bG)([w.A], () => w.A.isPinned()),
        O = y.intl.string(P.default["DE7U+m"]),
        q = null == n,
        F = y.intl.string(P.default.uk6jhJ);
    return (0, a.jsxs)("nav", {
        className: W.pz,
        "aria-label": F,
        children: [
            (0, a.jsxs)("header", {
                className: W.wx,
                children: [
                    (0, a.jsx)("div", {
                        className: W.DD,
                        children: (0, a.jsx)(j.D, {
                            variant: "body-md/semibold",
                            color: "text-strong",
                            lineClamp: 1,
                            children: F,
                        }),
                    }),
                    G
                        ? null
                        : (0, a.jsx)("div", {
                              className: W.$s,
                              children: (0, a.jsx)(m.m, {
                                  text: O,
                                  position: "bottom",
                                  asContainer: !0,
                                  ariaHidden: !0,
                                  children: (0, a.jsx)(h.K, {
                                      icon: p.PinUprightIcon,
                                      variant: "icon-only",
                                      size: "sm",
                                      "aria-label": O,
                                      onClick: z._,
                                  }),
                              }),
                          }),
                ],
            }),
            (0, a.jsxs)(x.Ip, {
                ref: l,
                className: W.XG,
                fade: !0,
                children: [
                    (0, a.jsx)("div", {
                        className: W.$P,
                        children: (0, a.jsx)(v.I, {
                            query: t,
                            onChange: r,
                            onClear: () => r(""),
                            size: "sm",
                            placeholder: y.intl.string(P.default["2y8sUh"]),
                            "aria-label": y.intl.string(P.default.u0kEN9),
                        }),
                    }),
                    (0, a.jsxs)(C.D, {
                        className: o()(W.ap, W.UO, { [W.Xw]: q }),
                        "aria-current": q ? "page" : void 0,
                        onClick: A,
                        children: [
                            (0, a.jsx)("span", {
                                className: W.DW,
                                children: (0, a.jsx)(N.PlusMediumIcon, { size: "md", color: "currentColor" }),
                            }),
                            (0, a.jsx)(b.E, {
                                variant: "body-md/medium",
                                color: "none",
                                children: y.intl.string(P.default["34+ZcS"]),
                            }),
                        ],
                    }),
                    (0, a.jsx)(D.A, {
                        groups: d,
                        query: t,
                        selectedProjectId: n,
                        onSelectProject: g,
                        showServerDivider: !0,
                        className: W.V0,
                        dividerClassName: W.yF,
                        searchEmptyClassName: W.WD,
                    }),
                ],
            }),
            c ? (0, a.jsx)(S, {}) : null,
        ],
    });
}
function O() {
    let e = (0, t.W5)({ path: l._g, exact: !0 });
    return (0, a.jsx)(G, { selectedProjectId: e?.params.projectId ?? null, onNavigate: d.A });
}
function q() {
    return (0, r.TW)("ConjureAppSidebar") ? (0, a.jsx)(O, {}) : null;
}
