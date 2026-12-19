var i,
    r = n(945810),
    l = (((i = {}).ORBS = "orbs"), (i.DISCOUNT = "discount"), i);
let s = (0, r.mj)({
    name: "2026-07-premium-referral-incentives",
    kind: "user",
    defaultConfig: { referralRewardType: null, useAltReferralCardArt: !1 },
    variations: {
        0: { referralRewardType: null, useAltReferralCardArt: !1 },
        1: { referralRewardType: "orbs", useAltReferralCardArt: !1 },
        2: { referralRewardType: "discount", useAltReferralCardArt: !1 },
        3: { referralRewardType: "orbs", useAltReferralCardArt: !0 },
        4: { referralRewardType: "discount", useAltReferralCardArt: !0 },
    },
});
n.d(
    t,
    {},
    {
        xR: function (e) {
            let t = s.useConfig({ location: e });
            return {
                referralRewardType: t.referralRewardType,
                useAltReferralCardArt: t.useAltReferralCardArt,
                isInReferralIncentivesTreatment: null != t.referralRewardType,
            };
        },
        xb: l,
    },
);
