n.d(t, { default: () => en });
var r = n(477900),
    l = n(582128),
    s = n(503698),
    a = n.n(s),
    i = n(116903),
    c = n(621466),
    o = n(305866),
    u = n(152367),
    d = n(534514),
    j = n(866665),
    h = n(408278),
    f = n(26430),
    x = n(683438),
    m = n(95362);
n(245001);
var p = n(522493),
    g = n(984405),
    v = n(734239),
    A = n(381991),
    C = n(543332),
    k = n(233470),
    y = n(260498),
    b = n(16619),
    N = n(855986),
    w = n(406810),
    I = n(366010),
    E = n(38021),
    S = n(950305),
    D = n(682163),
    P = n(71393),
    z = n(900797),
    q = n(847374),
    K = n(939249),
    O = n(834730),
    R = n(215380),
    T = n(146587),
    L = n(5127);
function M(e) {
    let { expanded: t, onClick: n } = e,
        l = t ? z.ChevronSmallUpIcon : q.ChevronSmallDownIcon;
    return (0, r.jsxs)(K.D, {
        className: a()(L.ap, L.jP),
        "aria-expanded": t,
        onClick: n,
        children: [
            (0, r.jsx)("span", { className: L.DW, children: (0, r.jsx)(l, { size: "sm", color: "currentColor" }) }),
            (0, r.jsx)(O.E, {
                variant: "body-md/medium",
                color: "none",
                children: T.intl.string(t ? R.default["ErYwU+"] : R.default.RnfkKs),
            }),
        ],
    });
}
var F = n(459501);
function H(e) {
    let { projects: t, pageSize: n, ...s } = e,
        {
            visibleItems: a,
            listRef: i,
            showAll: c,
        } = (function (e) {
            let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 8,
                [n, r] = l.useState(!1),
                s = l.useRef(null),
                a = l.useRef(null);
            return (l.useLayoutEffect(() => {
                if (null == a.current) return;
                let e = s.current?.children[a.current]?.querySelector('[role="button"], button');
                if (((a.current = null), null == e)) return;
                e.focus();
                let t = requestAnimationFrame(() => {
                    e.isConnected && e.focus();
                });
                return () => cancelAnimationFrame(t);
            }, [n]),
            n || e.length <= t)
                ? { visibleItems: e, listRef: s, showAll: null }
                : {
                      visibleItems: e.slice(0, t),
                      listRef: s,
                      showAll: () => {
                          ((a.current = t), r(!0));
                      },
                  };
        })(t, n);
    return (0, r.jsxs)(r.Fragment, {
        children: [
            (0, r.jsx)(F.A, { listRef: i, projects: a, ...s }),
            null != c ? (0, r.jsx)(M, { expanded: !1, onClick: c }) : null,
        ],
    });
}
var V = n(602991),
    U = n(539606),
    _ = n(814019),
    G = n(141513),
    J = n(971197),
    W = n(313537),
    Y = n(891743);
let B = "conjure-title-bar-popover";
function Q(e) {
    let { groupGuildId: t, ...n } = e,
        s = l.useCallback((e) => (0, r.jsx)(V.S, { project: e, guildId: t ?? (0, W.fL)(e) }), [t]),
        a = l.useCallback((e, n) => (0, V.V)(e, n, t ?? (0, W.fL)(n)), [t]);
    return (0, r.jsx)(H, {
        ...n,
        wide: !0,
        renderProjectActions: s,
        onProjectContextMenu: a,
        pageSize: 5,
        listNavigatorId: B,
    });
}
function Z(e) {
    let { projects: t, onNavigate: n } = e,
        s = (0, J.V)(),
        a = l.useCallback(
            (e) => {
                (n(), (0, J.D)(e));
            },
            [n],
        );
    return (0, r.jsx)(_.m, {
        title: T.intl.string(R.default.iKycVJ),
        icon: (0, r.jsx)("span", {
            className: Y.iA,
            children: (0, r.jsx)(w.ClockIcon, { size: "xs", color: "currentColor" }),
        }),
        children: (0, r.jsx)(Q, { projects: t, onSelect: a, hideOwner: s, showServer: !0 }),
    });
}
function $(e) {
    let { guildId: t, projects: n, forceExpanded: s, onNavigate: a } = e,
        i = (0, N.bG)([P.A], () => P.A.getGuild(t)),
        c = (0, J.V)(),
        o = l.useCallback(
            (e) => {
                (a(), (0, J.D)(e, t));
            },
            [t, a],
        );
    return (0, r.jsx)(_.A, {
        groupKey: t,
        title: i?.name ?? T.intl.string(R.default["6bhivN"]),
        icon:
            null != i
                ? (0, r.jsx)(D.Ay, { guild: i, size: D.Ay.Sizes.MINI, active: !0, className: Y.Kk, "aria-hidden": !0 })
                : void 0,
        projects: n,
        forceExpanded: s,
        children: (0, r.jsx)(Q, { projects: n, onSelect: o, groupGuildId: t, hideOwner: c }),
    });
}
function X(e) {
    let { groups: t, query: n, onNavigate: s } = e,
        i = (0, N.bG)([y.Ay], () => "success" === y.Ay.getOwnedProjectsFetchState()),
        c = "" !== n.trim(),
        { active: o, personal: u, collaborating: d, servers: j, hasProjects: h } = t,
        f = l.useMemo(() => [...u, ...d], [u, d]),
        x = (0, I.q)((0, E.wR)().theme),
        m = l.useCallback(
            (e) => {
                (s(), (0, J.D)(e));
            },
            [s],
        );
    return 0 === o.length && 0 === f.length && 0 === j.length
        ? (0, r.jsx)(G.A, { hasProjects: h || (c && i), searchEmptyClassName: Y.kc })
        : (0, r.jsxs)("div", {
              className: a()(Y.V0, { [Y._k]: x }),
              children: [
                  o.length > 0 ? (0, r.jsx)(Z, { projects: o, onNavigate: s }) : null,
                  f.length > 0
                      ? (0, r.jsxs)(_.A, {
                            groupKey: U.y,
                            title: T.intl.string(R.default.FVmAxT),
                            icon: (0, r.jsx)("span", {
                                className: Y.iA,
                                children: (0, r.jsx)(S.UserIcon, { size: "xs", color: "currentColor" }),
                            }),
                            projects: f,
                            forceExpanded: c,
                            children: [
                                u.length > 0 ? (0, r.jsx)(Q, { projects: u, onSelect: m, hideOwner: !0 }) : null,
                                d.length > 0
                                    ? (0, r.jsx)(_.A, {
                                          groupKey: U.H,
                                          title: T.intl.string(R.default.dOfCq0),
                                          projects: d,
                                          forceExpanded: c,
                                          className: Y.mK,
                                          children: (0, r.jsx)(Q, { projects: d, onSelect: m }),
                                      })
                                    : null,
                            ],
                        })
                      : null,
                  j.map((e) =>
                      (0, r.jsx)(
                          $,
                          { guildId: e.guildId, projects: e.projects, forceExpanded: c, onNavigate: s },
                          e.guildId,
                      ),
                  ),
              ],
          });
}
var ee = n(697623);
function et() {
    return Promise.resolve();
}
function en(e) {
    let { onClose: t, onClosed: n, returnRef: s, ref: N } = e,
        [w, I] = l.useState(""),
        [E, S] = l.useState("user"),
        D = (0, b.z9)("ConjureTitleBarPopover"),
        P = "user" === E || D.some((e) => e.id === E) ? E : "user",
        {
            busy: z,
            promptBoxProps: q,
            importInput: K,
        } = (0, v.A)("user" === P ? null : P, t, { listenToFocusRequest: !1 }),
        O = (0, C.A)(w);
    l.useEffect(() => {
        y.Ay.hasFetchedOwnedProjects() || (0, k.listMyProjects)();
    }, []);
    let L = l.useCallback(() => {
            (t(), (0, A.A)(null));
        }, [t]),
        M = T.intl.string(R.default.ODwQZP),
        F = l.useCallback(() => I(""), []),
        H = l.useRef(null),
        V = l.useRef(null);
    l.useLayoutEffect(() => H.current?.focus(), []);
    let U = l.useCallback(() => V.current?.focus(), []),
        [_, G] = l.useState(!1);
    (l.useImperativeHandle(N, () => ({ close: () => G(!0) }), []),
        l.useLayoutEffect(() => {
            _ && s.current?.focus();
        }, [_, s]),
        l.useEffect(() => {
            if (!_) return;
            let e = !0;
            return (
                !(async function () {
                    let t = H.current?.getAnimations() ?? [];
                    (await Promise.allSettled(t.map((e) => e.finished)), e && n());
                })(),
                () => {
                    e = !1;
                }
            );
        }, [_, n]));
    let {
            containerProps: { ref: J },
            focusNextItem: W,
            focusPreviousItem: Y,
        } = (0, i.Ay)({ id: B, isEnabled: !0, scrollToStart: et, scrollToEnd: et, onNavigatePreviousAtStart: U }),
        Q = l.useCallback(
            (e) => {
                ("ArrowDown" !== e.key && "ArrowUp" !== e.key) ||
                    e.nativeEvent.isComposing ||
                    !(0, c.vq)(e.target, HTMLElement) ||
                    null == H.current ||
                    !H.current.contains(e.target) ||
                    (0, c.vq)(e.target, HTMLTextAreaElement) ||
                    null != e.target.closest('[role="menu"], [role="listbox"], [data-conjure-target-picker]') ||
                    (e.preventDefault(), "ArrowDown" === e.key ? W() : Y());
            },
            [W, Y],
        );
    return (0, r.jsxs)(o.l, {
        "aria-label": T.intl.string(R.default.uk6jhJ),
        className: a()(ee.oO, { [ee.ET]: _ }),
        inert: _,
        returnRef: _ ? void 0 : s,
        ref: H,
        onKeyDown: Q,
        children: [
            (0, r.jsxs)("header", {
                className: ee.wx,
                children: [
                    (0, r.jsxs)("div", {
                        className: ee.DD,
                        children: [
                            (0, r.jsx)("span", {
                                className: ee.gr,
                                "aria-hidden": !0,
                                children: (0, r.jsx)(u.MagicWandIcon, { size: "refresh_sm", color: "currentColor" }),
                            }),
                            (0, r.jsx)(d.D, {
                                variant: "body-md/medium",
                                color: "text-default",
                                children: T.intl.string(R.default.uk6jhJ),
                            }),
                        ],
                    }),
                    (0, r.jsx)(j.m, {
                        text: M,
                        position: "bottom",
                        asContainer: !0,
                        ariaHidden: !0,
                        children: (0, r.jsx)(h.K, {
                            icon: f.MaximizeIcon,
                            variant: "icon-only",
                            size: "sm",
                            "aria-label": M,
                            onClick: L,
                        }),
                    }),
                ],
            }),
            (0, r.jsx)("div", {
                className: ee.$P,
                children: (0, r.jsx)(x.I, {
                    query: w,
                    onChange: I,
                    onClear: F,
                    size: "sm",
                    ref: V,
                    placeholder: T.intl.string(R.default["2y8sUh"]),
                    "aria-label": T.intl.string(R.default.u0kEN9),
                }),
            }),
            (0, r.jsxs)("div", {
                className: ee.qI,
                children: [
                    (0, r.jsx)(m.Ip, {
                        className: ee.p_,
                        fade: !0,
                        children: (0, r.jsx)("div", {
                            ref: J,
                            children: (0, r.jsx)(X, { groups: O, query: w, onNavigate: t }),
                        }),
                    }),
                    (0, r.jsx)("div", { className: ee.hf, "aria-hidden": !0 }),
                ],
            }),
            (0, r.jsxs)("div", {
                className: ee.DA,
                children: [
                    (0, r.jsx)(p.A, {
                        ...q,
                        variant: "popover",
                        placeholder: T.intl.string(R.default.Hy0OLY),
                        targetPicker: (0, r.jsx)(g.A, { target: P, guilds: D, onChange: S, disabled: z }),
                    }),
                    K,
                ],
            }),
        ],
    });
}
