var r = n(288106),
    i = n(604913);
n.d(
    t,
    {},
    {
        $: function (e) {
            switch (e?.tenantMetadata?.collectibles?.type) {
                case i.hE.COLLECT_AND_CLAIM:
                    return e.rewardStatus === r.GM.IN_PROGRESS;
                case i.hE.TARGETED_OFFER:
                    return !0;
                default:
                    return !1;
            }
        },
    },
);
