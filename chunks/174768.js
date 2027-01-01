let i;
(n(321073), n(667532));
var r = n(435558),
    a = n.n(r),
    s = n(855986),
    l = n(506774),
    o = n(73153),
    d = n(662090),
    u = n(280157),
    c = n(735769),
    _ = n(260498),
    E = n(646418),
    f = n(243264),
    A = n(455234),
    h = n(940382),
    I = n(863005),
    p = n(413599),
    m = n(46653),
    g = n(799704),
    T = n(734057),
    S = n(31717),
    N = n(808728),
    C = n(696451),
    O = n(71393),
    R = n(576705),
    y = n(217366),
    L = n(309010),
    b = n(967198),
    D = n(543465),
    v = n(53799),
    P = n(403362),
    M = n(652215),
    U = n(746080),
    w = n(146587);
let G = "seenQSTutorial";
function x(e) {
    return e === d.rD.USER || e === d.rD.USER_GLOBAL;
}
function k() {
    return [
        d.rD.USER,
        d.rD.GROUP_DM,
        d.rD.TEXT_CHANNEL,
        d.rD.GUILD,
        d.rD.APPLICATION,
        d.rD.GAME_PROFILE,
        d.rD.LINK,
        d.rD.IN_APP_NAVIGATION,
    ];
}
let F = 0,
    B = !1,
    V = !1,
    H = null,
    j = [],
    W = null,
    Y = 0,
    K = [],
    $ = [],
    z = [],
    X = !1,
    q = null;
function Q() {
    ((V = O.A.getGuildCount() >= 3 || a().size(T.A.getMutablePrivateChannels()) >= 20), (K = []));
}
function J(e) {
    let t = (0, u.A)(e);
    if (null == t) return null;
    if (x(H)) {
        if (t.type !== d.rD.USER) return null;
    } else if (null != H && H !== t.type) return null;
    return t;
}
function Z(e) {
    let { query: t, queryMode: n } = e;
    (X = "QUICKSWITCHER_SHOW" === e.type && !0 === e.isTabPicker) && (j = []);
    let r = t.trim(),
        a = b.A.getGuildId() ?? void 0,
        s = new Set([`user:${m.default.getId()}`]);
    (null != a && s.add(`guild:${a}`),
        (i =
            i ??
            new d.Ay(ea, k(), null != n ? 100 : 5, { frecencyBoosters: !0, blacklist: s, allowSnowflake: !0 }, 100)),
        (W = null),
        (Y = r.length),
        (H = n),
        i.search(r));
}
function ee(e) {
    ((z = z.filter((t) => t.type !== e.type || t.id !== e.id)).unshift(e), z.length > 8 && (z.length = 8));
}
function et(e) {
    (($ = $.filter((t) => t !== e)).unshift(e), $.length > 8 && ($.length = 8), ee({ type: "channel", id: e }));
}
function en() {
    queueMicrotask(() => {
        null != i && i.search(i.query);
    });
}
function ei(e) {
    let { projectId: t } = e,
        n = z.length;
    if (((z = z.filter((e) => "conjure_project" !== e.type || e.id !== t)), null != i && en(), z.length === n))
        return !1;
}
function er() {
    return null != i && (en(), !1);
}
function ea(e, t) {
    if (
        !(function (e, t) {
            if (e.length !== t.length) return !1;
            for (let n = 0; n < e.length; n++) {
                let i = e[n],
                    r = t[n];
                if (i.record.id !== r.record.id || i.type !== r.type) return !1;
            }
            return !0;
        })(
            (e =
                "" === (t = t.trim()).trim()
                    ? (function () {
                          var e;
                          let t,
                              n = b.A.getGuildId() ?? void 0,
                              i = L.Ay.getChannelId() ?? void 0;
                          switch (H) {
                              case d.rD.USER_GLOBAL:
                              case d.rD.USER: {
                                  let e = m.default.getId();
                                  return v.Ay.getRecentlyTalked(i, 100).filter((t) => {
                                      let { record: n } = t;
                                      return n.id !== e;
                                  });
                              }
                              case d.rD.APPLICATION:
                                  return v.Ay.queryApplications({ query: "", limit: 100, fuzzy: !0 });
                              case d.rD.GAME_PROFILE:
                                  return [];
                              case d.rD.GUILD:
                                  return v.Ay.queryGuilds({ query: "", limit: 100, fuzzy: !0 });
                              case d.rD.TEXT_CHANNEL:
                                  return v.Ay.queryChannels({
                                      query: "",
                                      guildId: b.A.getGuildId(),
                                      limit: 100,
                                      fuzzy: !0,
                                      allowEmptyQueries: !0,
                                  });
                              case d.rD.VOICE_CHANNEL:
                                  return v.Ay.queryChannels({
                                      query: "",
                                      guildId: b.A.getGuildId(),
                                      limit: 100,
                                      fuzzy: !0,
                                      filter: () => !0,
                                      type: "VOCAL",
                                      allowEmptyQueries: !0,
                                  });
                          }
                          let r = [],
                              a = new Set(),
                              s = [],
                              l = c.A.getShownProjectId(),
                              o = null == l ? L.Ay.getChannelId() : null,
                              u = null != o ? g.Ay.getCurrentSidebarChannelId(o) : null;
                          for (let e = 0; e < z.length; e += 1) {
                              let t,
                                  n = z[e];
                              if ("conjure_project" === n.type) {
                                  if (n.id === l) continue;
                                  t = (0, E.b)(n.id);
                              } else if (
                                  n.id === o ||
                                  n.id === u ||
                                  (null != (t = J(n.id)) &&
                                      (t.type === d.rD.TEXT_CHANNEL || t.type === d.rD.VOICE_CHANNEL) &&
                                      !R.A.can(M.xBc.VIEW_CHANNEL, t.record))
                              )
                                  continue;
                              null != t &&
                                  (s.push(t),
                                  a.size < 3 && a.add("conjure_project" === n.type ? `conjure_project:${n.id}` : n.id));
                          }
                          let _ =
                              ((e = (e) => e === i || a.has(e)),
                              (t = []),
                              S.A.getRecentlyEditedDrafts(S.C.ChannelMessage).forEach((n) => {
                                  let { channelId: i } = n;
                                  if (e(i)) return;
                                  let r = J(i);
                                  if (null != r) {
                                      if (
                                          (r.type === d.rD.TEXT_CHANNEL || r.type === d.rD.VOICE_CHANNEL) &&
                                          !R.A.can(M.xBc.SEND_MESSAGES, r.record)
                                      )
                                          return;
                                      t.push({ record: r, channelId: i });
                                  }
                              }),
                              t);
                          if (_.length > 0)
                              for (let e of (r.push((0, d.jF)(w.intl.string(w.t["4B63jZ"]))), _))
                                  (a.add(e.channelId), r.push(e.record));
                          let f = y.Ay.getMentionChannelIds().filter((e) => e !== i && !a.has(e)),
                              h = [];
                          for (let e = f.length - 1; e >= 0; e--) {
                              let t = f[e];
                              if (null == t) continue;
                              let n = J(t);
                              null != n && h.push({ channelId: t, result: n });
                          }
                          if (h.length > 0)
                              for (let { channelId: e, result: t } of (r.push((0, d.jF)(w.intl.string(w.t["61Df13"]))),
                              h))
                                  (a.add(t.record.id), a.add(e), r.push(t));
                          if (null != n) {
                              let e = N.A.getSelectableChannelIds(n)
                                  .filter((e) => {
                                      let t = T.A.getChannel(e);
                                      return (
                                          !(
                                              null == t ||
                                              e === i ||
                                              a.has(e) ||
                                              D.Ay.isChannelMuted(t.guild_id, e) ||
                                              (null != t.parent_id && D.Ay.isChannelMuted(t.guild_id, t.parent_id))
                                          ) && (0, A.Y)(t)
                                      );
                                  })
                                  .map((e) => J(e))
                                  .filter(P.Vq);
                              (Object.values(I.A.getActiveJoinedUnreadThreadsForGuild(n)).forEach((t) => {
                                  for (let n in t) {
                                      let t = J(n);
                                      null == t || a.has(t.record.id) || e.push(t);
                                  }
                              }),
                                  e.length > 0 && (r.push((0, d.jF)(w.intl.string(w.t.ieCAhD))), (r = r.concat(e))));
                          }
                          let p = r.length > 0 ? 3 : 7;
                          return (
                              s.length > p && s.splice(p),
                              s.length > 0 && (r = [(0, d.jF)(w.intl.string(w.t["80lOZ1"])), ...s, ...r]),
                              r
                          );
                      })()
                    : e),
            K,
        )
    ) {
        K = e;
        var n = e,
            i = t;
        switch (H) {
            case d.rD.USER_GLOBAL:
            case d.rD.USER: {
                let e = H === d.rD.USER_GLOBAL ? null : O.A.getGuild(b.A.getGuildId());
                (n.unshift(
                    (0, d.jF)(
                        null != e
                            ? w.intl.formatToPlainString(w.t.FREzQs, { name: e.name })
                            : w.intl.string(w.t.XFYW1o),
                    ),
                ),
                    (j = n));
                break;
            }
            case d.rD.TEXT_CHANNEL:
                (n.unshift((0, d.jF)(w.intl.string(w.t.W26k4V))), (j = n));
                break;
            case d.rD.VOICE_CHANNEL:
                (n.unshift((0, d.jF)(w.intl.string(w.t.zUoI5C))), (j = n));
                break;
            case d.rD.GUILD:
                (n.unshift((0, d.jF)(w.intl.string(w.t.olADPs))), (j = n));
                break;
            case d.rD.APPLICATION:
                (n.unshift((0, d.jF)(w.intl.string(w.t.VwK1ld))), (j = n));
                break;
            case d.rD.GAME_PROFILE:
                (n.unshift((0, d.jF)(w.intl.string(w.t.gEp2SG))), (j = n));
                break;
            default: {
                let e = n.filter((e) => e.type === d.rD.GAME_PROFILE).slice(0, 3);
                j = [...n.filter((e) => e.type !== d.rD.GAME_PROFILE), ...e];
            }
        }
        if (i !== W) ((W = i), (Y = Math.max(i.length, Y)), (F = (0, d.Vv)(d.vB.DOWN, -1, j)));
        else {
            let e = j[F];
            null != e && e.type === d.rD.HEADER && (F = (0, d.Vv)(d.vB.DOWN, F, j));
        }
        ed.emitChange();
    }
}
function es() {
    ((X = !1), (W = null), (Y = 0), (K = []), null != i && (i.destroy(), (i = null)));
}
function el() {
    if (null == i) return !1;
    i.refreshGameProfiles();
}
class eo extends s.Ay.PersistedStore {
    static displayName = "QuickSwitcherStore";
    static persistKey = "QuickSwitcherStore";
    static migrations = [
        (e) => {
            let t = e?.channelHistory ?? [];
            return { channelHistory: t, recentHistory: e?.recentHistory ?? t.map((e) => ({ type: "channel", id: e })) };
        },
    ];
    initialize(e) {
        (this.waitFor(I.A, m.default, g.Ay, T.A, c.A, _.Ay, S.A, f.A, N.A, C.Ay, O.A, R.A, y.Ay, L.Ay, b.A, p.A, D.Ay),
            this.syncWith([p.A], () => !0),
            (B = l.w.get(G) || !1),
            ($ = e?.channelHistory ?? []),
            (z = e?.recentHistory ?? $.map((e) => ({ type: "channel", id: e }))));
    }
    getState() {
        return { channelHistory: $, recentHistory: z };
    }
    isOpen() {
        return null != i;
    }
    isTabPicker() {
        return null != i && X;
    }
    getResultTotals(e) {
        return null == i
            ? 0
            : null == e
              ? i.results.reduce((e, t) => (t.type !== d.rD.HEADER ? e + 1 : e), 0)
              : i.results.reduce((t, n) => (n.type === e ? t + 1 : t), 0);
    }
    channelNoticePredicate(e, t) {
        let n = Date.now() - t >= M.D2K;
        return V && n;
    }
    getFrequentGuilds() {
        return null != i ? i.queryGuilds("", 100) : null;
    }
    getFrequentGuildsLength() {
        return null != i ? i.queryGuilds("", 100).length : 0;
    }
    getChannelHistory() {
        return $;
    }
    getProps() {
        return {
            theme: p.A.theme,
            query: null != i ? i.query : "",
            queryMode: H,
            results: j,
            selectedIndex: F,
            seenTutorial: B,
            maxQueryLength: Y,
        };
    }
}
let ed = new eo(o.h, {
    CONNECTION_OPEN: Q,
    CONNECTION_OPEN_SUPPLEMENTAL: Q,
    QUICKSWITCHER_SHOW: Z,
    SHOW_ACTION_SHEET_QUICK_SWITCHER: Z,
    QUICKSWITCHER_HIDE: es,
    OVERLAY_SET_INPUT_LOCKED: es,
    HIDE_ACTION_SHEET_QUICK_SWITCHER: es,
    QUICKSWITCHER_SEARCH: function (e) {
        let { query: t, queryMode: n } = e,
            r = t.trim();
        if (null == i) return !1;
        if (H !== n) {
            (null == n ? i.setResultTypes(k()) : x(n) ? i.setResultTypes([d.rD.USER]) : i.setResultTypes([n]),
                i.setLimit(null != n ? 100 : 5));
            let e = b.A.getGuildId() ?? void 0;
            n === d.rD.USER && null != e
                ? i.setOptions({ userFilters: { guild: e, friends: !0 } }, !0)
                : n === d.rD.VOICE_CHANNEL
                  ? i.setOptions({ voiceChannelGuildFilter: null }, !0)
                  : i.setOptions({ userFilters: null, voiceChannelGuildFilter: void 0 }, !0);
        }
        if ((H = n) === d.rD.USER) {
            let e = b.A.getGuildId() ?? null;
            i.search(r, e);
        } else i.search(r, void 0);
    },
    QUICKSWITCHER_SELECT: function (e) {
        F = e.selectedIndex;
    },
    QUICKSWITCHER_SWITCH_TO: function () {
        if (B) return !1;
        ((B = !0), l.w.set(G, !0));
    },
    CHANNEL_SELECT: function (e) {
        let { guildId: t, channelId: n } = e;
        if (((q = null), null == n || (0, U.jq)(n))) return !1;
        et(n);
        let i = g.Ay.getSidebarState(n);
        if (
            i?.type !== h.PE.VIEW_CHANNEL ||
            i.channelId === n ||
            null == g.Ay.getCurrentSidebarChannelId(n) ||
            null != g.Ay.getGuildSidebarState(t)
        )
            return;
        let r = $,
            a = z;
        et(i.channelId);
        let s = { parentId: n, channelId: i.channelId, historyBeforeRestore: r, recentHistoryBeforeRestore: a };
        ((q = s),
            queueMicrotask(() => {
                q === s && (q = null);
            }));
    },
    CONJURE_PAGES_VISIT: function (e) {
        let { projectId: t } = e;
        if (((q = null), null == t)) return !1;
        ee({ type: "conjure_project", id: t });
    },
    CONJURE_PROJECT_DELETE_SUCCESS: ei,
    CONJURE_PROJECT_ACCESS_REFUSED: ei,
    CONJURE_PROJECTS_FETCH_SUCCESS: er,
    CONJURE_PROJECT_UPDATE_SUCCESS: er,
    CONJURE_PROJECT_CREATE_SUCCESS: er,
    SIDEBAR_VIEW_CHANNEL: function (e) {
        let t = q;
        if (((q = null), e.sidebarType !== h.PE.VIEW_CHANNEL)) return !1;
        (null != t &&
            t.parentId === e.baseChannelId &&
            t.channelId !== e.channelId &&
            (($ = t.historyBeforeRestore), (z = t.recentHistoryBeforeRestore)),
            et(e.channelId));
    },
    CHANNEL_RTC_UPDATE_CHAT_OPEN: function (e) {
        let { channelId: t, chatOpen: n } = e;
        if (!n || $[0] === t) return !1;
        et(t);
    },
    GAME_AUTOCOMPLETE_FETCH_SUCCESS: el,
    GAME_AUTOCOMPLETE_FETCH_FAILURE: el,
});
n.d(t, {}, { A: ed });
