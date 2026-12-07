var i = n(477900),
    r = n(582128),
    a = n(503698),
    s = n.n(a),
    l = n(284009),
    o = n.n(l),
    d = n(536637),
    c = n.n(d),
    u = n(855986),
    _ = n(462887),
    E = n(862482),
    A = n(403581),
    f = n(834730),
    h = n(534514),
    I = n(736653),
    p = n(775602),
    m = n(11029),
    g = n(976860),
    T = n(224016),
    S = n(217392),
    N = n(448645),
    C = n(856383),
    O = n(87719),
    R = n(77528),
    L = n(678022),
    y = n(725807),
    D = n(774774),
    b = n(682901),
    v = n(652215),
    P = n(792996),
    M = n(100523);
function U(e) {
    if (null == e) return null;
    let t = c()(e),
        n = t.diff(c()(), "h");
    if (n > 24) {
        let e = t.diff(c()(), "d");
        return P.intl.formatToPlainString(P.t.xs9VPm, { numDays: e });
    }
    if (n > 1) return P.intl.formatToPlainString(P.t.p7KX59, { numHours: n });
    let i = t.diff(c()(), "minutes");
    return P.intl.formatToPlainString(P.t["XtQ+Ap"], { numMinutes: i });
}
function w(e) {
    let { className: t, children: n, withBottomMargin: r, discountOffer: a, trialOffer: l } = e,
        o = l?.expiresAt?.toISOString() ?? a?.expiresAt?.toISOString(),
        d = l?.subscriptionTrial,
        c = e.subscriptionTier ?? d?.skuId ?? b.pe.TIER_2;
    return (0, i.jsxs)("div", {
        className: s()(t, M.J3, { [M.Vm]: c === b.pe.TIER_0, [M.hD]: c === b.pe.TIER_2, [M.ip]: r }),
        children: [
            (0, i.jsxs)("div", {
                className: M.wm,
                children: [
                    (0, i.jsx)(A.NitroWheelIcon, { size: "md", color: "currentColor", className: M.Xo }),
                    c === b.pe.TIER_0 && (0, i.jsx)(S.A, { className: M.Vn }),
                    c === b.pe.TIER_2 && (0, i.jsx)(T.A, { className: M.Vn }),
                ],
            }),
            (0, i.jsx)(f.E, { variant: "body-md/medium", className: M.C, color: "none", children: n }),
            (0, i.jsx)(D.HU, {
                text:
                    null != a
                        ? P.intl.formatToPlainString(P.t.iiLbvu, { percent: a.discount.amount })
                        : P.intl.string(P.t.IBYG5U),
                colorOptions: c === b.pe.TIER_0 ? D.at.PREMIUM_TIER_0_WHITE_FILL : D.at.PREMIUM_TIER_2_WHITE_FILL,
            }),
            (0, i.jsx)(f.E, { variant: "body-sm/medium", className: M.dt, children: U(o) }),
        ],
    });
}
function G(e) {
    let {
            className: t,
            onClose: n,
            subscriptionTier: a,
            analyticsLocationObject: s,
            trialOffer: l,
            discountOffer: o,
        } = e,
        [d, c] = r.useState(!1),
        u =
            null != o
                ? P.intl.formatToPlainString(P.t.bkQ4bH, { percent: o.discount.amount })
                : (0, N.FY)({
                      intervalType: l?.subscriptionTrial?.interval,
                      intervalCount: l?.subscriptionTrial?.intervalCount,
                  });
    return (0, i.jsx)(y.A, {
        className: t,
        subscriptionTier: a,
        submitting: d,
        premiumModalAnalyticsLocation: s,
        size: E.$n.Sizes.MEDIUM,
        color: E.$n.Colors.GREEN,
        onClick: () => {
            c(!0);
        },
        onSubscribeModalClose: (e) => {
            (c(!1), e && n?.());
        },
        textOptions: { textOverride: u },
    });
}
function x(e) {
    let { subscriptionTier: t, onClose: n, analyticsLocationObject: r, trialOffer: a, discountOffer: s } = e;
    return (0, i.jsxs)("div", {
        className: M.qr,
        children: [
            (0, i.jsx)(E.$n, {
                "data-migration-pending": !0,
                onClick: n,
                size: E.$n.Sizes.SMALL,
                look: E.pR.BLANK,
                className: M.x7,
                children: P.intl.string(P.t.cpT0Cq),
            }),
            (0, i.jsx)(G, {
                className: M.xF,
                subscriptionTier: t,
                analyticsLocationObject: r,
                onClose: n,
                discountOffer: s,
                trialOffer: a,
            }),
        ],
    });
}
function k(e) {
    let { onClose: t, analyticsLocationObject: n } = e,
        r = (0, R.V)();
    return (0, i.jsxs)("div", {
        className: M.ki,
        children: [
            (0, i.jsx)(D.HU, {
                className: M.LW,
                text: P.intl.string(P.t["8CVUrV"]),
                colorOptions: D.at.PREMIUM_TIER_2_NEW_GRADIENT_FILL,
            }),
            (0, i.jsx)(h.D, {
                variant: "heading-sm/semibold",
                color: "text-default",
                children: P.intl.format(P.t["fF+cgd"], { onClick: () => (0, O.e)() }),
            }),
            (0, i.jsx)(G, {
                trialOffer: r,
                className: M.as,
                subscriptionTier: b.pe.TIER_2,
                analyticsLocationObject: n,
                onClose: t,
            }),
            (0, i.jsx)(f.E, { variant: "body-sm/medium", className: M.eg, children: U(r?.expiresAt?.toISOString()) }),
        ],
    });
}
function F(e) {
    let { headingText: t, context: n, children: r, trialOffer: a, discountOffer: s } = e;
    return (0, i.jsxs)("div", {
        className: M.hQ,
        children: [
            (0, i.jsx)(h.D, { variant: "heading-xl/semibold", children: t }),
            null != n && (0, i.jsx)(f.E, { className: M._O, variant: "body-md/normal", children: n }),
            (0, i.jsx)(w, { trialOffer: a, discountOffer: s, children: r }),
        ],
    });
}
n.d(
    t,
    {},
    {
        Ay: function (e) {
            let {
                    headingText: t,
                    context: r,
                    children: a,
                    onClose: l,
                    type: d,
                    subscriptionTier: c,
                    analyticsLocationObject: E,
                    trialOffer: A,
                    discountOffer: T,
                } = e,
                S = (0, u.bG)([p.Ay], () => p.Ay.useReducedMotion),
                O = (0, I.Ay)(),
                R = (0, N.EJ)(b.PremiumTypes.TIER_2, { useSpace: !1 });
            switch (d) {
                case b.e.AGGREGATE_PREMIUM_UPSELL_MODAL_FEATURE_EMOJI:
                    o()(null != a, "You must specify children for this upsell type");
                    let y = (0, _.q)(O) ? n(454333) : n(674463);
                    return (0, i.jsxs)(i.Fragment, {
                        children: [
                            (0, i.jsxs)("div", {
                                className: M.hQ,
                                children: [
                                    (0, i.jsx)("img", { alt: "", className: M.Tn, src: y }),
                                    (0, i.jsx)(h.D, {
                                        variant: "heading-xl/semibold",
                                        color: "text-strong",
                                        children: P.intl.string(P.t["1SsvhY"]),
                                    }),
                                    (0, i.jsx)(w, {
                                        trialOffer: A,
                                        discountOffer: T,
                                        children: P.intl.format(P.t.md4nP5, {
                                            planName: (0, N.Zw)(c),
                                            onClick: () => (0, g.pX)(v.BVt.APPLICATION_STORE),
                                        }),
                                    }),
                                ],
                            }),
                            (0, i.jsx)(x, {
                                subscriptionTier: c,
                                onClose: l,
                                analyticsLocationObject: {
                                    section: v.JJy.EMOJI_PICKER_POPOUT,
                                    object: v.ZSU.BUTTON_CTA,
                                },
                                trialOffer: A,
                                discountOffer: T,
                            }),
                        ],
                    });
                case b.e.UPLOAD_ERROR_UPSELL:
                case b.e.BURST_REACTION_UPSELL:
                case b.e.MESSAGE_LENGTH_UPSELL:
                    let D;
                    switch (d) {
                        case b.e.UPLOAD_ERROR_UPSELL:
                            D = P.intl.format(P.t.F4qoD7, {
                                planName: (0, N.Zw)(c),
                                premiumMaxSize:
                                    c === b.pe.TIER_0
                                        ? (0, L.wU)("PremiumOfferUpsell")
                                            ? (0, N.EJ)(b.PremiumTypes.TIER_0, {
                                                  useSpace: !1,
                                                  isEclairUploadLimitRaised: !0,
                                              })
                                            : P.intl.string(P.t["C/Rhb9"])
                                        : R,
                                onClick: () => {
                                    ((0, g.pX)(v.BVt.APPLICATION_STORE), l?.());
                                },
                            });
                            break;
                        case b.e.BURST_REACTION_UPSELL:
                            D = P.intl.format(P.t.poib9C, {
                                planName: (0, N.Zw)(c),
                                onClick: () => {
                                    ((0, g.pX)(v.BVt.APPLICATION_STORE), l?.());
                                },
                            });
                            break;
                        case b.e.MESSAGE_LENGTH_UPSELL:
                            D = P.intl.format(P.t.GUHtE3, {
                                premiumMaxMessageLength: 4e3,
                                onClick: () => {
                                    ((0, g.pX)(v.BVt.APPLICATION_STORE), l?.());
                                },
                            });
                    }
                    return (
                        o()(null != D, "There must be some upsell context"),
                        (0, i.jsxs)("div", {
                            className: M.hQ,
                            children: [
                                (0, i.jsx)(h.D, { variant: "heading-xl/semibold", color: "text-strong", children: t }),
                                (0, i.jsx)(f.E, { variant: "body-md/normal", children: r }),
                                (0, i.jsx)(w, { trialOffer: A, discountOffer: T, children: D }),
                            ],
                        })
                    );
                case b.e.BURST_REACTION_QUICK_ACTION_UPSELL:
                    return (0, i.jsxs)("div", {
                        className: M.hQ,
                        children: [
                            (0, i.jsx)(h.D, { variant: "heading-xl/semibold", color: "text-strong", children: t }),
                            null != r && (0, i.jsx)(f.E, { variant: "body-md/normal", children: r }),
                            (0, i.jsx)(w, {
                                trialOffer: A,
                                discountOffer: T,
                                children: P.intl.format(P.t.poib9C, {
                                    planName: (0, N.Zw)(c),
                                    onClick: () => (0, g.pX)(v.BVt.APPLICATION_STORE),
                                }),
                            }),
                            (0, i.jsx)(G, {
                                className: M.Oy,
                                subscriptionTier: c,
                                analyticsLocationObject: E,
                                onClose: l,
                                trialOffer: A,
                                discountOffer: T,
                            }),
                        ],
                    });
                case b.e.PREMIUM_CLIENT_THEME_TRY_IT_OUT:
                    return (
                        o()(null != a, "You must specify children for this upsell type"),
                        (0, i.jsx)(w, {
                            trialOffer: A,
                            discountOffer: T,
                            children: P.intl.format(P.t["5KMAnK"], {
                                onClick: () => {
                                    ((0, g.pX)(v.BVt.APPLICATION_STORE), (0, m.DS)());
                                },
                            }),
                        })
                    );
                case b.e.MESSAGE_LENGTH_IN_EDITOR_UPSELL:
                    return (0, i.jsxs)("div", {
                        className: s()(M.iW, { [M.WP]: !S }),
                        children: [
                            (0, i.jsx)(f.E, {
                                variant: "body-lg/semibold",
                                color: "text-feedback-critical",
                                children: r,
                            }),
                            (0, i.jsx)(h.D, {
                                variant: "heading-lg/semibold",
                                color: "text-strong",
                                className: M.Ed,
                                children: P.intl.string(P.t.ZvHg3N),
                            }),
                            (0, i.jsx)("div", { className: M.yF }),
                            (0, i.jsx)(w, {
                                trialOffer: A,
                                discountOffer: T,
                                className: M.ZH,
                                subscriptionTier: c,
                                children: P.intl.format(P.t.GUHtE3, {
                                    premiumMaxMessageLength: 4e3,
                                    onClick: () => {
                                        ((0, g.pX)(v.BVt.APPLICATION_STORE), l?.());
                                    },
                                }),
                            }),
                            (0, i.jsx)(G, {
                                subscriptionTier: c,
                                analyticsLocationObject: E,
                                onClose: l,
                                trialOffer: A,
                                discountOffer: T,
                            }),
                        ],
                    });
                case b.e.CUSTOM_PROFILE_TRY_OUT_UPSELL:
                case b.e.PREMIUM_CLIENT_THEME_SETTINGS_UPSELL:
                    return (0, i.jsx)(k, {});
                case b.e.GUILD_CAP_MODAL_UPSELL:
                case b.e.PREMIUM_GUILD_IDENTITY_MODAL:
                case b.e.CUSTOM_PROFILE_UPSELL:
                case b.e.VIDEO_BACKGROUNDS_MODAL:
                case b.e.VOICE_CHANNEL_EFFECTS_TOGGLE_CLICKED_EXPANDED:
                case b.e.VOICE_CHANNEL_EFFECTS_TOGGLE_CLICKED:
                case b.e.EMOJI_PICKER_EMOJI_CLICKED:
                case b.e.CUSTOM_NOTIFICATION_SOUNDS_UPSELL:
                case b.e.APP_ICON_UPSELL:
                case b.e.CLIENT_THEMES_UPSELL:
                case b.e.TRY_IT_OUT_MODAL_UPSELL:
                    return (0, i.jsx)(F, { trialOffer: A, discountOffer: T, headingText: t, context: r, children: a });
                default:
                    return (
                        C.A.captureMessage(`Possible mishandling of a PremiumUpsellType: ${d}`),
                        (0, i.jsx)(F, { headingText: t, context: r, children: a, trialOffer: A, discountOffer: T })
                    );
            }
        },
        Vq: function (e) {
            let t = (0, R.V)()?.subscriptionTrial,
                n = t?.skuId ?? b.pe.TIER_2;
            return (0, i.jsx)(f.E, {
                variant: "body-xs/semibold",
                className: s()(M.A6, e.className, { [M.kU]: n === b.pe.TIER_0, [M.y_]: n === b.pe.TIER_2 }),
                color: "none",
                children: (0, N.tS)({ intervalType: t?.interval, intervalCount: t?.intervalCount }),
            });
        },
        ux: U,
    },
);
