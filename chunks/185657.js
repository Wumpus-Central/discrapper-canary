let i;
n(321073);
var l,
    r = n(350835),
    s = n(855986),
    a = n(713402),
    u = n(73153),
    o = n(870391),
    d = n(812020),
    c = n(734057),
    h = n(290863),
    g = n(994500),
    f = n(309010),
    A = n(894768),
    I = n(287809),
    E = n(977997),
    m = n(562153),
    S = n(914853),
    _ = n(956753),
    p = n(406595),
    C = n(70191),
    N = n(240516),
    T = n(652215),
    v =
        (((l = {}).FRIEND_REQUESTS = "FRIEND_REQUESTS"),
        (l.SUGGESTIONS = "SUGGESTIONS"),
        (l.SAME_ACTIVITY = "SAME_ACTIVITY"),
        (l.ACTIVITIES = "ACTIVITIES"),
        (l.IN_GAME = "IN_GAME"),
        (l.ONLINE = "ONLINE"),
        (l.OFFLINE = "OFFLINE"),
        l);
let M = new a.J(
    function (e) {
        if ("FRIEND_REQUEST" === e.category) return ["FRIEND_REQUESTS"];
        if ("SUGGESTION" === e.category) return ["SUGGESTIONS"];
        let t = [];
        for (let n of (null != e.activityCategory && t.push(e.activityCategory), e.groupIds)) t.push(`GROUP:${n}`);
        return t;
    },
    function (e) {
        return e.sortKey;
    },
);
function y(e, t) {
    return String(Math.floor(Math.max(0, Math.min(e, Number("9".repeat(t)))))).padStart(t, "0");
}
function O(e) {
    return y(1e6 - Math.max(0, Math.min(1e6, Math.round(1e6 * e))), 7);
}
let D = new Map();
function U() {
    let e = new Map();
    for (let t of o.A.getGroups())
        for (let n of t.userIds) {
            let i = e.get(n);
            (null == i && ((i = []), e.set(n, i)), i.push(t.id));
        }
    D = e;
}
function R() {
    let e = A.A.getPrimaryActivity();
    i = e?.application_id;
}
function L(e) {
    return e.type === r.$.PLAYING || e.type === r.$.COMPETING || e.type === r.$.WATCHING || e.type === r.$.STREAMING;
}
function x(e) {
    let t = (function (e) {
        let t = I.default.getUser(e);
        if (null == t) return null;
        let n = g.A.getRelationshipType(e),
            l = n === T.eA$.PENDING_INCOMING || n === T.eA$.PENDING_OUTGOING,
            r = g.A.isFriend(e),
            s = h.A.getActivities(e),
            a = g.A.getNickname(e),
            u = d.A.getUserAffinity(e)?.communicationProbability ?? 0;
        return l
            ? (function (e) {
                  var t, n;
                  let { userId: i, user: l, activities: r, nickname: s, relationshipType: a } = e,
                      u = g.A.getSince(i),
                      o = null != u ? new Date(u).getTime() : 0;
                  return {
                      id: i,
                      userId: i,
                      user: l,
                      activities: r,
                      nickname: s,
                      relationshipType: a,
                      category: "FRIEND_REQUEST",
                      activityCategory: null,
                      groupIds: [],
                      sortKey:
                          ((t = Number.isFinite(o) ? o : 0),
                          (n = i),
                          `REQ\0${y(Math.max(0, Math.min(0x9184e729fff, 0x9184e729fff - Math.floor(t))), 13)}\0${n}`),
                  };
              })({ userId: e, user: t, activities: s, nickname: a, relationshipType: n })
            : r
              ? (function (e) {
                    let t,
                        n,
                        l,
                        r,
                        s,
                        a,
                        u,
                        o,
                        d,
                        { userId: g, user: I, activities: _, nickname: N, affinity: v } = e,
                        { category: M, displayActivities: y } =
                            ((t = A.A.getPrimaryActivity()),
                            (n = i),
                            (l = t?.name != null && null != n),
                            (r = h.A.getStatus(g)),
                            (s = E.A.getVoiceStateForUser(g)),
                            (a = s?.channelId != null),
                            (o = (u = _.filter(L)).filter(C.A)),
                            (d = u.filter((e) => e.application_id === n)),
                            l && d.length > 0
                                ? { category: "SAME_ACTIVITY", displayActivities: d }
                                : o.length > 0
                                  ? { category: "IN_GAME", displayActivities: o }
                                  : a
                                    ? { category: "ACTIVITIES", displayActivities: _ }
                                    : r === T.clD.ONLINE || r === T.clD.IDLE || r === T.clD.DND
                                      ? { category: "ONLINE", displayActivities: u }
                                      : { category: "OFFLINE", displayActivities: u }),
                        U = "IN_GAME" === M ? (y[0]?.name ?? null) : null,
                        R = D.get(g) ?? [],
                        [x] = p.A.isFavorite(S.x.FRIENDS, g),
                        w = f.Ay.getVoiceChannelId() ?? f.Ay.getChannelId(),
                        b = null != w ? c.A.getChannel(w)?.guild_id : null,
                        G = h.A.getStatus(g),
                        P = G === T.clD.ONLINE,
                        F = y.some(L),
                        V = G === T.clD.DND || G === T.clD.IDLE,
                        j = m.Ay.getName(b, w, I);
                    return {
                        id: g,
                        userId: g,
                        user: I,
                        activities: y,
                        nickname: N,
                        category: "FRIEND",
                        activityCategory: x ? null : M,
                        groupIds: R,
                        sortKey: (function (e) {
                            let {
                                    isOnline: t,
                                    hasDisplayableActivity: n,
                                    isDndOrIdle: i,
                                    activityCategory: l,
                                    inGameActivityName: r,
                                    affinity: s,
                                    displayName: a,
                                    userId: u,
                                } = e,
                                o = t ? "0" : "1",
                                d = n ? "0" : "1",
                                c = i ? "0" : "1",
                                h = a.toLowerCase();
                            if ("IN_GAME" === l) {
                                let e,
                                    t = (e = r?.trim().toLowerCase() ?? "").length > 0 ? e : "\uFFFF";
                                return `FRD\0${o}\0${d}\0${c}\0${t}\0${O(s)}\0${h}\0${u}`;
                            }
                            return `FRD\0${o}\0${d}\0${c}\0${O(s)}\0${h}\0${u}`;
                        })({
                            isOnline: P,
                            hasDisplayableActivity: F,
                            isDndOrIdle: V,
                            activityCategory: M,
                            inGameActivityName: U,
                            affinity: v,
                            displayName: j,
                            userId: g,
                        }),
                    };
                })({ userId: e, user: t, activities: s, nickname: a, affinity: u })
              : (function (e) {
                    let { userId: t, user: n, activities: i, nickname: l, affinity: r } = e;
                    if (!(r > N.u.HIGH_AFFINITY_MINIMUM)) return null;
                    let s = E.A.getVoiceStateForUser(t),
                        a = s?.channelId,
                        u = null != a ? c.A.getChannel(a)?.guild_id : null,
                        o = i.length > 0 || null != a,
                        d = m.Ay.getName(u, a, n);
                    return {
                        id: t,
                        userId: t,
                        user: n,
                        activities: i,
                        nickname: l,
                        category: "SUGGESTION",
                        activityCategory: null,
                        groupIds: [],
                        sortKey: `SUG\0${o ? "0" : "1"}\0${O(r)}\0${d.toLowerCase()}\0${t}`,
                    };
                })({ userId: e, user: t, activities: s, nickname: a, affinity: u });
    })(e);
    return null == t ? M.delete(e) : M.set(e, t);
}
function w() {
    (M.clear(), U(), R());
    let e = !1;
    for (let [t, n] of g.A.getMutableRelationships().entries())
        (n === T.eA$.PENDING_INCOMING || n === T.eA$.PENDING_OUTGOING) && (e = x(t) || e);
    for (let t of d.A.getUserAffinitiesMap().keys()) g.A.isFriend(t) || (e = x(t) || e);
    for (let t of g.A.getFriendIDs()) e = x(t) || e;
    return e;
}
class b extends s.Ay.Store {
    static displayName = "FriendsWidgetFriendsStore";
    initialize() {
        (this.waitFor(c.A, o.A, p.A, h.A, g.A, f.Ay, A.A, d.A, I.default, E.A), w());
    }
    getRows(e) {
        return [M.values(e), M.version];
    }
    getFriend(e) {
        return M.get(e);
    }
}
function G(e) {
    return (0, _.v$)(e, "FriendsWidgetFriendsStore");
}
let P = new b(
    u.h,
    __OVERLAY__
        ? {}
        : {
              POST_CONNECTION_OPEN: G(w),
              OVERLAY_INITIALIZE: G(w),
              CACHE_LOADED: G(w),
              CACHE_LOADED_LAZY: G(w),
              FRIENDS_LIST_POPOUT_MOUNTED: G(w),
              OVERLAY_FRIENDS_WIDGET_SET_FAVORITE: G(function (e) {
                  return e.tab === S.x.FRIENDS && x(e.targetId);
              }),
              PRESENCE_UPDATES: G(function (e) {
                  let t = !1;
                  for (let n of e.updates) {
                      let e = n.user?.id;
                      null != e && (t = x(e) || t);
                  }
                  return t;
              }),
              PRESENCES_REPLACE: G(function (e) {
                  let t = !1;
                  for (let n of e.presences) {
                      let e = n.user?.id;
                      null != e && (t = x(e) || t);
                  }
                  return t;
              }),
              ACTIVITY_METADATA_UPDATE: G(function (e) {
                  return x(e.userId);
              }),
              VOICE_STATE_UPDATES: G(function (e) {
                  let t = !1;
                  for (let n of e.voiceStates) t = x(n.userId) || t;
                  return t;
              }),
              VOICE_CHANNEL_SELECT: G(function (e) {
                  R();
                  let t = !1;
                  for (let e of g.A.getFriendIDs()) t = x(e) || t;
                  return t;
              }),
              RELATIONSHIP_ADD: G(function (e) {
                  return x(e.relationship.id);
              }),
              RELATIONSHIP_REMOVE: G(function (e) {
                  return x(e.relationship.id);
              }),
              RELATIONSHIP_UPDATE: G(function (e) {
                  return x(e.relationship.id);
              }),
              RELATIONSHIP_PENDING_INCOMING_REMOVED: G(function (e) {
                  let t = !1;
                  for (let e of M.values("FRIEND_REQUESTS", !0))
                      e.relationshipType === T.eA$.PENDING_INCOMING && (t = x(e.userId) || t);
                  return t;
              }),
              CREATE_FRIEND_GROUP: G(function (e) {
                  return (U(), !1);
              }),
              DELETE_FRIEND_GROUP: G(function (e) {
                  U();
                  let t = !1;
                  for (let e of g.A.getFriendIDs()) t = x(e) || t;
                  return t;
              }),
              ADD_USERS_TO_GROUP: G(function (e) {
                  U();
                  let t = !1;
                  for (let n of e.userIds) t = x(n) || t;
                  return t;
              }),
              REMOVE_USERS_FROM_GROUP: G(function (e) {
                  U();
                  let t = !1;
                  for (let n of e.userIds) t = x(n) || t;
                  return t;
              }),
              LOAD_USER_AFFINITIES_V2_SUCCESS: G(function (e) {
                  let t = !1;
                  for (let e of d.A.getUserAffinitiesMap().keys()) t = x(e) || t;
                  return t;
              }),
              USER_UPDATE: G(function (e) {
                  return x(e.user.id);
              }),
              CURRENT_USER_UPDATE: G(function (e) {
                  R();
                  let t = !1;
                  for (let e of g.A.getFriendIDs()) t = x(e) || t;
                  return t;
              }),
              LOGOUT: G(function () {
                  let e = M.size() > 0;
                  return (M.clear(), (i = void 0), (D = new Map()), e);
              }),
          },
);
n.d(t, {}, { A: P, j: v });
