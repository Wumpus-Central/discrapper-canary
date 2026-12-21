var i = n(582128),
    r = n(855986),
    a = n(273626),
    s = n(627363),
    l = n(625180),
    o = n(91242),
    d = n(933958),
    c = n(748975),
    u = n(165610);
n.d(
    t,
    {},
    {
        A: function (e) {
            let { applicationId: t, analyticsLocations: n, runBeforeLaunchAttempt: _, runAfterLaunchAttempt: E } = e,
                { data: f } = (0, s.YY)(t),
                A = (0, r.bG)([d.Ay], () => d.Ay.getCurrentEmbeddedActivity()),
                h = (0, r.bG)([o.A], () => o.A.getMainFrame());
            return i.useCallback(async () => {
                if (null == t || null == f) return;
                let e = null != A && A.applicationId === t;
                if (null != h && h.applicationId === t)
                    return void l.A.updateFrameLayoutMode({ frameId: h.id, layoutMode: u.y0.FOCUSED });
                if (e) {
                    let e = A.location;
                    (0, c.A)("guild_id" in e ? e.guild_id : null, e);
                    return;
                }
                _?.();
                try {
                    await a.A.launch({ applicationId: t, analyticsLocations: n });
                } catch (e) {}
                E?.();
            }, [n, f, t, A, h, E, _]);
        },
    },
);
