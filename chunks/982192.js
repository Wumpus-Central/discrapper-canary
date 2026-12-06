l.d(t, { default: () => ee });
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
    p = l(95362),
    h = l(381991),
    g = l(855986),
    x = l(711014),
    m = l(287809),
    y = l(615890),
    v = l(218866),
    A = l(352571),
    C = l(313537),
    b = l(243065),
    N = l(860770),
    k = l(233470),
    E = l(260498),
    P = l(152367),
    w = l(950305),
    S = l(834730),
    I = l(682163),
    L = l(976860),
    _ = l(71393),
    O = l(89310),
    U = l(575662),
    z = l(685105);
function G(e) {
    let { projects: t, pageSize: l, ...s } = e,
        { visibleItems: r, listRef: a, showMore: i } = (0, U.h)(t, -1, l);
    return (0, n.jsxs)(n.Fragment, {
        children: [
            (0, n.jsx)(z.A, { listRef: a, projects: r, ...s }),
            null != i ? (0, n.jsx)(U.$, { expanded: !1, onClick: i }) : null,
        ],
    });
}
var K = l(602991),
    V = l(751841),
    M = l(539606),
    R = l(814019),
    D = l(141513),
    F = l(652215),
    H = l(746080),
    J = l(258576),
    T = l(792996),
    X = l(891743);
let q = "conjure-title-bar-popover";
function B(e) {
    let { groupGuildId: t, ...l } = e,
        r = s.useCallback((e) => (0, n.jsx)(K.S, { project: e, guildId: t ?? (0, C.fL)(e) }), [t]),
        a = s.useCallback((e, l) => (0, K.V)(e, l, t ?? (0, C.fL)(l)), [t]);
    return (0, n.jsx)(G, {
        ...l,
        ownerPlacement: "trailing",
        ownerAvatarOnly: !0,
        renderProjectActions: r,
        onProjectContextMenu: a,
        pageSize: 5,
        listNavigatorId: q,
    });
}
function $(e) {
    let { projects: t, onNavigate: l } = e,
        r = (0, g.bG)([m.default], () => m.default.getCurrentUser()?.id),
        a = s.useCallback((e) => null == (0, C.fL)(e) && e.owner_user_id === r, [r]),
        i = s.useCallback(
            (e) => {
                l();
                let t = (0, C.fL)(e);
                (0, L.pX)(null != t && null != _.A.getGuild(t) ? (0, V.Oj)(t, e.id) : (0, V.hU)(e.id), {
                    state: { conjureEntryPoint: "project_list" },
                });
            },
            [l],
        );
    return (0, n.jsx)(R.m, {
        title: T.intl.string(J.default.iKycVJ),
        icon: (0, n.jsx)("span", {
            className: X.iA,
            children: (0, n.jsx)(P.MagicWandIcon, { size: "xs", color: "currentColor" }),
        }),
        children: (0, n.jsx)(B, { projects: t, onSelect: i, hideOwner: a, showServer: !0 }),
    });
}
function Z(e) {
    let { guildId: t, projects: l, forceExpanded: r, onNavigate: a } = e,
        i = (0, g.bG)([_.A], () => _.A.getGuild(t)),
        o = null != i,
        c = s.useCallback(() => {
            (a(),
                (0, O.f)(),
                (function (e, t) {
                    let { navigationReplace: l } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                        n = H.VV.CONJURE,
                        s = null == t ? F.BVt.CHANNEL(e, n) : F.BVt.CHANNEL(e, n, t);
                    null == l ? (0, L.pX)(s) : (0, L.pX)(s, { navigationReplace: l });
                })(t));
        }, [t, a]),
        u = s.useCallback(
            (e) => {
                (a(),
                    (0, L.pX)(o ? (0, V.Oj)(t, e.id) : (0, V.hU)(e.id), {
                        state: { conjureEntryPoint: "project_list" },
                    }));
            },
            [o, t, a],
        );
    return (0, n.jsx)(R.A, {
        groupKey: t,
        title: i?.name ?? T.intl.string(J.default["6bhivN"]),
        icon:
            null != i
                ? (0, n.jsx)(I.Ay, { guild: i, size: I.Ay.Sizes.MINI, active: !0, className: X.Kk, "aria-hidden": !0 })
                : void 0,
        addLabel: null != i ? T.intl.formatToPlainString(J.default.xHB9JN, { name: i.name }) : void 0,
        onAdd: null != i ? c : void 0,
        projects: l,
        forceExpanded: r,
        children: (0, n.jsx)(B, { projects: l, onSelect: u, groupGuildId: t }),
    });
}
function W(e) {
    let { groups: t, query: l, onNavigate: r } = e,
        a = (0, g.bG)([E.Ay], () => "success" === E.Ay.getOwnedProjectsFetchState()),
        i = "" !== l.trim(),
        { active: o, personal: c, collaborating: u, servers: d, hasProjects: f, hasPersonalProjects: j } = t,
        p = s.useMemo(() => [...c, ...u], [c, u]),
        x = s.useCallback(() => {
            (r(), (0, h.o)());
        }, [r]),
        m = s.useCallback(
            (e) => {
                (r(), (0, L.pX)((0, V.hU)(e.id), { state: { conjureEntryPoint: "project_list" } }));
            },
            [r],
        );
    return 0 === o.length && 0 === p.length && 0 === d.length && (i || f || !a)
        ? (0, n.jsx)(D.A, { hasProjects: f || (i && a), searchEmptyClassName: X.kc })
        : (0, n.jsxs)("div", {
              className: X.V0,
              children: [
                  o.length > 0 ? (0, n.jsx)($, { projects: o, onNavigate: r }) : null,
                  !i || p.length > 0
                      ? (0, n.jsxs)(R.A, {
                            groupKey: M.y,
                            title: T.intl.string(J.default.FVmAxT),
                            icon: (0, n.jsx)("span", {
                                className: X.iA,
                                children: (0, n.jsx)(w.UserIcon, { size: "xs", color: "currentColor" }),
                            }),
                            addLabel: T.intl.string(J.default["34+ZcS"]),
                            onAdd: x,
                            projects: p,
                            forceExpanded: i,
                            children: [
                                c.length > 0
                                    ? (0, n.jsx)(B, { projects: c, onSelect: m, hideOwner: !0 })
                                    : i || !a || j
                                      ? null
                                      : (0, n.jsx)(S.E, {
                                            variant: "body-xs/normal",
                                            color: "text-subtle",
                                            className: X.Ie,
                                            children: T.intl.string(J.default.A3IHJD),
                                        }),
                                u.length > 0
                                    ? (0, n.jsx)(R.A, {
                                          groupKey: M.H,
                                          title: T.intl.string(J.default.dOfCq0),
                                          projects: u,
                                          forceExpanded: i,
                                          className: X.mK,
                                          children: (0, n.jsx)(B, { projects: u, onSelect: m }),
                                      })
                                    : null,
                            ],
                        })
                      : null,
                  d.map((e) =>
                      (0, n.jsx)(
                          Z,
                          { guildId: e.guildId, projects: e.projects, forceExpanded: i, onNavigate: r },
                          e.guildId,
                      ),
                  ),
              ],
          });
}
var Q = l(697623);
function Y() {
    return Promise.resolve();
}
function ee(e) {
    let t,
        l,
        r,
        P,
        { onClose: w, onClosed: S, returnRef: I, ref: L } = e,
        [_, O] = s.useState(""),
        U =
            ((t = (0, y.U)(N._)),
            (l = (0, A.A)(t, null)),
            (r = (0, g.yK)([x.Ay], () => x.Ay.getFlattenedGuildIds())),
            (P = (0, g.bG)([m.default], () => m.default.getCurrentUser()?.id)),
            s.useMemo(() => {
                let e = new Set(l.map((e) => e.id)),
                    n = (0, v.Z)(t, _);
                return {
                    active: n.filter((t) => e.has(t.id)),
                    ...(0, b.u)(
                        n.filter((t) => !e.has(t.id)),
                        r,
                        P,
                    ),
                    hasProjects: t.length > 0,
                    hasPersonalProjects: t.some((e) => null == (0, C.fL)(e) && e.owner_user_id === P),
                };
            }, [t, l, r, P, _]));
    s.useEffect(() => {
        E.Ay.hasFetchedOwnedProjects() || (0, k.listMyProjects)();
    }, []);
    let z = s.useCallback(() => {
            (w(), (0, h.o)());
        }, [w]),
        G = s.useCallback(() => O(""), []),
        K = s.useRef(null),
        V = s.useRef(null);
    s.useLayoutEffect(() => K.current?.focus(), []);
    let M = s.useCallback(() => V.current?.focus(), []),
        [R, D] = s.useState(!1);
    (s.useImperativeHandle(L, () => ({ close: () => D(!0) }), []),
        s.useLayoutEffect(() => {
            R && I.current?.focus();
        }, [R, I]),
        s.useEffect(() => {
            if (!R) return;
            let e = !0;
            return (
                !(async function () {
                    let t = K.current?.getAnimations() ?? [];
                    (await Promise.allSettled(t.map((e) => e.finished)), e && S());
                })(),
                () => {
                    e = !1;
                }
            );
        }, [R, S]));
    let {
            containerProps: { ref: F },
            focusNextItem: H,
            focusPreviousItem: X,
        } = (0, i.Ay)({ id: q, isEnabled: !0, scrollToStart: Y, scrollToEnd: Y, onNavigatePreviousAtStart: M }),
        B = s.useCallback(
            (e) => {
                ("ArrowDown" !== e.key && "ArrowUp" !== e.key) ||
                    e.nativeEvent.isComposing ||
                    (e.preventDefault(), "ArrowDown" === e.key ? H() : X());
            },
            [H, X],
        );
    return (0, n.jsxs)(o.l, {
        "aria-label": T.intl.string(J.default.uk6jhJ),
        className: a()(Q.oO, { [Q.ET]: R }),
        inert: R,
        returnRef: R ? void 0 : I,
        ref: K,
        onKeyDown: B,
        children: [
            (0, n.jsxs)(c.h, {
                color: "blue",
                className: Q.Mn,
                children: [
                    (0, n.jsx)(u.D, {
                        variant: "nitro-xs",
                        color: "text-default",
                        className: Q.R_,
                        children: T.intl.string(J.default.ykCgos),
                    }),
                    (0, n.jsxs)("div", {
                        className: Q.o1,
                        children: [
                            (0, n.jsx)("div", {
                                className: Q.$P,
                                children: (0, n.jsx)(d.I, {
                                    query: _,
                                    onChange: O,
                                    onClear: G,
                                    size: "sm",
                                    ref: V,
                                    placeholder: T.intl.string(J.default["2y8sUh"]),
                                    "aria-label": T.intl.string(J.default.u0kEN9),
                                }),
                            }),
                            (0, n.jsx)(f.$, {
                                variant: "primary",
                                size: "sm",
                                icon: j.PlusSmallIcon,
                                text: T.intl.string(J.default.zfRFcL),
                                onClick: z,
                            }),
                        ],
                    }),
                ],
            }),
            (0, n.jsx)(p.Ip, {
                className: Q.p_,
                fade: !0,
                children: (0, n.jsx)("div", {
                    ref: F,
                    children: (0, n.jsx)(W, { groups: U, query: _, onNavigate: w }),
                }),
            }),
        ],
    });
}
