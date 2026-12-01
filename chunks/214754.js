n.d(i, { A: () => G });
var s = n(477900),
    l = n(582128),
    t = n(503698),
    a = n.n(t),
    r = n(862482),
    o = n(935462),
    c = n(289873),
    d = n(534514),
    u = n(834730),
    m = n(821609),
    p = n(793574),
    x = n(688810),
    E = n(611371),
    h = n(721923),
    A = n(495867),
    L = n(129230),
    _ = n(448645),
    b = n(739053),
    f = n(82498),
    g = n(589152),
    j = n(423814),
    v = n(77528),
    N = n(725807),
    k = n(511484),
    C = n(811611),
    M = n(579245),
    T = n(778712),
    S = n(792996),
    I = n(135916);
function y(e) {
    let { affinities: i, className: n } = e,
        t = l.useMemo(() => {
            if (i.length > 1) {
                var e;
                return S.intl.formatToPlainString(S.t.HaVk0X, {
                    username: null != (e = i[0]).globalName ? e.globalName : e.username,
                    numFriends: i.length - 1,
                });
            }
            return "";
        }, [i]);
    if (i.length <= 1) return null;
    let r = i.map((e, n) => (0, s.jsx)(M.n, { affinity: e, applyMask: n !== i.length - 1, size: T._3.SIZE_20 }, e.id));
    return (0, s.jsxs)("div", {
        className: a()(I.kL, n),
        children: [
            (0, s.jsx)("div", { className: I.zc, children: r }),
            (0, s.jsx)("div", {
                className: I.FS,
                children: (0, s.jsx)(u.E, { variant: "body-sm/medium", children: t }),
            }),
        ],
    });
}
var O = n(772707),
    U = n(403581),
    P = n(783420),
    R = n(572079),
    D = n(356757);
function $(e) {
    let {
            onClose: i,
            transitionState: n,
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
        } = e,
        h = "per-server-profile" === l,
        { buttonText: A, disabled: L } = (0, R.A)({ subscriptionTier: u, buttonTextOverride: p });
    return (0, s.jsx)(P.A, {
        subscriptionTier: u,
        premiumModalAnalyticsLocation: m,
        onSubscribeModalClose: E,
        onClick: () => {
            (x?.(), i());
        },
        children: (e) => {
            let { onClick: u } = e;
            return (0, s.jsx)("div", {
                className: a()({ [D.sz]: h, [D.z4]: !h, [D.M4]: "server-cap" === l, [D.yG]: "video-background" === l }),
                children: (0, s.jsx)(O.k, {
                    transitionState: n,
                    onClose: i,
                    title: t,
                    subtitle: r,
                    graphic: o,
                    gradientColor: "nitro-pink",
                    actions: [
                        { text: c, variant: "secondary", onClick: d },
                        {
                            text: A,
                            disabled: L,
                            variant: h ? "primary" : "expressive",
                            icon: h ? void 0 : U.NitroWheelIcon,
                            onClick: u,
                        },
                    ],
                }),
            });
        },
    });
}
var z = n(832608),
    w = n(682901),
    V = n(652215),
    F = n(777133);
function G(e) {
    let {
            title: i,
            type: n,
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
            showNewBadge: ee = !1,
            showBetaBadge: ei = !1,
            enableArtBoxShadow: en = !0,
            subscriptionTier: es = w.pe.TIER_2,
            isLoading: el = !1,
            hideBackButton: et,
            backButtonText: ea,
            showEnhancedUpsell: er,
            useSubscribeButtonGradient: eo,
            subscribeButtonClassname: ec,
            hidePremiumOfferUpsell: ed,
            children: eu,
            LeadingComponent: em,
            backgroundElements: ep,
            brandRefresh: ex,
            smallText: eE = !1,
            footerClassName: eh,
            ...eA
        } = e,
        eL = null != t,
        e_ = (0, v.V)(),
        eb = (0, j.O)(),
        ef = !ed && (e_?.subscriptionTrial?.skuId === es || (0, k.U9)(eb, es)) && !eL,
        { analyticsLocations: eg } = (0, x.Ay)(p.A.PREMIUM_UPSELL_MODAL),
        ej = { analyticsLocation: T, analyticsLocations: eg, analyticsSource: M, guildBoostProps: t, type: n },
        ev = l.useRef(ej);
    (l.useEffect(() => {
        ev.current = ej;
    }),
        l.useEffect(() => {
            if (el) return;
            let {
                analyticsLocation: e,
                analyticsLocations: i,
                analyticsSource: n,
                guildBoostProps: s,
                type: l,
            } = ev.current;
            eL
                ? L.default.track(V.HAw.PREMIUM_GUILD_UPSELL_VIEWED, {
                      type: `${l} - Tier ${s?.boostedGuildTier}`,
                      guild_id: s?.guild.id,
                      channel_id: s?.channelId,
                      location: e,
                      location_stack: i,
                  })
                : (L.default.track(V.HAw.PREMIUM_UPSELL_VIEWED, {
                      type: l,
                      source: n,
                      location: e,
                      location_stack: i,
                      sku_id: (0, _.mH)(es),
                      voice_guild_id: A.A.getGuildId() ?? null,
                  }),
                  (0, b.sq)(V.U7l.PREMIUM_UPSELL_VIEWED, i, () => (0, f.uq)(l)));
        }, [eL, es, el]));
    let eN = (0, g.b)(),
        ek =
            eN.length > 1 &&
            (function (e) {
                switch (e) {
                    case w.e.ANIMATED_AVATAR_MODAL_UPSELL:
                    case w.e.ANIMATED_BANNER_MODAL_UPSELL:
                    case w.e.PROFILE_EFFECT_MODAL_UPSELL:
                    case w.e.AVATAR_DECORATION_MODAL_UPSELL:
                        return !0;
                    default:
                        return !1;
                }
            })(n),
        eC = en ? a()(F.JS, F.OV, D) : a()(F.JS, D),
        eM = null;
    if (
        (null != eA.artURL
            ? (eM = (0, s.jsx)("img", { className: a()(G, F.Qw), alt: "", src: eA.artURL }))
            : null != eA.artElement && (eM = eA.artElement),
        null != ex)
    ) {
        let e = (0, z.A)({ trialOffer: e_, discountOffer: eb, subscriptionTier: es, hidePremiumOfferUpsell: ed });
        return (0, s.jsx)($, {
            ...ex,
            transitionState: W,
            onClose: q,
            title: i,
            subscriptionTier: es,
            premiumModalAnalyticsLocation: T,
            primaryCTA: K ?? e,
            onSubscribeClick: X,
            onSubscribeFinish: B,
        });
    }
    return (0, s.jsxs)(o.EO, {
        "data-migration-pending": !0,
        className: a()(F.zr, !ef && P),
        "aria-label": i,
        transitionState: W,
        parentComponent: "PremiumUpsellModal",
        children: [
            null != eM &&
                (0, s.jsxs)("div", {
                    className: eC,
                    children: [
                        eM,
                        ee
                            ? (0, s.jsx)("img", { className: F.CI, alt: "", src: "/assets/4fa3a10f129d5e31.png" })
                            : null,
                    ],
                }),
            (0, s.jsx)(o.$m, {
                "data-migration-pending": !0,
                scrollbarType: "none",
                className: a()(er ? F.es : F.Qs, !ef && R),
                children: el
                    ? (0, s.jsx)(c.y, {})
                    : ef
                      ? (0, s.jsx)(C.Ay, {
                            onClose: q,
                            type: n,
                            subscriptionTier: e_?.subscriptionTrial?.skuId ?? w.pe.TIER_2,
                            headingText: i,
                            context: O,
                            analyticsLocationObject: T,
                            discountOffer: eb,
                            trialOffer: e_,
                            children: U,
                        })
                      : (0, s.jsxs)("div", {
                            className: F.hQ,
                            children: [
                                em,
                                (0, s.jsxs)("div", {
                                    className: F.kQ,
                                    children: [
                                        (0, s.jsxs)(d.D, {
                                            className: a()(F.wx, { [F.k]: er }, H),
                                            variant: "heading-xl/semibold",
                                            children: [i, ei ? (0, s.jsx)(E.A, { className: F.TN }) : null],
                                        }),
                                        ek ? (0, s.jsx)(y, { affinities: eN }) : void 0,
                                        eu,
                                        (0, s.jsx)(u.E, {
                                            variant: eE ? "body-sm/normal" : "body-md/normal",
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
                className: a()(F.qr, eh, { [F.I$]: er }),
                children: [
                    (0, s.jsxs)("div", {
                        className: a()(F.E3, { [F.Q_]: er }),
                        children: [
                            null != Y
                                ? (0, s.jsx)(r.$n, {
                                      "data-migration-pending": !0,
                                      className: a()(F.Dc, Z, { [F.HZ]: er }),
                                      onClick: J,
                                      size: r.$n.Sizes.SMALL,
                                      color: er ? r.$n.Colors.CUSTOM : r.$n.Colors.PRIMARY,
                                      look: r.$n.Looks.LINK,
                                      children: Y,
                                  })
                                : null,
                            (function () {
                                if (eL) return (0, s.jsx)(h.A, { analyticsLocation: T, guild: t.guild, onClose: q });
                                let e = er ? S.intl.string(S.t.pj0XBN) : void 0;
                                return (
                                    ef &&
                                        (null != e_
                                            ? (e = (0, _.FY)({
                                                  intervalType: e_?.subscriptionTrial?.interval,
                                                  intervalCount: e_?.subscriptionTrial?.intervalCount,
                                              }))
                                            : null != eb &&
                                              (e = S.intl.formatToPlainString(S.t.bkQ4bH, {
                                                  percent: eb.discount.amount,
                                              }))),
                                    (0, s.jsx)(N.A, {
                                        className: ec,
                                        showGradient: er || eo,
                                        premiumModalAnalyticsLocation: T,
                                        subscriptionTier: es,
                                        size: r.$n.Sizes.SMALL,
                                        color: er || eo ? r.$n.Colors.CUSTOM : r.$n.Colors.GREEN,
                                        onClick: () => {
                                            (X?.(), q());
                                        },
                                        onSubscribeModalClose: B,
                                        textOptions: { textOverride: K ?? e },
                                    })
                                );
                            })(),
                        ],
                    }),
                    !et &&
                        !er &&
                        (0, s.jsx)(m.$, {
                            variant: "secondary",
                            size: "sm",
                            text: null != ea ? ea : S.intl.string(S.t["13/7kX"]),
                            onClick: q,
                        }),
                ],
            }),
            er ? (0, s.jsx)(o.s_, { "data-migration-pending": !0, onClick: q, className: F.b }) : null,
            ep,
        ],
    });
}
