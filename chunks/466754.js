(n.d(t, { A: () => N }), n(938796));
var i = n(665260),
    r = n(855986),
    l = n(73153),
    s = n(652896),
    a = n(771011),
    o = n(929921),
    u = n(46653),
    c = n(734057),
    d = n(71393),
    h = n(495867),
    m = n(174100),
    p = n(753181),
    f = n(129230),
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
        let { guildId: t, channelId: n, ownerId: i } = (0, s.Iy)(e);
        this.context = {
            guild_id: t,
            channel_id: n,
            sender_user_id: i,
            media_session_id: p.A.getRTCConnection(e)?.getMediaSessionId(),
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
            f.default.track(A.HAw.STREAM_DRAWING_EXITED, {
                ...this.context,
                duration_seconds: Math.floor((performance.now() - this.startedAt) / 1e3),
                num_lines: this.numLines,
                num_emoji_stamps: this.numEmojiStamps,
                num_unique_emojis: this.emojis.size,
                num_pings: this.numPings,
            }));
    }
}
var E = n(55010),
    y = n(731854);
let I = new Set(),
    C = { tool: "pencil", emoji: void 0, color: void 0 },
    S = null,
    b = null,
    w = C,
    x = null;
function T(e) {
    if (S === e) return;
    let t = x;
    ((S = e), (x = null != e ? new v(e) : null), t?.flush());
}
function _() {
    let e = null != b;
    return ((b = null), (w = C), e);
}
function R() {
    let e = null != S || I.size > 0;
    return (T(null), I.clear(), _() || e);
}
function k(e) {
    return (0, s.Iy)(e).ownerId === u.default.getId() ? o.A.getState().streamDrawingEnabled : I.has(e);
}
function P(e) {
    let { guildId: t, channelId: n, userId: i } = e;
    return (0, s._z)({ streamType: null != t ? E.U4.GUILD : E.U4.CALL, guildId: t, channelId: n, ownerId: i });
}
function M(e) {
    var t;
    let n = !1;
    return (null != b && b !== e && (n = _()),
    null == S ||
        ((t = S),
        (0, s.Iy)(t).channelId === e && h.A.isConnected() && null == a.A.getGuestStreamKey() && (0, m.EG)(t) && k(t)))
        ? n
        : (T(null), !0);
}
function O() {
    return M(h.A.getChannelId() ?? null);
}
class D extends r.Ay.Store {
    static displayName = "StreamDrawingStore";
    initialize() {
        this.waitFor(h.A, a.A, c.A, d.A, u.default, o.A);
    }
    isStreamDrawingAllowed(e) {
        return k(e);
    }
    getActiveStreamKey() {
        return S;
    }
    getSession(e) {
        return S === e ? x : null;
    }
    getSelectedTool() {
        return w.tool;
    }
    getColor() {
        return w.color;
    }
    getEmoji() {
        return w.emoji;
    }
}
let N = new D(l.h, {
    STREAM_DRAWING_SET_MODE: function (e) {
        let { streamKey: t } = e;
        if (S === t) return !1;
        if (null != t) {
            if (null != a.A.getGuestStreamKey() || !(0, m.EG)(t) || !k(t)) return !1;
            b !== (0, s.Iy)(t).channelId && _();
        }
        T(t);
    },
    STREAM_DRAWING_UPDATE_TOOLS: function (e) {
        let { streamKey: t, settings: n } = e,
            { channelId: i } = (0, s.Iy)(t),
            r = { ...(b === i ? w : C), ...n };
        if (b === i && w.tool === r.tool && w.emoji === r.emoji && w.color === r.color) return !1;
        ((b = i), (w = r));
    },
    CONNECTION_CLOSED: R,
    LOGOUT: R,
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
        return (e.context === y.x.DEFAULT && e.state === A.S7L.DISCONNECTED && ((t = I.size > 0), I.clear()), O() || t);
    },
    RTC_CONNECTION_CLIENT_DISCONNECT: function (e) {
        let t = !1;
        return (e.context === y.x.DEFAULT && (t = I.delete(P(e))), O() || t);
    },
    POST_CONNECTION_OPEN: R,
    PASS_THE_CONTROLLER_UPDATE: O,
    STREAM_UPDATE_SETTINGS: function (e) {
        return O() || null != e.streamDrawingEnabled;
    },
    RTC_CONNECTION_FLAGS: function (e) {
        let t = !1;
        if (e.context === y.x.DEFAULT) {
            let n = P(e),
                r = (0, i.Lt)(e.flags, A.Ajs.ALLOW_STREAM_DRAWING);
            ((t = r !== I.has(n)), r ? I.add(n) : I.delete(n));
        }
        return O() || t;
    },
});
