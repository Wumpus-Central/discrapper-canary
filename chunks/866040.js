var s = r(477900),
    t = r(582128),
    a = r(621466),
    o = r(954040),
    l = r(315629),
    u = r(152367),
    i = r(834730),
    c = r(43990),
    d = r(939249),
    p = r(421773),
    g = r(872587),
    h = r(325137),
    f = r(215380),
    v = r(146587),
    C = r(150296);
function k(e) {
    e.stopPropagation();
}
r.d(
    n,
    {},
    {
        A: function (e) {
            let { children: n, guildId: r, position: m = "top", onBeforeOpenConjure: x } = e,
                b = t.useRef(null),
                j = t.useRef(null),
                A = t.useRef(!1),
                {
                    isHovered: M,
                    setIsHovered: E,
                    onMouseEnter: N,
                    onMouseLeave: R,
                    cancelTimers: T,
                } = (0, p.A)(200, 150),
                [w, y] = t.useState(!1),
                P = (0, h.A)(r, "ConjureIntroTrigger"),
                I = P && (M || w),
                q = t.useCallback(() => {
                    (T(), E(!1), y(!1));
                }, [T, E]),
                z = t.useCallback(
                    (e) => {
                        (e.stopPropagation(),
                            P && (document.activeElement === b.current && (A.current = !0), q(), x?.(), (0, g.A)(r)));
                    },
                    [P, q, r, x],
                ),
                B = t.useCallback(() => {
                    if (A.current) {
                        A.current = !1;
                        return;
                    }
                    b.current?.matches(":focus-visible") === !0 && y(!0);
                }, []),
                D = t.useCallback(() => {
                    y(!0);
                }, []),
                F = t.useCallback((e) => {
                    ((0, a.vq)(e.relatedTarget, Node) &&
                        (j.current?.contains(e.relatedTarget) === !0 || b.current?.contains(e.relatedTarget) === !0)) ||
                        y(!1);
                }, []);
            if (!P) return n;
            let L = v.intl.string(f.default.Y8MVen);
            return (0, s.jsx)(o.Y, {
                targetElementRef: b,
                position: m,
                align: "left",
                spacing: 8,
                shouldShow: I,
                onRequestClose: q,
                renderPopout: () =>
                    (0, s.jsxs)("div", {
                        ref: j,
                        className: C.oO,
                        role: "dialog",
                        "aria-label": L,
                        onMouseEnter: N,
                        onMouseLeave: R,
                        onFocus: D,
                        onBlur: F,
                        onClick: k,
                        onMouseDown: k,
                        children: [
                            (0, s.jsx)(l.h, { color: "blue", className: C.ys, "aria-hidden": !0 }),
                            (0, s.jsxs)("span", {
                                className: C.C,
                                children: [
                                    (0, s.jsx)(u.MagicWandIcon, {
                                        size: "xs",
                                        color: "currentColor",
                                        className: C.Kk,
                                        "aria-hidden": !0,
                                    }),
                                    (0, s.jsx)(i.E, { variant: "body-sm/medium", color: "text-strong", children: L }),
                                ],
                            }),
                            (0, s.jsx)(c.$, {
                                variant: "expressive",
                                size: "sm",
                                text: v.intl.string(f.default["wjP/aC"]),
                                onClick: z,
                            }),
                        ],
                    }),
                children: () =>
                    (0, s.jsx)(d.D, {
                        innerRef: b,
                        tag: "span",
                        className: C.hZ,
                        onMouseEnter: N,
                        onMouseLeave: R,
                        onFocus: B,
                        onBlur: F,
                        onClick: z,
                        children: n,
                    }),
            });
        },
    },
);
