var i = n(517352),
    r = n(554146),
    a = n(308588),
    s = n(311043),
    l = n(454908),
    o = n(597758),
    d = n(412260),
    c = n(316511),
    u = n(795992),
    _ = n(760751),
    E = n(287809),
    A = n(203528),
    f = n(927813),
    h = n(832163);
let I = 5 * f.A.Millis.MINUTE,
    p = null;
function m(e) {
    return (
        [e?.darkUrl, e?.lightUrl, e?.darkStaticUrl, e?.lightStaticUrl].find((e) => null != e && "" !== e.trim()) ?? ""
    );
}
n.d(
    t,
    {},
    {
        Mt: function (e) {
            let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Date(),
                n = arguments.length > 2 ? arguments[2] : void 0,
                r = E.default.getCurrentUser(),
                s = d.A.getMarketingComponentsBySurfaceAcrossPromotions(i.oW.GAME_EXIT_PANEL);
            return (0, u.A)(
                s.filter((t) => {
                    let { surface: i } = t;
                    if (
                        (null != n && t.id !== n) ||
                        i.triggerApplicationId !== e ||
                        "" === i.body.trim() ||
                        null == i.cta ||
                        "" === i.cta.copy.trim() ||
                        i.cta.buttonAction === a.dz.UNSPECIFIED ||
                        "" === m(i.image)
                    )
                        return !1;
                    let r = d.A.getMarketingPromotionForEligibility(t.promotionId);
                    return (0, c.A)(r, A.A);
                }),
                t,
                (e) => null != r && e.isIncludedInRollout(r.id, t),
            );
        },
        Qj: function (e) {
            let { surface: t } = e,
                n = { body: t.body, decideVisibility: () => "show" };
            return {
                id: e.promotionId,
                applicationId: t.triggerApplicationId,
                dismissibleContent: r.M.GAME_EXIT_PROMO_CAMPAIGN,
                startsAtMs: e.effectiveStartDate?.getTime() ?? -1 / 0,
                endsAtMs: e.effectiveEndDate?.getTime() ?? 1 / 0,
                imageUrl: m(t.image),
                useContent: () => n,
                marketingComponent: e,
            };
        },
        jM: async function (e) {
            let t = h.A.getApplicationIdFromDetectableId(e.id);
            if (null != t) return t;
            let n = _.A.findGame(e)?.id ?? e.id;
            if (null == n) return null;
            let i = s.A.getGame(n);
            if (null == i) {
                try {
                    (await l.I.fetchMany([n]),
                        null == s.A.getGame(n) &&
                            s.A.isFetching(n) &&
                            (await new Promise((e) => {
                                function t() {
                                    (clearTimeout(r), s.A.removeChangeListener(i), e());
                                }
                                function i() {
                                    (null != s.A.getGame(n) || s.A.didFetchingFail(n) || !s.A.isFetching(n)) && t();
                                }
                                let r = setTimeout(t, 5 * f.A.Millis.SECOND);
                                (s.A.addChangeListener(i), i());
                            })));
                } catch {
                    return null;
                }
                i = s.A.getGame(n);
            }
            return null != i ? (i.getOfficialApplicationId() ?? i.id) : null;
        },
        ov: function () {
            let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
            if (null != p && e - p < I) return;
            p = e;
            let t = d.A.lastFetchedActivePromotions;
            (0, o.BE)(null != t && e - t < I);
        },
        xZ: function () {
            p = null;
        },
    },
);
