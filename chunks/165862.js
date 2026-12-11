(n.d(t, { W: () => eA, X: () => ef }), n(321073));
var i,
    r = n(477900),
    a = n(582128),
    s = n(503698),
    l = n.n(s),
    o = n(812729),
    d = n.n(o),
    c = n(741918),
    u = (((i = {}).UPDATE_ITEMS = "UPDATE_ITEMS"), (i.SET_FOCUS_PATH = "SET_FOCUS_PATH"), i);
function _(e, t) {
    return e.findIndex((e) => t === e.key);
}
function E(e) {
    return e.focusPath[e.focusPath.length - 1];
}
function A(e) {
    let t = e.items;
    for (let n = 0; n < e.focusPath.length - 1; n++) {
        if (null == t) return;
        let i = _(t, e.focusPath[n]);
        t = t[i].children;
    }
    return t;
}
function f(e, t) {
    let n = e,
        i = [];
    for (let e = 0; e < t.length && null != n; e++) {
        let r = t[e],
            a = _(n, r);
        if (a < 0 || a >= n.length) {
            let e = n[0];
            null != e && i.push(e.key);
            break;
        }
        (i.push(r), (n = n[a].children));
    }
    return i;
}
function h(e) {
    let t = E(e),
        n = A(e);
    return null == n ? -1 : _(n, t);
}
function I(e, t) {
    switch (t.type) {
        case c.X2.NAVIGATE_UP:
            let n = E(e),
                i = A(e);
            if (null == i) return e;
            let r = (_(i, n) - 1) % i.length;
            if ((r < 0 && (r = i.length - 1), null == i[r])) return e;
            let a = { ...e, focusPath: [...e.focusPath.slice(0, -1), i[r].key] };
            return { ...a, focusIndex: h(a) };
        case c.X2.NAVIGATE_DOWN:
            let s = E(e),
                l = A(e);
            if (null == l) return e;
            let o = (_(l, s) + 1) % l.length;
            if (null == l[o]) return e;
            let d = { ...e, focusPath: [...e.focusPath.slice(0, -1), l[o].key] };
            return { ...d, focusIndex: h(d) };
        case c.X2.NAVIGATE_IN:
            return (function (e) {
                let t = E(e),
                    n = A(e);
                if (null == n) return e;
                let i = n[_(n, t)],
                    r = i?.children?.[0];
                if (null == r) return e;
                let a = { ...e, focusPath: [...e.focusPath, r.key] };
                return { ...a, focusIndex: h(a) };
            })(e);
        case c.X2.NAVIGATE_OUT:
            if (e.focusPath.length <= 1) return e;
            let u = { ...e, focusPath: e.focusPath.slice(0, -1) };
            return { ...u, focusIndex: h(u) };
        case "UPDATE_ITEMS":
            return (function (e, t) {
                let { items: n } = t,
                    i = { ...e, items: n, focusPath: f(n, e.focusPath) };
                return { ...i, focusIndex: h(i) };
            })(e, t);
        case "SET_FOCUS_PATH":
            return (function (e, t) {
                let { path: n } = t,
                    i = { ...e, focusPath: f(e.items, n) };
                return { ...i, focusIndex: h(i) };
            })(e, t);
        case c.X2.SELECT_FOCUSED_ITEM:
            return e;
        default:
            throw Error(`Menu navigator was given an unhandled action ${t.type}`);
    }
}
var p = n(602034),
    m = n(508382),
    g = n(315710),
    T = n(95362),
    S = n(289873),
    N = n(955572),
    C = n(775602);
let O = (0, n(945810).mj)({
    name: "2025-11-mana-context-menu",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 1: { enabled: !0 } },
});
function R(e) {
    return O.useConfig({ location: e }).enabled;
}
var y = n(477782),
    L = n(900283),
    b = n(798819);
function D() {
    let e = R("MenuSeparator");
    return (0, r.jsx)("div", {
        role: "separator",
        className: b.separator,
        style: { "--custom-menu-separator-margin": e ? "8px 0" : "8px" },
    });
}
var v = n(646514);
let P = {
        default: b.colorDefault,
        brand: b.colorBrand,
        danger: b.colorDanger,
        premium: b.colorPremium,
        "premium-gradient": b.colorPremiumGradient,
        success: b.colorSuccess,
    },
    M = -(v.A.modules.menu.BORDER_WIDTH.resolve() + v.A.modules.menu.SCROLLER_BLOCK_PADDING.resolve());
function U(e) {
    let { contents: t, label: n, className: i, color: a = "default" } = e;
    return 0 === t.length
        ? null
        : (0, r.jsxs)("div", {
              "aria-label": n,
              role: "group",
              className: i,
              children: [
                  null != n
                      ? (0, r.jsx)("div", { className: l()(b.groupLabel, b.hideInteraction, P[a]), children: n })
                      : null,
                  t,
              ],
          });
}
var w = n(939249),
    G = n(834730),
    x = n(805251),
    k = n(320448);
function F(e, t) {
    return "function" == typeof e ? e(t) : e;
}
function B(e) {
    C.Ay.keyboardModeEnabled && e.current?.scrollIntoView({ block: "nearest" });
}
var V = n(745396),
    H = n(379261);
function j(e) {
    return R("MenuLabel") ? (0, r.jsx)(H.r, { children: e.children }) : e.children;
}
var W = n(844222),
    Y = n(545442),
    K = n(935154),
    $ = n(486020);
function z(e) {
    let { accessory: t, isFocused: n } = e,
        { reducedMotion: i } = a.useContext(W.C);
    switch (t.type) {
        case "icon": {
            let { type: e, icon: n, color: i = "currentColor", className: a, ...s } = t;
            return (0, r.jsx)("div", {
                className: b.iconContainerLeft,
                children: (0, r.jsx)(n, { "aria-hidden": !0, color: i, ...s, className: l()(b.icon, a) }),
            });
        }
        case "emoji": {
            let e = (function (e, t, n) {
                let { emojiId: i, src: r, animated: a = !1 } = e;
                return null != i ? $.Ay.getEmojiURL({ id: i, animated: a && (!n || t), size: 18 }) : r;
            })(t, n, i.enabled);
            return (0, r.jsx)("div", {
                className: b.iconContainerLeft,
                children: (0, r.jsx)("img", { "aria-hidden": !0, alt: "", src: e, className: b.emojiIcon }),
            });
        }
        case "image":
            return (0, r.jsx)("img", { "aria-hidden": !0, alt: "", src: t.src, className: b.imageAccessory });
        case "avatar":
            return (0, r.jsx)("img", { "aria-hidden": !0, alt: "", src: t.src, className: b.avatarAccessory });
        case "roleDot": {
            let { variant: e, color: n, colors: i } = t;
            return (0, r.jsx)("div", {
                className: b.roleDotAccessory,
                children:
                    "dot" === e
                        ? (0, r.jsx)(Y.W, { color: n, colors: i, background: !1, tooltip: !1 })
                        : (0, r.jsx)(Y.R, { color: n, colors: i ?? null }),
            });
        }
        case "status": {
            let { status: e } = t;
            return (0, r.jsx)("div", {
                className: b.statusAccessory,
                children: (0, r.jsx)(K.nW, { status: e, size: 10 }),
            });
        }
        case "guildTag":
            return (0, r.jsx)("div", { className: b.guildTagAccessory, children: t.element });
    }
}
function X(e) {
    let { indicator: t } = e,
        { type: n, icon: i, color: a = "currentColor", className: s, ...o } = t;
    return (0, r.jsx)("div", {
        className: b.iconContainer,
        children: (0, r.jsx)(i, { "aria-hidden": !0, color: a, ...o, className: l()(b.icon, s) }),
    });
}
var q = n(869431);
function Q(e) {
    let {
            color: t = "default",
            label: n,
            void_label: i,
            icon: s,
            iconLeft: o,
            leadingAccessory: d,
            trailingIndicator: c,
            shortcut: u,
            subtext: _,
            subtextLineClamp: E,
            hasSubmenu: A,
            loading: f,
            badge: h,
            disabled: I,
            isFocused: p,
            menuItemProps: m,
            action: g,
            onClose: T,
            onFocus: N,
            className: C,
            focusedClassName: O,
            dontCloseOnActionIfHoldingShiftKey: y,
            dontCloseOnAction: D,
            iconProps: v,
        } = e,
        { onSelect: M, onInteraction: U } = a.useContext(L.x),
        H = a.useRef(null),
        W = R("MenuItem"),
        Y = a.useCallback(
            (e) => {
                if ((U?.({ type: L.Q.DEFAULT }), null == g)) return !1;
                ((e.shiftKey && y) || D || T(),
                    e.persist(),
                    M?.(),
                    (e.nativeEvent.view ?? window).requestAnimationFrame(() => g(e)));
            },
            [g, T, M, y, D, U],
        );
    return (
        a.useEffect(() => {
            p && (B(H), N?.());
        }, [p, N]),
        (0, r.jsxs)(w.D, {
            innerRef: H,
            className: l()(b.item, b.labelContainer, q.nM, P[t], C, { [b.disabled]: I, [b.focused]: p, [O ?? ""]: p }),
            onClick: I ? void 0 : Y,
            "aria-disabled": I,
            ...m,
            "data-menu-item": "true",
            "data-marquee-active": p,
            children: [
                W || d?.type === "status"
                    ? null != d && (0, r.jsx)(z, { accessory: d, isFocused: p })
                    : (0, V.O)(o)
                      ? o
                      : null != o &&
                        (0, r.jsx)("div", {
                            className: b.iconContainerLeft,
                            children: (0, r.jsx)(o, {
                                color: "currentColor",
                                ...v,
                                className: l()(b.icon, v?.className),
                            }),
                        }),
                (0, r.jsxs)("div", {
                    className: b.label,
                    children: [
                        (0, r.jsx)(j, { children: F(i ?? n, e) }),
                        null != _ &&
                            (0, r.jsx)(G.E, {
                                variant: "body-xs/normal",
                                className: l()(b.subtext, { [b.subtextLineClamp]: null != E }),
                                lineClamp: E,
                                children: _,
                            }),
                    ],
                }),
                null != u && (0, r.jsx)("div", { className: b.shortcutContainer, children: u }),
                null != h &&
                    (0, r.jsx)("div", {
                        className: b.badgeContainer,
                        children:
                            "object" == typeof h && "type" in h
                                ? (0, r.jsx)(x.E, { ...h })
                                : (0, r.jsx)(x.E, { type: h }),
                    }),
                f &&
                    (0, r.jsx)("div", {
                        className: b.iconContainer,
                        children: (0, r.jsx)(S.y, { type: S.y.Type.PULSING_ELLIPSIS }),
                    }),
                W
                    ? null != c && (0, r.jsx)(X, { indicator: c })
                    : (0, V.O)(s)
                      ? s
                      : null != s &&
                        (0, r.jsx)("div", {
                            className: b.iconContainer,
                            children: (0, r.jsx)(s, {
                                color: "currentColor",
                                ...v,
                                className: l()(b.icon, v?.className),
                            }),
                        }),
                A &&
                    (0, r.jsx)("div", {
                        className: b.iconContainer,
                        children: (0, r.jsx)(k.ChevronSmallRightIcon, {
                            size: "md",
                            color: "currentColor",
                            className: b.caret,
                        }),
                    }),
            ],
        })
    );
}
var Z = n(962125);
function J(e) {
    let { parentItem: t, isFocused: n, menuSubmenuProps: i, rows: s, rowHeight: l, onScroll: o, listClassName: d } = e,
        c = a.useRef(null),
        u = a.useRef(null),
        { isUsingKeyboardNavigation: _, focusIndex: E, ...A } = i;
    (a.useLayoutEffect(() => {
        n && c.current?.focus();
    }, [n]),
        a.useEffect(() => {
            n && E >= 0 && _ && u.current?.scrollRowIntoView(E);
        }, [n, _, E]));
    let f = a.useCallback((e) => s[e], [s]);
    return (0, r.jsx)(m.Ow, {
        spacing: 4,
        placement: "right-start",
        autoFlip: !0,
        portal: !1,
        viewportPadding: 48,
        shiftPadding: 8,
        maxHeight: 360,
        renderLayer: function () {
            return (
                s.length > 0 &&
                (0, r.jsx)("div", {
                    className: b.submenuPaddingContainer,
                    children: (0, r.jsx)("div", {
                        className: b.submenu,
                        ...A,
                        ref: c,
                        children: (0, r.jsx)(Z.A, {
                            ref: u,
                            className: d,
                            listPadding: [6, 0, 6, 8],
                            onScroll: o,
                            renderRow: f,
                            rowCount: s.length,
                            rowHeight: l,
                        }),
                    }),
                })
            );
        },
        children: (e) => {
            let { ref: n, props: i } = e;
            return (0, r.jsx)("div", { ref: n, ...i, children: t });
        },
    });
}
let ee = a.createContext("right-start");
function et(e) {
    let t = a.useContext(ee),
        { subMenuClassName: n, parentItem: i, isFocused: s, menuSubmenuProps: o, renderSubmenu: d } = e,
        { focusIndex: c, isUsingKeyboardNavigation: u, ..._ } = o,
        E = a.useRef(null),
        A = (0, r.jsx)("div", {
            className: b.submenuPaddingContainer,
            children: (0, r.jsx)("div", {
                className: l()(b.submenu, n),
                ..._,
                ref: E,
                children: (0, r.jsx)(T.Ip, { className: l()(b.scroller, b.scrollerWithScrollbar), children: d() }),
            }),
        }),
        f = R("MenuSubmenuItem"),
        [h, I] = a.useState(!1);
    return (0, r.jsx)(m.Ow, {
        open: h || s,
        viewportPadding: 48,
        shiftPadding: 8,
        maxHeight: 360,
        onOpenChange: I,
        spacing: f ? -4 : 4,
        alignmentSpacing: M,
        placement: t,
        portal: !1,
        crossAccessFlip: !1,
        trigger: "hover",
        renderLayer: (e) => {
            let { placement: t } = e;
            return (0, r.jsx)(ee.Provider, { value: t, children: A });
        },
        children: (e) => {
            let { ref: t, props: n } = e;
            return (0, r.jsx)("div", { ref: t, ...n, children: i });
        },
    });
}
function en(e) {
    let {
            children: t,
            color: n = "default",
            isFocused: i = !1,
            disabled: s = !1,
            keepItemStyles: o = !1,
            menuItemProps: d,
            action: c,
            dontCloseOnActionIfHoldingShiftKey: u,
            dontCloseOnAction: _,
            onClose: E,
        } = e,
        A = a.useRef(null);
    a.useEffect(() => {
        i && B(A);
    }, [i]);
    let f = a.useCallback(
            (e) => {
                if (null == c) return !1;
                ((e.shiftKey && u) || _ || E(), e.persist(), requestAnimationFrame(() => c(e)));
            },
            [c, E, u, _],
        ),
        h = o ? l()(b.item, P[n], { [b.focused]: i }) : b.customItem;
    return (0, r.jsx)(w.D, {
        innerRef: A,
        className: h,
        onClick: s ? void 0 : f,
        "aria-disabled": s,
        ...d,
        children: t({ color: n, disabled: s, isFocused: i }),
    });
}
var ei = n(658675);
function er(e) {
    let {
            color: t = "default",
            label: n,
            void_label: i,
            checked: s,
            subtext: o,
            subtextLineClamp: d,
            leftIcon: c,
            leadingAccessory: u,
            disabled: _,
            isFocused: E,
            menuItemProps: A,
            action: f,
            className: h,
            focusedClassName: I,
        } = e,
        { onInteraction: p } = a.useContext(L.x),
        m = R("MenuCheckboxItem"),
        g = a.useRef(null);
    a.useEffect(() => {
        E && B(g);
    }, [E]);
    let T = a.useCallback(
        (e) => {
            (f(e), p?.({ type: L.Q.CHECKBOX }));
        },
        [f, p],
    );
    return (0, r.jsxs)(w.D, {
        innerRef: g,
        className: l()(b.item, b.checkboxContainer, b.labelContainer, q.nM, P[t], h, {
            [b.disabled]: _,
            [b.focused]: E,
            [I ?? ""]: E,
        }),
        onClick: _ ? void 0 : T,
        ...A,
        "aria-checked": s,
        "aria-disabled": _,
        "data-marquee-active": E,
        children: [
            m
                ? null != u && (0, r.jsx)(z, { accessory: u, isFocused: E })
                : (0, V.O)(c)
                  ? c
                  : null != c &&
                    (0, r.jsx)("div", {
                        className: b.iconContainerLeft,
                        children: (0, r.jsx)(c, { color: "currentColor", className: b.icon }),
                    }),
            (0, r.jsxs)("div", {
                className: b.label,
                children: [
                    (0, r.jsx)(j, { children: F(i ?? n, { isFocused: E, disabled: _ }) }),
                    null != o &&
                        (0, r.jsx)(G.E, {
                            variant: "body-xs/normal",
                            className: l()(b.subtext, { [b.subtextLineClamp]: null != d }),
                            lineClamp: d,
                            children: o,
                        }),
                ],
            }),
            (0, r.jsx)("div", { className: b.iconContainer, children: (0, r.jsx)(ei.P, { checked: s, disabled: _ }) }),
        ],
    });
}
var ea = n(771871);
function es(e) {
    let {
            color: t = "default",
            label: n,
            void_label: i,
            checked: s,
            subtext: o,
            subtextLineClamp: d,
            leftIcon: c,
            leadingAccessory: u,
            disabled: _,
            isFocused: E,
            menuItemProps: A,
            action: f,
        } = e,
        { onInteraction: h } = a.useContext(L.x),
        I = R("MenuRadioItem"),
        p = a.useRef(null);
    a.useEffect(() => {
        E && B(p);
    }, [E]);
    let m = a.useCallback(
        (e) => {
            (f(e), h?.({ type: L.Q.RADIO }));
        },
        [f, h],
    );
    return (0, r.jsxs)(w.D, {
        innerRef: p,
        className: l()(b.item, b.labelContainer, q.nM, P[t], { [b.disabled]: _, [b.focused]: E }),
        onClick: _ ? void 0 : m,
        ...A,
        "aria-checked": s,
        "aria-disabled": _,
        "data-marquee-active": E,
        children: [
            I
                ? null != u && (0, r.jsx)(z, { accessory: u, isFocused: E })
                : (0, V.O)(c)
                  ? c
                  : null != c &&
                    (0, r.jsx)("div", {
                        className: b.iconContainerLeft,
                        children: (0, r.jsx)(c, { color: "currentColor", className: b.icon }),
                    }),
            (0, r.jsxs)("div", {
                className: b.label,
                children: [
                    (0, r.jsx)(j, { children: F(i ?? n, { isFocused: E, disabled: _ }) }),
                    null != o &&
                        (0, r.jsx)(G.E, {
                            variant: "body-xs/normal",
                            className: l()(b.subtext, { [b.subtextLineClamp]: null != d }),
                            lineClamp: d,
                            children: o,
                        }),
                ],
            }),
            (0, r.jsx)("div", { className: b.iconContainer, children: (0, r.jsx)(ea.T, { checked: s, disabled: _ }) }),
        ],
    });
}
var el = n(143129);
function eo(e) {
    let {
            color: t = "default",
            label: n,
            subtext: i,
            subtextLineClamp: s,
            checked: o,
            disabled: d = !1,
            isFocused: c,
            menuItemProps: u,
            action: _,
            className: E,
        } = e,
        { onInteraction: A } = a.useContext(L.x),
        f = a.useRef(null);
    a.useEffect(() => {
        c && B(f);
    }, [c]);
    let h = a.useCallback(() => {
        (_(!o), A?.({ type: L.Q.SWITCH }));
    }, [_, o, A]);
    return (0, r.jsxs)(w.D, {
        innerRef: f,
        className: l()(b.item, b.switchItem, P[t], E, { [b.disabled]: d, [b.focused]: c }),
        onClick: d ? void 0 : h,
        "aria-checked": o,
        "aria-disabled": d,
        ...u,
        children: [
            null != n
                ? (0, r.jsx)("div", {
                      className: b.labelContainer,
                      children: (0, r.jsxs)("div", {
                          className: b.label,
                          children: [
                              (0, r.jsx)(j, { children: n }),
                              null != i &&
                                  (0, r.jsx)(G.E, {
                                      variant: "body-xs/normal",
                                      className: l()(b.subtext, { [b.subtextLineClamp]: null != s }),
                                      lineClamp: s,
                                      children: i,
                                  }),
                          ],
                      }),
                  })
                : null,
            (0, r.jsx)("div", {
                className: b.switchContainer,
                "aria-hidden": !0,
                children: (0, r.jsx)(el.d, { checked: o, disabled: d, displayOnly: !0 }),
            }),
        ],
    });
}
var ed = n(95477);
let ec = { position: "absolute", visibility: "hidden", pointerEvents: "none", whiteSpace: "nowrap" };
function eu(e) {
    let {
            color: t = "default",
            label: n,
            value: i,
            onChange: s,
            placeholder: o = "",
            maxLength: d,
            disabled: c = !1,
            "aria-label": u,
            isFocused: _,
            menuItemProps: E,
        } = e,
        { onInteraction: A } = a.useContext(L.x),
        f = a.useRef(null),
        h = a.useRef(null),
        I = a.useRef(null),
        [p, m] = a.useState(null);
    (a.useLayoutEffect(() => {
        if ("" === o || null == I.current || null == h.current) return void m(null);
        let e = h.current,
            t = window.getComputedStyle(e),
            n = I.current;
        ((n.style.font = t.font), (n.style.letterSpacing = t.letterSpacing));
        let i = n.getBoundingClientRect().width,
            r = parseFloat(t.paddingLeft) + parseFloat(t.paddingRight);
        m(Math.ceil(i + (Number.isNaN(r) ? 24 : r) + 2));
    }, [o]),
        a.useEffect(() => {
            _ && (B(f), h.current?.focus());
        }, [_]));
    let g = a.useCallback(
        (e) => {
            (s(e), A?.({ type: L.Q.DEFAULT }));
        },
        [s, A],
    );
    return (0, r.jsxs)("div", {
        ref: f,
        className: l()(b.item, b.textInputItem, b.hideInteraction, P[t], { [b.disabled]: c }),
        "aria-disabled": c,
        ...E,
        children: [
            null != n
                ? (0, r.jsx)("div", {
                      className: b.labelContainer,
                      children: (0, r.jsx)("div", { className: b.label, children: n }),
                  })
                : null,
            (0, r.jsxs)("div", {
                className: b.textInputWrapper,
                style: null != p ? { minWidth: p } : void 0,
                children: [
                    (0, r.jsx)("span", { ref: I, "aria-hidden": !0, style: ec, children: o }),
                    (0, r.jsx)(ed.k, {
                        inputRef: h,
                        value: i,
                        onChange: g,
                        placeholder: o,
                        maxLength: d,
                        disabled: c,
                        "aria-label": u,
                    }),
                ],
            }),
        ],
    });
}
function e_(e) {
    let {
            color: t = "default",
            label: n,
            control: i,
            disabled: s,
            isFocused: o,
            isUsingKeyboardNavigation: d = !1,
            showDefaultFocus: c = !1,
            interactive: u = !0,
            menuItemProps: _,
            onClose: E,
        } = e,
        { onInteraction: A } = a.useContext(L.x),
        f = a.useRef(null),
        h = a.useRef(null);
    a.useLayoutEffect(() => {
        o ? (B(f), h.current?.focus()) : d && h.current?.blur?.();
    }, [o, d]);
    let I = a.useCallback(() => {
            h.current?.activate?.() && E();
        }, [E]),
        p = i(
            {
                onClose: E,
                disabled: s,
                isFocused: o,
                onInteraction: a.useCallback(
                    (e) => {
                        A?.({ type: e ?? L.Q.DEFAULT });
                    },
                    [A],
                ),
                tabIndex: _.tabIndex,
            },
            h,
        );
    return (0, r.jsxs)("div", {
        onClick: I,
        className: l()(b.item, P[t], {
            [b.disabled]: s,
            [b.focused]: c && o,
            [b.hideInteraction]: !c,
            [b.nonInteractive]: !u,
        }),
        "aria-disabled": s,
        ..._,
        children: [
            null != n
                ? (0, r.jsx)("div", {
                      className: b.labelContainer,
                      children: (0, r.jsx)("div", { className: b.label, children: n }),
                  })
                : null,
            p,
        ],
    });
}
function eE(e) {
    let {
            color: t = "default",
            disabled: n,
            isFocused: i,
            showDefaultFocus: s = !1,
            menuItemProps: o,
            children: d,
        } = e,
        c = a.useRef(null);
    return (
        a.useLayoutEffect(() => {
            if (!i) return;
            let e = c.current;
            if (null == e) return;
            B(c);
            let t = e.querySelector('[tabindex="0"]');
            t?.focus();
        }, [i]),
        (0, r.jsx)("div", {
            ref: c,
            className: l()(b.item, P[t], { [b.disabled]: n, [b.focused]: s && i, [b.hideInteraction]: !s }),
            "aria-disabled": n,
            ...o,
            children: d,
        })
    );
}
function eA(e) {
    let {
            navId: t,
            variant: n = "flexible",
            hideScroller: i = !1,
            className: s,
            children: o,
            onClose: _,
            onSelect: f,
            onInteraction: h,
        } = e,
        S = (function e(t) {
            return (function e(t) {
                return null == t
                    ? []
                    : a.Children.toArray(t).flatMap((t) =>
                          null == t
                              ? []
                              : Array.isArray(t)
                                ? e(t)
                                : a.isValidElement(t) && t.type === a.Fragment
                                  ? e(t.props.children)
                                  : [t],
                      );
            })(t).reduce((t, n) => {
                if (n.type === y.bX) return (t.push({ type: "separator", navigable: !1 }), t);
                if (n.type === y.rX) {
                    let i = e(n.props.children);
                    return (
                        i.length > 0 &&
                            (t.push({ type: "groupstart", length: i.length, navigable: !1, props: n.props }),
                            t.push(...i),
                            t.push({ type: "groupend", length: i.length, navigable: !1, props: n.props })),
                        t
                    );
                }
                if (n.type === y.Dr)
                    return (
                        t.push(
                            null != n.props.render
                                ? {
                                      type: "customitem",
                                      key: n.props.id,
                                      navigable: null == n.props.navigable || n.props.navigable,
                                      render: n.props.render,
                                      props: n.props,
                                  }
                                : {
                                      type: "item",
                                      key: n.props.id,
                                      navigable: !0,
                                      label: n.props.label,
                                      void_label: n.props.void_label,
                                      children: n.props.children ? e(n.props.children) : void 0,
                                      onChildrenScroll: n.props.onChildrenScroll,
                                      props: n.props,
                                      childRowHeight: n.props.childRowHeight,
                                      listClassName: n.props.listClassName,
                                      subMenuClassName: n.props.subMenuClassName,
                                  },
                        ),
                        t
                    );
                if (n.type === y.sL)
                    return (t.push({ type: "checkbox", key: n.props.id, navigable: !0, props: n.props }), t);
                if (n.type === y.iD)
                    return (t.push({ type: "radio", key: n.props.id, navigable: !0, props: n.props }), t);
                else if (n.type === y.fP)
                    return (t.push({ type: "switch", key: n.props.id, navigable: !0, props: n.props }), t);
                else if (n.type === y.Yn)
                    return (t.push({ type: "textinput", key: n.props.id, navigable: !0, props: n.props }), t);
                else if (n.type === y.aK)
                    return (
                        t.push(
                            null != n.props.control
                                ? { type: "control", key: n.props.id, navigable: !0, props: n.props }
                                : {
                                      type: "compositecontrol",
                                      key: n.props.id,
                                      navigable: !1 !== n.props.interactive,
                                      children: n.props.children,
                                      props: n.props,
                                  },
                        ),
                        t
                    );
                throw Error(
                    `Menu API only allows Items and groups of Items as children. Received ${n?.type ?? n ?? typeof n} (${typeof n}) instead`,
                );
            }, []);
        })(o),
        O = (function e(t) {
            return t.reduce(
                (t, n) => (
                    n.navigable &&
                        t.push({
                            key: n.key,
                            hasAction: "item" === n.type && null != n.props.action,
                            children: "item" === n.type && null != n.children ? e(n.children) : void 0,
                        }),
                    t
                ),
                [],
            );
        })(S),
        v = a.useRef([]);
    d()(v.current, O) || (v.current = O);
    let P = R("Menu"),
        M = S.find((e) => null != e.key)?.key,
        w = (function (e) {
            let {
                    navId: t,
                    items: n,
                    initialFocusPath: i,
                    onSelect: r,
                    enabled: s = !0,
                    closeMenu: l,
                    defaultIsUsingKeyboardNavigation: o = !1,
                } = e,
                d = a.useRef(s);
            a.useLayoutEffect(() => {
                d.current = s;
            }, [s]);
            let [_, f] = a.useReducer(I, { items: n, focusPath: i, focusIndex: -1 }),
                h = a.useMemo(() => (0, p.nF)(f, 30), [f]);
            a.useEffect(() => {
                f({ type: u.UPDATE_ITEMS, items: n });
            }, [n]);
            let { focusPath: m } = _,
                [g, T] = a.useState(!1),
                [S, N] = a.useState(o),
                [{ onItemFocusMemoizer: C, onItemMouseEnterMemoizer: O }] = a.useState(() => ({
                    onItemFocusMemoizer: new p.Lp((e) => () => {
                        (T(!0), f({ type: u.SET_FOCUS_PATH, path: e.split("--") }));
                    }),
                    onItemMouseEnterMemoizer: new p.Lp((e) => () => {
                        (N(!1), f({ type: u.SET_FOCUS_PATH, path: e.split("--") }));
                    }),
                })),
                R = a.useCallback(
                    (e) => {
                        var n, i;
                        if (!d.current) return;
                        e.key === c.D$.ESCAPE && null != l && (e.stopPropagation(), e.preventDefault(), l());
                        let a = (function (e) {
                            switch (e.key) {
                                case c.D$.ENTER:
                                case c.D$.SPACE:
                                    return c.X2.SELECT_FOCUSED_ITEM;
                                case c.D$.UP:
                                    return c.X2.NAVIGATE_UP;
                                case c.D$.DOWN:
                                    return c.X2.NAVIGATE_DOWN;
                                case c.D$.RIGHT:
                                    return c.X2.NAVIGATE_IN;
                                case c.D$.LEFT:
                                    return c.X2.NAVIGATE_OUT;
                            }
                        })(e);
                        switch (a) {
                            case c.X2.NAVIGATE_UP:
                            case c.X2.NAVIGATE_DOWN:
                            case c.X2.NAVIGATE_IN:
                            case c.X2.NAVIGATE_OUT:
                                let s;
                                if (
                                    ("textarea" === (s = (n = e.target).tagName.toLowerCase()) ||
                                        ("input" === s
                                            ? ["text", "search", "email", "url", "tel", "password"].includes(n.type)
                                            : n.isContentEditable)) &&
                                    (a === c.X2.NAVIGATE_IN || a === c.X2.NAVIGATE_OUT)
                                )
                                    return;
                                (e.preventDefault(), e.stopPropagation(), N(!0), h({ type: a }));
                                return;
                            case c.X2.SELECT_FOCUSED_ITEM:
                                let o;
                                if (e.repeat || e.target.tabIndex >= 0) return;
                                (e.preventDefault(), e.stopPropagation());
                                let u = ((o = E(_)), A(_)?.find((e) => e.key === o));
                                if (u?.children != null && u.children.length > 0 && !u.hasAction) {
                                    (N(!0), h({ type: c.X2.NAVIGATE_IN }));
                                    return;
                                }
                                if ((N(!1), h({ type: a }), null != r)) return void r(m);
                                let f = e.target.ownerDocument ?? document,
                                    I = ((i = null != m ? `${(0, p.M4)(t, m.join("--"))}` : t), f.getElementById(i));
                                I?.dispatchEvent(
                                    new MouseEvent("click", {
                                        bubbles: !0,
                                        cancelable: !0,
                                        shiftKey: e.shiftKey,
                                        ctrlKey: e.ctrlKey,
                                        metaKey: e.metaKey,
                                        altKey: e.altKey,
                                        view: f.defaultView ?? window,
                                    }),
                                );
                        }
                    },
                    [h, t, m, r, l, _],
                ),
                y = a.useCallback(() => {
                    g || T(!0);
                }, [g]),
                L = a.useCallback(
                    (e) => {
                        e.target !== e.currentTarget && !e.currentTarget.contains(e.relatedTarget) && g && T(!1);
                    },
                    [g],
                ),
                b = a.useCallback(() => {
                    (f({ type: u.SET_FOCUS_PATH, path: [] }), T(!1));
                }, []),
                D = a.useCallback((e) => e.every((e, t) => m[t] === e), [m]),
                v = a.useCallback(
                    () => ({
                        role: "menu",
                        id: t,
                        tabIndex: -1,
                        onKeyDown: R,
                        onFocus: y,
                        onBlur: L,
                        onMouseLeave: b,
                        "aria-activedescendant": m.length > 0 ? (0, p.M4)(t, m.join("--")) : void 0,
                    }),
                    [t, R, y, L, b, m],
                ),
                P = a.useCallback(
                    (e) => {
                        let { path: n } = e;
                        return {
                            role: "menu",
                            tabIndex: -1,
                            "aria-activedescendant": D(n) ? (0, p.M4)(t, m.join("--")) : void 0,
                            focusIndex: _.focusIndex,
                            isUsingKeyboardNavigation: S,
                        };
                    },
                    [t, m, D, _.focusIndex, S],
                ),
                M = a.useCallback(
                    (e) => {
                        let { path: n, hasSubmenu: i = !1, navigable: r = !0, role: a = "menuitem" } = e,
                            s = n.join("--");
                        return {
                            ...(i ? { "aria-expanded": D(n), "aria-haspopup": !0 } : {}),
                            role: a,
                            id: (0, p.M4)(t, s),
                            tabIndex: -1,
                            onFocus: r ? C.get(s) : () => {},
                            onMouseEnter: r ? O.get(s) : () => {},
                        };
                    },
                    [t, D, C, O],
                );
            return a.useMemo(
                () => ({
                    dispatch: h,
                    getContainerProps: v,
                    getSubmenuProps: P,
                    getItemProps: M,
                    isFocused: D,
                    isUsingKeyboardNavigation: S,
                }),
                [h, v, P, M, D, S],
            );
        })({
            navId: t,
            items: v.current,
            initialFocusPath: C.Ay.keyboardModeEnabled && null != M ? [M] : [],
            closeMenu: _,
            defaultIsUsingKeyboardNavigation: C.Ay.keyboardModeEnabled,
        });
    a.useEffect(() => {
        w.isUsingKeyboardNavigation ? C.Ay.keyboardModeEnabled || (0, N.uS)() : C.Ay.keyboardModeEnabled && (0, N.Bm)();
    }, [w.isUsingKeyboardNavigation]);
    let G = a.useRef(null),
        x = a.useContext(m.jQ),
        k = "none" !== (x?.focus ?? "none");
    ((0, g.tj)(G, { disable: k }),
        a.useEffect(() => {
            k && G.current?.focus();
        }, [k]));
    let F = i ? T.d_ : T.Ip,
        B = a.useMemo(() => ({ onSelect: f, onInteraction: h }), [f, h]);
    return (0, r.jsx)(L.x.Provider, {
        value: B,
        children: (0, r.jsx)("div", {
            className: l()(b.menu, b[n], s),
            style: {
                "--custom-menu-viewport-padding": P ? "48px" : "16px",
                "--custom-menu-flexible-min-width": P ? "144px" : "188px",
            },
            ...w.getContainerProps(),
            ref: G,
            "aria-label": e["aria-label"],
            children: (0, r.jsxs)(F, {
                className: l()(b.scroller, { [b.scrollerWithScrollbar]: !i }),
                children: [
                    0 === S.length &&
                        (0, r.jsx)(Q, {
                            disabled: !0,
                            void_label: () => (0, r.jsx)(eh, {}),
                            menuItemProps: w.getItemProps({ path: ["empty"] }),
                            isFocused: !1,
                            onFocus: () => {},
                            onClose: _,
                        }),
                    S.length > 0 &&
                        (function e(t, n, i, a) {
                            let s = 0,
                                l = [];
                            return t.reduce((t, o, d) => {
                                let c = l.length > 0 ? l[l.length - 1] : t;
                                switch (o.type) {
                                    case "separator":
                                        (c.push((0, r.jsx)(D, {}, `separator-${d}`)), (s = 0));
                                        break;
                                    case "groupstart":
                                        (s > 0 &&
                                            o.length > 0 &&
                                            (c.push((0, r.jsx)(D, {}, `separator-${d}`)), (s = 0)),
                                            l.push([]));
                                        break;
                                    case "groupend":
                                        l.length > 0 &&
                                            t.push((0, r.jsx)(U, { contents: l.pop(), ...o.props }, `group-${d}`));
                                        break;
                                    case "item": {
                                        let {
                                                children: t,
                                                childRowHeight: l,
                                                onChildrenScroll: d,
                                                listClassName: u,
                                                subMenuClassName: _,
                                            } = o,
                                            E = null != t,
                                            A = [...i, o.key],
                                            f = n.isFocused(A),
                                            h = (0, r.jsx)(
                                                Q,
                                                {
                                                    ...o.props,
                                                    ...(null != o.label
                                                        ? { label: o.label }
                                                        : { void_label: o.void_label }),
                                                    hasSubmenu: null != t,
                                                    isFocused: f,
                                                    menuItemProps: {
                                                        ...n.getItemProps({ path: A, hasSubmenu: E }),
                                                        ...(null != t ? { "aria-haspopup": !0 } : {}),
                                                    },
                                                    onClose: a,
                                                },
                                                o.key,
                                            );
                                        (E
                                            ? null != l
                                                ? c.push(
                                                      (0, r.jsx)(
                                                          J,
                                                          {
                                                              ...o.props,
                                                              parentItem: h,
                                                              isFocused: f,
                                                              menuSubmenuProps: n.getSubmenuProps({ path: A }),
                                                              rows: e(t, n, A, a),
                                                              rowHeight: l,
                                                              onScroll: d,
                                                              listClassName: u,
                                                          },
                                                          `${o.key}-submenu`,
                                                      ),
                                                  )
                                                : c.push(
                                                      (0, r.jsx)(
                                                          et,
                                                          {
                                                              ...o.props,
                                                              subMenuClassName: _,
                                                              parentItem: h,
                                                              isFocused: f,
                                                              menuSubmenuProps: n.getSubmenuProps({ path: A }),
                                                              renderSubmenu: () => e(t, n, A, a),
                                                          },
                                                          `${o.key}-submenu`,
                                                      ),
                                                  )
                                            : c.push(h),
                                            s++);
                                        break;
                                    }
                                    case "customitem": {
                                        let e = [...i, o.key];
                                        (c.push(
                                            (0, r.jsx)(
                                                en,
                                                {
                                                    ...o.props,
                                                    isFocused: n.isFocused(e),
                                                    menuItemProps: n.getItemProps({ path: e, navigable: o.navigable }),
                                                    onClose: a,
                                                    children: o.render,
                                                },
                                                o.key,
                                            ),
                                        ),
                                            s++);
                                        break;
                                    }
                                    case "checkbox": {
                                        let e = [...i, o.key];
                                        (c.push(
                                            (0, r.jsx)(
                                                er,
                                                {
                                                    ...o.props,
                                                    isFocused: n.isFocused(e),
                                                    menuItemProps: n.getItemProps({
                                                        path: e,
                                                        role: "menuitemcheckbox",
                                                    }),
                                                },
                                                o.key,
                                            ),
                                        ),
                                            s++);
                                        break;
                                    }
                                    case "radio": {
                                        let e = [...i, o.key];
                                        (c.push(
                                            (0, r.jsx)(
                                                es,
                                                {
                                                    ...o.props,
                                                    isFocused: n.isFocused(e),
                                                    menuItemProps: n.getItemProps({ path: e, role: "menuitemradio" }),
                                                },
                                                o.key,
                                            ),
                                        ),
                                            s++);
                                        break;
                                    }
                                    case "switch": {
                                        let e = [...i, o.key];
                                        (c.push(
                                            (0, r.jsx)(
                                                eo,
                                                {
                                                    ...o.props,
                                                    isFocused: n.isFocused(e),
                                                    menuItemProps: n.getItemProps({
                                                        path: e,
                                                        role: "menuitemcheckbox",
                                                    }),
                                                },
                                                o.key,
                                            ),
                                        ),
                                            s++);
                                        break;
                                    }
                                    case "textinput": {
                                        let e = [...i, o.key];
                                        (c.push(
                                            (0, r.jsx)(
                                                eu,
                                                {
                                                    ...o.props,
                                                    isFocused: n.isFocused(e),
                                                    menuItemProps: n.getItemProps({ path: e }),
                                                },
                                                o.key,
                                            ),
                                        ),
                                            s++);
                                        break;
                                    }
                                    case "control": {
                                        let e = [...i, o.key];
                                        (c.push(
                                            (0, r.jsx)(
                                                e_,
                                                {
                                                    ...o.props,
                                                    isFocused: n.isFocused(e),
                                                    isUsingKeyboardNavigation: n.isUsingKeyboardNavigation,
                                                    menuItemProps: n.getItemProps({ path: e }),
                                                    onClose: a,
                                                },
                                                o.key,
                                            ),
                                        ),
                                            s++);
                                        break;
                                    }
                                    case "compositecontrol": {
                                        let e = [...i, o.key];
                                        (c.push(
                                            (0, r.jsx)(
                                                eE,
                                                {
                                                    ...o.props,
                                                    isFocused: n.isFocused(e),
                                                    menuItemProps: n.getItemProps({ path: e }),
                                                    onClose: a,
                                                    children: o.children,
                                                },
                                                o.key,
                                            ),
                                        ),
                                            s++);
                                    }
                                }
                                return t;
                            }, []);
                        })(S, w, [], _),
                ],
            }),
        }),
    });
}
function ef() {
    return (0, r.jsx)("div", { className: l()(b.menu, b.loader, b.flexible), children: (0, r.jsx)(S.y, {}) });
}
function eh() {
    let e = "\u266B (\u3064\uFF61\u25D5\u203F\u203F\u25D5\uFF61)\u3064 \u266A",
        [t, n] = a.useState(e);
    return (
        a.useEffect(() => {
            if (C.Ay.useReducedMotion) return;
            let t = setInterval(() => {
                n((t) => (t === e ? "\u266B \u2282(\uFF61\u25D5\u203F\u203F\u25D5\uFF61\u2282) \u266A" : e));
            }, 700);
            return () => clearInterval(t);
        }, []),
        (0, r.jsx)("div", { style: { width: "100%", textAlign: "center" }, children: t })
    );
}
