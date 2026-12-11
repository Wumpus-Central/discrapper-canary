t.d(n, { A: () => et });
var i = t(477900),
    l = t(582128),
    a = t(503698),
    r = t.n(a),
    o = t(517352),
    s = t(855986),
    c = t(554146),
    u = t(744682);
let d = { all: { name: "all", start: 0, duration: 66 } };
function f() {
    let e = l.useRef(null),
        n = l.useCallback(() => {
            null != e.current && e.current.play("all");
        }, []),
        a = l.useCallback(() => {
            null != e.current && e.current.play("all");
        }, []),
        r = l.useCallback(() => {
            null != e.current && e.current.stopIfPlaying("all");
        }, []),
        o = l.useCallback(
            (n) => (0, i.jsx)(u.P, { ...n, src: () => t.e(556591).then(t.t.bind(t, 640114, 19)), ref: e, markers: d }),
            [],
        );
    return {
        events: { onMouseEnter: a, onMouseLeave: r },
        play: n,
        getDuration: l.useCallback(() => e.current?.getDuration(), []),
        getCurrentFrame: l.useCallback(() => e.current?.getCurrentFrame() ?? null, []),
        Component: o,
    };
}
var C = t(604121),
    g = t(597770),
    m = t(799226),
    A = t(653887),
    b = t(866665),
    p = t(942857),
    h = t(775602),
    I = t(793574),
    T = t(688810),
    k = t(263775),
    N = t(810498),
    j = t(826673),
    x = t(547902),
    _ = t(284518),
    v = t(620301),
    G = t(40493),
    R = t(43105),
    y = t(652215),
    S = t(49999),
    M = t(67640),
    O = t(146587);
function E(e) {
    let { giftRecipient: n, onComplete: t, markAsDismissed: a, children: r } = e,
        o = l.useRef(null),
        { analyticsLocations: s } = (0, T.Ay)(I.A.GIFTED_SUBSCRIPTIONS_COACHMARK),
        { openGiftModal: c } = (0, v.$)({
            giftRecipient: n,
            analyticsLocations: s,
            analyticsObject: { object: y.ZSU.BUTTON_CTA, objectType: y.btD.GIFT },
            location: "GiftedSubscriptionsCoachmark",
        });
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)("div", { ref: o, children: r }),
            (0, i.jsx)(R.A, {
                targetElementRef: o,
                shouldShow: !0,
                position: "top",
                title: O.intl.string(M.default["3NxgUL"]),
                body: O.intl.string(M.default.IMRvdN),
                graphic: {
                    type: "image",
                    src: "https://cdn.discordapp.com/assets/content/0ed2cb5c7833180003f32222a4d48ba7b31efa975edb4a59be45e6c9a007b2f0.svg",
                    aspectRatio: "6/4",
                },
                gradientColor: "nitro-pink",
                actions: [
                    {
                        text: O.intl.string(O.t.Ve9Ge6),
                        icon: g.GiftIcon,
                        onClick: function () {
                            (c(), t?.(), a(S.i.TAKE_ACTION));
                        },
                    },
                ],
                caretConfig: { align: "center" },
                onRequestClose: function () {
                    (t?.(), a(S.i.USER_DISMISS));
                },
            }),
        ],
    });
}
var D = t(70283),
    U = t(982240),
    P = t(100663),
    F = t(287809),
    H = t(427262),
    L = t(705440);
function B(e) {
    let { currentTier: n, giftCount: t, onComplete: a, markAsDismissed: r, children: o } = e,
        c = l.useRef(null),
        u = (0, s.bG)([F.default], () => F.default.getCurrentUser()),
        d = (0, _.Se)(n);
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)("div", { ref: c, children: o }),
            (0, i.jsx)(R.A, {
                targetElementRef: c,
                shouldShow: !0,
                position: "top",
                title: O.intl.format(L.default["a+jfuy"], { tierName: n.name ?? "" }),
                body: O.intl.formatToPlainString(L.default.QxRA6w, { giftCount: t ?? 0 }),
                graphic: null != d ? { type: "image", src: d } : void 0,
                actions: [
                    {
                        text: O.intl.string(O.t.RzWDqY),
                        onClick: () => {
                            (null != u && (0, P.openUserProfileModal)({ userId: u.id }), a?.(), r(S.i.TAKE_ACTION));
                        },
                    },
                ],
                caretConfig: { align: "center" },
                onRequestClose: function () {
                    (a?.(), r(S.i.USER_DISMISS));
                },
            }),
        ],
    });
}
function K(e) {
    let { channel: n, onComplete: t, markAsDismissed: a, children: r } = e,
        o = l.useRef(null),
        { analyticsLocations: s } = (0, T.Ay)(I.A.GIFTING_BADGE_COACHMARK),
        c = (0, H.R1)(n),
        { openGiftModal: u } = (0, v.$)({
            giftRecipient: c,
            analyticsLocations: s,
            analyticsObject: { object: y.ZSU.BUTTON_CTA, objectType: y.btD.GIFT },
            location: "NewBadgeCoachmark",
        });
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)("div", { ref: o, children: r }),
            (0, i.jsx)(R.A, {
                targetElementRef: o,
                shouldShow: !0,
                position: "top",
                title: O.intl.string(L.default.Q2RQka),
                body: O.intl.string(L.default["3EQnkg"]),
                graphic: {
                    type: "image",
                    src: "https://cdn.discordapp.com/assets/content/6c3ba62d914abaf06acb2e664bd0515aaf49ab966e671dcd013678208b3d7d58.png",
                },
                actions: [
                    {
                        text: O.intl.string(L.default.DZnomS),
                        icon: g.GiftIcon,
                        onClick: () => {
                            (u(), t?.(), a(S.i.TAKE_ACTION));
                        },
                    },
                ],
                caretConfig: { align: "center" },
                onRequestClose: function () {
                    (t?.(), a(S.i.USER_DISMISS));
                },
            }),
        ],
    });
}
function w(e) {
    let { channel: n, onComplete: t, markAsDismissed: l, children: a } = e,
        { currentTier: r, giftCount: o } = (0, s.cf)([U.Ay], () => ({
            currentTier: U.Ay.getCurrentTier(D.$.GIFTING),
            giftCount: U.Ay.getSingleRequirementProgress(D.$.GIFTING)?.current,
        }));
    return null != r
        ? (0, i.jsx)(B, { currentTier: r, giftCount: o, onComplete: t, markAsDismissed: l, children: a })
        : (0, i.jsx)(K, { channel: n, onComplete: t, markAsDismissed: l, children: a });
}
var J = t(412260),
    $ = t(927813),
    Z = t(661191),
    W = t(240248),
    V = t(243185),
    z = t(621255),
    Q = t(495088);
let q = $.A.Millis.DAYS_30;
function X(e) {
    let { boxAnimationUrl: n, hovered: t, onClick: a } = e,
        r = l.useCallback(() => Promise.resolve({ default: n }), [n]);
    return (0, i.jsx)(V.A, {
        className: Q.x6,
        "aria-label": O.intl.string(O.t.Z1RnTk),
        isActive: !1,
        noHover: !0,
        onClick: a,
        children: (0, i.jsx)("div", {
            className: z.zc,
            children: t ? (0, i.jsx)(C.a, { className: z.Hl, importData: r }) : (0, i.jsx)(g.GiftIcon, {}),
        }),
    });
}
function Y(e) {
    let { trinketAnimationUrl: n, trinketRiveAnimationUrl: t, hovered: l } = e,
        a = (0, s.bG)([h.Ay], () => h.Ay.useReducedMotion),
        r = !(0, W.uJ)(t);
    return ((0, m.CE)(r ? t : null), !l || a)
        ? null
        : r
          ? (0, i.jsx)(A._, { className: z.rY, src: t, fit: "contain" })
          : (0, W.uJ)(n)
            ? null
            : (0, i.jsx)("img", { className: z.rY, src: n, alt: "" });
}
function ee(e) {
    let { trinketAnimationUrl: n, trinketRiveAnimationUrl: t, hovered: l, onClick: a } = e,
        { Component: r, events: o, play: s } = f();
    return (0, i.jsxs)(V.A, {
        className: Q.x6,
        "aria-label": O.intl.string(O.t.Z1RnTk),
        isActive: !1,
        noHover: !0,
        onClick: function () {
            (s(), a());
        },
        ...o,
        children: [
            (0, i.jsx)("div", { className: z.zc, children: (0, i.jsx)(r, { className: z.is, color: "currentColor" }) }),
            (0, i.jsx)(Y, { trinketAnimationUrl: n, trinketRiveAnimationUrl: t, hovered: l }),
        ],
    });
}
function en(e) {
    let { giftIcon: n, hovered: t, isGenericGift: l, onClick: a } = e,
        { Component: r, events: o, play: s } = f(),
        c = n?.boxAnimationUrl;
    return (0, W.uJ)(c)
        ? null == n || ((0, W.uJ)(n.trinketRiveAnimationUrl) && (0, W.uJ)(n.trinketAnimationUrl))
            ? (0, i.jsx)(b.m, {
                  ariaHidden: l,
                  text: O.intl.string(l ? O.t.TW4JV0 : O.t.sWtWDX),
                  children: (0, i.jsx)(V.A, {
                      className: Q.x6,
                      isActive: !1,
                      "aria-label": O.intl.string(l ? O.t.TW4JV0 : O.t.Z1RnTk),
                      "aria-haspopup": "dialog",
                      onClick: () => {
                          (a(), s());
                      },
                      ...o,
                      children: (0, i.jsx)(r, { size: "refresh_sm", color: "currentColor" }),
                  }),
              })
            : (0, i.jsx)(ee, {
                  trinketAnimationUrl: n.trinketAnimationUrl,
                  trinketRiveAnimationUrl: n.trinketRiveAnimationUrl,
                  hovered: t,
                  onClick: a,
              })
        : (0, i.jsx)(X, { boxAnimationUrl: c, hovered: t, onClick: a });
}
let et = l.memo(function (e) {
    let { disabled: n, channel: t } = e,
        { analyticsLocations: a } = (0, T.Ay)(I.A.GIFT_BUTTON),
        [u, d] = l.useState(!1),
        f = (0, p.A)(),
        C = (0, s.bG)([F.default], () => F.default.getCurrentUser()),
        g = null != C ? Z.default.age(C.id) : 0,
        m = (0, H.R1)(t),
        A = (0, s.bG)([J.A], () => {
            let e = J.A.getMarketingComponentBySurface(o.oW.GIFT_ICON);
            return null == e ? null : e.surface;
        }),
        b = (0, s.bG)([J.A], () => {
            let e = J.A.getMarketingComponentBySurface(o.oW.GIFT_ICON_COACHMARK);
            return null == e ? null : e.surface;
        }),
        h = A?.gradient,
        R =
            null != h && null != h.colors && h.colors.length >= 2
                ? (0, N.K5)({ gradient: h.colors, angle: h.angle ?? void 0 }, { defaultAngle: 180 })
                : void 0,
        M = l.useMemo(() => {
            if (R?.background != null) return { "--custom-promotion-gradient": R.background };
        }, [R]),
        O =
            !(0, W.uJ)(A?.boxAnimationUrl) ||
            !(0, W.uJ)(A?.trinketAnimationUrl) ||
            !(0, W.uJ)(A?.trinketRiveAnimationUrl),
        D = (0, s.bG)([J.A], () => J.A.getGiftPromotion()?.id),
        U = null != b && !n && !f && g >= q && null != D,
        [P, L] = (0, k.Cc)(U ? c.M.GIFTING_PROMOTION_DESKTOP_FIRST_TIME_COACHMARK : null, D ?? ""),
        B = null != P,
        { showGiftingBadgeCoachmark: K, markGiftingBadgeCoachmarkAsDismissed: $ } = (function (e) {
            let { enabled: n } = e,
                t = (0, p.A)(),
                i = (0, _.Ls)({ enabled: n }),
                [l, a] = (0, k.kn)(i && !t ? [c.M.NEW_GIFTING_BADGES_COACHMARK] : []);
            return { showGiftingBadgeCoachmark: null != l, markGiftingBadgeCoachmarkAsDismissed: a };
        })({ enabled: !n && !B }),
        { showGiftedSubscriptionsCoachmark: V, markGiftedSubscriptionsCoachmarkAsDismissed: Q } = (function (e) {
            let { location: n, enabled: t } = e,
                i = (0, p.A)(),
                l = (0, j.HX)(c.M.GIFTED_SUBSCRIPTIONS_DESKTOP_COACHMARK),
                a = t && !i && !l,
                r = x.A.useConfig({ location: n }, { autoTrackExposure: a }),
                [o, s] = (0, k.kn)(a && r ? [c.M.GIFTED_SUBSCRIPTIONS_DESKTOP_COACHMARK] : []);
            return { showGiftedSubscriptionsCoachmark: null != o, markGiftedSubscriptionsCoachmarkAsDismissed: s };
        })({ location: "ChannelPremiumGiftButton", enabled: !n && null != m && !B && !K }),
        X = !V && (u || B || K),
        {
            openGiftModal: Y,
            shouldShowWishlistModal: ee,
            shouldShowGiftSelectionModal: et,
        } = (0, v.$)({
            giftRecipient: m,
            analyticsLocations: a,
            analyticsObject: {
                page: t.isPrivate() ? y.liQ.DM_CHANNEL : y.liQ.GUILD_CHANNEL,
                section: y.JJy.CHANNEL_TEXT_AREA,
                object: O ? y.ZSU.GIFTING_PROMOTION_BUTTON : y.ZSU.BUTTON_ICON,
                objectType: y.btD.GIFT,
            },
            wishlistAnalyticsObject: O
                ? {
                      page: t.isPrivate() ? y.liQ.DM_CHANNEL : y.liQ.GUILD_CHANNEL,
                      section: y.JJy.CHANNEL_TEXT_AREA,
                      object: y.ZSU.BUTTON_ICON,
                      objectType: y.btD.GIFT,
                  }
                : void 0,
            location: O ? "gift-promotion-button" : "gift-button",
        });
    if (n) return null;
    let ei = (0, i.jsx)(en, {
        giftIcon: A,
        hovered: X,
        isGenericGift: ee || et,
        onClick: function () {
            (d(!1), L(S.i.TAKE_ACTION), $(S.i.TAKE_ACTION), V && Q(S.i.TAKE_ACTION), Y());
        },
    });
    return (0, i.jsx)("div", {
        className: r()(z.kL, { [z.DM]: X }),
        style: M,
        onMouseEnter: () => {
            u || d(!0);
        },
        onMouseLeave: () => {
            d(!1);
        },
        children: B
            ? (0, i.jsx)(G.A, {
                  onComplete: () => d(!1),
                  onCheckItOutClick: Y,
                  markAsDismissed: L,
                  coachmarkConfig: b,
                  children: ei,
              })
            : K
              ? (0, i.jsx)(w, { channel: t, onComplete: () => d(!1), markAsDismissed: $, children: ei })
              : V
                ? (0, i.jsx)(E, { giftRecipient: m, onComplete: () => d(!1), markAsDismissed: Q, children: ei })
                : ei,
    });
});
