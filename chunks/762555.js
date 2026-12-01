n(321073);
var i,
    r,
    a = n(129230),
    s = n(457538),
    l = n(696016),
    o = n(652215),
    d = n(731854);
function c(e) {
    let t = Math.max(0, Math.min(e.length, (e.editMetadata?.start ?? 0) * 1e3)),
        n = Math.max(t, Math.min(e.length, (e.editMetadata?.end ?? e.length / 1e3) * 1e3));
    return { start: t, end: n };
}
function u(e) {
    if (e.decision?.timestamp == null) return;
    let { start: t, end: n } = c(e),
        i = e.decision.timestamp - e.length;
    return { absoluteStart: i + t, absoluteEnd: i + n };
}
function _(e, t) {
    return e.editMetadata?.mutedSpeakerIds?.includes(t) === !0 || 0 === (0, s.ud)(e.editMetadata?.speakerVolumes)[t];
}
var E =
        (((i = {})[(i.UNKNOWN = 0)] = "UNKNOWN"),
        (i[(i.KILL = 1)] = "KILL"),
        (i[(i.MULTIKILL = 2)] = "MULTIKILL"),
        (i[(i.DEATH = 3)] = "DEATH"),
        i),
    A =
        (((r = {})[(r.UNKNOWN = 0)] = "UNKNOWN"),
        (r[(r.LAUGHTER = 1)] = "LAUGHTER"),
        (r[(r.SHOUTING = 2)] = "SHOUTING"),
        r);
function f(e) {
    return (e & d.ME.VOICE) === d.ME.VOICE;
}
function h(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        n = [],
        i = u(e);
    if (null == i || e.editMetadata?.voiceAudio === !1) return n;
    let { absoluteStart: r, absoluteEnd: a } = i,
        s = e.timeline
            .flatMap((t) => {
                let { timestamp: n, signal: i } = t;
                return i.type !== l.Gy.SPEAKING || _(e, i.userId) ? [] : [{ timestamp: n, signal: i }];
            })
            .sort((e, t) => e.timestamp - t.timestamp),
        o = new Map(),
        c = 0;
    for (; c < s.length && s[c].timestamp < r; c++) {
        let { signal: e } = s[c];
        o.set(e.userId, f(e.speakingFlags));
    }
    for (let [e, i] of o)
        (i || t) && n.push({ timestamp_ms: 0, speaking: { user_id: e, speaking_flags: i ? d.ME.VOICE : 0 } });
    for (; c < s.length && s[c].timestamp <= a; c++) {
        let { timestamp: e, signal: t } = s[c],
            i = f(t.speakingFlags);
        (o.get(t.userId) ?? !1) !== i &&
            (o.set(t.userId, i),
            n.push({
                timestamp_ms: Math.round(e - r),
                speaking: { user_id: t.userId, speaking_flags: t.speakingFlags },
            }));
    }
    return n;
}
n.d(
    t,
    {},
    {
        Ae: function (e) {
            if (null == e.syncTimestamp) return;
            let t = e.editMetadata?.end != null ? 1e3 * e.editMetadata.end : e.length;
            return new Date(e.syncTimestamp - (e.length - t)).toISOString();
        },
        B: A,
        H5: c,
        HC: f,
        Kb: h,
        Q_: E,
        Uq: function (e) {
            return new Date(e).toISOString();
        },
        gD: function (e) {
            return e.users.filter((t) => !_(e, t)).slice(0, 100);
        },
        lz: function (e) {
            let t = u(e);
            if (null == t || ((e.timeline?.length ?? 0) === 0 && (e.audioEvents?.length ?? 0) === 0)) return;
            let { absoluteStart: n, absoluteEnd: i } = t,
                r = e.editMetadata?.voiceAudio !== !1 ? (e.audioEvents ?? []) : [],
                s = h(e);
            for (let t of e.timeline)
                if (t.signal.type === l.Gy.GAME_EVENT) {
                    if (t.timestamp < n || t.timestamp > i) continue;
                    let e = 0;
                    switch (t.signal.eventType) {
                        case l.rb.KILL:
                            e = 1;
                            break;
                        case l.rb.MULTIKILL:
                            e = 2;
                            break;
                        case l.rb.DEATH:
                            e = 3;
                    }
                    s.push({
                        timestamp_ms: Math.round(t.timestamp - n),
                        game: { type: e, event_name: t.signal.eventName },
                    });
                }
            for (let e of r)
                e.peakMs < n ||
                    e.peakMs > i ||
                    s.push({
                        timestamp_ms: Math.round(e.peakMs - n),
                        emotion: { type: e.type === l.Gy.LAUGHTER ? 1 : 2 },
                    });
            s.sort((e, t) => e.timestamp_ms - t.timestamp_ms);
            let d = s.slice(0, 1e3);
            return (
                d.length !== s.length &&
                    a.default.track(o.HAw.CLIP_TIMELINE_TRIMMED, {
                        clip_uuid: e.id,
                        clip_event_timeline_size: s.length,
                        clip_runtime: "v3",
                    }),
                d.length > 0 ? d : void 0
            );
        },
        oZ: u,
    },
);
