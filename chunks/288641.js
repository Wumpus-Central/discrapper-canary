n.d(t, { A: () => K });
var i,
    r,
    a = n(855986),
    s = n(713402),
    l = n(73153),
    o = n(380335),
    d = n(293432),
    c = n(734057),
    u = n(596344),
    _ = n(495867),
    E = n(217366),
    A = n(309010),
    f = n(543465),
    h = n(645959),
    I = n(927813),
    p = n(661191),
    m = n(206885),
    g = n(41984),
    T = n(956753),
    S = n(887287),
    N = n(222506),
    C = n(244055),
    O = (((i = {}).PRIVATE_CHANNELS = "PRIVATE_CHANNELS"), (i.GUILD_CHANNELS = "GUILD_CHANNELS"), i),
    R = (((r = {})[(r.READ = 0)] = "READ"), (r[(r.UNREAD = 1)] = "UNREAD"), (r[(r.MENTION = 2)] = "MENTION"), r);
function y(e, t) {
    return String(Math.max(0, Math.min(Math.floor(e), Number.MAX_SAFE_INTEGER))).padStart(t, "0");
}
let L = new s.J(
        function (e) {
            return [e.isPrivateChannel ? O.PRIVATE_CHANNELS : O.GUILD_CHANNELS];
        },
        function (e) {
            let t = e.isPrivateChannel ? "0" : "1",
                n = e.mentionCount > 0 ? R.MENTION : e.hasUnread ? R.UNREAD : R.READ,
                i = String(R.MENTION - n),
                r = y(Number.MAX_SAFE_INTEGER - e.mentionCount, 16),
                a = y(Number.MAX_SAFE_INTEGER - e.lastActivityAtMs, 16);
            return `${t}\0${i}\0${r}\0${a}\0${e.channelId}`;
        },
    ),
    b = null,
    D = null,
    v = !1,
    P = null,
    M = 30 * I.A.Millis.MINUTE;
function U(e) {
    let t = c.A.getChannel(e),
        n = t?.lastMessageId;
    return null != n ? p.default.extractTimestamp(n) : Date.now();
}
function w(e, t, n, i, r) {
    let a;
    return {
        channelId: e,
        source: t,
        addedOnMs: n,
        lastActivityAtMs: i,
        lastMessageId: r,
        isPrivateChannel: ((a = c.A.getChannel(e)), a?.isPrivate() ?? !1),
        mentionCount: E.Ay.getMentionCount(e),
        hasUnread: E.Ay.hasUnread(e),
    };
}
function G() {
    (L.clear(), (b = null), (D = null), (v = !1), (P = null));
}
function x() {
    let e = Date.now();
    (G(),
        (D = e),
        (P = _.A.getChannelId() ?? null),
        (function (e) {
            let t = A.Ay.getChannelId();
            if (null != t && null != c.A.getChannel(t)) {
                if (((b = t), !L.has(t))) {
                    let n = U(t),
                        i = c.A.getChannel(t)?.lastMessageId ?? void 0,
                        r = w(t, g.B9.MANUAL, e, n, i);
                    L.set(t, r);
                }
            }
        })(e),
        (function (e) {
            let t = h.A.getPrivateChannelIds(),
                n = 0;
            for (let i of t) {
                if (n >= 3) return;
                if (L.has(i)) continue;
                let t = c.A.getChannel(i);
                if (null == t || !t.isPrivate() || f.Ay.isChannelMuted(null, i) || o.A.isMessageRequest(i)) continue;
                let r = t.lastMessageId;
                if (null == r) continue;
                let a = p.default.extractTimestamp(r);
                if (e - a > M) continue;
                let s = w(i, g.B9.MANUAL, e, a, r);
                (L.set(i, s), n++);
            }
        })(e),
        B());
}
function k() {
    return _.A.getChannelId() ?? null;
}
function F(e) {
    if (null == e) return L.values()[0]?.channelId ?? null;
    for (let t of L.values()) if (t.channelId !== e) return t.channelId;
    return null;
}
function B() {
    let e = k();
    return null != e && !v && null == b && ((b = e), !0);
}
function V() {
    let e,
        t = (function () {
            if (null == b) return !1;
            let e = k();
            return e !== b && P === b && e !== b && ((b = F(P)), !0);
        })(),
        n = null == (e = k()) ? ((P = null), !!v && ((v = !1), !0)) : P !== e && ((P = e), !!v && ((v = !1), !0)),
        i = B();
    return t || n || i;
}
function H(e) {
    let t = L.get(e);
    if (null == t) return !1;
    let n = E.Ay.getMentionCount(e),
        i = E.Ay.hasUnread(e);
    return (t.mentionCount !== n || t.hasUnread !== i) && (L.set(e, { ...t, mentionCount: n, hasUnread: i }), !0);
}
function j(e) {
    let { channelId: t } = e;
    return H(t);
}
class W extends a.Ay.Store {
    static displayName = "Overlay-v3-Text-Chat-Store";
    initialize() {
        (this.waitFor(C.A, N.A, S.A, d.A, c.A, u.A, o.A, _.A, h.A, E.Ay, A.Ay, f.Ay), x());
    }
    isChannelTracked(e) {
        return L.has(e);
    }
    getSessionEntries(e) {
        return [null != e ? L.values(e) : L.values(), L.version];
    }
    getSelectedChannelId() {
        return b;
    }
    getVoiceChatMinimized() {
        return v;
    }
}
function Y(e) {
    return (0, T.U5)(e, "OverlayTextChatStore");
}
let K = new W(
    l.h,
    __OVERLAY__ || !m.O
        ? {}
        : {
              OVERLAY_MOUNTED: Y(function (e) {
                  return null == D && (x(), !0);
              }),
              OVERLAY_V3_NATIVE_DESTROY_HOST_WINDOW: Y(function () {
                  return (G(), !0);
              }),
              MESSAGE_ACK: Y(function (e) {
                  let { channelId: t } = e;
                  return H(t);
              }),
              CHANNEL_ACK: Y(j),
              CHANNEL_LOCAL_ACK: Y(j),
              BULK_ACK: Y(function (e) {
                  let { channels: t } = e,
                      n = !1;
                  for (let { channelId: e } of t) H(e) && (n = !0);
                  return n;
              }),
              VOICE_STATE_UPDATES: Y(V),
              VOICE_CHANNEL_SELECT: Y(V),
              OVERLAY_TEXT_CHAT_SELECT_CHANNEL: Y(function (e) {
                  let { channelId: t, source: n } = e;
                  return (function (e, t) {
                      if (null == e) return !1;
                      (null == D && (D = Date.now()), b !== e && (b = e));
                      let n = k();
                      if ((null != n && e === n && v && (v = !1), null != b && !L.has(b))) {
                          let e = Date.now(),
                              n = U(b),
                              i = c.A.getChannel(b)?.lastMessageId ?? void 0,
                              r = w(b, t, e, n, i);
                          L.set(b, r);
                      }
                      return !0;
                  })(t ?? null, n);
              }),
              OVERLAY_TEXT_CHAT_ADD_OR_UPDATE_CHANNEL: Y(function (e) {
                  let t = (function (e) {
                          let { channelId: t, source: n, lastActivityAtMs: i, lastMessageId: r } = e,
                              a = L.get(t) ?? null,
                              s = null == a ? i : Math.max(a.lastActivityAtMs, i),
                              l = r ?? a?.lastMessageId,
                              o = w(t, n, a?.addedOnMs ?? i, s, l);
                          return L.set(t, o);
                      })({
                          channelId: e.channelId,
                          source: e.source,
                          lastActivityAtMs: e.lastActivityAtMs,
                          lastMessageId: e.lastMessageId,
                      }),
                      n = !1;
                  return (null == b && ((b = e.channelId), (n = !0)), t || n);
              }),
              OVERLAY_TEXT_CHAT_REMOVE_CHANNEL: Y(function (e) {
                  let t = L.delete(e.channelId),
                      n = !1;
                  if (b === e.channelId) {
                      let e = k();
                      ((b = F(e) ?? (v || null == e ? null : e)), (n = !0));
                  }
                  return t || n;
              }),
              OVERLAY_TEXT_CHAT_REMOVE_ALL_CHANNELS: Y(function () {
                  let e = L.size() > 0;
                  L.clear();
                  let t = k();
                  return ((b = v || null == t ? null : t), e);
              }),
              OVERLAY_TEXT_CHAT_SET_VOICE_CHAT_MINIMIZED: Y(function (e) {
                  let { minimized: t } = e;
                  if (v === t) return !1;
                  if (((v = t), !t)) return (B(), !0);
                  let n = k();
                  return (null != n && b === n && (b = F(n)), !0);
              }),
          },
);
