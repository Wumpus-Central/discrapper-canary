n(321073);
var i = n(582128),
    r = n(776310),
    l = n(284009),
    a = n.n(l),
    u = n(575593),
    s = n(398590),
    p = n(87719),
    c = n(506988),
    o = n(321538),
    A = n(780964),
    E = n(766075),
    d = n(318346),
    f = n(129230),
    O = n(203982),
    R = n(975571),
    _ = n(993408),
    y = n(562819),
    m = n(637193),
    k = n(617061),
    C = n(515727),
    I = n(61750),
    T = n(894585),
    L = n(758836),
    g = n(652215),
    P = n(682901),
    S = n(715964),
    h = n(146587);
function B(t) {
    return null != t ? h.intl.format(h.t["4kp0AB"], { itemName: t }) : null;
}
n.d(
    e,
    {},
    {
        $V: function (t, e) {
            let n = i.useMemo(() => (0, _.V6)(t.type, t.skuId), [t.type, t.skuId]);
            return (
                i.useEffect(() => {
                    f.default.track(g.HAw.OPEN_MODAL, {
                        type: g.JJy.COLLECTIBLES_SHOP_COLLECTED_MODAL,
                        location_stack: e,
                        sku_id: t.skuId,
                        product_type: n,
                    });
                }, [e, t.skuId, t.items, n]),
                { productType: n }
            );
        },
        $k: function (t) {
            let {
                product: e,
                overrideTitle: n,
                isVariantsGroupEnabled: i,
                shouldShowPromotionalExperience: r,
                productName: l,
                itemConsumed: a,
            } = t;
            if (null != n) return n;
            if (L.Dp.ORB_PROFILE_BADGE === e.skuId) return h.intl.string(S.default.nvaTQq);
            if ((0, L.EZ)(e.skuId))
                if (a) return h.intl.string(h.t.t0xkSB);
                else return h.intl.string(h.t.g5W1g8);
            if (i && !r) return h.intl.string(h.t.IMffmm);
            return h.intl.formatToPlainString(h.t.YNaxMp, { itemName: l });
        },
        aG: function (t) {
            let {
                    props: e,
                    product: n,
                    analyticsLocations: i,
                    handleUseNow: r,
                    isApplying: l,
                    canUseNow: f = !0,
                    openProfileSettings: R,
                    isFetchingPromotion: _ = !1,
                    showClaimReward: T = !1,
                    isClaimingReward: P = !1,
                    onClaimReward: B,
                } = t,
                { onClose: D, itemConsumed: M, remainingProducts: N } = e,
                [F, ...v] = N ?? [];
            if (_ || T)
                return [{ text: h.intl.string(h.t.pVBlCH), variant: "expressive", onClick: B, loading: _ || P }];
            let x = [];
            if (L.Dp.ORB_PROFILE_BADGE === n.skuId)
                x.push(
                    {
                        text: h.intl.string(S.default.yfwZuy),
                        variant: "primary",
                        onClick: () => {
                            (D(), O._.dispatch(g.jej.SHOW_ACCOUNT_PROFILE_POPOUT, {}));
                        },
                    },
                    {
                        text: h.intl.string(h.t.H57f41),
                        variant: "secondary",
                        onClick: () => {
                            (D(),
                                (0, d.Y)({
                                    pageType: g.liQ.SHOP_ORBS_TAB,
                                    sectionType: g.JJy.ORBS_BADGE_REDEMPTION_MODAL,
                                    ctaObject: g.ZSU.CTA_TO_QUEST_HOME,
                                }),
                                (0, o.mA)({ fromContent: c.uF.REWARD_MODAL }));
                        },
                    },
                );
            else if ((0, L.EZ)(n.skuId))
                M
                    ? x.push(
                          { text: h.intl.string(h.t.cpT0Cq), variant: "secondary", onClick: D },
                          {
                              text: h.intl.string(h.t.ERKK6v),
                              variant: "primary",
                              onClick: () => {
                                  (0, p.x)(D);
                              },
                          },
                      )
                    : x.push(
                          { text: h.intl.string(h.t.cpT0Cq), variant: "secondary", onClick: D },
                          {
                              text: h.intl.string(h.t["Jr6N+s"]),
                              variant: "primary",
                              onClick: () => {
                                  ((0, E.openUserSettings)(A.WebUserSettings.SUBSCRIPTIONS_PANEL), D());
                              },
                          },
                      );
            else if (null == F) {
                let [t] = n.items;
                x.push({
                    text: h.intl.string(h.t["2p2aYz"]),
                    variant: f ? "secondary" : "primary",
                    onClick: () => {
                        if ((D(), (0, s.jH)(), R?.(), n.type !== u.R.BUNDLE)) {
                            if (n.type === u.R.AVATAR_DECORATION) {
                                (a()(t.type === u.R.AVATAR_DECORATION, "product type and item type are the same"),
                                    (0, y.L)({ initialSelectedDecoration: t, analyticsLocations: i }));
                                return;
                            }
                            if (n.type === u.R.PROFILE_EFFECT) {
                                (a()(t.type === u.R.PROFILE_EFFECT, "product type and item type are the same"),
                                    (0, k.W)({ initialSelectedEffect: t, analyticsLocations: i }));
                                return;
                            }
                            if (n.type === u.R.NAMEPLATE) {
                                (a()(t.type === u.R.NAMEPLATE, "product type and item type are the same"),
                                    (0, m.p)({ initialSelectedNameplate: t, analyticsLocations: i }));
                                return;
                            }
                            if (n.type === u.R.PROFILE_FRAME) {
                                (a()(t.type === u.R.PROFILE_FRAME, "product type and item type are the same"),
                                    (0, C.w)({ initialSelectedProfileFrame: t, analyticsLocations: i }));
                                return;
                            }
                        }
                    },
                });
            }
            return (
                f &&
                    x.push({
                        text: h.intl.string(h.t.MAS7uK),
                        variant: null == F ? "primary" : "secondary",
                        onClick: r,
                        loading: l,
                    }),
                null != F &&
                    x.push({
                        text: h.intl.string(h.t.PDTjLN),
                        variant: "primary",
                        onClick: () => {
                            (D(), (0, I.A)({ ...e, product: F, remainingProducts: v }));
                        },
                    }),
                x
            );
        },
        mO: (t, e) => {
            let n = i.useRef(new r.OH()),
                l = (0, i.useRef)(null),
                [a, u] = i.useState(null),
                s = (0, T.AB)({ purchaseType: e, skuId: t.skuId });
            return {
                environment: n.current,
                modalRef: l,
                confettiCanvas: a,
                setConfettiCanvas: u,
                customConfettiDisplayOptions: s,
            };
        },
        v8: function (t) {
            let {
                product: e,
                overrideDescription: n,
                productName: i,
                shouldShowPromotionalExperience: r,
                promotionalRewardCollectedText: l,
                itemConsumed: a,
                isFractionalPremiumActive: s,
                expiresAt: p,
            } = t;
            if (null != n) return n;
            if (L.Dp.ORB_PROFILE_BADGE === e.skuId) return h.intl.string(S.default.UnPGii);
            if (!(0, L.EZ)(e.skuId)) return e.type === u.R.AVATAR_DECORATION && r && null != l ? l : B(i);
            {
                let t = P.NL[e.skuId],
                    n = t?.[1] ?? 3,
                    i = h.intl.formatToPlainString(h.t.Cz1G97, { days: n });
                return a
                    ? h.intl.format(h.t.bhLChO, {
                          helpCenterLink: R.A.getArticleURL(g.MVz.FRACTIONAL_PREMIUM_ABOUT),
                          duration: i,
                          expirationDate: p,
                      })
                    : s
                      ? h.intl.string(h.t.fBmhE9)
                      : h.intl.format(h.t["1ZBX4E"], {
                            helpCenterLink: R.A.getArticleURL(g.MVz.FRACTIONAL_PREMIUM_ABOUT),
                            duration: i,
                        });
            }
        },
    },
);
