var i = n(855986),
    l = n(713402),
    r = n(73153),
    s = n(812020),
    a = n(95701),
    u = n(734057),
    o = n(504047),
    d = n(576705),
    c = n(290863),
    h = n(217366),
    g = n(994500),
    f = n(287809),
    A = n(914853),
    I = n(956753),
    E = n(652215);
let m = Number.MAX_SAFE_INTEGER,
    S = new l.J(
        function (e) {
            return [e.tab];
        },
        function (e) {
            return e.sortKey;
        },
    ),
    _ = new Set(Object.values(A.x)),
    p = new Map(),
    C = !1;
function N(e, t, n) {
    return e < t ? t : e > n ? n : e;
}
function T(e, t) {
    return String(e).padStart(t, "0");
}
function v(e) {
    return Number.isFinite(e) ? Math.floor(N(e, 0, m)) : Date.now();
}
function M(e) {
    return e ? "0" : "1";
}
function y(e, t) {
    return `${e}:${t}`;
}
function O(e) {
    let t = p.get(e);
    return (null == t && ((t = new Map()), p.set(e, t)), t);
}
function D(e) {
    return Array.from(O(e).values());
}
function U() {
    let e = o.A.affinities,
        t = 0;
    for (let n = 0; n < e.length; n += 1) {
        let i = e[n].score ?? 0;
        i > t && (t = i);
    }
    return t > 0 ? t : 1;
}
function R(e) {
    return { hasMention: h.Ay.getMentionCount(e) > 0, hasUnread: h.Ay.hasUnread(e) };
}
function L(e, t) {
    let n = u.A.getChannel(t);
    if (null == n) return !1;
    switch (e) {
        case A.x.MESSAGES:
            if (n.isDM() || n.isMultiUserDM() || n.isPrivate()) return !0;
            if (!(0, a.ke)(n.type)) return !1;
            return d.A.can(E.xBc.READ_MESSAGE_HISTORY, n);
        case A.x.VOICE:
            if (!(0, a.ay)(n.type)) return !1;
            return d.A.can(E.xBc.VIEW_CHANNEL, n);
        case A.x.FRIENDS:
            return !1;
        default:
            return e;
    }
}
function x(e) {
    var t;
    let n,
        { tab: i, targetId: l, isOnline: r, affinityScore: s, hasMention: a, hasUnread: u, addedTimestampMs: o } = e,
        d = {
            rowId: y(i, l),
            tab: i,
            targetId: l,
            isOnline: r,
            affinityScore: s,
            hasMention: a,
            hasUnread: u,
            addedTimestampMs: o,
            sortKey: "",
        };
    return (
        (d.sortKey = [
            (t = d).tab,
            M(t.isOnline),
            T(Math.round((1 - N(t.affinityScore, 0, 1)) * 1e6), 7),
            M(t.hasMention),
            M(t.hasUnread),
            ((n = N(t.addedTimestampMs, 0, m)), T(m - n, 16)),
            t.rowId,
        ].join("\0")),
        d
    );
}
function w(e) {
    let { tab: t, targetId: n, addedTimestampMs: i, guildAffinityNormalizationMax: l, pruneInvalid: r } = e;
    if (t === A.x.FRIENDS) {
        if (null == f.default.getUser(n)) return { kind: "NOT_READY_YET" };
        if (!g.A.isFriend(n)) return r ? { kind: "INVALID" } : { kind: "NOT_READY_YET" };
        let e = (function (e, t, n) {
            var i;
            if (e !== A.x.FRIENDS || null == f.default.getUser(t) || !g.A.isFriend(t)) return null;
            let l = (i = c.A.getStatus(t)) === E.clD.ONLINE || i === E.clD.IDLE || i === E.clD.DND,
                r = s.A.getUserAffinity(t)?.communicationProbability ?? 0,
                a = u.A.getDMFromUserId(t),
                { hasMention: o, hasUnread: d } = null != a ? R(a) : { hasMention: !1, hasUnread: !1 };
            return x({
                tab: e,
                targetId: t,
                isOnline: l,
                affinityScore: r,
                hasMention: o,
                hasUnread: d,
                addedTimestampMs: n,
            });
        })(t, n, i);
        return null == e ? (r ? { kind: "INVALID" } : { kind: "NOT_READY_YET" }) : { kind: "BUILT", row: e };
    }
    if (null == u.A.getChannel(n)) return { kind: "NOT_READY_YET" };
    if (!L(t, n)) return r ? { kind: "INVALID" } : { kind: "NOT_READY_YET" };
    let d = (function (e, t, n, i) {
        if (!L(e, t)) return null;
        let l = u.A.getChannel(t);
        if (null == l) return null;
        let r = l.getGuildId() ?? null,
            s = N((null != r ? (o.A.getGuildAffinity(r)?.score ?? 0) : 0) / i, 0, 1),
            { hasMention: d, hasUnread: c } =
                (0, a.ke)(l.type) || l.isDM() || l.isMultiUserDM() || l.isPrivate()
                    ? R(t)
                    : { hasMention: !1, hasUnread: !1 };
        return x({
            tab: e,
            targetId: t,
            isOnline: !1,
            affinityScore: s,
            hasMention: d,
            hasUnread: c,
            addedTimestampMs: n,
        });
    })(t, n, i, l);
    return null == d ? (r ? { kind: "INVALID" } : { kind: "NOT_READY_YET" }) : { kind: "BUILT", row: d };
}
function b(e, t) {
    return (
        e.rowId !== t.rowId ||
        e.tab !== t.tab ||
        e.targetId !== t.targetId ||
        e.isOnline !== t.isOnline ||
        e.affinityScore !== t.affinityScore ||
        e.hasMention !== t.hasMention ||
        e.hasUnread !== t.hasUnread ||
        e.addedTimestampMs !== t.addedTimestampMs ||
        e.sortKey !== t.sortKey
    );
}
function G(e) {
    let { pruneInvalid: t } = e,
        n = new Set(S.values().map((e) => e.rowId)),
        i = U(),
        l = !1;
    for (let e of _) {
        let r = O(e);
        for (let [s, a] of r.entries()) {
            let u = y(e, s),
                o = w({
                    tab: e,
                    targetId: s,
                    addedTimestampMs: a.addedTimestampMs,
                    guildAffinityNormalizationMax: i,
                    pruneInvalid: t,
                });
            switch ((n.delete(u), o.kind)) {
                case "BUILT": {
                    let e = o.row,
                        t = S.get(e.rowId);
                    (null == t || b(t, e)) && (l = S.set(e.rowId, e) || l);
                    break;
                }
                case "NOT_READY_YET":
                    l = S.delete(u) || l;
                    break;
                case "INVALID":
                    (r.delete(s), (l = !0), (l = S.delete(u) || l));
                    break;
                default:
                    return o;
            }
        }
    }
    for (let e of n) l = S.delete(e) || l;
    return l;
}
function P(e, t) {
    let n = O(e).delete(t),
        i = S.delete(y(e, t));
    return n || i;
}
function F(e) {
    let { tab: t, targetId: n, pruneInvalid: i, guildAffinityNormalizationMax: l } = e,
        r = O(t),
        s = r.get(n),
        a = y(t, n);
    if (null == s) return S.delete(a);
    let u = w({
        tab: t,
        targetId: n,
        addedTimestampMs: s.addedTimestampMs,
        guildAffinityNormalizationMax: l,
        pruneInvalid: i,
    });
    switch (u.kind) {
        case "BUILT": {
            let e = u.row,
                t = S.get(e.rowId);
            return !!(null == t || b(t, e)) && S.set(e.rowId, e);
        }
        case "NOT_READY_YET":
            return S.delete(a);
        case "INVALID":
            return (i && r.delete(n), S.delete(a));
        default:
            return u;
    }
}
function V(e, t) {
    let { pruneInvalid: n } = t,
        i = O(e);
    if (0 === i.size && 0 === S.values(e).length) return !1;
    let l = U(),
        r = !1,
        s = new Set();
    for (let t of i.keys())
        (s.add(y(e, t)), (r = F({ tab: e, targetId: t, pruneInvalid: n, guildAffinityNormalizationMax: l }) || r));
    for (let t of S.values(e)) s.has(t.rowId) || (r = S.delete(t.rowId) || r);
    return r;
}
function j(e, t) {
    let { pruneInvalid: n } = t,
        i = O(A.x.FRIENDS);
    if (0 === i.size) return !1;
    let l = U(),
        r = !1;
    for (let t of i.keys())
        u.A.getDMFromUserId(t) === e &&
            (r = F({ tab: A.x.FRIENDS, targetId: t, pruneInvalid: n, guildAffinityNormalizationMax: l }) || r);
    return r;
}
function k(e) {
    let t = C,
        n = U(),
        i = !1;
    return (
        O(A.x.MESSAGES).has(e) &&
            (i = F({ tab: A.x.MESSAGES, targetId: e, pruneInvalid: t, guildAffinityNormalizationMax: n }) || i),
        (i = j(e, { pruneInvalid: t }) || i)
    );
}
function H() {
    return ((C = !0), G({ pruneInvalid: !0 }));
}
class B extends i.Ay.PersistedStore {
    static displayName = "OverlayFriendsWidgetFavoritesStore";
    static persistKey = "OverlayFriendsWidgetFavoritesStore";
    initialize(e) {
        (this.waitFor(u.A, o.A, d.A, c.A, h.Ay, g.A, s.A, f.default),
            (function (e) {
                ((p = new Map()), S.clear());
                for (let t of _)
                    (function (e, t) {
                        let n = (function (e, t) {
                                if (null == e) return [];
                                switch (t) {
                                    case A.x.FRIENDS:
                                        return e.friendsFavoriteTargetIds ?? [];
                                    case A.x.MESSAGES:
                                        return e.messagesFavoriteTargetIds ?? [];
                                    case A.x.VOICE:
                                        return e.voiceFavoriteTargetIds ?? [];
                                    default:
                                        return t;
                                }
                            })(e, t),
                            i = O(t),
                            l = 0;
                        for (let e of n) {
                            let t =
                                null == e || "string" != typeof e.targetId
                                    ? null
                                    : { targetId: e.targetId, addedTimestampMs: v(e.addedTimestampMs) };
                            null != t && (i.set(t.targetId, t), (l += 1));
                        }
                    })(e, t);
            })(e),
            G({ pruneInvalid: !1 }));
    }
    getState() {
        return {
            friendsFavoriteTargetIds: D(A.x.FRIENDS),
            messagesFavoriteTargetIds: D(A.x.MESSAGES),
            voiceFavoriteTargetIds: D(A.x.VOICE),
        };
    }
    getFavoriteTargetIdsForTab(e) {
        return [S.values(e).map((e) => e.targetId), S.version];
    }
    isFavorite(e, t) {
        return [O(e).has(t), S.version];
    }
}
function W(e) {
    return (0, I.v$)(e, "OverlayFriendsWidgetFavoritesStore");
}
let Y = new B(
    r.h,
    __OVERLAY__
        ? {}
        : {
              OVERLAY_FRIENDS_WIDGET_SET_FAVORITE: W(function (e) {
                  let t = y(e.tab, e.targetId);
                  if (!e.isFavorite) {
                      let n = O(e.tab).delete(e.targetId),
                          i = S.delete(t);
                      return n || i;
                  }
                  let n = v(e.addedTimestampMs ?? O(e.tab).get(e.targetId)?.addedTimestampMs ?? Date.now()),
                      i = O(e.tab);
                  i.set(e.targetId, { targetId: e.targetId, addedTimestampMs: n });
                  let l = U(),
                      r = w({
                          tab: e.tab,
                          targetId: e.targetId,
                          addedTimestampMs: n,
                          guildAffinityNormalizationMax: l,
                          pruneInvalid: C,
                      });
                  switch (r.kind) {
                      case "BUILT": {
                          let e = r.row,
                              t = S.get(e.rowId);
                          (null == t || b(t, e)) && S.set(e.rowId, e);
                          break;
                      }
                      case "NOT_READY_YET":
                          S.delete(t);
                          break;
                      case "INVALID":
                          (i.delete(e.targetId), S.delete(t));
                          break;
                      default:
                          return r;
                  }
                  return !0;
              }),
              POST_CONNECTION_OPEN: W(H),
              OVERLAY_INITIALIZE: W(H),
              CACHE_LOADED: W(H),
              CACHE_LOADED_LAZY: W(H),
              FRIENDS_LIST_POPOUT_MOUNTED: W(H),
              PRESENCE_UPDATES: W(function (e) {
                  let t = O(A.x.FRIENDS);
                  if (0 === t.size) return !1;
                  let n = U(),
                      i = !1;
                  for (let l of e.updates) {
                      let e = l.user?.id;
                      null != e &&
                          t.has(e) &&
                          (i =
                              F({ tab: A.x.FRIENDS, targetId: e, pruneInvalid: C, guildAffinityNormalizationMax: n }) ||
                              i);
                  }
                  return i;
              }),
              PRESENCES_REPLACE: W(function (e) {
                  let t = O(A.x.FRIENDS);
                  if (0 === t.size) return !1;
                  let n = U(),
                      i = !1;
                  for (let l of e.presences) {
                      let e = l.user?.id;
                      null != e &&
                          t.has(e) &&
                          (i =
                              F({ tab: A.x.FRIENDS, targetId: e, pruneInvalid: C, guildAffinityNormalizationMax: n }) ||
                              i);
                  }
                  return i;
              }),
              LOAD_USER_AFFINITIES_V2_SUCCESS: W(function () {
                  return V(A.x.FRIENDS, { pruneInvalid: C });
              }),
              LOAD_GUILD_AFFINITIES_SUCCESS: W(function () {
                  let e = C;
                  return V(A.x.MESSAGES, { pruneInvalid: e }) || V(A.x.VOICE, { pruneInvalid: e });
              }),
              MESSAGE_CREATE: W((e) => k(e.channelId)),
              MESSAGE_ACK: W((e) => k(e.channelId)),
              CHANNEL_ACK: W((e) => k(e.channelId)),
              CHANNEL_UPDATES: W(function (e) {
                  let t = C,
                      n = U(),
                      i = !1,
                      l = O(A.x.MESSAGES),
                      r = O(A.x.VOICE);
                  for (let s of e.channels) {
                      let e = s?.id;
                      null != e &&
                          (l.has(e) &&
                              (i =
                                  F({
                                      tab: A.x.MESSAGES,
                                      targetId: e,
                                      pruneInvalid: t,
                                      guildAffinityNormalizationMax: n,
                                  }) || i),
                          r.has(e) &&
                              (i =
                                  F({
                                      tab: A.x.VOICE,
                                      targetId: e,
                                      pruneInvalid: t,
                                      guildAffinityNormalizationMax: n,
                                  }) || i),
                          (i = j(e, { pruneInvalid: t }) || i));
                  }
                  return i;
              }),
              CHANNEL_DELETE: W(function (e) {
                  let t = e.channel?.id;
                  if (null == t) return !1;
                  let n = !1;
                  return (
                      (n = P(A.x.MESSAGES, t) || n), (n = P(A.x.VOICE, t) || n), (n = j(t, { pruneInvalid: C }) || n)
                  );
              }),
              RELATIONSHIP_ADD: W(function (e) {
                  let t = e.relationship?.id;
                  if (null == t || !O(A.x.FRIENDS).has(t)) return !1;
                  let n = U();
                  return F({ tab: A.x.FRIENDS, targetId: t, pruneInvalid: C, guildAffinityNormalizationMax: n });
              }),
              RELATIONSHIP_REMOVE: W(function (e) {
                  let t = e.relationship?.id;
                  return null != t && P(A.x.FRIENDS, t);
              }),
              LOGOUT: W(function () {
                  let e = S.size() > 0 || p.size > 0;
                  return (S.clear(), (p = new Map()), (C = !1), e);
              }),
          },
);
n.d(t, {}, { A: Y });
