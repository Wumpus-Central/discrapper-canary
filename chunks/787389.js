var r = n(582128),
    u = n(855986),
    l = n(273626),
    i = n(627363),
    o = n(625180),
    a = n(91242),
    s = n(933958),
    d = n(748975),
    c = n(165610);
n.d(
    t,
    {},
    {
        A: function (e) {
            let { applicationId: t, analyticsLocations: n, runBeforeLaunchAttempt: f, runAfterLaunchAttempt: A } = e,
                { data: E } = (0, i.YY)(t),
                _ = (0, u.bG)([s.Ay], () => s.Ay.getCurrentEmbeddedActivity()),
                T = (0, u.bG)([a.A], () => a.A.getMainFrame());
            return r.useCallback(async () => {
                if (null == t || null == E) return;
                let e = null != _ && _.applicationId === t;
                if (null != T && T.applicationId === t)
                    return void o.A.updateFrameLayoutMode({ frameId: T.id, layoutMode: c.y0.FOCUSED });
                if (e) {
                    let e = _.location;
                    (0, d.A)("guild_id" in e ? e.guild_id : null, e);
                    return;
                }
                f?.();
                try {
                    await l.A.launch({ applicationId: t, analyticsLocations: n });
                } catch (e) {}
                A?.();
            }, [n, E, t, _, T, A, f]);
        },
    },
);
