var i = n(477900);
n(582128);
var s = n(192308),
    a = n(71393);
n.d(
    t,
    {},
    {
        A: function (e) {
            let { onCloseCallback: t, analyticsLocations: r, ...l } = e;
            (0, s.mM)(
                async () => {
                    let { default: e } = await Promise.all([
                        n.e(391384),
                        n.e(935205),
                        n.e(677668),
                        n.e(365625),
                        n.e(797618),
                        n.e(799657),
                        n.e(827747),
                        n.e(301899),
                    ]).then(n.bind(n, 47430));
                    return (t) =>
                        (0, i.jsx)(e, {
                            ...t,
                            ...l,
                            analyticsLocations: r,
                            guildCount: a.A.getGuildCount(),
                            "aria-labelledby": "nitro-guild-cap-upsell",
                        });
                },
                { onCloseCallback: t },
            );
        },
    },
);
