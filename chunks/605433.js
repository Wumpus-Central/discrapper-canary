t.d(n, { A: () => en });
var i = t(477900),
    l = t(582128),
    r = t(503698),
    a = t.n(r),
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
        r = l.useCallback(() => {
            null != e.current && e.current.play("all");
        }, []),
        a = l.useCallback(() => {
            null != e.current && e.current.stopIfPlaying("all");
        }, []),
        o = l.useCallback(
            (n) => (0, i.jsx)(u.P, { ...n, src: () => t.e(556591).then(t.t.bind(t, 640114, 19)), ref: e, markers: d }),
            [],
        );
    return {
        events: { onMouseEnter: r, onMouseLeave: a },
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
    k = t(688810),
    T = t(263775),
    N = t(810498),
    j = t(547902),
    x = t(284518),
    _ = t(620301),
    v = t(40493),
    G = t(43105),
    y = t(652215),
    R = t(49999),
    S = t(67640),
    M = t(792996);
function O(e) {
    let { giftRecipient: n, onComplete: t, markAsDismissed: r, children: a } = e,
        o = l.useRef(null),
        { analyticsLocations: s } = (0, k.Ay)(I.A.GIFTED_SUBSCRIPTIONS_COACHMARK),
        { openGiftModal: c } = (0, _.$)({
            giftRecipient: n,
            analyticsLocations: s,
            analyticsObject: { object: y.ZSU.BUTTON_CTA, objectType: y.btD.GIFT },
            location: "GiftedSubscriptionsCoachmark",
        });
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)("div", { ref: o, children: a }),
            (0, i.jsx)(G.A, {
                targetElementRef: o,
                shouldShow: !0,
                position: "top",
                title: M.intl.string(S.default["3NxgUL"]),
                body: M.intl.string(S.default.IMRvdN),
                graphic: {
                    type: "image",
                    src: "https://cdn.discordapp.com/assets/content/0ed2cb5c7833180003f32222a4d48ba7b31efa975edb4a59be45e6c9a007b2f0.svg",
                    aspectRatio: "6/4",
                },
                gradientColor: "nitro-pink",
                actions: [
                    {
                        text: M.intl.string(M.t.Ve9Ge6),
                        icon: g.GiftIcon,
                        onClick: function () {
                            (c(), t?.(), r(R.i.TAKE_ACTION));
                        },
                    },
                ],
                caretConfig: { align: "center" },
                onRequestClose: function () {
                    (t?.(), r(R.i.USER_DISMISS));
                },
            }),
        ],
    });
}
var E = t(70283),
    D = t(982240),
    U = t(100663),
    P = t(287809),
    F = t(427262),
    L = t(705440);
function B(e) {
    let { currentTier: n, giftCount: t, onComplete: r, markAsDismissed: a, children: o } = e,
        c = l.useRef(null),
        u = (0, s.bG)([P.default], () => P.default.getCurrentUser()),
        d = (0, x.Se)(n);
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)("div", { ref: c, children: o }),
            (0, i.jsx)(G.A, {
                targetElementRef: c,
                shouldShow: !0,
                position: "top",
                title: M.intl.format(L.default["a+jfuy"], { tierName: n.name ?? "" }),
                body: M.intl.formatToPlainString(L.default.QxRA6w, { giftCount: t ?? 0 }),
                graphic: null != d ? { type: "image", src: d } : void 0,
                actions: [
                    {
                        text: M.intl.string(M.t.RzWDqY),
                        onClick: () => {
                            (null != u && (0, U.openUserProfileModal)({ userId: u.id }), r?.(), a(R.i.TAKE_ACTION));
                        },
                    },
                ],
                caretConfig: { align: "center" },
                onRequestClose: function () {
                    (r?.(), a(R.i.USER_DISMISS));
                },
            }),
        ],
    });
}
function H(e) {
    let { channel: n, onComplete: t, markAsDismissed: r, children: a } = e,
        o = l.useRef(null),
        { analyticsLocations: s } = (0, k.Ay)(I.A.GIFTING_BADGE_COACHMARK),
        c = (0, F.R1)(n),
        { openGiftModal: u } = (0, _.$)({
            giftRecipient: c,
            analyticsLocations: s,
            analyticsObject: { object: y.ZSU.BUTTON_CTA, objectType: y.btD.GIFT },
            location: "NewBadgeCoachmark",
        });
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)("div", { ref: o, children: a }),
            (0, i.jsx)(G.A, {
                targetElementRef: o,
                shouldShow: !0,
                position: "top",
                title: M.intl.string(L.default.Q2RQka),
                body: M.intl.string(L.default["3EQnkg"]),
                graphic: {
                    type: "image",
                    src: "https://cdn.discordapp.com/assets/content/6c3ba62d914abaf06acb2e664bd0515aaf49ab966e671dcd013678208b3d7d58.png",
                },
                actions: [
                    {
                        text: M.intl.string(L.default.DZnomS),
                        icon: g.GiftIcon,
                        onClick: () => {
                            (u(), t?.(), r(R.i.TAKE_ACTION));
                        },
                    },
                ],
                caretConfig: { align: "center" },
                onRequestClose: function () {
                    (t?.(), r(R.i.USER_DISMISS));
                },
            }),
        ],
    });
}
function K(e) {
    let { channel: n, onComplete: t, markAsDismissed: l, children: r } = e,
        { currentTier: a, giftCount: o } = (0, s.cf)([D.Ay], () => ({
            currentTier: D.Ay.getCurrentTier(E.$.GIFTING),
            giftCount: D.Ay.getSingleRequirementProgress(E.$.GIFTING)?.current,
        }));
    return null != a
        ? (0, i.jsx)(B, { currentTier: a, giftCount: o, onComplete: t, markAsDismissed: l, children: r })
        : (0, i.jsx)(H, { channel: n, onComplete: t, markAsDismissed: l, children: r });
}
var w = t(412260),
    $ = t(927813),
    J = t(661191),
    Z = t(240248),
    W = t(243185),
    V = t(621255),
    z = t(495088);
let Q = $.A.Millis.DAYS_30;
function q(e) {
    let { boxAnimationUrl: n, hovered: t, onClick: r } = e,
        a = l.useCallback(() => Promise.resolve({ default: n }), [n]);
    return (0, i.jsx)(W.A, {
        className: z.x6,
        "aria-label": M.intl.string(M.t.Z1RnTk),
        isActive: !1,
        noHover: !0,
        onClick: r,
        children: (0, i.jsx)("div", {
            className: V.zc,
            children: t ? (0, i.jsx)(C.a, { className: V.Hl, importData: a }) : (0, i.jsx)(g.GiftIcon, {}),
        }),
    });
}
function X(e) {
    let { trinketAnimationUrl: n, trinketRiveAnimationUrl: t, hovered: l } = e,
        r = (0, s.bG)([h.Ay], () => h.Ay.useReducedMotion),
        a = !(0, Z.uJ)(t);
    return ((0, m.CE)(a ? t : null), !l || r)
        ? null
        : a
          ? (0, i.jsx)(A._, { className: V.rY, src: t, fit: "contain" })
          : (0, Z.uJ)(n)
            ? null
            : (0, i.jsx)("img", { className: V.rY, src: n, alt: "" });
}
function Y(e) {
    let { trinketAnimationUrl: n, trinketRiveAnimationUrl: t, hovered: l, onClick: r } = e,
        { Component: a, events: o, play: s } = f();
    return (0, i.jsxs)(W.A, {
        className: z.x6,
        "aria-label": M.intl.string(M.t.Z1RnTk),
        isActive: !1,
        noHover: !0,
        onClick: function () {
            (s(), r());
        },
        ...o,
        children: [
            (0, i.jsx)("div", { className: V.zc, children: (0, i.jsx)(a, { className: V.is, color: "currentColor" }) }),
            (0, i.jsx)(X, { trinketAnimationUrl: n, trinketRiveAnimationUrl: t, hovered: l }),
        ],
    });
}
function ee(e) {
    let { giftIcon: n, hovered: t, isGenericGift: l, onClick: r } = e,
        { Component: a, events: o, play: s } = f(),
        c = n?.boxAnimationUrl;
    return (0, Z.uJ)(c)
        ? null == n || ((0, Z.uJ)(n.trinketRiveAnimationUrl) && (0, Z.uJ)(n.trinketAnimationUrl))
            ? (0, i.jsx)(b.m, {
                  ariaHidden: l,
                  text: M.intl.string(l ? M.t.TW4JV0 : M.t.sWtWDX),
                  children: (0, i.jsx)(W.A, {
                      className: z.x6,
                      isActive: !1,
                      "aria-label": M.intl.string(l ? M.t.TW4JV0 : M.t.Z1RnTk),
                      "aria-haspopup": "dialog",
                      onClick: () => {
                          (r(), s());
                      },
                      ...o,
                      children: (0, i.jsx)(a, { size: "refresh_sm", color: "currentColor" }),
                  }),
              })
            : (0, i.jsx)(Y, {
                  trinketAnimationUrl: n.trinketAnimationUrl,
                  trinketRiveAnimationUrl: n.trinketRiveAnimationUrl,
                  hovered: t,
                  onClick: r,
              })
        : (0, i.jsx)(q, { boxAnimationUrl: c, hovered: t, onClick: r });
}
let en = l.memo(function (e) {
    let { disabled: n, channel: t } = e,
        { analyticsLocations: r } = (0, k.Ay)(I.A.GIFT_BUTTON),
        [u, d] = l.useState(!1),
        f = (0, p.A)(),
        C = (0, s.bG)([P.default], () => P.default.getCurrentUser()),
        g = null != C ? J.default.age(C.id) : 0,
        m = (0, F.R1)(t),
        A = (0, s.bG)([w.A], () => {
            let e = w.A.getMarketingComponentBySurface(o.oW.GIFT_ICON);
            return null == e ? null : e.surface;
        }),
        b = (0, s.bG)([w.A], () => {
            let e = w.A.getMarketingComponentBySurface(o.oW.GIFT_ICON_COACHMARK);
            return null == e ? null : e.surface;
        }),
        h = A?.gradient,
        G =
            null != h && null != h.colors && h.colors.length >= 2
                ? (0, N.K5)({ gradient: h.colors, angle: h.angle ?? void 0 }, { defaultAngle: 180 })
                : void 0,
        S = l.useMemo(() => {
            if (G?.background != null) return { "--custom-promotion-gradient": G.background };
        }, [G]),
        M =
            !(0, Z.uJ)(A?.boxAnimationUrl) ||
            !(0, Z.uJ)(A?.trinketAnimationUrl) ||
            !(0, Z.uJ)(A?.trinketRiveAnimationUrl),
        E = (0, s.bG)([w.A], () => w.A.getGiftPromotion()?.id),
        D = null != b && !n && !f && g >= Q && null != E,
        [U, L] = (0, T.Cc)(D ? c.M.GIFTING_PROMOTION_DESKTOP_FIRST_TIME_COACHMARK : null, E ?? ""),
        B = null != U,
        { showGiftingBadgeCoachmark: H, markGiftingBadgeCoachmarkAsDismissed: $ } = (function (e) {
            let { enabled: n } = e,
                t = (0, p.A)(),
                i = (0, x.Ls)({ enabled: n }),
                [l, r] = (0, T.kn)(i && !t ? [c.M.NEW_GIFTING_BADGES_COACHMARK] : []);
            return { showGiftingBadgeCoachmark: null != l, markGiftingBadgeCoachmarkAsDismissed: r };
        })({ enabled: !n && !B }),
        { showGiftedSubscriptionsCoachmark: W, markGiftedSubscriptionsCoachmarkAsDismissed: z } = (function (e) {
            let { location: n, enabled: t } = e,
                i = (0, p.A)(),
                l = (0, j.u)({ location: `${n}${t ? "" : "-DISABLED"}` }),
                [r, a] = (0, T.kn)(t && l && !i ? [c.M.GIFTED_SUBSCRIPTIONS_DESKTOP_COACHMARK] : []);
            return { showGiftedSubscriptionsCoachmark: null != r, markGiftedSubscriptionsCoachmarkAsDismissed: a };
        })({ location: "ChannelPremiumGiftButton", enabled: !n && null != m && !B && !H }),
        q = !W && (u || B || H),
        {
            openGiftModal: X,
            shouldShowWishlistModal: Y,
            shouldShowGiftSelectionModal: en,
        } = (0, _.$)({
            giftRecipient: m,
            analyticsLocations: r,
            analyticsObject: {
                page: t.isPrivate() ? y.liQ.DM_CHANNEL : y.liQ.GUILD_CHANNEL,
                section: y.JJy.CHANNEL_TEXT_AREA,
                object: M ? y.ZSU.GIFTING_PROMOTION_BUTTON : y.ZSU.BUTTON_ICON,
                objectType: y.btD.GIFT,
            },
            wishlistAnalyticsObject: M
                ? {
                      page: t.isPrivate() ? y.liQ.DM_CHANNEL : y.liQ.GUILD_CHANNEL,
                      section: y.JJy.CHANNEL_TEXT_AREA,
                      object: y.ZSU.BUTTON_ICON,
                      objectType: y.btD.GIFT,
                  }
                : void 0,
            location: M ? "gift-promotion-button" : "gift-button",
        });
    if (n) return null;
    let et = (0, i.jsx)(ee, {
        giftIcon: A,
        hovered: q,
        isGenericGift: Y || en,
        onClick: function () {
            (d(!1), L(R.i.TAKE_ACTION), $(R.i.TAKE_ACTION), W && z(R.i.TAKE_ACTION), X());
        },
    });
    return (0, i.jsx)("div", {
        className: a()(V.kL, { [V.DM]: q }),
        style: S,
        onMouseEnter: () => {
            u || d(!0);
        },
        onMouseLeave: () => {
            d(!1);
        },
        children: B
            ? (0, i.jsx)(v.A, {
                  onComplete: () => d(!1),
                  onCheckItOutClick: X,
                  markAsDismissed: L,
                  coachmarkConfig: b,
                  children: et,
              })
            : H
              ? (0, i.jsx)(K, { channel: t, onComplete: () => d(!1), markAsDismissed: $, children: et })
              : W
                ? (0, i.jsx)(O, { giftRecipient: m, onComplete: () => d(!1), markAsDismissed: z, children: et })
                : et,
    });
});
