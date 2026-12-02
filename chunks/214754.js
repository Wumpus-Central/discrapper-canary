e.d(n, { A: () => G });
var s = e(477900),
    l = e(582128),
    t = e(503698),
    a = e.n(t),
    r = e(862482),
    o = e(935462),
    c = e(289873),
    d = e(534514),
    u = e(834730),
    m = e(821609),
    p = e(793574),
    x = e(688810),
    E = e(611371),
    h = e(721923),
    A = e(495867),
    L = e(129230),
    _ = e(448645),
    b = e(694080),
    g = e(82498),
    f = e(589152),
    j = e(423814),
    N = e(77528),
    k = e(725807),
    v = e(511484),
    C = e(811611),
    M = e(579245),
    T = e(778712),
    S = e(792996),
    I = e(135916);
function y(i) {
    let { affinities: n, className: e } = i,
        t = l.useMemo(() => {
            if (n.length > 1) {
                var i;
                return S.intl.formatToPlainString(S.t.HaVk0X, {
                    username: null != (i = n[0]).globalName ? i.globalName : i.username,
                    numFriends: n.length - 1,
                });
            }
            return "";
        }, [n]);
    if (n.length <= 1) return null;
    let r = n.map((i, e) => (0, s.jsx)(M.n, { affinity: i, applyMask: e !== n.length - 1, size: T._3.SIZE_20 }, i.id));
    return (0, s.jsxs)("div", {
        className: a()(I.kL, e),
        children: [
            (0, s.jsx)("div", { className: I.zc, children: r }),
            (0, s.jsx)("div", {
                className: I.FS,
                children: (0, s.jsx)(u.E, { variant: "body-sm/medium", children: t }),
            }),
        ],
    });
}
var O = e(772707),
    U = e(403581),
    P = e(783420),
    R = e(572079),
    D = e(356757);
function $(i) {
    let {
            onClose: n,
            transitionState: e,
            appearance: l,
            title: t,
            subtitle: r,
            graphic: o,
            secondaryCTA: c,
            onSecondaryClick: d,
            subscriptionTier: u,
            premiumModalAnalyticsLocation: m,
            primaryCTA: p,
            onSubscribeClick: x,
            onSubscribeFinish: E,
        } = i,
        { buttonText: h, disabled: A } = (0, R.A)({ subscriptionTier: u, buttonTextOverride: p });
    return (0, s.jsx)(P.A, {
        subscriptionTier: u,
        premiumModalAnalyticsLocation: m,
        onSubscribeModalClose: E,
        onClick: () => {
            (x?.(), n());
        },
        children: (i) => {
            let { onClick: u } = i;
            return (0, s.jsx)("div", {
                className: a()(D.z4, { [D.M4]: "server-cap" === l, [D.yG]: "video-background" === l }),
                children: (0, s.jsx)(O.k, {
                    transitionState: e,
                    onClose: n,
                    title: t,
                    subtitle: r,
                    graphic: o,
                    gradientColor: "nitro-pink",
                    actions: [
                        { text: c, variant: "secondary", onClick: d },
                        { text: h, disabled: A, variant: "expressive", icon: U.NitroWheelIcon, onClick: u },
                    ],
                }),
            });
        },
    });
}
var z = e(832608),
    w = e(682901),
    V = e(652215),
    F = e(777133);
function G(i) {
    let {
            title: n,
            type: e,
            guildBoostProps: t,
            analyticsSource: M,
            analyticsLocation: T,
            body: I,
            context: O,
            glowUp: U,
            modalClassName: P,
            modalContentClassName: R,
            artContainerClassName: D,
            artClassName: G,
            headerClassName: H,
            bodyClassName: Q,
            transitionState: W,
            onClose: q,
            onSubscribeClick: X,
            onSubscribeFinish: B,
            onSecondaryClick: J,
            secondaryCTA: Y,
            secondaryCTAClassName: Z,
            subscribeButtonText: K,
            showNewBadge: ii = !1,
            showBetaBadge: ie = !1,
            enableArtBoxShadow: is = !0,
            subscriptionTier: il = w.pe.TIER_2,
            isLoading: it = !1,
            hideBackButton: ia,
            backButtonText: ir,
            showEnhancedUpsell: io,
            useSubscribeButtonGradient: ic,
            subscribeButtonClassname: id,
            hidePremiumOfferUpsell: iu,
            children: im,
            LeadingComponent: ip,
            backgroundElements: ix,
            brandRefresh: iE,
            smallText: ih = !1,
            footerClassName: iA,
            ...iL
        } = i,
        i_ = null != t,
        ib = (0, N.V)(),
        ig = (0, j.O)(),
        ij = !iu && (ib?.subscriptionTrial?.skuId === il || (0, v.U9)(ig, il)) && !i_,
        { analyticsLocations: iN } = (0, x.Ay)(p.A.PREMIUM_UPSELL_MODAL),
        ik = { analyticsLocation: T, analyticsLocations: iN, analyticsSource: M, guildBoostProps: t, type: e },
        iv = l.useRef(ik);
    (l.useEffect(() => {
        iv.current = ik;
    }),
        l.useEffect(() => {
            if (it) return;
            let {
                analyticsLocation: i,
                analyticsLocations: n,
                analyticsSource: e,
                guildBoostProps: s,
                type: l,
            } = iv.current;
            i_
                ? L.default.track(V.HAw.PREMIUM_GUILD_UPSELL_VIEWED, {
                      type: `${l} - Tier ${s?.boostedGuildTier}`,
                      guild_id: s?.guild.id,
                      channel_id: s?.channelId,
                      location: i,
                      location_stack: n,
                  })
                : (L.default.track(V.HAw.PREMIUM_UPSELL_VIEWED, {
                      type: l,
                      source: e,
                      location: i,
                      location_stack: n,
                      sku_id: (0, _.mH)(il),
                      voice_guild_id: A.A.getGuildId() ?? null,
                  }),
                  (0, b.sq)(V.U7l.PREMIUM_UPSELL_VIEWED, n, () => (0, g.uq)(l)));
        }, [i_, il, it]));
    let iC = (0, f.b)(),
        iM =
            iC.length > 1 &&
            (function (i) {
                switch (i) {
                    case w.e.ANIMATED_AVATAR_MODAL_UPSELL:
                    case w.e.ANIMATED_BANNER_MODAL_UPSELL:
                    case w.e.PROFILE_EFFECT_MODAL_UPSELL:
                    case w.e.AVATAR_DECORATION_MODAL_UPSELL:
                        return !0;
                    default:
                        return !1;
                }
            })(e),
        iT = is ? a()(F.JS, F.OV, D) : a()(F.JS, D),
        iS = null;
    if (
        (null != iL.artURL
            ? (iS = (0, s.jsx)("img", { className: a()(G, F.Qw), alt: "", src: iL.artURL }))
            : null != iL.artElement && (iS = iL.artElement),
        null != iE)
    ) {
        let i = (0, z.A)({ trialOffer: ib, discountOffer: ig, subscriptionTier: il, hidePremiumOfferUpsell: iu });
        return (0, s.jsx)($, {
            ...iE,
            transitionState: W,
            onClose: q,
            title: n,
            subscriptionTier: il,
            premiumModalAnalyticsLocation: T,
            primaryCTA: K ?? i,
            onSubscribeClick: X,
            onSubscribeFinish: B,
        });
    }
    return (0, s.jsxs)(o.EO, {
        "data-migration-pending": !0,
        className: a()(F.zr, !ij && P),
        "aria-label": n,
        transitionState: W,
        parentComponent: "PremiumUpsellModal",
        children: [
            null != iS &&
                (0, s.jsxs)("div", {
                    className: iT,
                    children: [
                        iS,
                        ii
                            ? (0, s.jsx)("img", { className: F.CI, alt: "", src: "/assets/4fa3a10f129d5e31.png" })
                            : null,
                    ],
                }),
            (0, s.jsx)(o.$m, {
                "data-migration-pending": !0,
                scrollbarType: "none",
                className: a()(io ? F.es : F.Qs, !ij && R),
                children: it
                    ? (0, s.jsx)(c.y, {})
                    : ij
                      ? (0, s.jsx)(C.Ay, {
                            onClose: q,
                            type: e,
                            subscriptionTier: ib?.subscriptionTrial?.skuId ?? w.pe.TIER_2,
                            headingText: n,
                            context: O,
                            analyticsLocationObject: T,
                            discountOffer: ig,
                            trialOffer: ib,
                            children: U,
                        })
                      : (0, s.jsxs)("div", {
                            className: F.hQ,
                            children: [
                                ip,
                                (0, s.jsxs)("div", {
                                    className: F.kQ,
                                    children: [
                                        (0, s.jsxs)(d.D, {
                                            className: a()(F.wx, { [F.k]: io }, H),
                                            variant: "heading-xl/semibold",
                                            children: [n, ie ? (0, s.jsx)(E.A, { className: F.TN }) : null],
                                        }),
                                        iM ? (0, s.jsx)(y, { affinities: iC }) : void 0,
                                        im,
                                        (0, s.jsx)(u.E, {
                                            variant: ih ? "body-sm/normal" : "body-md/normal",
                                            className: a()(Q, F.uI),
                                            children: I,
                                        }),
                                    ],
                                }),
                            ],
                        }),
            }),
            (0, s.jsxs)(o.jl, {
                "data-migration-pending": !0,
                className: a()(F.qr, iA, { [F.I$]: io }),
                children: [
                    (0, s.jsxs)("div", {
                        className: a()(F.E3, { [F.Q_]: io }),
                        children: [
                            null != Y
                                ? (0, s.jsx)(r.$n, {
                                      "data-migration-pending": !0,
                                      className: a()(F.Dc, Z, { [F.HZ]: io }),
                                      onClick: J,
                                      size: r.$n.Sizes.SMALL,
                                      color: io ? r.$n.Colors.CUSTOM : r.$n.Colors.PRIMARY,
                                      look: r.$n.Looks.LINK,
                                      children: Y,
                                  })
                                : null,
                            (function () {
                                if (i_) return (0, s.jsx)(h.A, { analyticsLocation: T, guild: t.guild, onClose: q });
                                let i = io ? S.intl.string(S.t.pj0XBN) : void 0;
                                return (
                                    ij &&
                                        (null != ib
                                            ? (i = (0, _.FY)({
                                                  intervalType: ib?.subscriptionTrial?.interval,
                                                  intervalCount: ib?.subscriptionTrial?.intervalCount,
                                              }))
                                            : null != ig &&
                                              (i = S.intl.formatToPlainString(S.t.bkQ4bH, {
                                                  percent: ig.discount.amount,
                                              }))),
                                    (0, s.jsx)(k.A, {
                                        className: id,
                                        showGradient: io || ic,
                                        premiumModalAnalyticsLocation: T,
                                        subscriptionTier: il,
                                        size: r.$n.Sizes.SMALL,
                                        color: io || ic ? r.$n.Colors.CUSTOM : r.$n.Colors.GREEN,
                                        onClick: () => {
                                            (X?.(), q());
                                        },
                                        onSubscribeModalClose: B,
                                        textOptions: { textOverride: K ?? i },
                                    })
                                );
                            })(),
                        ],
                    }),
                    !ia &&
                        !io &&
                        (0, s.jsx)(m.$, {
                            variant: "secondary",
                            size: "sm",
                            text: null != ir ? ir : S.intl.string(S.t["13/7kX"]),
                            onClick: q,
                        }),
                ],
            }),
            io ? (0, s.jsx)(o.s_, { "data-migration-pending": !0, onClick: q, className: F.b }) : null,
            ix,
        ],
    });
}
