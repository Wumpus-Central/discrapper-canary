var n = r(288106),
    a = r(604913);
r.d(
    e,
    {},
    {
        $: function (t) {
            switch (t?.tenantMetadata?.collectibles?.type) {
                case a.hE.COLLECT_AND_CLAIM:
                    return t.rewardStatus === n.GM.IN_PROGRESS;
                case a.hE.TARGETED_OFFER:
                    return !0;
                default:
                    return !1;
            }
        },
    },
);
