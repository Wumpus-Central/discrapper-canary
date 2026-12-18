var i,
    l = n(477900),
    r = n(582128),
    a = n(492462),
    o = n(855986),
    s = n(499462),
    d = n(208756),
    c = n(913183),
    u = n(627330),
    m = n(478542),
    f = n(403581),
    g = n(775602),
    A = n(688810),
    p = n(607470),
    b = n(362280),
    C = n(273185),
    T = n(778705),
    P = n(682901);
n(92737);
var _ = n(652215),
    E = n(49999),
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
                    assetUrl: v,
                    ctaType: N,
                    ctaTextOverride: x,
                    perkCardId: I,
                    analyticsLocation: y,
                    children: L,
                } = e,
                { analyticsLocations: j } = (0, A.Ay)(y),
                D = (0, o.bG)([g.Ay], () => g.Ay.useReducedMotion),
                S = r.useCallback(() => {
                    (0, b.A)(_.BVt.NITRO_HOME, { search: (0, a.As)({ perk: I }) });
                }, [I]),
                M = r.useCallback(() => {
                    switch ((n(E.i.TAKE_ACTION), N)) {
                        case 0:
                            S();
                            break;
                        case 1:
                            (0, T.A)({
                                subscriptionTier: P.pe.TIER_2,
                                analyticsLocations: j,
                                onSubscriptionConfirmation: S,
                            });
                    }
                }, [j, N, n, S]),
                U =
                    0 === N
                        ? { text: null != x ? x : O.intl.string(O.t.pVBlCH), variant: "secondary", onClick: M }
                        : {
                              text: null != x ? x : O.intl.string(O.t.hIVbiP),
                              variant: "expressive",
                              icon: f.NitroWheelIcon,
                              iconPosition: "start",
                              onClick: M,
                          };
            return (0, l.jsxs)(l.Fragment, {
                children: [
                    (0, l.jsx)("div", { children: L }),
                    (0, l.jsx)(s.x0, {
                        targetElementRef: t,
                        onRequestClose: () => n(E.i.USER_DISMISS),
                        alignmentStrategy: "edge",
                        align: "top",
                        position: "right",
                        caretConfig: { align: "start" },
                        children: (0, l.jsxs)("div", {
                            "data-mana-component": "popover",
                            children: [
                                (0, l.jsx)(m.p, { onClick: () => n(E.i.USER_DISMISS) }),
                                null != v &&
                                    (0, l.jsx)("div", {
                                        className: h.Q,
                                        children: (0, C.r1)(v)
                                            ? (0, l.jsx)(p.A, {
                                                  src: v,
                                                  autoPlay: !1 === D,
                                                  loop: !0,
                                                  muted: !0,
                                                  playsInline: !0,
                                                  "aria-hidden": !0,
                                                  className: h.$,
                                              })
                                            : (0, l.jsx)("img", { src: v, alt: "", "aria-hidden": !0, className: h.$ }),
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
