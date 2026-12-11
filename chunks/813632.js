var i = n(205693),
    r = n(439372),
    a = n(419490),
    s = n(762555),
    l = n(713355),
    o = n(31048),
    d = n(997649),
    c = n(223769),
    u = n(734057),
    _ = n(495867),
    E = n(304910),
    A = n(796169),
    f = n(1087),
    h = n(652215),
    I = n(696016);
let p = {};
function m(e) {
    let { socket: t } = e;
    return (0, A.by)(t);
}
function g(e) {
    return e + (0, o.p)();
}
function T(e) {
    let t = _.A.getChannelId();
    if (null != t) {
        let e = u.A.getChannel(t);
        if (null == e || e.isGuildStageVoice()) return !1;
    }
    return (0, l.S)(e);
}
function S() {
    let e = E.A.takeSessionUpdates(),
        t = E.A.getSessionVersion();
    for (let n of e)
        c.A.dispatchToSubscriptions(
            h.ZE4.LOCAL_CLIPS_SESSION_UPDATE,
            m,
            (e) => ((e.prevState = { version: t }), { session: n }),
        );
}
function N() {
    ((p = {}), S());
}
function C() {
    for (let e of Object.keys(p)) T(e) || delete p[e];
}
function O(e) {
    let { signal: t, timestamp: n } = e,
        i = E.A.getActiveSessionId();
    null == i ||
        t.type !== I.Gy.GAME_EVENT ||
        (a.Ay.getSettings().clipSignals.enableGameSignals &&
            c.A.dispatchToSubscriptions(h.ZE4.LOCAL_CLIPS_GAME_EVENT, m, {
                session_id: i,
                timestamp_ms: g(n ?? (0, o.l)()),
                type: t.eventType,
                name: t.eventName,
                description: t.description,
                importance: t.importance,
                score: t.score,
                window:
                    null == t.clipWindow
                        ? void 0
                        : { start_ms: g(t.clipWindow.startMs), end_ms: g(t.clipWindow.endMs) },
            }));
}
function R(e) {
    let { detections: t } = e,
        n = E.A.getActiveSessionId();
    if (null != n)
        for (let e of t) {
            if (!T(e.user_id)) {
                delete p[e.user_id];
                continue;
            }
            let t = p[e.user_id] ?? { laughter: [], shouting: [] };
            for (let i of ((p[e.user_id] = t), e.data_points)) {
                if ("laughter" !== i.label && "shouting" !== i.label) continue;
                t[i.label] = [...t[i.label].slice(-1), { timestamp_ms: i.timestamp_ms, value: i.confidence }];
                let r = "laughter" === i.label ? 0.5 : 0.35;
                (0, d.Ll)(t[i.label], r) &&
                    c.A.dispatchToSubscriptions(h.ZE4.LOCAL_CLIPS_AUDIO_EVENT, m, {
                        session_id: n,
                        timestamp_ms: g(i.timestamp_ms),
                        type: i.label,
                        user_id: e.user_id,
                        confidence: i.confidence,
                    });
            }
        }
}
function y(e) {
    let { context: t, userId: n, speakingFlags: r } = e,
        a = E.A.getActiveSessionId();
    null == a ||
        t !== i.x.DEFAULT ||
        (T(n) &&
            c.A.dispatchToSubscriptions(h.ZE4.LOCAL_CLIPS_AUDIO_EVENT, m, {
                session_id: a,
                timestamp_ms: g((0, o.l)()),
                type: "speaking",
                user_id: n,
                speaking: (0, s.HC)(r),
            }));
}
function L(e) {
    let t,
        { clip: n } = e;
    if ((0, f.w4)(n)) {
        S();
        try {
            t = (0, f.EV)(n);
        } catch {
            return;
        }
        c.A.dispatchToSubscriptions(h.ZE4.LOCAL_CLIPS_LIBRARY_UPDATE, m, { clip: t });
    }
}
function b(e) {
    e.clip.isCandidate || L(e);
}
class D extends r.A {
    actions = {
        CLIPS_SESSION_START: N,
        CLIPS_SESSION_STOP: S,
        CLIPS_SIGNAL_CREATED: O,
        CLIPS_ML_DETECTION: R,
        SPEAKING: y,
        CLIPS_SAVE_CLIP: b,
        CLIPS_DELETE_CLIP: S,
        CLIPS_PROMOTE_CLIP_CANDIDATE: L,
        CLIPS_MONTAGE_RENDER_DONE: L,
        RTC_CONNECTION_FLAGS: C,
        CLIPS_SETTINGS_UPDATE: C,
        VOICE_CHANNEL_SELECT: C,
        LOGOUT: N,
    };
}
let v = new D();
n.d(t, {}, { A: v });
