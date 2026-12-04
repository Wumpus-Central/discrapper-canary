var i = n(855986),
    r = n(498642);
n(424994);
var l = n(652215);
n.d(
    e,
    {},
    {
        T: function (t) {
            return (0, i.bG)([r.A], () => {
                if (null == t) return;
                let e = r.A.getMemberCount(t.id),
                    n = t.features.has(l.GuildFeatures.ACTIVITY_FEED_ENABLED_BY_USER),
                    i = t.features.has(l.GuildFeatures.ACTIVITY_FEED_DISABLED_BY_USER);
                return n || i ? n : null != e && e < 1e4;
            });
        },
    },
);
