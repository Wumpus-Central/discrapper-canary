n(321073);
var i,
    r,
    a = n(129230),
    s = n(376595),
    l = n(457538),
    o = n(696016),
    d = n(652215),
    c = n(731854);
function u(e) {
    let t = Math.max(0, Math.min(e.length, (e.editMetadata?.start ?? 0) * 1e3)),
        n = Math.max(t, Math.min(e.length, (e.editMetadata?.end ?? e.length / 1e3) * 1e3));
    return { start: t, end: n };
}
function _(e) {
    if (e.decision?.timestamp == null) return;
    let { start: t, end: n } = u(e),
        i = e.decision.timestamp - e.length;
    return { absoluteStart: i + t, absoluteEnd: i + n };
}
function E(e, t) {
    return e.editMetadata?.mutedSpeakerIds?.includes(t) === !0 || 0 === (0, l.ud)(e.editMetadata?.speakerVolumes)[t];
}
var A =
        (((i = {})[(i.UNKNOWN = 0)] = "UNKNOWN"),
        (i[(i.KILL = 1)] = "KILL"),
        (i[(i.MULTIKILL = 2)] = "MULTIKILL"),
        (i[(i.DEATH = 3)] = "DEATH"),
        i),
    f =
        (((r = {})[(r.UNKNOWN = 0)] = "UNKNOWN"),
        (r[(r.LAUGHTER = 1)] = "LAUGHTER"),
        (r[(r.SHOUTING = 2)] = "SHOUTING"),
        r);
function h(e) {
    return (e & c.ME.VOICE) === c.ME.VOICE;
}
function I(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        n = [],
        i = _(e);
    if (null == i || e.editMetadata?.voiceAudio === !1) return n;
    let { absoluteStart: r, absoluteEnd: a } = i,
        s = e.timeline
            .flatMap((t) => {
                let { timestamp: n, signal: i } = t;
                return i.type !== o.Gy.SPEAKING || E(e, i.userId) ? [] : [{ timestamp: n, signal: i }];
            })
            .sort((e, t) => e.timestamp - t.timestamp),
        l = new Map(),
        d = 0;
    for (; d < s.length && s[d].timestamp < r; d++) {
        let { signal: e } = s[d];
        l.set(e.userId, h(e.speakingFlags));
    }
    for (let [e, i] of l)
        (i || t) && n.push({ timestamp_ms: 0, speaking: { user_id: e, speaking_flags: i ? c.ME.VOICE : 0 } });
    for (; d < s.length && s[d].timestamp <= a; d++) {
        let { timestamp: e, signal: t } = s[d],
            i = h(t.speakingFlags);
        (l.get(t.userId) ?? !1) !== i &&
            (l.set(t.userId, i),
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
        B: f,
        H5: u,
        HC: h,
        Kb: I,
        Q_: A,
        Uq: function (e) {
            return new Date(e).toISOString();
        },
        gD: function (e) {
            let t = _(e),
                n = new Set(
                    e.editMetadata?.soundboardAudio !== !1 && null != t
                        ? (0, s.b)(e.timeline, t.absoluteStart, t.absoluteEnd).flatMap((e) => e.soundboardUserIds)
                        : [],
                );
            return e.users.filter((t) => !E(e, t) || n.has(t)).slice(0, 100);
        },
        lz: function (e) {
            let t = _(e);
            if (null == t || ((e.timeline?.length ?? 0) === 0 && (e.audioEvents?.length ?? 0) === 0)) return;
            let { absoluteStart: n, absoluteEnd: i } = t,
                r = e.editMetadata?.voiceAudio !== !1 ? (e.audioEvents ?? []) : [],
                l = I(e);
            if (e.editMetadata?.soundboardAudio !== !1) {
                let t = e.timeline.filter((e) => e.signal.type === o.Gy.SOUNDBOARD);
                if (t.length > 0) {
                    let r = [
                        ...e.timeline.filter(
                            (t) =>
                                e.editMetadata?.voiceAudio !== !1 &&
                                t.signal.type === o.Gy.SPEAKING &&
                                !E(e, t.signal.userId),
                        ),
                        ...t,
                    ];
                    l.length = 0;
                    let a = new Set();
                    for (let { timestamp: e, speakingUserIds: t, soundboardUserIds: o } of (0, s.b)(r, n, i)) {
                        let i = new Set([...t, ...o]);
                        for (let t of new Set([...a, ...i]))
                            a.has(t) !== i.has(t) &&
                                l.push({
                                    timestamp_ms: Math.round(e - n),
                                    speaking: { user_id: t, speaking_flags: i.has(t) ? c.ME.VOICE : c.ME.NONE },
                                });
                        a = i;
                    }
                }
            }
            for (let t of e.timeline)
                if (t.signal.type === o.Gy.GAME_EVENT) {
                    if (t.timestamp < n || t.timestamp > i) continue;
                    let e = 0;
                    switch (t.signal.eventType) {
                        case o.rb.KILL:
                            e = 1;
                            break;
                        case o.rb.MULTIKILL:
                            e = 2;
                            break;
                        case o.rb.DEATH:
                            e = 3;
                    }
                    l.push({
                        timestamp_ms: Math.round(t.timestamp - n),
                        game: { type: e, event_name: t.signal.eventName },
                    });
                }
            for (let e of r)
                e.peakMs < n ||
                    e.peakMs >= i ||
                    l.push({
                        timestamp_ms: Math.round(e.peakMs - n),
                        emotion: { type: e.type === o.Gy.LAUGHTER ? 1 : 2 },
                    });
            l.sort((e, t) => e.timestamp_ms - t.timestamp_ms);
            let u = l.slice(0, 1e3);
            return (
                u.length !== l.length &&
                    a.default.track(d.HAw.CLIP_TIMELINE_TRIMMED, {
                        clip_uuid: e.id,
                        clip_event_timeline_size: l.length,
                        clip_runtime: "v3",
                    }),
                u.length > 0 ? u : void 0
            );
        },
        oZ: _,
    },
);
