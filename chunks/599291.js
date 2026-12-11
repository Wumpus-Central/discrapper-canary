var n = r(518206),
    i = r(809297),
    a = r(867085),
    o = r(582128);
let s = !1,
    l = 0;
function u(e) {
    "touch" === e.pointerType &&
        ((s = !0),
        setTimeout(() => {
            s = !1;
        }, 500));
}
function c() {
    let e = (0, i.TW)(null);
    if (void 0 !== e)
        return (
            0 === l && "u" > typeof PointerEvent && e.addEventListener("pointerup", u),
            l++,
            () => {
                !(--l > 0) && "u" > typeof PointerEvent && e.removeEventListener("pointerup", u);
            }
        );
}
r.d(
    t,
    {},
    {
        M: function (e) {
            let { onHoverStart: t, onHoverChange: r, onHoverEnd: l, isDisabled: u } = e,
                [d, f] = (0, o.useState)(!1),
                h = (0, o.useRef)({
                    isHovered: !1,
                    ignoreEmulatedMouseEvents: !1,
                    pointerType: "",
                    target: null,
                }).current;
            (0, o.useEffect)(c, []);
            let { addGlobalListener: p, removeAllGlobalListeners: m } = (0, a.A)(),
                { hoverProps: g, triggerHoverEnd: y } = (0, o.useMemo)(() => {
                    let e = (e, t) => {
                            let n = h.target;
                            ((h.pointerType = ""),
                                (h.target = null),
                                "touch" !== t &&
                                    h.isHovered &&
                                    n &&
                                    ((h.isHovered = !1),
                                    m(),
                                    l && l({ type: "hoverend", target: n, pointerType: t }),
                                    r && r(!1),
                                    f(!1)));
                        },
                        a = {};
                    return (
                        "u" > typeof PointerEvent &&
                            ((a.onPointerEnter = (a) => {
                                (s && "mouse" === a.pointerType) ||
                                    ((a, o) => {
                                        if (
                                            ((h.pointerType = o),
                                            u ||
                                                "touch" === o ||
                                                h.isHovered ||
                                                !(0, n.sD)(a.currentTarget, (0, n.wt)(a)))
                                        )
                                            return;
                                        h.isHovered = !0;
                                        let s = a.currentTarget;
                                        ((h.target = s),
                                            p(
                                                (0, i.TW)((0, n.wt)(a)),
                                                "pointerover",
                                                (t) => {
                                                    h.isHovered &&
                                                        h.target &&
                                                        !(0, n.sD)(h.target, (0, n.wt)(t)) &&
                                                        e(t, t.pointerType);
                                                },
                                                { capture: !0 },
                                            ),
                                            t && t({ type: "hoverstart", target: s, pointerType: o }),
                                            r && r(!0),
                                            f(!0));
                                    })(a, a.pointerType);
                            }),
                            (a.onPointerLeave = (t) => {
                                !u && (0, n.sD)(t.currentTarget, (0, n.wt)(t)) && e(t, t.pointerType);
                            })),
                        { hoverProps: a, triggerHoverEnd: e }
                    );
                }, [t, r, l, u, h, p, m]);
            return (
                (0, o.useEffect)(() => {
                    u && y({ currentTarget: h.target }, h.pointerType);
                }, [u]),
                { hoverProps: g, isHovered: d }
            );
        },
    },
);
