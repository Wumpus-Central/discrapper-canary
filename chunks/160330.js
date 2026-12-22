var i = n(115560),
    r = n(350835),
    a = n(77729),
    s = n(47167),
    l = n(787763),
    o = n(985253),
    d = n(616356),
    u = n(46653),
    c = n(734057),
    _ = n(495867),
    E = n(994500),
    f = n(894768),
    A = n(287809),
    h = n(732752),
    I = n(121862),
    p = n(696016),
    m = n(146587);
function g() {
    let e = d.A.getStreamerActiveStreamMetadata(),
        t = e?.pid,
        n = e?.sourceName,
        i = (() => {
            if (null == e) return (0, I.av)();
            {
                let e = null != t ? l.Ay.getGameForPID(t) : null,
                    i = null != n ? l.Ay.getGameForName(n) : null;
                return e ?? i;
            }
        })(),
        a = e?.id ?? i?.id,
        u = e?.sourceName ?? i?.name,
        h = _.A.getChannelId(),
        p = null == u && null != h;
    if (p) {
        let e = null != h ? c.A.getChannel(h) : null;
        u = null != e ? (0, s.m1)(e, A.default, E.A) : "";
    }
    let g = (0, o.A)(a),
        T = f.A.getUnfilteredActivities(!0).filter(function (e) {
            return e.type === r.$.PLAYING && null != e.application_id && g.has(e.application_id);
        }),
        S =
            T.find(function (e) {
                return (null != e.state && "" !== e.state) || (null != e.details && "" !== e.details);
            }) ?? T[0];
    return {
        sourceName: u ?? m.intl.string(m.t.qtSJxb),
        sourceApplicationId: a,
        activity: (function (e) {
            if (null != e)
                return {
                    state: e.state,
                    details: e.details,
                    timestamps: e.timestamps,
                    party: null != e.party ? { id: e.party.id, size: e.party.size } : void 0,
                };
        })(S),
        isVoiceOnly: p,
    };
}
n.d(
    t,
    {},
    {
        A: function () {
            let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "manual",
                t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : p.nQ.CLIP,
                n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
                r = arguments.length > 3 ? arguments[3] : void 0,
                s = arguments.length > 4 ? arguments[4] : void 0,
                { sourceName: l, sourceApplicationId: o, activity: d, isVoiceOnly: c } = g(),
                E = _.A.getChannelId(),
                f = _.A.getGuildId();
            n = n.flatMap((e) => {
                let t = (0, h.A)(e.signal);
                return null != t ? [{ ...e, signal: t }] : [];
            });
            let A = new Set([u.default.getId()]);
            n.forEach((e) => {
                let { signal: t } = e;
                "userId" in t && null != t.userId && A.add(t.userId);
            });
            let I = c && t === p.nQ.CLIP ? p.nQ.VOICE_CLIP : t,
                m = Date.now(),
                T = a.A.ntpClock?.getSyncInfo(),
                S = T?.synced === !0 ? m + T.offsetMs : void 0;
            return {
                id: (0, i.A)(),
                createdAt: m,
                syncTimestamp: S,
                version: 6,
                applicationName: l,
                applicationId: o,
                activity: d,
                users: Array.from(A),
                clipMethod: e,
                isPosted: !1,
                ...(r?.signal.type === p.Gy.MANUAL && r.signal.isConjureClip ? { isConjureClip: !0 } : {}),
                guildId: f ?? void 0,
                channelId: E ?? void 0,
                timeline: n,
                decision: r,
                clipsSessionId: s,
                remoteClipId: r?.signal?.type === p.Gy.DISTRIBUTED ? r.signal.remoteTriggerClipId : void 0,
                length: 0,
                thumbnail: "",
                type: I,
            };
        },
        e: g,
    },
);
