var a = r(477900),
    s = r(582128),
    t = r(621466),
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
    C = r(146587),
    k = r(150296);
function m(e) {
    e.stopPropagation();
}
r.d(
    n,
    {},
    {
        A: function (e) {
            let { children: n, guildId: r, surface: v, position: x = "top", onBeforeOpenConjure: b } = e,
                j = s.useRef(null),
                M = s.useRef(null),
                A = s.useRef(!1),
                {
                    isHovered: E,
                    setIsHovered: N,
                    onMouseEnter: R,
                    onMouseLeave: T,
                    cancelTimers: w,
                } = (0, p.A)(200, 150),
                [P, I] = s.useState(!1),
                q = (0, h.A)(r, "ConjureIntroTrigger"),
                y = q && (E || P),
                z = s.useCallback(() => {
                    (w(), N(!1), I(!1));
                }, [w, N]),
                B = s.useCallback(
                    (e) => {
                        (e.stopPropagation(),
                            q &&
                                (document.activeElement === j.current && (A.current = !0), z(), b?.(), (0, g.A)(r, v)));
                    },
                    [q, z, r, b, v],
                ),
                D = s.useCallback(() => {
                    if (A.current) {
                        A.current = !1;
                        return;
                    }
                    j.current?.matches(":focus-visible") === !0 && I(!0);
                }, []),
                F = s.useCallback(() => {
                    I(!0);
                }, []),
                L = s.useCallback((e) => {
                    ((0, t.vq)(e.relatedTarget, Node) &&
                        (M.current?.contains(e.relatedTarget) === !0 || j.current?.contains(e.relatedTarget) === !0)) ||
                        I(!1);
                }, []);
            if (!q) return n;
            let S = C.intl.string(f.default.Y8MVen);
            return (0, a.jsx)(o.Y, {
                targetElementRef: j,
                position: x,
                align: "left",
                spacing: 8,
                shouldShow: y,
                onRequestClose: z,
                renderPopout: () =>
                    (0, a.jsxs)("div", {
                        ref: M,
                        className: k.oO,
                        role: "dialog",
                        "aria-label": S,
                        onMouseEnter: R,
                        onMouseLeave: T,
                        onFocus: F,
                        onBlur: L,
                        onClick: m,
                        onMouseDown: m,
                        children: [
                            (0, a.jsx)(l.h, { color: "blue", className: k.ys, "aria-hidden": !0 }),
                            (0, a.jsxs)("span", {
                                className: k.C,
                                children: [
                                    (0, a.jsx)(u.MagicWandIcon, {
                                        size: "xs",
                                        color: "currentColor",
                                        className: k.Kk,
                                        "aria-hidden": !0,
                                    }),
                                    (0, a.jsx)(i.E, { variant: "body-sm/medium", color: "text-strong", children: S }),
                                ],
                            }),
                            (0, a.jsx)(c.$, {
                                variant: "expressive",
                                size: "sm",
                                text: C.intl.string(f.default["wjP/aC"]),
                                onClick: B,
                            }),
                        ],
                    }),
                children: () =>
                    (0, a.jsx)(d.D, {
                        innerRef: j,
                        tag: "span",
                        className: k.hZ,
                        onMouseEnter: R,
                        onMouseLeave: T,
                        onFocus: D,
                        onBlur: L,
                        onClick: B,
                        children: n,
                    }),
            });
        },
    },
);
