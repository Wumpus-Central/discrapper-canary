n.d(t, { $: () => T, A: () => P });
var r = n(477900),
    i = n(582128),
    l = n(503698),
    a = n.n(l),
    o = n(534798),
    s = n(855986),
    u = n(834730),
    c = n(43990),
    d = n(97808),
    h = n(778712),
    m = n(939249),
    f = n(717421),
    p = n(684013),
    g = n(789645),
    A = n(616566);
let v = (e) => {
    let { className: t, onDismiss: n, "aria-label": i } = e;
    return (0, r.jsx)(m.D, {
        role: "button",
        onClick: n,
        className: a()(A.r, t),
        "aria-label": i,
        children: (0, r.jsx)(g.XSmallIcon, { size: "xs", color: "currentColor", colorClass: A.M }),
    });
};
v.displayName = "DismissButton";
var b = n(302614),
    E = n(887287),
    y = n(222506),
    I = n(57019),
    C = n(652215),
    S = n(146587),
    x = n(709946);
function w(e) {
    e.currentTarget.scrollTo(0, 0);
}
let T = i.memo(function (e) {
    let t,
        n,
        {
            maxBodyLines: l,
            expand: f = !1,
            onNotificationShow: p,
            onDismissClick: g,
            onConfirmClick: A,
            onCancelClick: b,
            onNotificationClick: I,
            hint: T,
            cancelText: k,
            confirmText: _,
            confirmVariant: R = "active",
            icon: P,
            body: M,
            title: O,
            renderFooter: D,
            contentOpacity: N,
            status: j,
            containerRef: L,
            className: U,
            wrapperClassName: z,
            unreadAccessory: G,
        } = e,
        [W, F] = i.useState(!1),
        V = f || W || j === C.yFH.FOCUSED,
        q = (0, s.bG)([y.A, E.A], () => y.A.isInputLocked(E.A.getTargetPID()));
    i.useEffect(() => {
        p?.();
    }, [p]);
    let H = i.useCallback(
            (e) => {
                (e.stopPropagation(), g?.(e));
            },
            [g],
        ),
        B = i.useCallback(
            (e) => {
                (e.stopPropagation(), A?.(e));
            },
            [A],
        ),
        K = i.useCallback(
            (e) => {
                (e.stopPropagation(), b?.(e));
            },
            [b],
        ),
        X = i.useCallback(() => {
            F(!0);
        }, []),
        Y = i.useCallback(() => {
            F(!1);
        }, []);
    return (0, r.jsxs)(r.Fragment, {
        children: [
            (0, r.jsxs)("div", {
                className: a()(x.af, z),
                onScroll: w,
                children: [
                    (0, r.jsx)(m.D, {
                        innerRef: L,
                        ignoreKeyPress: !0,
                        onMouseOver: X,
                        onMouseLeave: Y,
                        onClick: I,
                        className: a()(x.kL, { [x.vk]: null != I }, U),
                        children:
                            ((t = D?.(V, q)),
                            (0, r.jsxs)(r.Fragment, {
                                children: [
                                    (0, r.jsxs)(o.animated.div, {
                                        className: x.VM,
                                        style: { opacity: N },
                                        children: [
                                            null == P
                                                ? null
                                                : "string" == typeof P
                                                  ? (0, r.jsx)(d.eu, {
                                                        src: P,
                                                        size: h._3.SIZE_40,
                                                        className: x.my,
                                                        "aria-hidden": !0,
                                                    })
                                                  : (0, r.jsx)("div", { className: x.my, children: P }),
                                            (0, r.jsxs)("div", {
                                                className: x.zH,
                                                children: [
                                                    null != O
                                                        ? (0, r.jsx)(u.E, {
                                                              color: "interactive-text-default",
                                                              variant: "body-sm/semibold",
                                                              lineClamp: 2,
                                                              children: O,
                                                          })
                                                        : null,
                                                    null != M
                                                        ? (0, r.jsx)(u.E, {
                                                              color: "interactive-text-default",
                                                              variant: "body-sm/normal",
                                                              lineClamp: null != l ? l * (V ? 2 : 1) : void 0,
                                                              children: M,
                                                          })
                                                        : null,
                                                    ((n = "function" == typeof T ? T(V, q) : T),
                                                    null != T
                                                        ? (0, r.jsx)(u.E, {
                                                              className: x.aK,
                                                              color: "text-muted",
                                                              variant: "footnote/medium",
                                                              children: n,
                                                          })
                                                        : null),
                                                    null == A && null == b
                                                        ? null
                                                        : (0, r.jsxs)("div", {
                                                              className: x.UD,
                                                              children: [
                                                                  null != A
                                                                      ? (0, r.jsx)("div", {
                                                                            className: x.x6,
                                                                            children: (0, r.jsx)(c.$, {
                                                                                size: "sm",
                                                                                variant: R,
                                                                                onClick: B,
                                                                                text: _ ?? S.intl.string(S.t.BddRzS),
                                                                            }),
                                                                        })
                                                                      : null,
                                                                  null != b
                                                                      ? (0, r.jsx)("div", {
                                                                            className: x.x6,
                                                                            children: (0, r.jsx)(c.$, {
                                                                                size: "sm",
                                                                                variant: "secondary",
                                                                                onClick: K,
                                                                                text: k ?? S.intl.string(S.t["ETE/oC"]),
                                                                            }),
                                                                        })
                                                                      : null,
                                                              ],
                                                          }),
                                                ],
                                            }),
                                        ],
                                    }),
                                    null != t &&
                                        (0, r.jsx)(m.D, {
                                            className: x.qr,
                                            ignoreKeyPress: !0,
                                            onClick: (e) => e.stopPropagation(),
                                            children: t,
                                        }),
                                ],
                            })),
                    }),
                    null == G ? null : (0, r.jsx)("div", { className: x.B3, children: G(W) }),
                ],
            }),
            (0, r.jsx)(v, { className: x.r, onDismiss: H, "aria-label": S.intl.string(S.t.LnEgqX) }),
        ],
    });
});
function k(e) {
    let {
        springs: { opacity: t, scale: n, transform: i, height: l },
        scaleOverride: s,
        index: u,
        children: c,
        locked: d,
        animationWrapperClassName: h,
    } = e;
    return (0, r.jsx)(o.animated.div, {
        className: a()(x.k$, d && 0 !== u && x.fF, h),
        style: {
            pointerEvents: d && 0 !== u ? "none" : "auto",
            zIndex: Math.max(5 - u, 0),
            opacity: t,
            transform: i.to((e) => `translate3d(0, ${e}px, 0)`),
            scale: s ?? n.to([0, 1], [0.7, 1]),
            height: l,
            maxWidth: 0 === u ? void 0 : "100%",
        },
        children: c,
    });
}
function _(e) {
    let { observe: t, className: n, children: i } = e;
    return t ? (0, r.jsx)(b.A, { className: a()(x.VC, n), children: i }) : i;
}
let R = { mass: 1, friction: 8, tension: 300 };
function P(e) {
    let { notification: t, index: n, locked: l, pinned: a, transitionState: o, cleanUp: s } = e,
        {
            id: u,
            props: {
                onNotificationShow: c,
                onDismissClick: d,
                onNotificationClick: h,
                onConfirmClick: m,
                onCancelClick: g,
                renderFooter: A,
                animationWrapperClassName: v,
            },
        } = t,
        b = i.useCallback(() => {
            c(u);
        }, [c, u]),
        E = i.useCallback(
            (e) => {
                (p.A.updateNotificationStatus(u), d?.(e, u));
            },
            [u, d],
        ),
        { clickSpring: y, handleMouseClick: C } = (function () {
            let [e, t] = i.useState(!1),
                [n, r] = i.useState(!1),
                l = (0, f.z)({
                    scale: e ? 0.975 : 1,
                    config: R,
                    onRest: () => {
                        (t(!1),
                            setTimeout(() => {
                                r(!1);
                            }, 300));
                    },
                });
            return {
                clickSpring: n ? l : void 0,
                handleMouseClick: i.useCallback(() => {
                    (r(!0), t(!0));
                }, []),
            };
        })(),
        S = i.useCallback(
            (e) => {
                (h?.(e, u), C());
            },
            [h, u, C],
        ),
        x = i.useCallback(
            (e) => {
                m?.(e, u);
            },
            [m, u],
        ),
        w = i.useCallback(
            (e) => {
                g?.(e, u);
            },
            [g, u],
        ),
        P = i.useCallback((e, t) => A?.(e, u, t), [A, u]),
        {
            props: {
                onNotificationShow: M,
                onDismissClick: O,
                renderFooter: D,
                onNotificationClick: N,
                onConfirmClick: j,
                onCancelClick: L,
                disableClickableRegions: U = !1,
                clickZoneClassName: z,
                ...G
            },
            status: W,
        } = t,
        F = !a && l,
        V = 0 === n && !U && !F,
        { ref: q, springs: H } = (0, I.Ru)(t.id, o, s);
    return (0, r.jsx)(k, {
        transitionState: o,
        springs: H,
        scaleOverride: y?.scale,
        index: n,
        locked: l,
        animationWrapperClassName: v,
        children: (0, r.jsx)(_, {
            observe: V,
            className: z,
            children: (0, r.jsx)(T, {
                ...G,
                title: "function" == typeof G.title ? G.title(E) : G.title,
                containerRef: q,
                notificationId: t.id,
                onNotificationShow: 0 === n ? b : void 0,
                onDismissClick: E,
                onNotificationClick: S,
                onConfirmClick: null != m ? x : void 0,
                onCancelClick: null != g ? w : void 0,
                renderFooter: P,
                expand: !1,
                index: n,
                locked: l,
                status: W,
                contentOpacity: H.contentOpacity,
            }),
        }),
    });
}
