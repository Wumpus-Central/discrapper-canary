var l = i(477900);
i(582128);
var _ = i(964486),
    o = i(793574),
    a = i(688810),
    n = i(523527),
    u = i(976860),
    r = i(495867),
    A = i(129230),
    c = i(676279),
    s = i(255438),
    E = i(927578),
    P = i(694080),
    L = i(82498),
    d = i(92684),
    p = i(219882),
    T = i(831318),
    I = i(682901),
    O = i(652215),
    U = i(173602),
    D = i(146587),
    S = i(206433),
    M = i(323454);
function f(t) {
    return (0, s.Xq)(t / 1024, { useKibibytes: !0, useSpace: !1 });
}
i.d(
    e,
    {},
    {
        default: function (t) {
            let { onClose: e, viewerPremiumType: i, ...s } = t,
                { analyticsLocations: R } = (0, a.Ay)(o.A.NITRO_UPLOAD_BADGE, o.A.PREMIUM_UPSELL_MODAL);
            (0, _.Ay)(() => {
                (A.default.track(O.HAw.PREMIUM_UPSELL_VIEWED, {
                    type: I.e.NITRO_UPLOAD_BADGE_UPSELL,
                    location_section: O.JJy.NITRO_UPLOAD_BADGE_UPSELL_MODAL,
                    location_stack: R,
                    sku_id: (0, E.mH)(I.pe.TIER_2),
                    voice_guild_id: r.A.getGuildId() ?? null,
                }),
                    (0, P.sq)(O.U7l.PREMIUM_UPSELL_VIEWED, R, () => (0, L.uq)(I.e.NITRO_UPLOAD_BADGE_UPSELL)));
            });
            let N = f((0, p.ew)({ autoTrackExposure: !1 })),
                k =
                    null != i && i !== I.PremiumTypes.TIER_2
                        ? D.intl.formatToPlainString(U.default.TaT999, {
                              currentMaxSize: f(
                                  i === I.PremiumTypes.TIER_0 && (0, d.g)("NitroUploadBadgeUpsellModal")
                                      ? I.ks
                                      : I.f5[i].fileSize,
                              ),
                              maxSize: N,
                          })
                        : D.intl.formatToPlainString(U.default["2op/Su"], { maxSize: N }),
                y = (0, c.TM)() ? S.A : M.A;
            return (0, l.jsx)(a.f5, {
                value: R,
                children: (0, l.jsx)(T.A, {
                    title: D.intl.string(U.default["5x18pr"]),
                    subtitle: k,
                    graphic: { type: "video", src: y, loop: !0, loopAt: 2.1 },
                    secondaryCTA: D.intl.string(D.t.PcTCB7),
                    onSecondaryClick: function () {
                        ((0, n.A)(),
                            e(),
                            A.default.track(O.HAw.PREMIUM_PROMOTION_OPENED, {
                                location_section: O.JJy.NITRO_UPLOAD_BADGE_UPSELL_MODAL,
                                location_object: O.ZSU.NAVIGATION_LINK,
                            }),
                            (0, u.pX)(O.BVt.APPLICATION_STORE));
                    },
                    onClose: e,
                    ...s,
                }),
            });
        },
    },
);
