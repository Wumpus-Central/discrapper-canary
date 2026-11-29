s.d(l, { default: () => ei });
var n = s(477900),
    t = s(582128),
    a = s(503698),
    r = s.n(a),
    i = s(116903),
    c = s(305866),
    o = s(315629),
    d = s(534514),
    u = s(683438),
    j = s(821609),
    h = s(307301),
    x = s(95362),
    f = s(381991),
    m = s(855986),
    p = s(711014),
    g = s(287809),
    v = s(615890),
    y = s(996485),
    C = s(352571),
    N = s(313537),
    b = s(243065),
    k = s(860770),
    A = s(233470),
    w = s(260498),
    P = s(320448),
    E = s(847374),
    I = s(939249),
    S = s(834730),
    _ = s(866665),
    D = s(663341),
    z = s(152367),
    L = s(950305),
    O = s(682163),
    R = s(976860),
    U = s(71393),
    G = s(89310),
    K = s(575662),
    F = s(685105);
function M(e) {
    let { projects: l, pageSize: s, ...t } = e,
        { visibleItems: a, listRef: r, showMore: i } = (0, K.h)(l, -1, s);
    return (0, n.jsxs)(n.Fragment, {
        children: [
            (0, n.jsx)(F.A, { listRef: r, projects: a, ...t }),
            null != i ? (0, n.jsx)(K.$, { expanded: !1, onClick: i }) : null,
        ],
    });
}
var H = s(602991),
    T = s(751841),
    $ = s(539606),
    J = s(808214),
    V = s(340999),
    q = s(141513),
    X = s(434279),
    W = s(941985),
    Z = s(258576),
    B = s(792996),
    Q = s(891743);
let Y = "conjure-title-bar-popover";
function ee(e) {
    let { groupGuildId: l, ...s } = e,
        a = t.useCallback((e) => (0, n.jsx)(H.S, { project: e, guildId: l ?? (0, X.wu)(e) }), [l]),
        r = t.useCallback((e, s) => (0, H.V)(e, s, l ?? (0, X.wu)(s)), [l]);
    return (0, n.jsx)(M, {
        ...s,
        ownerPlacement: "trailing",
        ownerAvatarOnly: !0,
        renderProjectActions: a,
        onProjectContextMenu: r,
        pageSize: 5,
        listNavigatorId: Y,
    });
}
function el(e) {
    let {
            groupKey: l,
            title: s,
            icon: a,
            addLabel: r,
            onAdd: i,
            projects: c,
            forceExpanded: o,
            className: d,
            children: u,
        } = e,
        { collapsed: j, toggle: h } = (0, J.l)(l, o),
        x = (0, J.$)(c),
        f = t.useId(),
        m = j ? P.ChevronSmallRightIcon : E.ChevronSmallDownIcon;
    return (0, n.jsxs)("section", {
        "aria-label": s,
        className: d,
        children: [
            (0, n.jsxs)("div", {
                className: Q.wx,
                children: [
                    (0, n.jsx)("div", {
                        role: "heading",
                        "aria-level": 3,
                        className: Q.R_,
                        children: (0, n.jsxs)(I.D, {
                            className: Q.L$,
                            "aria-expanded": !j,
                            "aria-controls": f,
                            onClick: h,
                            children: [
                                a,
                                (0, n.jsx)(S.E, {
                                    variant: "body-sm/medium",
                                    color: "none",
                                    lineClamp: 1,
                                    className: Q.DD,
                                    children: s,
                                }),
                                (0, n.jsx)(m, { size: "xs", color: "currentColor", className: Q.ai }),
                            ],
                        }),
                    }),
                    j && null != x ? (0, n.jsx)(V.A, { activity: x, className: Q.Eb }) : null,
                    null != i && null != r
                        ? (0, n.jsx)(_.m, {
                              text: r,
                              position: "top",
                              ariaHidden: !0,
                              children: (0, n.jsx)(I.D, {
                                  className: Q.WQ,
                                  "aria-label": r,
                                  onClick: i,
                                  children: (0, n.jsx)(D.PlusLargeIcon, { size: "xs", color: "currentColor" }),
                              }),
                          })
                        : null,
                ],
            }),
            (0, n.jsx)("div", { id: f, hidden: j, className: Q.rf, children: j ? null : u }),
        ],
    });
}
function es(e) {
    let { projects: l, onNavigate: s } = e,
        a = B.intl.string(Z.default.iKycVJ),
        i = (0, m.bG)([g.default], () => g.default.getCurrentUser()?.id),
        c = t.useCallback((e) => null == (0, N.fL)(e) && e.owner_user_id === i, [i]),
        o = t.useCallback(
            (e) => {
                s();
                let l = (0, N.fL)(e);
                (0, R.pX)(null != l && null != U.A.getGuild(l) ? (0, T.Oj)(l, e.id) : (0, T.hU)(e.id), {
                    state: { conjureEntryPoint: "project_list" },
                });
            },
            [s],
        );
    return (0, n.jsxs)("section", {
        "aria-label": a,
        children: [
            (0, n.jsx)("div", {
                className: Q.wx,
                children: (0, n.jsxs)("div", {
                    role: "heading",
                    "aria-level": 3,
                    className: r()(Q.R_, Q.Pf),
                    children: [
                        (0, n.jsx)("span", {
                            className: Q.iA,
                            children: (0, n.jsx)(z.MagicWandIcon, { size: "xs", color: "currentColor" }),
                        }),
                        (0, n.jsx)(S.E, {
                            variant: "body-sm/medium",
                            color: "none",
                            lineClamp: 1,
                            className: Q.DD,
                            children: a,
                        }),
                    ],
                }),
            }),
            (0, n.jsx)("div", {
                className: Q.rf,
                children: (0, n.jsx)(ee, { projects: l, onSelect: o, hideOwner: c, showServer: !0 }),
            }),
        ],
    });
}
function en(e) {
    let { guildId: l, projects: s, forceExpanded: a, onNavigate: r } = e,
        i = (0, m.bG)([U.A], () => U.A.getGuild(l)),
        c = null != i,
        o = t.useCallback(() => {
            (r(), (0, G.f)(), (0, W.g)(l));
        }, [l, r]),
        d = t.useCallback(
            (e) => {
                (r(),
                    (0, R.pX)(c ? (0, T.Oj)(l, e.id) : (0, T.hU)(e.id), {
                        state: { conjureEntryPoint: "project_list" },
                    }));
            },
            [c, l, r],
        );
    return (0, n.jsx)(el, {
        groupKey: l,
        title: i?.name ?? B.intl.string(Z.default["6bhivN"]),
        icon:
            null != i
                ? (0, n.jsx)(O.Ay, { guild: i, size: O.Ay.Sizes.MINI, active: !0, className: Q.Kk, "aria-hidden": !0 })
                : void 0,
        addLabel: null != i ? B.intl.formatToPlainString(Z.default.xHB9JN, { name: i.name }) : void 0,
        onAdd: null != i ? o : void 0,
        projects: s,
        forceExpanded: a,
        children: (0, n.jsx)(ee, { projects: s, onSelect: d, groupGuildId: l }),
    });
}
function et(e) {
    let { groups: l, query: s, onNavigate: a } = e,
        r = (0, m.bG)([w.Ay], () => "success" === w.Ay.getOwnedProjectsFetchState()),
        i = "" !== s.trim(),
        { active: c, personal: o, collaborating: d, servers: u, hasProjects: j, hasPersonalProjects: h } = l,
        x = t.useMemo(() => [...o, ...d], [o, d]),
        p = t.useCallback(() => {
            (a(), (0, f.o)());
        }, [a]),
        g = t.useCallback(
            (e) => {
                (a(), (0, R.pX)((0, T.hU)(e.id), { state: { conjureEntryPoint: "project_list" } }));
            },
            [a],
        );
    return 0 === c.length && 0 === x.length && 0 === u.length && (i || j || !r)
        ? (0, n.jsx)(q.A, { hasProjects: j || (i && r), searchEmptyClassName: Q.kc })
        : (0, n.jsxs)("div", {
              className: Q.V0,
              children: [
                  c.length > 0 ? (0, n.jsx)(es, { projects: c, onNavigate: a }) : null,
                  !i || x.length > 0
                      ? (0, n.jsxs)(el, {
                            groupKey: $.y,
                            title: B.intl.string(Z.default.FVmAxT),
                            icon: (0, n.jsx)("span", {
                                className: Q.iA,
                                children: (0, n.jsx)(L.UserIcon, { size: "xs", color: "currentColor" }),
                            }),
                            addLabel: B.intl.string(Z.default["34+ZcS"]),
                            onAdd: p,
                            projects: x,
                            forceExpanded: i,
                            children: [
                                o.length > 0
                                    ? (0, n.jsx)(ee, { projects: o, onSelect: g, hideOwner: !0 })
                                    : i || !r || h
                                      ? null
                                      : (0, n.jsx)(S.E, {
                                            variant: "body-xs/normal",
                                            color: "text-subtle",
                                            className: Q.Ie,
                                            children: B.intl.string(Z.default.A3IHJD),
                                        }),
                                d.length > 0
                                    ? (0, n.jsx)(el, {
                                          groupKey: $.H,
                                          title: B.intl.string(Z.default.dOfCq0),
                                          projects: d,
                                          forceExpanded: i,
                                          className: Q.mK,
                                          children: (0, n.jsx)(ee, { projects: d, onSelect: g }),
                                      })
                                    : null,
                            ],
                        })
                      : null,
                  u.map((e) =>
                      (0, n.jsx)(
                          en,
                          { guildId: e.guildId, projects: e.projects, forceExpanded: i, onNavigate: a },
                          e.guildId,
                      ),
                  ),
              ],
          });
}
var ea = s(697623);
function er() {
    return Promise.resolve();
}
function ei(e) {
    let l,
        s,
        a,
        P,
        { onClose: E, onClosed: I, returnRef: S, ref: _ } = e,
        [D, z] = t.useState(""),
        L =
            ((l = (0, v.U)(k._)),
            (s = (0, C.A)(l, null)),
            (a = (0, m.yK)([p.Ay], () => p.Ay.getFlattenedGuildIds())),
            (P = (0, m.bG)([g.default], () => g.default.getCurrentUser()?.id)),
            t.useMemo(() => {
                let e = new Set(s.map((e) => e.id)),
                    n = (0, y.Z)(l, D);
                return {
                    active: n.filter((l) => e.has(l.id)),
                    ...(0, b.u)(
                        n.filter((l) => !e.has(l.id)),
                        a,
                        P,
                    ),
                    hasProjects: l.length > 0,
                    hasPersonalProjects: l.some((e) => null == (0, N.fL)(e) && e.owner_user_id === P),
                };
            }, [l, s, a, P, D]));
    t.useEffect(() => {
        w.Ay.hasFetchedOwnedProjects() || (0, A.listProjects)();
    }, []);
    let O = t.useCallback(() => {
            (E(), (0, f.o)());
        }, [E]),
        R = t.useCallback(() => z(""), []),
        U = t.useRef(null),
        G = t.useRef(null);
    t.useLayoutEffect(() => U.current?.focus(), []);
    let K = t.useCallback(() => G.current?.focus(), []),
        [F, M] = t.useState(!1);
    (t.useImperativeHandle(_, () => ({ close: () => M(!0) }), []),
        t.useLayoutEffect(() => {
            F && S.current?.focus();
        }, [F, S]),
        t.useEffect(() => {
            if (!F) return;
            let e = !0;
            return (
                !(async function () {
                    let l = U.current?.getAnimations() ?? [];
                    (await Promise.allSettled(l.map((e) => e.finished)), e && I());
                })(),
                () => {
                    e = !1;
                }
            );
        }, [F, I]));
    let {
            containerProps: { ref: H },
            focusNextItem: T,
            focusPreviousItem: $,
        } = (0, i.Ay)({ id: Y, isEnabled: !0, scrollToStart: er, scrollToEnd: er, onNavigatePreviousAtStart: K }),
        J = t.useCallback(
            (e) => {
                ("ArrowDown" !== e.key && "ArrowUp" !== e.key) ||
                    e.nativeEvent.isComposing ||
                    (e.preventDefault(), "ArrowDown" === e.key ? T() : $());
            },
            [T, $],
        );
    return (0, n.jsxs)(c.l, {
        "aria-label": B.intl.string(Z.default.uk6jhJ),
        className: r()(ea.oO, { [ea.ET]: F }),
        inert: F,
        returnRef: F ? void 0 : S,
        ref: U,
        onKeyDown: J,
        children: [
            (0, n.jsxs)(o.h, {
                color: "blue",
                className: ea.Mn,
                children: [
                    (0, n.jsx)(d.D, {
                        variant: "nitro-xs",
                        color: "text-default",
                        className: ea.R_,
                        children: B.intl.string(Z.default.ykCgos),
                    }),
                    (0, n.jsxs)("div", {
                        className: ea.o1,
                        children: [
                            (0, n.jsx)("div", {
                                className: ea.$P,
                                children: (0, n.jsx)(u.I, {
                                    query: D,
                                    onChange: z,
                                    onClear: R,
                                    size: "sm",
                                    ref: G,
                                    placeholder: B.intl.string(Z.default["2y8sUh"]),
                                    "aria-label": B.intl.string(Z.default.u0kEN9),
                                }),
                            }),
                            (0, n.jsx)(j.$, {
                                variant: "primary",
                                size: "sm",
                                icon: h.PlusSmallIcon,
                                text: B.intl.string(Z.default.zfRFcL),
                                onClick: O,
                            }),
                        ],
                    }),
                ],
            }),
            (0, n.jsx)(x.Ip, {
                className: ea.p_,
                fade: !0,
                children: (0, n.jsx)("div", {
                    ref: H,
                    children: (0, n.jsx)(et, { groups: L, query: D, onNavigate: E }),
                }),
            }),
        ],
    });
}
