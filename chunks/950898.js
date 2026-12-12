l.d(t, { default: () => eu });
var n = l(477900),
    r = l(582128),
    s = l(503698),
    i = l.n(s),
    a = l(116903),
    o = l(305866),
    c = l(315629),
    u = l(534514),
    d = l(683438),
    f = l(43990),
    j = l(307301),
    h = l(866665),
    p = l(408278),
    m = l(26430),
    x = l(95362),
    g = l(381991),
    v = l(855986),
    C = l(711014),
    y = l(287809),
    A = l(615890),
    b = l(218866),
    k = l(352571),
    N = l(243065),
    w = l(860770),
    E = l(233470),
    S = l(260498),
    I = l(152367),
    P = l(366010),
    L = l(38021),
    U = l(950305),
    z = l(404778),
    R = l(682163),
    _ = l(976860),
    K = l(71393),
    O = l(89310),
    D = l(900797),
    F = l(847374),
    G = l(939249),
    M = l(834730),
    V = l(258576),
    q = l(146587),
    H = l(5127);
function T(e) {
    let { expanded: t, onClick: l } = e,
        r = t ? D.ChevronSmallUpIcon : F.ChevronSmallDownIcon;
    return (0, n.jsxs)(G.D, {
        className: i()(H.ap, H.jP),
        "aria-expanded": t,
        onClick: l,
        children: [
            (0, n.jsx)("span", { className: H.DW, children: (0, n.jsx)(r, { size: "sm", color: "currentColor" }) }),
            (0, n.jsx)(M.E, {
                variant: "body-md/medium",
                color: "none",
                children: q.intl.string(t ? V.default["ErYwU+"] : V.default.RnfkKs),
            }),
        ],
    });
}
var X = l(784673);
function J(e) {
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
            (0, n.jsx)(X.A, { listRef: a, projects: i, ...s }),
            null != o ? (0, n.jsx)(T, { expanded: !1, onClick: o }) : null,
        ],
    });
}
var B = l(602991),
    Z = l(751841),
    W = l(539606),
    $ = l(814019),
    Q = l(141513),
    Y = l(652215),
    ee = l(746080),
    et = l(313537),
    el = l(891743);
let en = "conjure-title-bar-popover";
function er(e) {
    let { groupGuildId: t, ...l } = e,
        s = r.useCallback((e) => (0, n.jsx)(B.S, { project: e, guildId: t ?? (0, et.fL)(e) }), [t]),
        i = r.useCallback((e, l) => (0, B.V)(e, l, t ?? (0, et.fL)(l)), [t]);
    return (0, n.jsx)(J, {
        ...l,
        wide: !0,
        renderProjectActions: s,
        onProjectContextMenu: i,
        pageSize: 5,
        listNavigatorId: en,
    });
}
function es(e) {
    let { projects: t, onNavigate: l } = e,
        s = (0, v.bG)([y.default], () => y.default.getCurrentUser()?.id),
        i = r.useCallback((e) => null == (0, et.fL)(e) && e.owner_user_id === s, [s]),
        a = r.useCallback(
            (e) => {
                l();
                let t = (0, et.fL)(e);
                (0, _.pX)(null != t && null != K.A.getGuild(t) ? (0, Z.Oj)(t, e.id) : (0, Z.hU)(e.id), {
                    state: { conjureEntryPoint: "project_list" },
                });
            },
            [l],
        );
    return (0, n.jsx)($.m, {
        title: q.intl.string(V.default.iKycVJ),
        icon: (0, n.jsx)("span", {
            className: el.iA,
            children: (0, n.jsx)(I.MagicWandIcon, { size: "xs", color: "currentColor" }),
        }),
        children: (0, n.jsx)(er, { projects: t, onSelect: a, hideOwner: i, showServer: !0 }),
    });
}
function ei(e) {
    let { guildId: t, projects: l, forceExpanded: s, onNavigate: i } = e,
        a = (0, v.bG)([K.A], () => K.A.getGuild(t)),
        o = null != a,
        c = r.useCallback(() => {
            (i(),
                (0, O.f)(),
                (function (e, t) {
                    let { navigationReplace: l } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                        n = ee.VV.CONJURE,
                        r = null == t ? Y.BVt.CHANNEL(e, n) : Y.BVt.CHANNEL(e, n, t);
                    null == l ? (0, _.pX)(r) : (0, _.pX)(r, { navigationReplace: l });
                })(t));
        }, [t, i]),
        u = r.useCallback(
            (e) => {
                (i(),
                    (0, _.pX)(o ? (0, Z.Oj)(t, e.id) : (0, Z.hU)(e.id), {
                        state: { conjureEntryPoint: "project_list" },
                    }));
            },
            [o, t, i],
        );
    return (0, n.jsx)($.A, {
        groupKey: t,
        title: a?.name ?? q.intl.string(V.default["6bhivN"]),
        icon:
            null != a
                ? (0, n.jsx)(R.Ay, { guild: a, size: R.Ay.Sizes.MINI, active: !0, className: el.Kk, "aria-hidden": !0 })
                : void 0,
        addLabel: null != a ? q.intl.formatToPlainString(V.default.xHB9JN, { name: a.name }) : void 0,
        onAdd: null != a ? c : void 0,
        projects: l,
        forceExpanded: s,
        children: (0, n.jsx)(er, { projects: l, onSelect: u, groupGuildId: t }),
    });
}
function ea(e) {
    let { groups: t, query: l, onNavigate: s } = e,
        a = (0, v.bG)([S.Ay], () => "success" === S.Ay.getOwnedProjectsFetchState()),
        o = "" !== l.trim(),
        { active: c, personal: u, collaborating: d, servers: f, hasProjects: j } = t,
        h = r.useMemo(() => [...u, ...d], [u, d]),
        p = (0, P.q)((0, L.wR)().theme),
        m = r.useCallback(() => {
            (s(), (0, g.o)());
        }, [s]),
        x = r.useCallback(
            (e) => {
                (s(), (0, _.pX)((0, Z.hU)(e.id), { state: { conjureEntryPoint: "project_list" } }));
            },
            [s],
        );
    return 0 === c.length && 0 === h.length && 0 === f.length
        ? (0, n.jsx)(Q.A, { hasProjects: j || (o && a), searchEmptyClassName: el.kc })
        : (0, n.jsxs)("div", {
              className: i()(el.V0, { [el._k]: p }),
              children: [
                  c.length > 0 ? (0, n.jsx)(es, { projects: c, onNavigate: s }) : null,
                  h.length > 0
                      ? (0, n.jsxs)($.A, {
                            groupKey: W.y,
                            title: q.intl.string(V.default.FVmAxT),
                            icon: (0, n.jsx)("span", {
                                className: el.iA,
                                children: (0, n.jsx)(U.UserIcon, { size: "xs", color: "currentColor" }),
                            }),
                            addLabel: q.intl.string(V.default["34+ZcS"]),
                            onAdd: m,
                            projects: h,
                            forceExpanded: o,
                            children: [
                                u.length > 0 ? (0, n.jsx)(er, { projects: u, onSelect: x, hideOwner: !0 }) : null,
                                d.length > 0
                                    ? (0, n.jsx)($.A, {
                                          groupKey: W.H,
                                          title: q.intl.string(V.default.dOfCq0),
                                          projects: d,
                                          forceExpanded: o,
                                          className: el.mK,
                                          children: (0, n.jsx)(er, { projects: d, onSelect: x }),
                                      })
                                    : null,
                            ],
                        })
                      : null,
                  h.length > 0 && f.length > 0 ? (0, n.jsx)(z.c, {}) : null,
                  f.map((e) =>
                      (0, n.jsx)(
                          ei,
                          { guildId: e.guildId, projects: e.projects, forceExpanded: o, onNavigate: s },
                          e.guildId,
                      ),
                  ),
              ],
          });
}
var eo = l(697623);
function ec() {
    return Promise.resolve();
}
function eu(e) {
    let t,
        l,
        s,
        I,
        { onClose: P, onClosed: L, returnRef: U, ref: z } = e,
        [R, _] = r.useState(""),
        K =
            ((t = (0, A.U)(w._)),
            (l = (0, k.A)(t, null)),
            (s = (0, v.yK)([C.Ay], () => C.Ay.getFlattenedGuildIds())),
            (I = (0, v.bG)([y.default], () => y.default.getCurrentUser()?.id)),
            r.useMemo(() => {
                let e = new Set(l.map((e) => e.id)),
                    n = (0, b.Z)(t, R);
                return {
                    active: n.filter((t) => e.has(t.id)),
                    ...(0, N.u)(
                        n.filter((t) => !e.has(t.id)),
                        s,
                        I,
                    ),
                    hasProjects: t.length > 0,
                };
            }, [t, l, s, I, R]));
    r.useEffect(() => {
        S.Ay.hasFetchedOwnedProjects() || (0, E.listMyProjects)();
    }, []);
    let O = r.useCallback(() => {
            (P(), (0, g.o)());
        }, [P]),
        D = r.useCallback(() => {
            (P(), (0, g.A)(null));
        }, [P]),
        F = q.intl.string(V.default.ODwQZP),
        G = r.useCallback(() => _(""), []),
        M = r.useRef(null),
        H = r.useRef(null);
    r.useLayoutEffect(() => M.current?.focus(), []);
    let T = r.useCallback(() => H.current?.focus(), []),
        [X, J] = r.useState(!1);
    (r.useImperativeHandle(z, () => ({ close: () => J(!0) }), []),
        r.useLayoutEffect(() => {
            X && U.current?.focus();
        }, [X, U]),
        r.useEffect(() => {
            if (!X) return;
            let e = !0;
            return (
                !(async function () {
                    let t = M.current?.getAnimations() ?? [];
                    (await Promise.allSettled(t.map((e) => e.finished)), e && L());
                })(),
                () => {
                    e = !1;
                }
            );
        }, [X, L]));
    let {
            containerProps: { ref: B },
            focusNextItem: Z,
            focusPreviousItem: W,
        } = (0, a.Ay)({ id: en, isEnabled: !0, scrollToStart: ec, scrollToEnd: ec, onNavigatePreviousAtStart: T }),
        $ = r.useCallback(
            (e) => {
                ("ArrowDown" !== e.key && "ArrowUp" !== e.key) ||
                    e.nativeEvent.isComposing ||
                    (e.preventDefault(), "ArrowDown" === e.key ? Z() : W());
            },
            [Z, W],
        );
    return (0, n.jsxs)(o.l, {
        "aria-label": q.intl.string(V.default.uk6jhJ),
        className: i()(eo.oO, { [eo.ET]: X }),
        inert: X,
        returnRef: X ? void 0 : U,
        ref: M,
        onKeyDown: $,
        children: [
            (0, n.jsxs)(c.h, {
                color: "blue",
                className: eo.Mn,
                children: [
                    (0, n.jsx)(u.D, {
                        variant: "nitro-xs",
                        color: "text-default",
                        className: eo.R_,
                        children: q.intl.string(V.default.ykCgos),
                    }),
                    (0, n.jsxs)("div", {
                        className: eo.o1,
                        children: [
                            (0, n.jsx)("div", {
                                className: eo.$P,
                                children: (0, n.jsx)(d.I, {
                                    query: R,
                                    onChange: _,
                                    onClear: G,
                                    size: "sm",
                                    ref: H,
                                    placeholder: q.intl.string(V.default["2y8sUh"]),
                                    "aria-label": q.intl.string(V.default.u0kEN9),
                                }),
                            }),
                            (0, n.jsx)(f.$, {
                                variant: "primary",
                                size: "sm",
                                icon: j.PlusSmallIcon,
                                text: q.intl.string(V.default.zfRFcL),
                                onClick: O,
                            }),
                        ],
                    }),
                ],
            }),
            (0, n.jsx)("div", {
                className: eo.fT,
                children: (0, n.jsx)(h.m, {
                    text: F,
                    position: "bottom",
                    asContainer: !0,
                    ariaHidden: !0,
                    children: (0, n.jsx)(p.K, {
                        icon: m.MaximizeIcon,
                        variant: "icon-only",
                        size: "sm",
                        "aria-label": F,
                        onClick: D,
                    }),
                }),
            }),
            (0, n.jsx)(x.Ip, {
                className: eo.p_,
                fade: !0,
                children: (0, n.jsx)("div", {
                    ref: B,
                    children: (0, n.jsx)(ea, { groups: K, query: R, onNavigate: P }),
                }),
            }),
        ],
    });
}
