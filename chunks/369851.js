(n(323874), n(14289), n(35956));
var i = n(51906),
    r = n(382541);
n.d(
    t,
    {},
    {
        g: function (e) {
            (0, i.yO)(
                (async function (e) {
                    let { ticket: t, baseUrl: n } = await (0, r.dv)(e);
                    await fetch(`${n}/agent/share-demo?${new URLSearchParams({ ticket: t })}`, { method: "POST" });
                })(e),
            );
        },
    },
);
