r.d(t, { default: () => L });
var s = r(477900),
    a = r(582128),
    l = r(503698),
    n = r.n(l),
    i = r(116903),
    o = r(621466),
    c = r(305866),
    u = r(152367),
    d = r(534514),
    f = r(866665),
    h = r(408278),
    m = r(26430),
    p = r(683438),
    j = r(95362);
r(245001);
var v = r(522493),
    g = r(984405),
    x = r(734239),
    k = r(381991),
    y = r(543332),
    b = r(233470),
    C = r(260498),
    N = r(16619),
    A = r(366010),
    w = r(38021),
    E = r(884085),
    P = r(971197),
    D = r(891743);
let q = "conjure-title-bar-popover";
function S(e) {
    let { groups: t, query: r, onNavigate: l } = e,
        i = (0, A.q)((0, w.wR)().theme),
        o = a.useCallback(
            (e, t) => {
                (l(), (0, P.D)(e, t));
            },
            [l],
        );
    return (0, s.jsx)(E.A, {
        groups: t,
        query: r,
        listNavigatorId: q,
        onSelectProject: o,
        showEmptySearchWhenNoProjects: !0,
        className: n()(D.V0, { [D._k]: i }),
        searchEmptyClassName: D.kc,
    });
}
var T = r(215380),
    I = r(146587),
    z = r(697623);
function H() {
    return Promise.resolve();
}
function L(e) {
    let { onClose: t, onClosed: r, returnRef: l, ref: A } = e,
        [w, E] = a.useState(""),
        [P, D] = a.useState("user"),
        L = (0, N.z9)("ConjureTitleBarPopover"),
        M = "user" === P || L.some((e) => e.id === P) ? P : "user",
        {
            busy: R,
            promptBoxProps: _,
            importInput: O,
        } = (0, x.A)("user" === M ? null : M, t, { listenToFocusRequest: !1 }),
        F = (0, y.A)(w);
    a.useEffect(() => {
        C.Ay.hasFetchedOwnedProjects() || (0, b.listMyProjects)();
    }, []);
    let J = a.useCallback(() => {
            (t(), (0, k.A)(null));
        }, [t]),
        K = I.intl.string(T.default.ODwQZP),
        U = a.useCallback(() => E(""), []),
        W = a.useRef(null),
        B = a.useRef(null);
    a.useLayoutEffect(() => W.current?.focus(), []);
    let Q = a.useCallback(() => B.current?.focus(), []),
        [V, Y] = a.useState(!1);
    (a.useImperativeHandle(A, () => ({ close: () => Y(!0) }), []),
        a.useLayoutEffect(() => {
            V && l.current?.focus();
        }, [V, l]),
        a.useEffect(() => {
            if (!V) return;
            let e = !0;
            return (
                !(async function () {
                    let t = W.current?.getAnimations() ?? [];
                    (await Promise.allSettled(t.map((e) => e.finished)), e && r());
                })(),
                () => {
                    e = !1;
                }
            );
        }, [V, r]));
    let {
            containerProps: { ref: Z },
            focusNextItem: $,
            focusPreviousItem: G,
        } = (0, i.Ay)({ id: q, isEnabled: !0, scrollToStart: H, scrollToEnd: H, onNavigatePreviousAtStart: Q }),
        X = a.useCallback(
            (e) => {
                ("ArrowDown" !== e.key && "ArrowUp" !== e.key) ||
                    e.nativeEvent.isComposing ||
                    !(0, o.vq)(e.target, HTMLElement) ||
                    null == W.current ||
                    !W.current.contains(e.target) ||
                    (0, o.vq)(e.target, HTMLTextAreaElement) ||
                    null != e.target.closest('[role="menu"], [role="listbox"], [data-conjure-target-picker]') ||
                    (e.preventDefault(), "ArrowDown" === e.key ? $() : G());
            },
            [$, G],
        );
    return (0, s.jsxs)(c.l, {
        "aria-label": I.intl.string(T.default.uk6jhJ),
        className: n()(z.oO, { [z.ET]: V }),
        inert: V,
        returnRef: V ? void 0 : l,
        ref: W,
        onKeyDown: X,
        children: [
            (0, s.jsxs)("header", {
                className: z.wx,
                children: [
                    (0, s.jsxs)("div", {
                        className: z.DD,
                        children: [
                            (0, s.jsx)("span", {
                                className: z.gr,
                                "aria-hidden": !0,
                                children: (0, s.jsx)(u.MagicWandIcon, { size: "refresh_sm", color: "currentColor" }),
                            }),
                            (0, s.jsx)(d.D, {
                                variant: "body-md/medium",
                                color: "text-default",
                                children: I.intl.string(T.default.uk6jhJ),
                            }),
                        ],
                    }),
                    (0, s.jsx)(f.m, {
                        text: K,
                        position: "bottom",
                        asContainer: !0,
                        ariaHidden: !0,
                        children: (0, s.jsx)(h.K, {
                            icon: m.MaximizeIcon,
                            variant: "icon-only",
                            size: "sm",
                            "aria-label": K,
                            onClick: J,
                        }),
                    }),
                ],
            }),
            (0, s.jsx)("div", {
                className: z.$P,
                children: (0, s.jsx)(p.I, {
                    query: w,
                    onChange: E,
                    onClear: U,
                    size: "sm",
                    ref: B,
                    placeholder: I.intl.string(T.default["2y8sUh"]),
                    "aria-label": I.intl.string(T.default.u0kEN9),
                }),
            }),
            (0, s.jsxs)("div", {
                className: z.qI,
                children: [
                    (0, s.jsx)(j.Ip, {
                        className: z.p_,
                        fade: !0,
                        children: (0, s.jsx)("div", {
                            ref: Z,
                            children: (0, s.jsx)(S, { groups: F, query: w, onNavigate: t }),
                        }),
                    }),
                    (0, s.jsx)("div", { className: z.hf, "aria-hidden": !0 }),
                ],
            }),
            (0, s.jsxs)("div", {
                className: z.DA,
                children: [
                    (0, s.jsx)(v.A, {
                        ..._,
                        variant: "popover",
                        placeholder: I.intl.string(T.default.Hy0OLY),
                        targetPicker: (0, s.jsx)(g.A, { target: M, guilds: L, onChange: D, disabled: R }),
                    }),
                    O,
                ],
            }),
        ],
    });
}
