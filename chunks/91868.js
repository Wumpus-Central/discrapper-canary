n(321073);
var i,
    l = n(855986),
    r = n(713402),
    s = n(73153),
    a = n(174768),
    u = n(95701),
    o = n(734057),
    d = n(217366),
    c = n(994500),
    h = n(645959),
    g = n(661191),
    f = n(914853),
    A = n(956753),
    I = n(648427),
    E = n(502088),
    m = n(652215),
    S = (((i = {}).ACTIVE_NOW = "ACTIVE_NOW"), (i.DMS = "DMS"), (i.RECENT_TEXT = "RECENT_TEXT"), i);
let _ = new r.J(
        function (e) {
            let t = [];
            return (
                e.isInActiveNow && t.push("ACTIVE_NOW"),
                e.isInDmsList && t.push("DMS"),
                e.isInRecentTextList && t.push("RECENT_TEXT"),
                t
            );
        },
        function (e) {
            return e.sortKey;
        },
    ),
    p = null,
    C = new Set();
function N(e) {
    return String(Math.max(0, Math.min(0x9184e729fff, 0x9184e729fff - Math.floor(e)))).padStart(13, "0");
}
function T(e) {
    let t = (function (e) {
        let t = o.A.getChannel(e);
        if (null == t) return null;
        let n = t.isPrivate(),
            i = !n && (0, u.ke)(t.type);
        if (!n && !i) return null;
        if (t.isDM()) {
            let e = t.getRecipientId?.();
            if (
                null != e &&
                c.A.getRelationshipType(e) === m.eA$.PENDING_INCOMING &&
                (c.A.isIgnored(e) || c.A.isSpam(e))
            )
                return null;
        }
        let l = E.A.hasActiveNowChannelId({ kind: E.u.Text, channelId: e }),
            r = i && (a.A.getChannelHistory().includes(e) || I.A.getTextChannelHistory().includes(e)),
            s = d.Ay.hasUnread(e) || d.Ay.getMentionCount(e) > 0,
            h = null != t.lastMessageId ? g.default.extractTimestamp(t.lastMessageId) : 0,
            f = (() => {
                var t;
                if (n) return `DM\0${N(h)}\0${e}`;
                if (l) {
                    let n;
                    return (
                        (t = E.A.getScoreForChannelId(e) ?? 0),
                        (n = Math.floor(Math.max(0, Math.min(0x2540be3ff, 1e6 * t)))),
                        `AN\0${String(0x2540be3ff - n).padStart(10, "0")}\0${e}`
                    );
                }
                return `GT\0${s ? "0" : "1"}\0${N(h)}\0${e}`;
            })();
        return {
            id: e,
            channelId: e,
            isInActiveNow: l,
            isInDmsList: n,
            isInRecentTextList: r,
            hasUnread: s,
            lastActivityAtMs: h,
            sortKey: f,
        };
    })(e);
    return null == t ? _.delete(e) : _.set(e, t);
}
function v() {
    let e = E.A.getActiveNowChannelIds({ kind: E.u.Text }),
        t = new Set(e),
        n = !1;
    for (let t of e) n = T(t) || n;
    for (let e of [..._.values("ACTIVE_NOW")]) t.has(e.channelId) || (n = T(e.channelId) || n);
    return ((C = t), n);
}
function M() {
    (_.clear(), (C = new Set()));
    let e = !1;
    for (let t of h.A.getPrivateChannelIds()) e = T(t) || e;
    for (let t of a.A.getChannelHistory()) e = T(t) || e;
    for (let t of I.A.getTextChannelHistory()) e = T(t) || e;
    let t = E.A.getActiveNowChannelIds({ kind: E.u.Text });
    for (let n of ((C = new Set(t)), t)) e = T(n) || e;
    return e;
}
function y(e) {
    let t = o.A.getDMFromUserId(e);
    return null != t && T(t);
}
class O extends l.Ay.Store {
    static displayName = "FriendsWidgetMessagesStore";
    initialize() {
        (this.waitFor(o.A, E.A, a.A, d.Ay, c.A, h.A, I.A), M());
    }
    getRows(e) {
        return [_.values(e), _.version];
    }
    getChannel(e) {
        return _.get(e);
    }
}
function D(e) {
    return (0, A.v$)(e, "FriendsWidgetMessagesStore");
}
let U = new O(
    s.h,
    __OVERLAY__
        ? {}
        : {
              OVERLAY_FRIENDS_WIDGET_SET_FAVORITE: D(function (e) {
                  return e.tab === f.x.MESSAGES && T(e.targetId);
              }),
              CHANNEL_SELECT: D(function (e) {
                  let t = e.channelId ?? null,
                      n = p;
                  p = t;
                  let i = !1;
                  (null != n && (i = T(n) || i), null != t && (i = T(t) || i));
                  let l = v();
                  return i || l;
              }),
              MESSAGE_CREATE: D(function (e) {
                  if (e.optimistic) return !1;
                  let t = T(e.channelId),
                      n = v();
                  return t || n;
              }),
              MESSAGE_ACK: D(function (e) {
                  return T(e.channelId);
              }),
              TYPING_START: D(function (e) {
                  var t = e.channelId;
                  let n = new Set(E.A.getActiveNowChannelIds({ kind: E.u.Text })),
                      i = !1;
                  for (let e of ((i = T(t) || i), n)) C.has(e) || (i = T(e) || i);
                  for (let e of C) n.has(e) || (i = T(e) || i);
                  return ((C = n), i);
              }),
              RTC_CONNECTION_STATE: D(function () {
                  return v();
              }),
              VOICE_CHANNEL_SELECT: D(function () {
                  return v();
              }),
              USER_GUILD_SETTINGS_CHANNEL_UPDATE: D(v),
              USER_GUILD_SETTINGS_GUILD_UPDATE: D(v),
              USER_GUILD_SETTINGS_GUILD_AND_CHANNELS_UPDATE: D(v),
              RELATIONSHIP_ADD: D(function (e) {
                  return y(e.relationship.id);
              }),
              RELATIONSHIP_REMOVE: D(function (e) {
                  return y(e.relationship.id);
              }),
              RELATIONSHIP_UPDATE: D(function (e) {
                  return y(e.relationship.id);
              }),
              RELATIONSHIP_PENDING_INCOMING_REMOVED: D(function (e) {
                  let t = !1;
                  for (let e of h.A.getPrivateChannelIds()) {
                      let n = o.A.getChannel(e);
                      null != n && n.isDM() && (t = T(e) || t);
                  }
                  return t;
              }),
              OVERLAY_INITIALIZE: D(M),
              POST_CONNECTION_OPEN: D(M),
              CACHE_LOADED: D(M),
              CACHE_LOADED_LAZY: D(M),
              FRIENDS_LIST_POPOUT_MOUNTED: D(M),
              LOGOUT: D(function () {
                  let e = _.size() > 0;
                  return (_.clear(), (p = null), (C = new Set()), e);
              }),
          },
);
n.d(t, {}, { A: U, Y: S });
