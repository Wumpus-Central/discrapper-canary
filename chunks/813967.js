n.d(t, { default: () => en });
var l = n(477900),
    r = n(582128),
    s = n(503698),
    a = n.n(s),
    i = n(116903),
    o = n(621466),
    c = n(305866),
    u = n(152367),
    d = n(534514),
    j = n(866665),
    h = n(408278),
    f = n(26430),
    x = n(683438),
    m = n(95362);
n(245001);
var g = n(522493),
    p = n(984405),
    v = n(159925),
    A = n(381991),
    C = n(543332),
    y = n(233470),
    b = n(260498),
    k = n(16619),
    N = n(855986),
    w = n(366010),
    I = n(38021),
    E = n(950305),
    S = n(404778),
    D = n(682163),
    P = n(71393),
    z = n(900797),
    q = n(847374),
    K = n(939249),
    M = n(834730),
    O = n(215380),
    R = n(146587),
    T = n(5127);
function L(e) {
    let { expanded: t, onClick: n } = e,
        r = t ? z.ChevronSmallUpIcon : q.ChevronSmallDownIcon;
    return (0, l.jsxs)(K.D, {
        className: a()(T.ap, T.jP),
        "aria-expanded": t,
        onClick: n,
        children: [
            (0, l.jsx)("span", { className: T.DW, children: (0, l.jsx)(r, { size: "sm", color: "currentColor" }) }),
            (0, l.jsx)(M.E, {
                variant: "body-md/medium",
                color: "none",
                children: R.intl.string(t ? O.default["ErYwU+"] : O.default.RnfkKs),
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
            showAll: o,
        } = (function (e) {
            let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 8,
                [n, l] = r.useState(!1),
                s = r.useRef(null),
                a = r.useRef(null);
            return (r.useLayoutEffect(() => {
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
                          ((a.current = t), l(!0));
                      },
                  };
        })(t, n);
    return (0, l.jsxs)(l.Fragment, {
        children: [
            (0, l.jsx)(F.A, { listRef: i, projects: a, ...s }),
            null != o ? (0, l.jsx)(L, { expanded: !1, onClick: o }) : null,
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
        s = r.useCallback((e) => (0, l.jsx)(V.S, { project: e, guildId: t ?? (0, W.fL)(e) }), [t]),
        a = r.useCallback((e, n) => (0, V.V)(e, n, t ?? (0, W.fL)(n)), [t]);
    return (0, l.jsx)(H, {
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
        a = r.useCallback(
            (e) => {
                (n(), (0, J.D)(e));
            },
            [n],
        );
    return (0, l.jsx)(_.m, {
        title: R.intl.string(O.default.iKycVJ),
        icon: (0, l.jsx)("span", {
            className: Y.iA,
            children: (0, l.jsx)(u.MagicWandIcon, { size: "xs", color: "currentColor" }),
        }),
        children: (0, l.jsx)(Q, { projects: t, onSelect: a, hideOwner: s, showServer: !0 }),
    });
}
function $(e) {
    let { guildId: t, projects: n, forceExpanded: s, onNavigate: a } = e,
        i = (0, N.bG)([P.A], () => P.A.getGuild(t)),
        o = (0, J.V)(),
        c = r.useCallback(
            (e) => {
                (a(), (0, J.D)(e, t));
            },
            [t, a],
        );
    return (0, l.jsx)(_.A, {
        groupKey: t,
        title: i?.name ?? R.intl.string(O.default["6bhivN"]),
        icon:
            null != i
                ? (0, l.jsx)(D.Ay, { guild: i, size: D.Ay.Sizes.MINI, active: !0, className: Y.Kk, "aria-hidden": !0 })
                : void 0,
        projects: n,
        forceExpanded: s,
        children: (0, l.jsx)(Q, { projects: n, onSelect: c, groupGuildId: t, hideOwner: o }),
    });
}
function X(e) {
    let { groups: t, query: n, onNavigate: s } = e,
        i = (0, N.bG)([b.Ay], () => "success" === b.Ay.getOwnedProjectsFetchState()),
        o = "" !== n.trim(),
        { active: c, personal: u, collaborating: d, servers: j, hasProjects: h } = t,
        f = r.useMemo(() => [...u, ...d], [u, d]),
        x = (0, w.q)((0, I.wR)().theme),
        m = r.useCallback(
            (e) => {
                (s(), (0, J.D)(e));
            },
            [s],
        );
    return 0 === c.length && 0 === f.length && 0 === j.length
        ? (0, l.jsx)(G.A, { hasProjects: h || (o && i), searchEmptyClassName: Y.kc })
        : (0, l.jsxs)("div", {
              className: a()(Y.V0, { [Y._k]: x }),
              children: [
                  c.length > 0 ? (0, l.jsx)(Z, { projects: c, onNavigate: s }) : null,
                  f.length > 0
                      ? (0, l.jsxs)(_.A, {
                            groupKey: U.y,
                            title: R.intl.string(O.default.FVmAxT),
                            icon: (0, l.jsx)("span", {
                                className: Y.iA,
                                children: (0, l.jsx)(E.UserIcon, { size: "xs", color: "currentColor" }),
                            }),
                            projects: f,
                            forceExpanded: o,
                            children: [
                                u.length > 0 ? (0, l.jsx)(Q, { projects: u, onSelect: m, hideOwner: !0 }) : null,
                                d.length > 0
                                    ? (0, l.jsx)(_.A, {
                                          groupKey: U.H,
                                          title: R.intl.string(O.default.dOfCq0),
                                          projects: d,
                                          forceExpanded: o,
                                          className: Y.mK,
                                          children: (0, l.jsx)(Q, { projects: d, onSelect: m }),
                                      })
                                    : null,
                            ],
                        })
                      : null,
                  f.length > 0 && j.length > 0 ? (0, l.jsx)(S.c, {}) : null,
                  j.map((e) =>
                      (0, l.jsx)(
                          $,
                          { guildId: e.guildId, projects: e.projects, forceExpanded: o, onNavigate: s },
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
        [w, I] = r.useState(""),
        [E, S] = r.useState("user"),
        D = (0, k.z9)("ConjureTitleBarPopover"),
        P = "user" === E || D.some((e) => e.id === E) ? E : "user",
        {
            busy: z,
            promptBoxProps: q,
            importInput: K,
        } = (0, v.A)("user" === P ? null : P, t, void 0, { listenToFocusRequest: !1 }),
        M = (0, C.A)(w);
    r.useEffect(() => {
        b.Ay.hasFetchedOwnedProjects() || (0, y.listMyProjects)();
    }, []);
    let T = r.useCallback(() => {
            (t(), (0, A.A)(null));
        }, [t]),
        L = R.intl.string(O.default.ODwQZP),
        F = r.useCallback(() => I(""), []),
        H = r.useRef(null),
        V = r.useRef(null);
    r.useLayoutEffect(() => H.current?.focus(), []);
    let U = r.useCallback(() => V.current?.focus(), []),
        [_, G] = r.useState(!1);
    (r.useImperativeHandle(N, () => ({ close: () => G(!0) }), []),
        r.useLayoutEffect(() => {
            _ && s.current?.focus();
        }, [_, s]),
        r.useEffect(() => {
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
        Q = r.useCallback(
            (e) => {
                ("ArrowDown" !== e.key && "ArrowUp" !== e.key) ||
                    e.nativeEvent.isComposing ||
                    !(0, o.vq)(e.target, HTMLElement) ||
                    null == H.current ||
                    !H.current.contains(e.target) ||
                    (0, o.vq)(e.target, HTMLTextAreaElement) ||
                    null != e.target.closest('[role="menu"], [role="listbox"], [data-conjure-target-picker]') ||
                    (e.preventDefault(), "ArrowDown" === e.key ? W() : Y());
            },
            [W, Y],
        );
    return (0, l.jsxs)(c.l, {
        "aria-label": R.intl.string(O.default.uk6jhJ),
        className: a()(ee.oO, { [ee.ET]: _ }),
        inert: _,
        returnRef: _ ? void 0 : s,
        ref: H,
        onKeyDown: Q,
        children: [
            (0, l.jsxs)("header", {
                className: ee.wx,
                children: [
                    (0, l.jsxs)("div", {
                        className: ee.DD,
                        children: [
                            (0, l.jsx)(u.MagicWandIcon, {
                                size: "refresh_sm",
                                color: "currentColor",
                                "aria-hidden": !0,
                            }),
                            (0, l.jsx)(d.D, {
                                variant: "body-md/medium",
                                color: "text-default",
                                children: R.intl.string(O.default.uk6jhJ),
                            }),
                        ],
                    }),
                    (0, l.jsx)(j.m, {
                        text: L,
                        position: "bottom",
                        asContainer: !0,
                        ariaHidden: !0,
                        children: (0, l.jsx)(h.K, {
                            icon: f.MaximizeIcon,
                            variant: "icon-only",
                            size: "sm",
                            "aria-label": L,
                            onClick: T,
                        }),
                    }),
                ],
            }),
            (0, l.jsx)("div", {
                className: ee.$P,
                children: (0, l.jsx)(x.I, {
                    query: w,
                    onChange: I,
                    onClear: F,
                    size: "sm",
                    ref: V,
                    placeholder: R.intl.string(O.default["2y8sUh"]),
                    "aria-label": R.intl.string(O.default.u0kEN9),
                }),
            }),
            (0, l.jsxs)("div", {
                className: ee.qI,
                children: [
                    (0, l.jsx)(m.Ip, {
                        className: ee.p_,
                        fade: !0,
                        children: (0, l.jsx)("div", {
                            ref: J,
                            children: (0, l.jsx)(X, { groups: M, query: w, onNavigate: t }),
                        }),
                    }),
                    (0, l.jsx)("div", { className: ee.hf, "aria-hidden": !0 }),
                ],
            }),
            (0, l.jsxs)("div", {
                className: ee.DA,
                children: [
                    (0, l.jsx)(g.A, {
                        ...q,
                        variant: "popover",
                        placeholder: R.intl.string(O.default.Hy0OLY),
                        targetPicker: (0, l.jsx)(p.A, { target: P, guilds: D, onChange: S, disabled: z }),
                    }),
                    K,
                ],
            }),
        ],
    });
}
