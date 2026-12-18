var i,
    l = n(477900),
    a = n(582128),
    r = n(492462),
    o = n(855986),
    s = n(499462),
    d = n(208756),
    c = n(31188),
    u = n(627330),
    m = n(478542),
    g = n(403581),
    f = n(775602),
    b = n(688810),
    A = n(607470),
    p = n(362280),
    C = n(273185),
    P = n(778705),
    E = n(682901);
n(92737);
var T = n(652215),
    _ = n(49999),
    O = n(146587),
    h = n(137326),
    R =
        (((i = {})[(i.NAVIGATE_TO_PERK = 0)] = "NAVIGATE_TO_PERK"),
        (i[(i.OPEN_PAYMENT_MODAL = 1)] = "OPEN_PAYMENT_MODAL"),
        i);
n.d(
    t,
    {},
    {
        A: function (e) {
            let {
                    targetElementRef: t,
                    dismissPopover: n,
                    title: i,
                    body: R,
                    assetUrl: x,
                    ctaType: v,
                    ctaTextOverride: N,
                    perkCardId: I,
                    analyticsLocation: j,
                    children: y,
                } = e,
                { analyticsLocations: L } = (0, b.Ay)(j),
                S = (0, o.bG)([f.Ay], () => f.Ay.useReducedMotion),
                D = a.useCallback(() => {
                    (0, p.A)(T.BVt.NITRO_HOME, { search: (0, r.As)({ perk: I }) });
                }, [I]),
                M = a.useCallback(() => {
                    switch ((n(_.i.TAKE_ACTION), v)) {
                        case 0:
                            D();
                            break;
                        case 1:
                            (0, P.A)({
                                subscriptionTier: E.pe.TIER_2,
                                analyticsLocations: L,
                                onSubscriptionConfirmation: D,
                            });
                    }
                }, [L, v, n, D]),
                U =
                    0 === v
                        ? { text: null != N ? N : O.intl.string(O.t.pVBlCH), variant: "secondary", onClick: M }
                        : {
                              text: null != N ? N : O.intl.string(O.t.hIVbiP),
                              variant: "expressive",
                              icon: g.NitroWheelIcon,
                              iconPosition: "start",
                              onClick: M,
                          };
            return (0, l.jsxs)(l.Fragment, {
                children: [
                    (0, l.jsx)("div", { children: y }),
                    (0, l.jsx)(s.x0, {
                        targetElementRef: t,
                        onRequestClose: () => n(_.i.USER_DISMISS),
                        alignmentStrategy: "edge",
                        align: "top",
                        position: "right",
                        caretConfig: { align: "start" },
                        children: (0, l.jsxs)("div", {
                            "data-mana-component": "popover",
                            children: [
                                (0, l.jsx)(m.p, { onClick: () => n(_.i.USER_DISMISS) }),
                                null != x &&
                                    (0, l.jsx)("div", {
                                        className: h.Q,
                                        children: (0, C.r1)(x)
                                            ? (0, l.jsx)(A.A, {
                                                  src: x,
                                                  autoPlay: !1 === S,
                                                  loop: !0,
                                                  muted: !0,
                                                  playsInline: !0,
                                                  "aria-hidden": !0,
                                                  className: h.$,
                                              })
                                            : (0, l.jsx)("img", { src: x, alt: "", "aria-hidden": !0, className: h.$ }),
                                    }),
                                (0, l.jsx)(u.D, { title: i, body: R }),
                                (0, l.jsx)(d.Z, { actions: [U] }),
                                (0, l.jsx)(c.F, {}),
                            ],
                        }),
                    }),
                ],
            });
        },
        g: R,
    },
);
