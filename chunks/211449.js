n.d(t, { A: () => p });
var i = n(587895),
    r = n(734057),
    a = n(309010),
    s = n(287809),
    l = n(811024),
    o = n(646865),
    d = n(991898),
    c = n(933958),
    u = n(181855),
    _ = n(969151),
    E = n(817636),
    A = n(108959),
    f = n(90804),
    h = n(748975),
    I = n(487887);
function p(e) {
    return (0, o.w)((0, o.f)(), () =>
        (async function (e) {
            let t,
                {
                    applicationId: n,
                    activityChannelId: o,
                    locationObject: p,
                    analyticsLocations: m,
                    componentId: g,
                    sectionName: T,
                    source: S,
                    inviterUserId: N,
                    customId: C,
                    referrerId: O,
                } = e,
                R = r.A.getChannel(o),
                L = R?.getGuildId(),
                y = null == L || "" === L,
                D = s.default.getCurrentUser();
            if (null == D) return !1;
            if (null == R || (y && !R.isPrivate()) || null == o) return Promise.resolve(!1);
            let b = c.Ay.getCurrentEmbeddedActivity();
            if (
                (b?.applicationId != null && (t = i.A.getApplication(b?.applicationId)),
                a.Ay.getVoiceChannelId() === o &&
                    null != b &&
                    b.applicationId === n &&
                    (0, _.H)(b.location) === a.Ay.getVoiceChannelId())
            )
                return ((0, h.A)(L, b.location), Promise.resolve(!0));
            let v = await (0, E.A)(n, o);
            if (
                !(await (0, u.O)({
                    applicationId: n,
                    application: v,
                    channel: R,
                    currentEmbeddedApplication: t,
                    user: D,
                }))
            )
                return !1;
            if (null != R) {
                let e = (0, A.A)(R.id),
                    n = I.lk.includes(R.type);
                if (e) {
                    if (!(await (0, f.A)({ channelId: R.id, bypassChangeModal: null != t }))) return !1;
                } else if (!(0, l.pE)(R) || !n) return !1;
            } else if (null == R) return !1;
            return (
                null != b && (0, d.rW)(b.location),
                await (0, d.su)({
                    channelId: o,
                    applicationId: n,
                    isStart: !1,
                    analyticsLocations: m,
                    locationObject: p,
                    componentId: g,
                    sectionName: T,
                    source: S,
                    inviterUserId: N,
                    customId: C,
                    referrerId: O,
                    launchApplication: v,
                })
            );
        })(e),
    );
}
