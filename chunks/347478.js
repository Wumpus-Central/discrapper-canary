var a = e(288106),
    c = e(604913);
e.d(
    r,
    {},
    {
        $: function (t) {
            switch (t?.tenantMetadata?.collectibles?.type) {
                case c.hE.COLLECT_AND_CLAIM:
                    return t.rewardStatus === a.GM.IN_PROGRESS;
                case c.hE.TARGETED_OFFER:
                    return !0;
                default:
                    return !1;
            }
        },
    },
);
