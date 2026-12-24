(n.d(t, { A: () => N }), n(938796));
var r = n(665260),
    i = n(855986),
    l = n(73153),
    a = n(652896),
    o = n(771011),
    s = n(929921),
    u = n(46653),
    c = n(734057),
    d = n(71393),
    h = n(495867),
    m = n(174100),
    f = n(86596),
    p = n(129230),
    g = n(289208),
    A = n(652215);
class v {
    startedAt = performance.now();
    emojis = new Set();
    context;
    numLines = 0;
    numEmojiStamps = 0;
    numPings = 0;
    flushed = !1;
    constructor(e) {
        let { guildId: t, channelId: n, ownerId: r } = (0, a.Iy)(e);
        this.context = {
            guild_id: t,
            channel_id: n,
            sender_user_id: r,
            media_session_id: f.A.getRTCConnection(e)?.getMediaSessionId(),
            parent_media_session_id: h.A.getMediaSessionId(),
        };
    }
    recordPoint(e) {
        if (!this.flushed && !e.end)
            switch (e.kind) {
                case g.bS.Stroke:
                    0 === e.sequence && this.numLines++;
                    break;
                case g.bS.Stamp:
                    (this.numEmojiStamps++,
                        null != e.emoji && this.emojis.add("id" in e.emoji ? e.emoji.id : e.emoji.unicode));
                    break;
                case g.bS.Ping:
                    this.numPings++;
            }
    }
    flush() {
        this.flushed ||
            ((this.flushed = !0),
            p.default.track(A.HAw.STREAM_DRAWING_EXITED, {
                ...this.context,
                duration_seconds: Math.floor((performance.now() - this.startedAt) / 1e3),
                num_lines: this.numLines,
                num_emoji_stamps: this.numEmojiStamps,
                num_unique_emojis: this.emojis.size,
                num_pings: this.numPings,
            }));
    }
}
var b = n(55010),
    E = n(731854);
let y = new Set(),
    I = { tool: "pencil", emoji: void 0, color: void 0 },
    C = null,
    S = null,
    x = I,
    w = null;
function T(e) {
    if (C === e) return;
    let t = w;
    ((C = e), (w = null != e ? new v(e) : null), t?.flush());
}
function k() {
    let e = null != S;
    return ((S = null), (x = I), e);
}
function _() {
    let e = null != C || y.size > 0;
    return (T(null), y.clear(), k() || e);
}
function R(e) {
    return (0, a.Iy)(e).ownerId === u.default.getId() ? s.A.getState().streamDrawingEnabled : y.has(e);
}
function P(e) {
    let { guildId: t, channelId: n, userId: r } = e;
    return (0, a._z)({ streamType: null != t ? b.U4.GUILD : b.U4.CALL, guildId: t, channelId: n, ownerId: r });
}
function M(e) {
    var t;
    let n = !1;
    return (null != S && S !== e && (n = k()),
    null == C ||
        ((t = C),
        (0, a.Iy)(t).channelId === e && h.A.isConnected() && null == o.A.getGuestStreamKey() && (0, m.EG)(t) && R(t)))
        ? n
        : (T(null), !0);
}
function O() {
    return M(h.A.getChannelId() ?? null);
}
class D extends i.Ay.Store {
    static displayName = "StreamDrawingStore";
    initialize() {
        this.waitFor(h.A, o.A, c.A, d.A, u.default, s.A);
    }
    isStreamDrawingAllowed(e) {
        return R(e);
    }
    getActiveStreamKey() {
        return C;
    }
    getSession(e) {
        return C === e ? w : null;
    }
    getSelectedTool() {
        return x.tool;
    }
    getColor() {
        return x.color;
    }
    getEmoji() {
        return x.emoji;
    }
}
let N = new D(l.h, {
    STREAM_DRAWING_SET_MODE: function (e) {
        let { streamKey: t } = e;
        if (C === t) return !1;
        if (null != t) {
            if (null != o.A.getGuestStreamKey() || !(0, m.EG)(t) || !R(t)) return !1;
            S !== (0, a.Iy)(t).channelId && k();
        }
        T(t);
    },
    STREAM_DRAWING_UPDATE_TOOLS: function (e) {
        let { streamKey: t, settings: n } = e,
            { channelId: r } = (0, a.Iy)(t),
            i = { ...(S === r ? x : I), ...n };
        if (S === r && x.tool === i.tool && x.emoji === i.emoji && x.color === i.color) return !1;
        ((S = r), (x = i));
    },
    CONNECTION_CLOSED: _,
    LOGOUT: _,
    VOICE_CHANNEL_SELECT: function (e) {
        let { channelId: t } = e;
        return M(t ?? null);
    },
    VOICE_SERVER_UPDATE: O,
    GUILD_DELETE: O,
    CHANNEL_DELETE: O,
    CALL_DELETE: O,
    THREAD_DELETE: O,
    VOICE_STATE_UPDATES: O,
    RTC_CONNECTION_STATE: function (e) {
        let t = !1;
        return (e.context === E.x.DEFAULT && e.state === A.S7L.DISCONNECTED && ((t = y.size > 0), y.clear()), O() || t);
    },
    RTC_CONNECTION_CLIENT_DISCONNECT: function (e) {
        let t = !1;
        return (e.context === E.x.DEFAULT && (t = y.delete(P(e))), O() || t);
    },
    POST_CONNECTION_OPEN: _,
    PASS_THE_CONTROLLER_UPDATE: O,
    STREAM_UPDATE_SETTINGS: function (e) {
        return O() || null != e.streamDrawingEnabled;
    },
    RTC_CONNECTION_FLAGS: function (e) {
        let t = !1;
        if (e.context === E.x.DEFAULT) {
            let n = P(e),
                i = (0, r.Lt)(e.flags, A.Ajs.ALLOW_STREAM_DRAWING);
            ((t = i !== y.has(n)), i ? y.add(n) : y.delete(n));
        }
        return O() || t;
    },
});
