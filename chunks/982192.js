l.d(t, { default: () => en });
var n = l(477900),
    s = l(582128),
    r = l(503698),
    a = l.n(r),
    i = l(116903),
    o = l(305866),
    c = l(315629),
    u = l(534514),
    d = l(683438),
    f = l(43990),
    j = l(307301),
    h = l(866665),
    p = l(408278),
    g = l(26430),
    x = l(95362),
    m = l(381991),
    v = l(855986),
    y = l(711014),
    C = l(287809),
    A = l(615890),
    b = l(218866),
    k = l(352571),
    N = l(243065),
    E = l(860770),
    w = l(233470),
    P = l(260498),
    S = l(152367),
    I = l(950305),
    L = l(404778),
    O = l(682163),
    z = l(976860),
    U = l(71393),
    _ = l(89310),
    K = l(575662),
    G = l(364639);
function M(e) {
    let { projects: t, pageSize: l, ...s } = e,
        { visibleItems: r, listRef: a, showMore: i } = (0, K.h)(t, -1, l);
    return (0, n.jsxs)(n.Fragment, {
        children: [
            (0, n.jsx)(G.A, { listRef: a, projects: r, ...s }),
            null != i ? (0, n.jsx)(K.$, { expanded: !1, onClick: i }) : null,
        ],
    });
}
var V = l(602991),
    R = l(751841),
    D = l(539606),
    F = l(814019),
    H = l(141513),
    T = l(652215),
    X = l(746080),
    J = l(313537),
    q = l(258576),
    B = l(146587),
    Z = l(891743);
let $ = "conjure-title-bar-popover";
function Q(e) {
    let { groupGuildId: t, ...l } = e,
        r = s.useCallback((e) => (0, n.jsx)(V.S, { project: e, guildId: t ?? (0, J.fL)(e) }), [t]),
        a = s.useCallback((e, l) => (0, V.V)(e, l, t ?? (0, J.fL)(l)), [t]);
    return (0, n.jsx)(M, {
        ...l,
        ownerPlacement: "trailing",
        ownerAvatarOnly: !0,
        renderProjectActions: r,
        onProjectContextMenu: a,
        pageSize: 5,
        listNavigatorId: $,
    });
}
function W(e) {
    let { projects: t, onNavigate: l } = e,
        r = (0, v.bG)([C.default], () => C.default.getCurrentUser()?.id),
        a = s.useCallback((e) => null == (0, J.fL)(e) && e.owner_user_id === r, [r]),
        i = s.useCallback(
            (e) => {
                l();
                let t = (0, J.fL)(e);
                (0, z.pX)(null != t && null != U.A.getGuild(t) ? (0, R.Oj)(t, e.id) : (0, R.hU)(e.id), {
                    state: { conjureEntryPoint: "project_list" },
                });
            },
            [l],
        );
    return (0, n.jsx)(F.m, {
        title: B.intl.string(q.default.iKycVJ),
        icon: (0, n.jsx)("span", {
            className: Z.iA,
            children: (0, n.jsx)(S.MagicWandIcon, { size: "xs", color: "currentColor" }),
        }),
        children: (0, n.jsx)(Q, { projects: t, onSelect: i, hideOwner: a, showServer: !0 }),
    });
}
function Y(e) {
    let { guildId: t, projects: l, forceExpanded: r, onNavigate: a } = e,
        i = (0, v.bG)([U.A], () => U.A.getGuild(t)),
        o = null != i,
        c = s.useCallback(() => {
            (a(),
                (0, _.f)(),
                (function (e, t) {
                    let { navigationReplace: l } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                        n = X.VV.CONJURE,
                        s = null == t ? T.BVt.CHANNEL(e, n) : T.BVt.CHANNEL(e, n, t);
                    null == l ? (0, z.pX)(s) : (0, z.pX)(s, { navigationReplace: l });
                })(t));
        }, [t, a]),
        u = s.useCallback(
            (e) => {
                (a(),
                    (0, z.pX)(o ? (0, R.Oj)(t, e.id) : (0, R.hU)(e.id), {
                        state: { conjureEntryPoint: "project_list" },
                    }));
            },
            [o, t, a],
        );
    return (0, n.jsx)(F.A, {
        groupKey: t,
        title: i?.name ?? B.intl.string(q.default["6bhivN"]),
        icon:
            null != i
                ? (0, n.jsx)(O.Ay, { guild: i, size: O.Ay.Sizes.MINI, active: !0, className: Z.Kk, "aria-hidden": !0 })
                : void 0,
        addLabel: null != i ? B.intl.formatToPlainString(q.default.xHB9JN, { name: i.name }) : void 0,
        onAdd: null != i ? c : void 0,
        projects: l,
        forceExpanded: r,
        children: (0, n.jsx)(Q, { projects: l, onSelect: u, groupGuildId: t }),
    });
}
function ee(e) {
    let { groups: t, query: l, onNavigate: r } = e,
        a = (0, v.bG)([P.Ay], () => "success" === P.Ay.getOwnedProjectsFetchState()),
        i = "" !== l.trim(),
        { active: o, personal: c, collaborating: u, servers: d, hasProjects: f } = t,
        j = s.useMemo(() => [...c, ...u], [c, u]),
        h = s.useCallback(() => {
            (r(), (0, m.o)());
        }, [r]),
        p = s.useCallback(
            (e) => {
                (r(), (0, z.pX)((0, R.hU)(e.id), { state: { conjureEntryPoint: "project_list" } }));
            },
            [r],
        );
    return 0 === o.length && 0 === j.length && 0 === d.length
        ? (0, n.jsx)(H.A, { hasProjects: f || (i && a), searchEmptyClassName: Z.kc })
        : (0, n.jsxs)("div", {
              className: Z.V0,
              children: [
                  o.length > 0 ? (0, n.jsx)(W, { projects: o, onNavigate: r }) : null,
                  j.length > 0
                      ? (0, n.jsxs)(F.A, {
                            groupKey: D.y,
                            title: B.intl.string(q.default.FVmAxT),
                            icon: (0, n.jsx)("span", {
                                className: Z.iA,
                                children: (0, n.jsx)(I.UserIcon, { size: "xs", color: "currentColor" }),
                            }),
                            addLabel: B.intl.string(q.default["34+ZcS"]),
                            onAdd: h,
                            projects: j,
                            forceExpanded: i,
                            children: [
                                c.length > 0 ? (0, n.jsx)(Q, { projects: c, onSelect: p, hideOwner: !0 }) : null,
                                u.length > 0
                                    ? (0, n.jsx)(F.A, {
                                          groupKey: D.H,
                                          title: B.intl.string(q.default.dOfCq0),
                                          projects: u,
                                          forceExpanded: i,
                                          className: Z.mK,
                                          children: (0, n.jsx)(Q, { projects: u, onSelect: p }),
                                      })
                                    : null,
                            ],
                        })
                      : null,
                  j.length > 0 && d.length > 0 ? (0, n.jsx)(L.c, {}) : null,
                  d.map((e) =>
                      (0, n.jsx)(
                          Y,
                          { guildId: e.guildId, projects: e.projects, forceExpanded: i, onNavigate: r },
                          e.guildId,
                      ),
                  ),
              ],
          });
}
var et = l(697623);
function el() {
    return Promise.resolve();
}
function en(e) {
    let t,
        l,
        r,
        S,
        { onClose: I, onClosed: L, returnRef: O, ref: z } = e,
        [U, _] = s.useState(""),
        K =
            ((t = (0, A.U)(E._)),
            (l = (0, k.A)(t, null)),
            (r = (0, v.yK)([y.Ay], () => y.Ay.getFlattenedGuildIds())),
            (S = (0, v.bG)([C.default], () => C.default.getCurrentUser()?.id)),
            s.useMemo(() => {
                let e = new Set(l.map((e) => e.id)),
                    n = (0, b.Z)(t, U);
                return {
                    active: n.filter((t) => e.has(t.id)),
                    ...(0, N.u)(
                        n.filter((t) => !e.has(t.id)),
                        r,
                        S,
                    ),
                    hasProjects: t.length > 0,
                };
            }, [t, l, r, S, U]));
    s.useEffect(() => {
        P.Ay.hasFetchedOwnedProjects() || (0, w.listMyProjects)();
    }, []);
    let G = s.useCallback(() => {
            (I(), (0, m.o)());
        }, [I]),
        M = s.useCallback(() => {
            (I(), (0, m.A)(null));
        }, [I]),
        V = B.intl.string(q.default.ODwQZP),
        R = s.useCallback(() => _(""), []),
        D = s.useRef(null),
        F = s.useRef(null);
    s.useLayoutEffect(() => D.current?.focus(), []);
    let H = s.useCallback(() => F.current?.focus(), []),
        [T, X] = s.useState(!1);
    (s.useImperativeHandle(z, () => ({ close: () => X(!0) }), []),
        s.useLayoutEffect(() => {
            T && O.current?.focus();
        }, [T, O]),
        s.useEffect(() => {
            if (!T) return;
            let e = !0;
            return (
                !(async function () {
                    let t = D.current?.getAnimations() ?? [];
                    (await Promise.allSettled(t.map((e) => e.finished)), e && L());
                })(),
                () => {
                    e = !1;
                }
            );
        }, [T, L]));
    let {
            containerProps: { ref: J },
            focusNextItem: Z,
            focusPreviousItem: Q,
        } = (0, i.Ay)({ id: $, isEnabled: !0, scrollToStart: el, scrollToEnd: el, onNavigatePreviousAtStart: H }),
        W = s.useCallback(
            (e) => {
                ("ArrowDown" !== e.key && "ArrowUp" !== e.key) ||
                    e.nativeEvent.isComposing ||
                    (e.preventDefault(), "ArrowDown" === e.key ? Z() : Q());
            },
            [Z, Q],
        );
    return (0, n.jsxs)(o.l, {
        "aria-label": B.intl.string(q.default.uk6jhJ),
        className: a()(et.oO, { [et.ET]: T }),
        inert: T,
        returnRef: T ? void 0 : O,
        ref: D,
        onKeyDown: W,
        children: [
            (0, n.jsxs)(c.h, {
                color: "blue",
                className: et.Mn,
                children: [
                    (0, n.jsx)(u.D, {
                        variant: "nitro-xs",
                        color: "text-default",
                        className: et.R_,
                        children: B.intl.string(q.default.ykCgos),
                    }),
                    (0, n.jsxs)("div", {
                        className: et.o1,
                        children: [
                            (0, n.jsx)("div", {
                                className: et.$P,
                                children: (0, n.jsx)(d.I, {
                                    query: U,
                                    onChange: _,
                                    onClear: R,
                                    size: "sm",
                                    ref: F,
                                    placeholder: B.intl.string(q.default["2y8sUh"]),
                                    "aria-label": B.intl.string(q.default.u0kEN9),
                                }),
                            }),
                            (0, n.jsx)(f.$, {
                                variant: "primary",
                                size: "sm",
                                icon: j.PlusSmallIcon,
                                text: B.intl.string(q.default.zfRFcL),
                                onClick: G,
                            }),
                        ],
                    }),
                ],
            }),
            (0, n.jsx)("div", {
                className: et.fT,
                children: (0, n.jsx)(h.m, {
                    text: V,
                    position: "bottom",
                    asContainer: !0,
                    ariaHidden: !0,
                    children: (0, n.jsx)(p.K, {
                        icon: g.MaximizeIcon,
                        variant: "icon-only",
                        size: "sm",
                        "aria-label": V,
                        onClick: M,
                    }),
                }),
            }),
            (0, n.jsx)(x.Ip, {
                className: et.p_,
                fade: !0,
                children: (0, n.jsx)("div", {
                    ref: J,
                    children: (0, n.jsx)(ee, { groups: K, query: U, onNavigate: I }),
                }),
            }),
        ],
    });
}
