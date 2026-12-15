var i = n(477900);
n(582128);
var s = n(192308),
    l = n(71393);
n.d(
    e,
    {},
    {
        A: function (t) {
            let { onCloseCallback: e, analyticsLocations: a, ...r } = t;
            (0, s.mM)(
                async () => {
                    let { default: t } = await Promise.all([
                        n.e(391384),
                        n.e(935205),
                        n.e(677668),
                        n.e(752278),
                        n.e(677420),
                        n.e(799657),
                        n.e(827747),
                        n.e(301899),
                    ]).then(n.bind(n, 47430));
                    return (e) =>
                        (0, i.jsx)(t, {
                            ...e,
                            ...r,
                            analyticsLocations: a,
                            guildCount: l.A.getGuildCount(),
                            "aria-labelledby": "nitro-guild-cap-upsell",
                        });
                },
                { onCloseCallback: e },
            );
        },
    },
);
