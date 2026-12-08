let i;
n(321073);
var r = n(855986),
    a = n(73153),
    s = n(155718),
    l = n(159993),
    o = n(46653),
    d = n(734057),
    c = n(309010),
    u = n(287809),
    _ = n(203982),
    E = n(723702),
    A = n(646865),
    f = n(240583),
    h = n(956518),
    I = n(878549),
    p = n(969151),
    m = n(847381),
    g = n(108959),
    T = n(487887),
    S = n(5867),
    N = n(652215);
let C = {
        everLaunchedActivities: new Set(),
        seenNewActivities: {},
        seenUpdatedActivities: {},
        lastCheckedForBadgeableActivities: null,
        dateRangesForSurfaces: {},
    },
    O = [],
    R = [];
class L {
    items = [];
    cachedVisible = null;
    cachedHidden = null;
    upsert(e, t, n) {
        ((this.items = this.items.filter((n) => n.applicationId !== e || n.location.id !== t)),
            null != n && this.items.push(n),
            this.invalidate());
    }
    removeWhere(e) {
        ((this.items = this.items.filter((t) => !e(t))), this.invalidate());
    }
    clear() {
        ((this.items = []), this.invalidate());
    }
    getItems(e) {
        let { enabled: t } = f.c.getConfig({ location: "embedded_activity_store" });
        if (!t || "all" === e) return this.items;
        switch (e) {
            case "visible":
                return (this.cachedVisible ??= this.items.filter((e) => !(0, l.Q)(e.contentClassification)));
            case "hidden":
                return (this.cachedHidden ??= this.items.filter((e) => (0, l.Q)(e.contentClassification)));
        }
    }
    invalidate() {
        ((this.cachedVisible = null), (this.cachedHidden = null));
    }
}
let y = new Map(),
    b = new Map(),
    D = new Map(),
    v = new Map();
function P(e, t) {
    return `${t}:${e}`;
}
let M = new Map(),
    U = new Set(),
    w = new Map(),
    G = new Map(),
    x = new Map(),
    k = new Map(),
    F = new Map(),
    B = new Map(),
    V = new Map(),
    H = S.Gd.DISCONNECTED,
    j = S.E8.RESIZABLE,
    W = T.M1.NORMAL;
function Y(e) {
    return e ?? "0";
}
function K(e, t) {
    let n = e.get(t);
    return (null == n && ((n = new L()), e.set(t, n)), n);
}
function $(e) {
    return { userId: e.user_id, sessionId: e.session_id, nonce: e.nonce };
}
function z(e) {
    var t;
    let n,
        {
            applicationId: r,
            launchId: s,
            compositeInstanceId: l,
            location: E,
            participants: f,
            contentClassification: m,
        } = {
            applicationId: e.application_id,
            launchId: e.launch_id,
            compositeInstanceId: e.composite_instance_id,
            location: e.location,
            participants: e.participants.map($),
            contentClassification: e.content_classification,
        },
        T = (0, h.Ay)(r);
    if (null == T) return;
    let C = (0, p.H)(E),
        R = 0 === (null != C ? (D.get(C)?.getItems("all") ?? O) : O).length,
        L = (v.get(E.id)?.getItems("all") ?? O).find((e) => e.applicationId === r),
        U = f.map((e) => e.userId),
        w = o.default.getId(),
        G = U.some((e) => e === w),
        x = f.find((e) => e.userId === w)?.sessionId,
        k = f.some((e) => (0, I.S)(e)),
        F = y.get(r),
        B = M.get(P(C ?? null, r)),
        j = B?.launchParams,
        W = {
            applicationId: r,
            location: E,
            launchId: s,
            compositeInstanceId: l,
            url: T,
            userIds: new Set(U),
            participants: f,
            contentClassification: m,
            referrerId: F?.referrerId ?? j?.referrerId,
            customId: F?.customId ?? j?.customId,
            proxyTicket: B?.proxyTicket,
        };
    (G && null != F && y.set(F.applicationId, { ...F, ...W, proxyTicket: W.proxyTicket ?? F.proxyTicket }),
        null != F &&
        E.id === F.location.id &&
        r === F.applicationId &&
        ((!G && Array.from(F.userIds).some((e) => e === w)) || !k)
            ? q(F)
            : G &&
              (null == F || F.applicationId !== r || F.location.id !== E.id) &&
              (x === o.default.getSessionId() &&
                  (function (e) {
                      let {
                              applicationId: t,
                              launchId: n,
                              compositeInstanceId: r,
                              location: s,
                              participants: l,
                              isFirstActivityInChannel: E,
                              isStart: f,
                              referrerId: I,
                              customId: m,
                              inviterUserId: T,
                              proxyTicket: C,
                              renderInFramePool: O,
                          } = e,
                          R = (0, h.Ay)(t),
                          L = o.default.getSessionId();
                      if (null == R || null == L || y.get(t)?.location.id === s.id) return;
                      let b = (0, p.H)(s),
                          D = d.A.getChannel(b),
                          v = D?.getGuildId();
                      if (null == u.default.getCurrentUser() || (null == v && !D?.isPrivate())) return;
                      i = s;
                      let P = {
                          applicationId: t,
                          url: R,
                          userIds: new Set(l.map((e) => e.userId)),
                          participants: l,
                          connectedSince: Date.now(),
                          launchId: n,
                          compositeInstanceId: r,
                          location: s,
                          referrerId: I,
                          customId: m,
                          proxyTicket: C,
                          renderInFramePool: O,
                      };
                      (y.set(t, P),
                          _._.dispatch(N.jej.OPEN_EMBEDDED_ACTIVITY, {
                              location: s,
                              applicationId: t,
                              isFirstActivityInChannel: E,
                              isStart: f,
                              participants: l,
                              embeddedActivity: P,
                              inviterUserId: T,
                          }));
                      let M = (0, A.f)();
                      (!0 === O
                          ? (H = S.Gd.DISCONNECTED)
                          : M
                            ? ((H = S.Gd.ACTIVITY_POPOUT_WINDOW), a.h.dispatch({ type: "ACTIVITY_POPOUT_WINDOW_OPEN" }))
                            : (H = b !== c.Ay.getChannelId() || (0, g.A)(b) ? S.Gd.PIP : S.Gd.PANEL),
                          V.set(
                              (function (e, t) {
                                  return `${e}:${t}`;
                              })(s.id, t),
                              Date.now(),
                          ));
                  })({
                      applicationId: r,
                      launchId: s,
                      compositeInstanceId: l,
                      location: E,
                      participants: f,
                      isFirstActivityInChannel: R,
                      isStart: null == L,
                      referrerId: W.referrerId,
                      customId: W.customId,
                      inviterUserId: B?.inviterUserId,
                      proxyTicket: W.proxyTicket,
                      renderInFramePool: j?.renderInFramePool,
                  }),
              Q({ channelId: C ?? null, applicationId: r })),
        (t = U.length > 0 ? W : null),
        K(v, E.id).upsert(r, E.id, t),
        null != (n = (0, p.H)(E)) && (K(D, n).upsert(r, E.id, t), K(b, Y((0, p.D)(E))).upsert(r, E.id, t)));
}
function X(e) {
    e.activity_instances?.forEach((e) => {
        z(e);
    });
}
function q(e) {
    (y.delete(e.applicationId), _._.dispatch(N.jej.RELEASE_ACTIVITY_WEB_VIEW));
}
function Q(e) {
    let { applicationId: t, channelId: n } = e;
    M.delete(P(n, t));
}
class J extends r.Ay.PersistedStore {
    static displayName = "EmbeddedActivitiesStore";
    static persistKey = "EmbeddedActivities";
    initialize(e) {
        this.waitFor(o.default, d.A, c.Ay, u.default);
        let t = new Set(e?.everLaunchedActivities ?? []);
        null != e && (C = { ...e, everLaunchedActivities: t });
    }
    getState() {
        return C;
    }
    static migrations = [
        (e) => ({ ...e, seenFeaturedActivities: [], shouldShowNewActivityIndicator: !1 }),
        (e) => (delete e.seenFeaturedActivities, { ...e }),
        (e) => (delete e.seenActivities, { ...e }),
        (e) => (
            delete e.currentFreeActivity,
            delete e.lastFreeActivityRotationTimestampMs,
            delete e.freePeriodActivities,
            delete e.shouldShowFreeActivityIndicator,
            { ...e }
        ),
        (e) => ({ ...e, seenNewActivities: {}, seenUpdatedActivities: {} }),
        (e) => {
            let t = new Set(e.everLaunchedActivities ?? []);
            return { ...e, everLaunchedActivities: t };
        },
        (e) => (delete e.usersHavePlayedByApp, { ...e }),
        (e) => (
            (e.surfacesToShowNewActivityIndicator = new Set()),
            e.shouldShowNewActivityIndicator && e.surfacesToShowNewActivityIndicator.add(s.YI.VOICE_LAUNCHER),
            delete e.shouldShowNewActivityIndicator,
            { ...e }
        ),
        (e) => ({ ...e, lastCheckedForBadgeableActivities: null }),
        (e) => (delete e.surfacesToShowNewActivityIndicator, { ...e, dateRangesForSurfaces: {} }),
    ];
    getSelfEmbeddedActivityForChannel(e) {
        return null == e ? null : (Array.from(y.values()).find((t) => (0, p.H)(t.location) === e) ?? null);
    }
    getSelfEmbeddedActivityForLocation(e) {
        return null == e ? null : (Array.from(y.values()).find((t) => t.location.id === e.id) ?? null);
    }
    getSelfEmbeddedActivities() {
        return y;
    }
    getEmbeddedActivitiesForGuild(e) {
        return b.get(e)?.getItems("visible") ?? O;
    }
    getEmbeddedActivitiesForChannel(e) {
        return D.get(e)?.getItems("visible") ?? O;
    }
    getEmbeddedActivitiesForLocation(e) {
        return v.get(e.id)?.getItems("visible") ?? O;
    }
    getEmbeddedActivitiesForGuildIncludingHidden(e) {
        return b.get(e)?.getItems("all") ?? O;
    }
    getEmbeddedActivitiesForChannelIncludingHidden(e) {
        return D.get(e)?.getItems("all") ?? O;
    }
    getEmbeddedActivitiesForLocationIncludingHidden(e) {
        return v.get(e.id)?.getItems("all") ?? O;
    }
    getEmbeddedActivitiesByChannel() {
        let e = new Map();
        return (
            D.forEach((t, n) => {
                let i = t.getItems("visible");
                i.length > 0 && e.set(n, i);
            }),
            e
        );
    }
    getEmbeddedActivityDurationMs(e, t) {
        let n = V.get(`${e}:${t}`);
        return null == n ? null : Date.now() - n;
    }
    isLaunchingActivity() {
        return M.size > 0;
    }
    getShelfActivities(e) {
        let t = Y(e);
        return w.get(t) ?? R;
    }
    getShelfFetchStatus(e) {
        let t = Y(e);
        return G.get(t);
    }
    shouldFetchShelf(e) {
        let t = Y(e),
            n = G.get(t) ?? { isFetching: !1 },
            i = Date.now() - (n?.lastFetchTimestampMs ?? 0) > 216e5;
        return !n?.isFetching && i;
    }
    getOrientationLockStateForApp(e) {
        return x.get(e);
    }
    getPipOrientationLockStateForApp(e) {
        return k.get(e) ?? this.getOrientationLockStateForApp(e);
    }
    getGridOrientationLockStateForApp(e) {
        return F.get(e) ?? k.get(e) ?? this.getOrientationLockStateForApp(e);
    }
    getLayoutModeForApp(e) {
        return B.get(e);
    }
    getConnectedActivityChannelId() {
        if (null != i) return (0, p.H)(i);
    }
    getConnectedActivityLocation() {
        return i;
    }
    getActivityPanelMode() {
        return H;
    }
    getFocusedLayout() {
        return j;
    }
    getCurrentEmbeddedActivity() {
        let e = this.getConnectedActivityLocation();
        return this.getSelfEmbeddedActivityForLocation(e) ?? void 0;
    }
    isProxyTicketRefreshing(e) {
        return U.has(e);
    }
    getEmbeddedActivityForUserId(e, t) {
        let n,
            i = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (null != t) {
            e: for (let [r, a] of v)
                for (let r of a.getItems(i ? "all" : "visible"))
                    if (r.applicationId === t && r.userIds.has(e)) {
                        n = r;
                        break e;
                    }
            return n;
        }
    }
    hasActivityEverBeenLaunched(e) {
        return C.everLaunchedActivities.has(e);
    }
    getLaunchState(e, t) {
        if (null != e) return M.get(P(t ?? null, e));
    }
    getLaunchStates() {
        return M;
    }
    getActivityPopoutWindowLayout() {
        return W;
    }
}
let Z = new J(a.h, {
    ACTIVITY_LAYOUT_MODE_UPDATE: function (e) {
        let { applicationId: t, layoutMode: n } = e;
        B.set(t, n);
    },
    CONNECTION_OPEN_SUPPLEMENTAL: function (e) {
        let { guilds: t } = e;
        (D.clear(), b.clear(), v.clear(), t.forEach((e) => X(e)));
        let n = o.default.getId();
        for (let e of Array.from(y.values()))
            Z.getEmbeddedActivitiesForLocationIncludingHidden(e.location).some(
                (t) => t.applicationId === e.applicationId && t.launchId === e.launchId && t.userIds.has(n),
            ) || q(e);
    },
    GUILD_CREATE: function (e) {
        let { guild: t } = e;
        X(t);
    },
    CHANNEL_DELETE: function (e) {
        let { channel: t } = e,
            n = D.get(t.id),
            i = n?.getItems("all") ?? O;
        D.delete(t.id);
        let r = Y(t.guild_id),
            a = b.get(r);
        (a?.removeWhere((e) => (0, p.H)(e.location) === t.id),
            i.forEach((e) => {
                v.delete(e.location.id);
            }));
    },
    EMBEDDED_ACTIVITY_LAUNCH_START: function (e) {
        let {
            applicationId: t,
            componentId: n,
            launchParams: i,
            channelId: r,
            inviterUserId: a,
            focusedActivityLayout: s,
        } = e;
        (M.set(P(r, t), { isLaunching: !0, componentId: n, inviterUserId: a, launchParams: i }), (j = s));
    },
    EMBEDDED_ACTIVITY_LAUNCH_SET_PROXY_TICKET: function (e) {
        let { applicationId: t, channelId: n, proxyTicket: i } = e,
            r = P(n, t),
            a = M.get(r);
        null != a && M.set(r, { ...a, proxyTicket: i });
    },
    EMBEDDED_ACTIVITY_UPDATE_CONNECTED_PROXY_TICKET: function (e) {
        let { applicationId: t, proxyTicket: n } = e,
            i = y.get(t);
        if (null == i) return !1;
        y.set(t, { ...i, proxyTicket: n });
    },
    EMBEDDED_ACTIVITY_SET_PROXY_TICKET_REFRESHING: function (e) {
        let { applicationId: t, refreshing: n } = e;
        n ? U.add(t) : U.delete(t);
    },
    EMBEDDED_ACTIVITY_LAUNCH_SUCCESS: function (e) {
        let { applicationId: t } = e;
        C.everLaunchedActivities.add(t);
    },
    EMBEDDED_ACTIVITY_LAUNCH_FAIL: function (e) {
        let { applicationId: t, channelId: n } = e;
        (Q({ applicationId: t, channelId: n }), U.delete(t));
    },
    EMBEDDED_ACTIVITY_LAUNCH_CANCEL: function (e) {
        let { applicationId: t, channelId: n } = e;
        (Q({ applicationId: t, channelId: n }), U.delete(t));
    },
    EMBEDDED_ACTIVITY_CLOSE: function (e) {
        let { applicationId: t } = e,
            n = y.get(t);
        (y.delete(t), n?.location.id === i?.id && (i = void 0));
    },
    EMBEDDED_ACTIVITY_UPDATE_POPOUT_WINDOW_LAYOUT: function (e) {
        let { layout: t } = e;
        W = t;
    },
    EMBEDDED_ACTIVITY_UPDATE_V2: function (e) {
        let { instance: t } = e;
        z(t);
    },
    LOCAL_ACTIVITY_UPDATE: function (e) {
        let { activity: t } = e;
        if (null == t) return !1;
        let n = y.get(t.application_id ?? "");
        if (null == n) return !1;
        y.set(n.applicationId, { ...n });
    },
    EMBEDDED_ACTIVITY_SET_CONFIG: function (e) {
        let { applicationId: t, config: n } = e,
            i = y.get(t);
        null != i && y.set(i.applicationId, { ...i, config: n });
    },
    EMBEDDED_ACTIVITY_FETCH_SHELF: function (e) {
        let { guildId: t } = e,
            n = Y(t),
            i = G.get(n);
        (G.set(n, { isFetching: !0, lastFetchTimestampMs: i?.lastFetchTimestampMs }),
            (C.lastCheckedForBadgeableActivities = new Date(Date.now()).toISOString()));
    },
    EMBEDDED_ACTIVITY_FETCH_SHELF_SUCCESS: function (e) {
        let { guildId: t, activities: n } = e,
            i = Y(t);
        w.set(i, n);
        let r = Date.now();
        (!(function (e) {
            let { activities: t, now: n } = e,
                i = (0, m.A)((0, E.R0)()),
                r = t.reduce((e, t) => {
                    let r = t.client_platform_config[i];
                    if (null == r.label_from || null == r.label_until) return e;
                    let a = { fromDate: r.label_from, untilDate: r.label_until },
                        l = new Date(r.label_from).getTime(),
                        o = new Date(r.label_until).getTime();
                    return (
                        l > n ||
                            o < n ||
                            Object.values(s.YI)
                                .filter((e) => !r.omit_badge_from_surfaces.includes(e))
                                .forEach((t) => {
                                    let n = e[t];
                                    (null == n || new Date(n.fromDate).getTime() < l) && (e[t] = a);
                                }),
                        e
                    );
                }, {});
            C.dateRangesForSurfaces = r;
        })({ activities: n, now: r }),
            G.set(i, { isFetching: !1, lastFetchTimestampMs: r }));
    },
    EMBEDDED_ACTIVITY_FETCH_SHELF_FAIL: function (e) {
        let { guildId: t } = e,
            n = Y(t),
            i = G.get(n);
        G.set(n, { isFetching: !1, lastFetchTimestampMs: i?.lastFetchTimestampMs });
    },
    EMBEDDED_ACTIVITY_SET_ORIENTATION_LOCK_STATE: function (e) {
        let { applicationId: t, lockState: n, pictureInPictureLockState: i, gridLockState: r } = e;
        (null == n ? x.delete(t) : x.set(t, n),
            null === i ? k.delete(t) : void 0 !== i && k.set(t, i),
            null === r ? F.delete(t) : void 0 !== r && F.set(t, r));
    },
    EMBEDDED_ACTIVITY_SET_PANEL_MODE: function (e) {
        let { activityPanelMode: t } = e;
        H = t;
    },
    EMBEDDED_ACTIVITY_SET_FOCUSED_LAYOUT: function (e) {
        let { focusedActivityLayout: t } = e;
        j = t;
    },
    CHANNEL_SELECT: function (e) {
        let { channelId: t } = e;
        if (null == i) return;
        let n = (0, p.H)(i);
        null != n && n !== t && H === S.Gd.PANEL && (H = S.Gd.PIP);
    },
    POPOUT_WINDOW_CLOSE: function (e) {
        let { key: t } = e;
        t === N.MLl.ACTIVITY_POPOUT && (H = S.Gd.PIP);
    },
});
n.d(t, {}, { Am: O, Ay: Z });
