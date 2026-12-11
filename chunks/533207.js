var i = n(477900);
n(582128);
var r = n(192308),
    a = n(729937),
    s = n(981616),
    l = n(285933),
    o = n(227005);
n.d(
    t,
    {},
    {
        A: async function (e, t, d) {
            let { hasSpotifyAccount: c, activity: u, user: _ } = e;
            if ((0, o.A)(c) && null != u && null != u.sync_id) {
                await (0, s.dM)();
                try {
                    await (0, s.G8)();
                } catch (e) {
                    throw (
                        (0, r.mM)(async () => {
                            let { default: e } = await n.e(503371).then(n.bind(n, 990726));
                            return (t) => (0, i.jsx)(e, { ...t });
                        }),
                        e
                    );
                }
                (a.OH(u, _.id), (0, l.A)(t, _, u, d));
            }
        },
    },
);
