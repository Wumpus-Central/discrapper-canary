var i = n(203528),
    r = n(742299),
    a = n(682901);
function s(e) {
    return e in a.kb ? a.kb[e].skus : [];
}
n.d(
    t,
    {},
    {
        d: function (e, t) {
            let n;
            return (0, r._)("TrialOfferSkuUtils")
                ? (null != (n = e.subscriptionTrial?.skuId) ? [n] : s(e.trialId)).includes(t)
                : s(e.trialId).includes(t);
        },
        m: function (e) {
            if (!(0, r._)("TrialOfferSkuUtils")) return s(e);
            let t = i.A.getUserTrialOffer(e)?.subscriptionTrial?.skuId;
            return null != t ? [t] : s(e);
        },
    },
);
