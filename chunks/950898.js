l.d(t, { default: () => eh });
var n = l(477900),
    r = l(582128),
    s = l(503698),
    i = l.n(s),
    a = l(116903),
    o = l(305866),
    u = l(315629),
    c = l(534514),
    d = l(683438),
    f = l(43990),
    j = l(307301),
    h = l(866665),
    p = l(408278),
    g = l(26430),
    m = l(95362),
    x = l(381991),
    C = l(855986),
    v = l(617617),
    y = l(711014),
    A = l(287809),
    b = l(277867),
    k = l(281091),
    w = l(260498),
    N = l(189714),
    E = l(218866),
    S = l(738601),
    I = l(352571),
    P = l(313537),
    D = l(243065),
    L = l(860770),
    M = l(233470),
    U = l(152367),
    _ = l(366010),
    K = l(38021),
    z = l(950305),
    O = l(404778),
    R = l(682163),
    F = l(976860),
    G = l(71393),
    T = l(89310),
    V = l(900797),
    q = l(847374),
    H = l(939249),
    X = l(834730),
    J = l(215380),
    B = l(146587),
    Z = l(5127);
function W(e) {
    let { expanded: t, onClick: l } = e,
        r = t ? V.ChevronSmallUpIcon : q.ChevronSmallDownIcon;
    return (0, n.jsxs)(H.D, {
        className: i()(Z.ap, Z.jP),
        "aria-expanded": t,
        onClick: l,
        children: [
            (0, n.jsx)("span", { className: Z.DW, children: (0, n.jsx)(r, { size: "sm", color: "currentColor" }) }),
            (0, n.jsx)(X.E, {
                variant: "body-md/medium",
                color: "none",
                children: B.intl.string(t ? J.default["ErYwU+"] : J.default.RnfkKs),
            }),
        ],
    });
}
var $ = l(459501);
function Q(e) {
    let { projects: t, pageSize: l, ...s } = e,
        {
            visibleItems: i,
            listRef: a,
            showAll: o,
        } = (function (e) {
            let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 8,
                [l, n] = r.useState(!1),
                s = r.useRef(null),
                i = r.useRef(null);
            return (r.useLayoutEffect(() => {
                if (null == i.current) return;
                let e = s.current?.children[i.current]?.querySelector('[role="button"], button');
                if (((i.current = null), null == e)) return;
                e.focus();
                let t = requestAnimationFrame(() => {
                    e.isConnected && e.focus();
                });
                return () => cancelAnimationFrame(t);
            }, [l]),
            l || e.length <= t)
                ? { visibleItems: e, listRef: s, showAll: null }
                : {
                      visibleItems: e.slice(0, t),
                      listRef: s,
                      showAll: () => {
                          ((i.current = t), n(!0));
                      },
                  };
        })(t, l);
    return (0, n.jsxs)(n.Fragment, {
        children: [
            (0, n.jsx)($.A, { listRef: a, projects: i, ...s }),
            null != o ? (0, n.jsx)(W, { expanded: !1, onClick: o }) : null,
        ],
    });
}
var Y = l(602991),
    ee = l(751841),
    et = l(539606),
    el = l(814019),
    en = l(141513),
    er = l(652215),
    es = l(746080),
    ei = l(891743);
let ea = "conjure-title-bar-popover";
function eo(e) {
    let { groupGuildId: t, ...l } = e,
        s = r.useCallback((e) => (0, n.jsx)(Y.S, { project: e, guildId: t ?? (0, P.fL)(e) }), [t]),
        i = r.useCallback((e, l) => (0, Y.V)(e, l, t ?? (0, P.fL)(l)), [t]);
    return (0, n.jsx)(Q, {
        ...l,
        wide: !0,
        renderProjectActions: s,
        onProjectContextMenu: i,
        pageSize: 5,
        listNavigatorId: ea,
    });
}
function eu(e) {
    let { projects: t, onNavigate: l } = e,
        s = (0, C.bG)([A.default], () => A.default.getCurrentUser()?.id),
        i = r.useCallback((e) => null != s && e.owner_user_id === s, [s]),
        a = r.useCallback(
            (e) => {
                l();
                let t = (0, P.fL)(e);
                (0, F.pX)(null != t && null != G.A.getGuild(t) ? (0, ee.Oj)(t, e.id) : (0, ee.hU)(e.id), {
                    state: { conjureEntryPoint: "project_list" },
                });
            },
            [l],
        );
    return (0, n.jsx)(el.m, {
        title: B.intl.string(J.default.iKycVJ),
        icon: (0, n.jsx)("span", {
            className: ei.iA,
            children: (0, n.jsx)(U.MagicWandIcon, { size: "xs", color: "currentColor" }),
        }),
        children: (0, n.jsx)(eo, { projects: t, onSelect: a, hideOwner: i, showServer: !0 }),
    });
}
function ec(e) {
    let { guildId: t, projects: l, forceExpanded: s, onNavigate: i } = e,
        a = (0, C.bG)([G.A], () => G.A.getGuild(t)),
        o = (0, C.bG)([A.default], () => A.default.getCurrentUser()?.id),
        u = r.useCallback((e) => null != o && e.owner_user_id === o, [o]),
        c = null != a,
        d = r.useCallback(() => {
            (i(),
                (0, T.f)(),
                (function (e, t) {
                    let { navigationReplace: l } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                        n = es.VV.CONJURE,
                        r = null == t ? er.BVt.CHANNEL(e, n) : er.BVt.CHANNEL(e, n, t);
                    null == l ? (0, F.pX)(r) : (0, F.pX)(r, { navigationReplace: l });
                })(t));
        }, [t, i]),
        f = r.useCallback(
            (e) => {
                (i(),
                    (0, F.pX)(c ? (0, ee.Oj)(t, e.id) : (0, ee.hU)(e.id), {
                        state: { conjureEntryPoint: "project_list" },
                    }));
            },
            [c, t, i],
        );
    return (0, n.jsx)(el.A, {
        groupKey: t,
        title: a?.name ?? B.intl.string(J.default["6bhivN"]),
        icon:
            null != a
                ? (0, n.jsx)(R.Ay, { guild: a, size: R.Ay.Sizes.MINI, active: !0, className: ei.Kk, "aria-hidden": !0 })
                : void 0,
        addLabel: null != a ? B.intl.formatToPlainString(J.default.xHB9JN, { name: a.name }) : void 0,
        onAdd: null != a ? d : void 0,
        projects: l,
        forceExpanded: s,
        children: (0, n.jsx)(eo, { projects: l, onSelect: f, groupGuildId: t, hideOwner: u }),
    });
}
function ed(e) {
    let { groups: t, query: l, onNavigate: s } = e,
        a = (0, C.bG)([w.Ay], () => "success" === w.Ay.getOwnedProjectsFetchState()),
        o = "" !== l.trim(),
        { active: u, personal: c, collaborating: d, servers: f, hasProjects: j } = t,
        h = r.useMemo(() => [...c, ...d], [c, d]),
        p = (0, _.q)((0, K.wR)().theme),
        g = r.useCallback(() => {
            (s(), (0, x.o)());
        }, [s]),
        m = r.useCallback(
            (e) => {
                (s(), (0, F.pX)((0, ee.hU)(e.id), { state: { conjureEntryPoint: "project_list" } }));
            },
            [s],
        );
    return 0 === u.length && 0 === h.length && 0 === f.length
        ? (0, n.jsx)(en.A, { hasProjects: j || (o && a), searchEmptyClassName: ei.kc })
        : (0, n.jsxs)("div", {
              className: i()(ei.V0, { [ei._k]: p }),
              children: [
                  u.length > 0 ? (0, n.jsx)(eu, { projects: u, onNavigate: s }) : null,
                  h.length > 0
                      ? (0, n.jsxs)(el.A, {
                            groupKey: et.y,
                            title: B.intl.string(J.default.FVmAxT),
                            icon: (0, n.jsx)("span", {
                                className: ei.iA,
                                children: (0, n.jsx)(z.UserIcon, { size: "xs", color: "currentColor" }),
                            }),
                            addLabel: B.intl.string(J.default["34+ZcS"]),
                            onAdd: g,
                            projects: h,
                            forceExpanded: o,
                            children: [
                                c.length > 0 ? (0, n.jsx)(eo, { projects: c, onSelect: m, hideOwner: !0 }) : null,
                                d.length > 0
                                    ? (0, n.jsx)(el.A, {
                                          groupKey: et.H,
                                          title: B.intl.string(J.default.dOfCq0),
                                          projects: d,
                                          forceExpanded: o,
                                          className: ei.mK,
                                          children: (0, n.jsx)(eo, { projects: d, onSelect: m }),
                                      })
                                    : null,
                            ],
                        })
                      : null,
                  h.length > 0 && f.length > 0 ? (0, n.jsx)(O.c, {}) : null,
                  f.map((e) =>
                      (0, n.jsx)(
                          ec,
                          { guildId: e.guildId, projects: e.projects, forceExpanded: o, onNavigate: s },
                          e.guildId,
                      ),
                  ),
              ],
          });
}
var ef = l(697623);
function ej() {
    return Promise.resolve();
}
function eh(e) {
    let { onClose: t, onClosed: l, returnRef: s, ref: U } = e,
        [_, K] = r.useState(""),
        z = (function (e) {
            let t = (0, k.U)(L._0),
                l = (0, I.A)(t, null),
                n = (0, L.EU)(t),
                s = (0, C.yK)(S.Nl, () => t.map((e) => (0, S.Uf)(e.id)), [t]),
                i = (0, C.yK)(
                    [w.Ay, v.A],
                    () => t.map((e) => w.Ay.isProjectDeleting(e.id) || (0, N.j)(v.A.settings, e.id)),
                    [t],
                ),
                a = (0, C.yK)([y.Ay], () => y.Ay.getFlattenedGuildIds()),
                o = (0, C.bG)([A.default], () => A.default.getCurrentUser()?.id),
                [u, c] = r.useState(Date.now);
            return (
                r.useEffect(() => {
                    let e = Date.now(),
                        t = 1 / 0;
                    for (let e of n) {
                        if (e <= 0) continue;
                        let l = e + 864e5;
                        l > u && l < t && (t = l);
                    }
                    if (!Number.isFinite(t)) return;
                    let l = setTimeout(() => c(Date.now()), Math.max(0, t - e));
                    return () => clearTimeout(l);
                }, [n, u]),
                r.useMemo(() => {
                    let r = new Set(new Set(l.map((e) => e.id))),
                        c = new Map(),
                        d = new Map();
                    t.forEach((e, t) => {
                        let l = n[t] ?? 0;
                        (d.set(e.id, l),
                            c.set(e.id, s[t] ?? b.Mr.IDLE),
                            !0 !== i[t] && l > 0 && u - l < 864e5 && r.add(e.id));
                    });
                    let f = (0, E.Z)(t, e),
                        j = new Map();
                    for (let e of f) {
                        let t = (0, P.fL)(e);
                        if (null == t) continue;
                        let l = d.get(e.id) ?? 0;
                        l > (j.get(t) ?? 0) && j.set(t, l);
                    }
                    return {
                        active: f
                            .filter((e) => r.has(e.id))
                            .sort((e, t) => (c.get(e.id) ?? b.Mr.IDLE) - (c.get(t.id) ?? b.Mr.IDLE)),
                        ...(0, D.u)(
                            f.filter((e) => !r.has(e.id)),
                            a,
                            o,
                            (e) => d.get(e.id) ?? 0,
                            j,
                        ),
                        hasProjects: t.length > 0,
                    };
                }, [t, l, n, s, i, a, o, e, u])
            );
        })(_);
    r.useEffect(() => {
        w.Ay.hasFetchedOwnedProjects() || (0, M.listMyProjects)();
    }, []);
    let O = r.useCallback(() => {
            (t(), (0, x.o)());
        }, [t]),
        R = r.useCallback(() => {
            (t(), (0, x.A)(null));
        }, [t]),
        F = B.intl.string(J.default.ODwQZP),
        G = r.useCallback(() => K(""), []),
        T = r.useRef(null),
        V = r.useRef(null);
    r.useLayoutEffect(() => T.current?.focus(), []);
    let q = r.useCallback(() => V.current?.focus(), []),
        [H, X] = r.useState(!1);
    (r.useImperativeHandle(U, () => ({ close: () => X(!0) }), []),
        r.useLayoutEffect(() => {
            H && s.current?.focus();
        }, [H, s]),
        r.useEffect(() => {
            if (!H) return;
            let e = !0;
            return (
                !(async function () {
                    let t = T.current?.getAnimations() ?? [];
                    (await Promise.allSettled(t.map((e) => e.finished)), e && l());
                })(),
                () => {
                    e = !1;
                }
            );
        }, [H, l]));
    let {
            containerProps: { ref: Z },
            focusNextItem: W,
            focusPreviousItem: $,
        } = (0, a.Ay)({ id: ea, isEnabled: !0, scrollToStart: ej, scrollToEnd: ej, onNavigatePreviousAtStart: q }),
        Q = r.useCallback(
            (e) => {
                ("ArrowDown" !== e.key && "ArrowUp" !== e.key) ||
                    e.nativeEvent.isComposing ||
                    (e.preventDefault(), "ArrowDown" === e.key ? W() : $());
            },
            [W, $],
        );
    return (0, n.jsxs)(o.l, {
        "aria-label": B.intl.string(J.default.uk6jhJ),
        className: i()(ef.oO, { [ef.ET]: H }),
        inert: H,
        returnRef: H ? void 0 : s,
        ref: T,
        onKeyDown: Q,
        children: [
            (0, n.jsxs)(u.h, {
                color: "blue",
                className: ef.Mn,
                children: [
                    (0, n.jsx)(c.D, {
                        variant: "nitro-xs",
                        color: "text-default",
                        className: ef.R_,
                        children: B.intl.string(J.default.ykCgos),
                    }),
                    (0, n.jsxs)("div", {
                        className: ef.o1,
                        children: [
                            (0, n.jsx)("div", {
                                className: ef.$P,
                                children: (0, n.jsx)(d.I, {
                                    query: _,
                                    onChange: K,
                                    onClear: G,
                                    size: "sm",
                                    ref: V,
                                    placeholder: B.intl.string(J.default["2y8sUh"]),
                                    "aria-label": B.intl.string(J.default.u0kEN9),
                                }),
                            }),
                            (0, n.jsx)(f.$, {
                                variant: "primary",
                                size: "sm",
                                icon: j.PlusSmallIcon,
                                text: B.intl.string(J.default.zfRFcL),
                                onClick: O,
                            }),
                        ],
                    }),
                ],
            }),
            (0, n.jsx)("div", {
                className: ef.fT,
                children: (0, n.jsx)(h.m, {
                    text: F,
                    position: "bottom",
                    asContainer: !0,
                    ariaHidden: !0,
                    children: (0, n.jsx)(p.K, {
                        icon: g.MaximizeIcon,
                        variant: "icon-only",
                        size: "sm",
                        "aria-label": F,
                        onClick: R,
                    }),
                }),
            }),
            (0, n.jsx)(m.Ip, {
                className: ef.p_,
                fade: !0,
                children: (0, n.jsx)("div", {
                    ref: Z,
                    children: (0, n.jsx)(ed, { groups: z, query: _, onNavigate: t }),
                }),
            }),
        ],
    });
}
