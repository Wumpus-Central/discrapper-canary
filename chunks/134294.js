var i = n(855986),
    r = n(643501),
    a = n(46653),
    s = n(734057),
    l = n(495867),
    o = n(528767),
    d = n(977997),
    c = n(957658),
    u = n(544105);
let _ = [a.default, s.A, r.default, l.A, o.A, d.A];
function E(e) {
    if (__OVERLAY__ || null != l.A.getChannelId() || null != r.default.getAwaitingRemoteSessionInfo()) return null;
    let t = [a.default.getSessionId(), r.default.getRemoteSessionId()],
        n = d.A.getVoiceStatesForUserBySession(a.default.getId());
    for (let i in n) {
        let r = n[i];
        if (
            t.includes(i) ||
            null == r.channelId ||
            u.hv.has(o.A.getSessionById(i)?.clientInfo.os ?? "") ||
            (null != e && r.channelId !== e)
        )
            continue;
        let a = s.A.getChannel(r.channelId);
        if (!(null == a || a.isGuildStageVoice())) return r;
    }
    return null;
}
n.d(
    t,
    {},
    {
        DA: function (e, t) {
            let n = !(arguments.length > 2) || void 0 === arguments[2] || arguments[2],
                r = (0, i.bG)(_, () => E(t), [t]),
                { enabled: a } = c.p.useConfig({ location: e }, { autoTrackExposure: null != r && n });
            return a ? r : null;
        },
        hW: E,
    },
);
