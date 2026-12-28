var i = e(582128),
    l = e(855986),
    a = e(688810),
    r = e(517164),
    s = e(183555),
    o = e(741534);
e.d(
    n,
    {},
    {
        A: function (t) {
            let { user: n, display: e, activity: c, entry: u, stream: d, voiceChannelId: A, analyticsLocations: x } = t,
                { context: _, trackUserProfileAction: p } = (0, s.NJ)(),
                { analyticsLocations: f } = (0, a.Ay)(),
                C = x ?? f,
                E = (0, l.bG)([r.A], () => r.A.getUserOutbox(n.id));
            return (0, i.useCallback)(
                (t) => {
                    let { action: n } = t;
                    (p({ action: n, analyticsLocations: C }),
                        (0, o.Tu)({
                            action: n,
                            display: e,
                            activity: c,
                            entry: u,
                            stream: d,
                            outbox: E,
                            voiceChannelId: A,
                            analyticsLocations: C,
                            ..._,
                        }));
                },
                [p, _, e, c, d, u, E, A, C],
            );
        },
    },
);
