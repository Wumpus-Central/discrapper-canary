var i = n(855986),
    r = n(73153),
    a = n(827343),
    s = n(46653),
    l = n(24898),
    o = n(134294),
    d = n(218189),
    u = n(731854);
function c(e, t) {
    let n = s.default.getSessionId();
    null != n && r.h.dispatch({ type: "REMOTE_COMMAND", sessionId: e, payload: { ...t, from_session_id: n } });
}
n.d(
    t,
    {},
    {
        NZ: function (e) {
            c(e, { type: d.ym.DEVICE_INFO_QUERY });
        },
        XG: function (e) {
            let t = (0, o.hW)(e);
            if (null == t) return;
            let { selfDeaf: n, selfMute: s } = t;
            (i.Ay.Emitter.batched(() => {
                (n !== l.Ay.isSelfDeaf() &&
                    a.default.toggleSelfDeaf({ syncRemote: !1, location: "carryOverCallState" }),
                    n || s === l.Ay.getSettings().mute || a.default.setSelfMute(u.x.DEFAULT, s, !1));
            }),
                r.h.dispatch({ type: "CALL_TRANSFER_WATCHED_STREAM_REQUESTED", sessionId: t.sessionId, channelId: e }),
                c(t.sessionId, { type: d.ym.WATCHED_STREAM_QUERY }));
        },
        pk: function (e, t) {
            c(e, { type: d.ym.WATCHED_STREAM_STATE, stream_key: t });
        },
        rY: function (e, t, n) {
            let { platform: i, formFactor: r, name: a } = t,
                { remoteControls: s, micUnavailable: l } = n;
            c(e, {
                type: d.ym.DEVICE_INFO_STATE,
                platform: i,
                form_factor: r,
                name: a,
                remote_controls: s,
                mic_unavailable: l,
            });
        },
    },
);
