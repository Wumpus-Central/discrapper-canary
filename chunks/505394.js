(n.r(l), n.d(l, { default: () => en }));
var a = n(477900),
    s = n(582128),
    i = n(806163),
    t = n(499466),
    r = n(16619),
    c = n(751841),
    d = n(381991),
    o = n(503698),
    u = n.n(o),
    j = n(855986),
    m = n(534514),
    x = n(866665),
    h = n(408278),
    p = n(366605),
    g = n(95362),
    b = n(683438),
    v = n(939249),
    C = n(152367),
    f = n(834730),
    N = n(525113),
    A = n(95635),
    k = n(258576),
    y = n(792996);
function I(e) {
    let { importing: l, disabled: n = !1, onClick: s } = e,
        i = y.intl.string(k.default.tx8Azx);
    return (0, a.jsx)(x.m, {
        text: i,
        position: "bottom",
        asContainer: !0,
        ariaHidden: !0,
        children: (0, a.jsx)(h.K, {
            icon: A.UploadIcon,
            variant: "icon-only",
            size: "sm",
            "aria-label": i,
            loading: l,
            disabled: n,
            onClick: s,
        }),
    });
}
var P = n(602991),
    S = n(328981);
function E() {
    return (0, a.jsxs)("div", {
        className: S.p,
        children: [
            (0, a.jsx)(C.MagicWandIcon, { size: "md", color: "var(--icon-muted)", "aria-hidden": !0 }),
            (0, a.jsx)(f.E, {
                variant: "body-sm/normal",
                color: "text-muted",
                children: y.intl.string(k.default["j3/Aai"]),
            }),
        ],
    });
}
var w = n(860770),
    D = n(434279),
    z = n(260498),
    W = n(972013),
    _ = n(927731),
    G = n(320448),
    K = n(847374),
    O = n(682163),
    U = n(976860),
    H = n(71393),
    M = n(685105),
    X = n(55135);
function q(e) {
    let { title: l, className: n, children: i } = e,
        t = s.useId();
    return (0, a.jsxs)("section", {
        "aria-labelledby": t,
        className: n,
        children: [
            (0, a.jsx)(f.E, {
                id: t,
                variant: "body-sm/normal",
                color: "text-muted",
                className: X.D,
                role: "heading",
                "aria-level": 3,
                children: l,
            }),
            i,
        ],
    });
}
var F = n(539606),
    $ = n(808214),
    J = n(340999),
    Z = n(141513),
    T = n(941985),
    L = n(5127);
function Q(e) {
    let { groupKey: l, title: n, guild: i, onOpen: t, projects: r, forceExpanded: c, className: d, children: o } = e,
        { collapsed: j, toggle: m } = (0, $.l)(l, c),
        x = (0, $.$)(r),
        h = s.useId(),
        p = (0, a.jsxs)(a.Fragment, {
            children: [
                null != i
                    ? (0, a.jsx)(O.Ay, {
                          guild: i,
                          size: O.Ay.Sizes.SMOL,
                          active: !0,
                          className: L.$t,
                          "aria-hidden": !0,
                      })
                    : null,
                (0, a.jsx)(f.E, {
                    variant: "body-sm/medium",
                    color: "none",
                    lineClamp: 1,
                    className: L.hv,
                    children: n,
                }),
            ],
        }),
        g = j && null != x,
        b = j ? G.ChevronSmallRightIcon : K.ChevronSmallDownIcon;
    return (0, a.jsxs)("section", {
        "aria-label": n,
        className: d,
        children: [
            (0, a.jsxs)("div", {
                role: "heading",
                "aria-level": 3,
                className: L.x_,
                children: [
                    null != t
                        ? (0, a.jsx)(v.D, { className: u()(L.SZ, L.ab), onClick: t, children: p })
                        : (0, a.jsx)("span", { className: L.SZ, children: p }),
                    g ? (0, a.jsx)(J.A, { activity: x, className: L.XJ }) : null,
                    (0, a.jsx)(v.D, {
                        className: L.cH,
                        "aria-label": y.intl.formatToPlainString(j ? k.default.bEFqlW : k.default["+0dHt6"], {
                            name: n,
                        }),
                        "aria-expanded": !j,
                        "aria-controls": h,
                        onClick: m,
                        children: (0, a.jsx)(b, { size: "xs", color: "currentColor", className: L.j7 }),
                    }),
                ],
            }),
            (0, a.jsx)("div", { id: h, hidden: j, children: j ? null : o }),
        ],
    });
}
function R(e) {
    let { guildId: l, projects: n, forceExpanded: i, ...t } = e,
        r = (0, j.bG)([H.A], () => H.A.getGuild(l)),
        d = s.useCallback(() => (0, T.g)(l), [l]),
        o = s.useCallback((e) => (0, U.pX)((0, c.Oj)(l, e.id), { state: { conjureEntryPoint: "project_list" } }), [l]),
        { renderProjectActions: u, onProjectContextMenu: m } = t,
        x = s.useCallback((e) => u(e, l), [u, l]),
        h = s.useCallback((e, n) => m(e, n, l), [m, l]);
    return (0, a.jsx)(Q, {
        groupKey: l,
        title: r?.name ?? y.intl.string(k.default["6bhivN"]),
        guild: r,
        onOpen: null != r ? d : void 0,
        projects: n,
        forceExpanded: i || n.some((e) => e.id === t.selectedProjectId),
        className: L.uW,
        children: (0, a.jsx)(M.A, { projects: n, ...t, onSelect: o, renderProjectActions: x, onProjectContextMenu: h }),
    });
}
function V(e) {
    let { groups: l, query: n, ...s } = e,
        i = "" !== n.trim(),
        { personal: t, collaborating: r, servers: c, hasProjects: d } = l;
    return 0 === t.length && 0 === r.length && 0 === c.length
        ? (0, a.jsx)(Z.A, { hasProjects: d, searchEmptyClassName: L.WD })
        : (0, a.jsxs)(a.Fragment, {
              children: [
                  t.length > 0 || r.length > 0
                      ? (0, a.jsxs)(q, {
                            title: y.intl.string(k.default.w9wAEy),
                            className: L.uW,
                            children: [
                                (0, a.jsx)(M.A, { projects: t, ...s, hideOwner: !0 }),
                                r.length > 0
                                    ? (0, a.jsx)(Q, {
                                          groupKey: F.H,
                                          title: y.intl.string(k.default.dOfCq0),
                                          projects: r,
                                          forceExpanded: i || r.some((e) => e.id === s.selectedProjectId),
                                          className: L.mK,
                                          children: (0, a.jsx)(M.A, { projects: r, ...s }),
                                      })
                                    : null,
                            ],
                        })
                      : null,
                  c.map((e) =>
                      (0, a.jsx)(R, { guildId: e.guildId, projects: e.projects, forceExpanded: i, ...s }, e.guildId),
                  ),
              ],
          });
}
var Y = n(111582),
    B = n(101766);
function ee(e) {
    let { selectedProjectId: l, workspaceGuildId: n, onNavigate: i } = e,
        [t, r] = s.useState(""),
        c = (0, B.A)("sidebar"),
        d = (0, w.A)(t),
        o = (0, j.bG)([z.Ay], () => "success" === z.Ay.getOwnedProjectsFetchState()) && !d.hasProjects,
        A = s.useCallback((e) => i(e.id, "project_list"), [i]),
        S = s.useCallback(
            (e, l) => {
                let s = l ?? (0, D.wu)(e) ?? n;
                return null != s ? (0, a.jsx)(P.S, { project: e, guildId: s }) : null;
            },
            [n],
        ),
        G = s.useCallback(
            (e, l, a) => {
                let s = a ?? (0, D.wu)(l) ?? n;
                null != s && (0, P.V)(e, l, s);
            },
            [n],
        ),
        K = s.useCallback((e) => i(e, "create"), [i]),
        O = (0, Y.A)(K),
        U = (0, j.bG)([W.A], () => W.A.isPinned()),
        H = y.intl.string(k.default["DE7U+m"]),
        M = null == l;
    return (0, a.jsxs)("nav", {
        className: L.pz,
        "aria-label": y.intl.string(k.default.uk6jhJ),
        children: [
            (0, a.jsxs)("header", {
                className: L.wx,
                children: [
                    (0, a.jsxs)("div", {
                        className: L.DD,
                        children: [
                            (0, a.jsx)(m.D, {
                                variant: "body-md/semibold",
                                color: "text-strong",
                                lineClamp: 1,
                                className: L.UU,
                                children: y.intl.string(k.default.uk6jhJ),
                            }),
                            (0, a.jsx)(N.A, { className: L.vr }),
                        ],
                    }),
                    (0, a.jsxs)("div", {
                        className: L.$s,
                        children: [
                            (0, a.jsx)(I, { importing: O.importing, disabled: null == n, onClick: O.open }),
                            U
                                ? null
                                : (0, a.jsx)(x.m, {
                                      text: H,
                                      position: "bottom",
                                      asContainer: !0,
                                      ariaHidden: !0,
                                      children: (0, a.jsx)(h.K, {
                                          icon: p.PinIcon,
                                          variant: "icon-only",
                                          size: "sm",
                                          "aria-label": H,
                                          onClick: _._,
                                      }),
                                  }),
                            O.input,
                        ],
                    }),
                ],
            }),
            (0, a.jsxs)(g.Ip, {
                ref: c,
                className: L.XG,
                fade: !0,
                children: [
                    (0, a.jsx)("div", {
                        className: L.$P,
                        children: (0, a.jsx)(b.I, {
                            query: t,
                            onChange: r,
                            onClear: () => r(""),
                            size: "sm",
                            placeholder: y.intl.string(k.default["2y8sUh"]),
                            "aria-label": y.intl.string(k.default.u0kEN9),
                        }),
                    }),
                    (0, a.jsxs)(v.D, {
                        className: u()(L.ap, L.QI, { [L.Xw]: M }),
                        "aria-current": M ? "page" : void 0,
                        onClick: () => i(null),
                        children: [
                            (0, a.jsx)("span", {
                                className: L.DW,
                                children: (0, a.jsx)(C.MagicWandIcon, { size: "md", color: "currentColor" }),
                            }),
                            (0, a.jsx)(f.E, {
                                variant: "body-md/medium",
                                color: "none",
                                children: y.intl.string(k.default.koUZKY),
                            }),
                        ],
                    }),
                    (0, a.jsx)(V, {
                        groups: d,
                        query: t,
                        selectedProjectId: l,
                        onSelect: A,
                        renderProjectActions: S,
                        onProjectContextMenu: G,
                    }),
                ],
            }),
            o ? (0, a.jsx)(E, {}) : null,
        ],
    });
}
function el() {
    let e = (0, i.W5)({ path: c._g, exact: !0 }),
        l = (0, r.rX)("ConjureAppSidebar");
    return (0, a.jsx)(ee, { selectedProjectId: e?.params.projectId ?? null, workspaceGuildId: l, onNavigate: d.A });
}
function en() {
    return (0, t.TW)("ConjureAppSidebar") ? (0, a.jsx)(el, {}) : null;
}
