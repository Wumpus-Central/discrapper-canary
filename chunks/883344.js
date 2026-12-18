n(321073);
var i = n(681154),
    r = n(855986),
    a = n(73153),
    s = n(99753),
    l = n(20805),
    o = n(583846),
    d = n(343446),
    u = n(598476),
    c = n(698441),
    _ = n(432005),
    E = n(841643),
    f = n(562815),
    A = n(46653),
    h = n(734057),
    I = n(504047),
    p = n(71393),
    m = n(596344),
    g = n(576705),
    T = n(217366),
    S = n(994500),
    N = n(543465),
    C = n(287809),
    O = n(927813),
    R = n(449054),
    y = n(983253),
    L = n(435713),
    b = n(116127),
    D = n(596720),
    v = n(449e3),
    P = n(859524),
    M = n(522606),
    U = n(3030),
    w = n(733811),
    G = n(689554),
    x = n(652215),
    k = n(424994);
let F = +O.A.Millis.DAY,
    B = "icymi_store",
    V = 3 * O.A.Millis.DAY,
    H = [],
    j = null,
    W = 0,
    Y = [],
    K = [],
    $ = {},
    z = {},
    X = {},
    q = {},
    Q = {},
    J = {},
    Z = 0,
    ee = !1,
    et = !1,
    en = !1,
    ei = null,
    er = null,
    ea = 0,
    es = [],
    el = [],
    eo = 0,
    ed = [],
    eu = 0,
    ec = !0,
    e_ = !1,
    eE = new Set(),
    ef = !1,
    eA = !1,
    eh = 0,
    eI = 0,
    ep = y.lo,
    em = null,
    eg = null,
    eT = new Set();
function eS() {
    ((ep = y.lo), (em = null), (eg = null));
}
function eN() {
    (eT.clear(), y.C2.resetSession(), eS());
}
function eC(e) {
    return (
        null != e.userId &&
        A.default.isAuthenticated() &&
        A.default.getId() === e.userId &&
        C.default.getCurrentUser()?.id === e.userId &&
        (A.default.getAuthSessionIdHash() ?? null) === e.authSessionIdHash
    );
}
function eO() {
    let e = y.C2.observeGate((0, E.SL)(B));
    return null == em || eC(em) ? !(!e && (null == em || y.C2.matches(em))) && (eS(), !0) : (eN(), !0);
}
function eR(e) {
    return eC(e) && y.C2.canApply(e, (0, E.SL)(B));
}
function ey(e, t) {
    if (Date.now() - W > 6 * O.A.Millis.HOUR) {
        let n = new Set(e.map((e) => e.id));
        return t.slice(0, 20).filter((e) => n.has(e.id)).length >= 3;
    }
    return !1;
}
function eL(e) {
    if (!b.A.filterStaffContent()) return !0;
    if ((0, P.xj)(e)) {
        if (e.data.guild_id === D.VL) return !0;
        let t = p.A.getGuild(e.data.guild_id);
        if (null == t || t.features.has(x.GuildFeatures.INTERNAL_EMPLOYEE_ONLY)) return !1;
    }
    return !0;
}
function eb(e, t, n, i) {
    let r = e.filter((e) => e.type !== n);
    return (
        t.forEach((e, t) => {
            (t + 1) * i < r.length ? r.splice((t + 1) * i, 0, e) : r.push(e);
        }),
        r
    );
}
function eD() {
    if (
        ((es = es.filter((e) => e.type !== D.Mm.RECOMMENDED_GUILDS)),
        (el = el.filter((e) => e.type !== D.Mm.RECOMMENDED_GUILDS)),
        0 === ed.length)
    )
        return;
    let e = "recommendedGuilds",
        t = p.A.getGuildsArray().filter((e) => e.features.has(x.GuildFeatures.COMMUNITY)).length >= 5,
        n = v.A.getReadTimestamp(e);
    if (t && null != n && Date.now() - eu > F && Date.now() - n < V) return;
    let i = { id: e, type: D.Mm.RECOMMENDED_GUILDS, score: 50 };
    if (((X[i.id] = i), (z[i.id] = i), 0 === es.length)) el = [i, ...el];
    else if ((!t && es.length < 5) || (t && es.length < 10)) es = [...es, i];
    else if (t) {
        let e = Math.round(2 * Math.random()) + 3 - 1;
        es.splice(e, 0, i);
    } else es.splice(5, 0, i);
}
function ev() {
    let e = new Set();
    if (
        (Y.forEach((t) => {
            e.add(t.id);
        }),
        null != er)
    )
        if (e.has(er.id)) {
            let e = er.id,
                t = er.type,
                n = Y.findIndex((n) => n.id === e && n.type === t);
            -1 !== n && ((er = Y[n]), (Y = Y.filter((t) => t.id !== e)), (Y = [er, ...Y]));
        } else ((Y = [er, ...Y]), e.add(er.id));
    Y.forEach((e) => {
        ((z[e.id] = e),
            e.type === D.Mm.CUSTOM_STATUS &&
                (S.A.isBlockedOrIgnored(e.data.user_id) ? (q[e.id] = !0) : (X[e.id] = (0, P.YM)(e))));
    });
}
function eP(e) {
    let t, n, r, a, d;
    if ((Y.length > 0 && ((H = Y), (Y = []), (K = [])), Z++, null != e)) ((es = e.newUnread), (el = e.newRead));
    else {
        let [e, t] = eM(H);
        ((es = e), (el = t));
    }
    ((function () {
        let e = p.A.getGuildIds(),
            t = [];
        for (let n of e) {
            if (null != Q[n] && Q[n] < 0) continue;
            let e = c.Ay.getGuildScheduledEventsForGuild(n),
                i = 0;
            for (let n of e)
                if (!(0, c.AZ)(n)) {
                    if (null != n.channel_id) {
                        let e = h.A.getChannel(n.channel_id);
                        if (!g.A.can(x.xBc.VIEW_CHANNEL, e)) continue;
                    }
                    if (
                        ((0, c.W$)(n, 2 * O.A.Seconds.DAY) || (0, c.Fd)(n)) &&
                        (null == X[n.id] && (X[n.id] = { id: n.id, type: D.Mm.GUILD_EVENT, score: 10, event_id: n.id }),
                        t.push({
                            id: n.id,
                            type: D.Mm.GUILD_EVENT,
                            score: 10,
                            data: { guild_id: n.guild_id, event_id: n.id, channel_id: n.channel_id ?? void 0 },
                        }),
                        ++i >= 1)
                    )
                        break;
                }
        }
        t.sort((e, t) => {
            let n = I.A.getGuildAffinity(e.data.guild_id),
                i = I.A.getGuildAffinity(t.data.guild_id);
            return (null != i ? i.score : 0) - (null != n ? n.score : 0);
        });
        let n = [],
            i = [];
        (t.forEach((e) => {
            ((z[e.id] = e), null != v.A.getReadTimestamp(e.id) ? i.push(e) : n.push(e));
        }),
            (es = eb(es, n, D.Mm.GUILD_EVENT, 7)),
            (el = eb(el, i, D.Mm.GUILD_EVENT, 7)));
    })(),
        (t = new Set()),
        (n = {}),
        (r = []),
        (a = []),
        (d = s.A.getFeed(k.X1.GLOBAL_FEED)?.entries ?? []).sort((e, t) => e.rank - t.rank).slice(0, 5),
        d.forEach((e) => {
            if (
                t.has(e.content.id) ||
                (e.content.content_type !== i.ContentInventoryEntryType.PLAYED_GAME &&
                    e.content.content_type !== i.ContentInventoryEntryType.CUSTOM_STATUS &&
                    e.content.content_type !== i.ContentInventoryEntryType.TOP_GAME) ||
                (0, o.I5)(e.content)
            )
                return;
            if ((0, l.zD)(e.content)) {
                if (
                    (null == n[e.content.author_id] && (n[e.content.author_id] = new Set()),
                    n[e.content.author_id].has(e.content.extra.application_id))
                )
                    return;
                n[e.content.author_id].add(e.content.extra.application_id);
            }
            null == X[e.content.id] &&
                (X[e.content.id] = { id: e.content.id, type: D.Mm.ACTIVITY, score: 15, activity: e.content });
            let s = {
                id: e.content.id,
                type: D.Mm.ACTIVITY,
                score: 15,
                data: { user_id: e.content.author_id, content_id: e.content.id },
            };
            (t.add(e.content.id), (z[s.id] = s), null != v.A.getReadTimestamp(s.id) ? a.push(s) : r.push(s));
        }),
        (es = eb(es, r, D.Mm.ACTIVITY, 5)),
        (el = eb(el, a, D.Mm.ACTIVITY, 5)),
        eD(),
        null != $.load_id &&
            j !== $.load_id &&
            ((0, G.h)({
                newTrackingProps: $,
                hasNewContent: et,
                unreadFeedItems: es,
                readFeedItems: el,
                homeSessionId: "gravity",
            }),
            (j = $.load_id ?? null),
            ($ = {})),
        (eo = 0),
        es.length + el.length === 0 && (eA = !0),
        (0, P.kx)([...es, ...el], 0, 15, X),
        (e_ = !1));
}
function eM(e) {
    let t = [],
        n = [],
        i = [];
    return (
        e.forEach((e) => {
            let r = null != v.A.getReadTimestamp(e.id);
            (e.type === D.Mm.MESSAGE &&
                e.data.message_context?.external_content_application_id == null &&
                (r = r || !(0, U.$)(e.data.channel_id, e.data.message_id)),
                r ? t.push(e) : e.type === D.Mm.MESSAGE && e.data.has_mention ? i.push(e) : n.push(e));
        }),
        [[...i, ...n], t.sort((e, t) => (0, P.tI)(e.id, t.id))]
    );
}
function eU(e, t) {
    let n = [],
        i = new Set(H.map((e) => e.id));
    for (let r of e)
        !(r.type === D.Mm.RECOMMENDED_GUILDS || i.has(r.id)) &&
            null == v.A.getReadTimestamp(r.id) &&
            (r.type !== D.Mm.MESSAGE || ((0, U.$)(r.data.channel_id, r.data.message_id) && r.data.channel_id !== t)) &&
            n.push(r);
    return n;
}
function ew(e, t) {
    return e.filter((e) => !(0, P.xj)(e) || e.data.channel_id !== t);
}
function eG(e, t) {
    (0, P.Wu)(t) === P.n$.MUTED && ((H = ew(H, e)), (es = ew(es, e)), (el = ew(el, e)), (Y = ew(Y, e)), (K = ew(K, e)));
}
function ex(e, t) {
    return e.filter((e) => !(0, P.xj)(e) || e.data.guild_id !== t);
}
function ek(e, t) {
    (0, P.Wu)(t) === P.n$.MUTED && ((H = ex(H, e)), (es = ex(es, e)), (el = ex(el, e)), (Y = ex(Y, e)), (K = ex(K, e)));
}
function eF(e) {
    let { type: t, messageId: n, userId: i, emoji: r, reactionType: a } = e,
        s = X[n];
    if (null == s || s.type !== D.Mm.MESSAGE) return !1;
    let l = A.default.getId() === i;
    "MESSAGE_REACTION_ADD" === t
        ? (s.message = s.message.addReaction(r, l, { colors: e.colors, reactionType: a }))
        : (s.message = s.message.removeReaction(r, l, a));
}
function eB(e) {
    let { channelId: t } = e,
        n = [],
        i = [];
    es.forEach((e, r) => {
        (r > eo || !en) && e.type === D.Mm.MESSAGE && e.data.channel_id === t ? n.push(e) : i.push(e);
    });
    let r = et,
        [a, s] = eM(Y);
    if (((K = eU(a, t)), (et = en ? r && K.length >= 3 : r && ey(i, Y)), 0 === n.length && r === et)) return !1;
    0 !== n.length && ((es = i), (el = [...el, ...n]));
}
class eV extends r.Ay.PersistedStore {
    static displayName = "ICYMIStore";
    static persistKey = "ICYMIStore";
    initialize(e) {
        (this.waitFor(u.A, A.default, h.A, s.A, d.A, I.A, c.Ay, p.A, b.A, v.A, m.A, g.A, T.Ay, S.A, N.Ay, C.default),
            this.syncWith([u.A, A.default, C.default], eO),
            null != e &&
                ((H = e.dehydratedItems ?? []).forEach((e) => {
                    z[e.id] = e;
                }),
                (Q = e.customGuildScores ?? {}),
                (J = e.customChannelScoresByGuild ?? {}),
                (ea = e.numOpens ?? 0),
                (W = e.lastOpened ?? 0),
                (eu = e.lastJoinedRecommendedGuild ?? 0),
                (eI = e.lastTakenICYMISurvey ?? 0)));
    }
    getDiscoverSnapshot() {
        return null != em && eR(em) ? ep : y.lo;
    }
    getDiscoverAnnouncementSlot() {
        let e = eg;
        return null != e && null != em && eR(em) && (null != e.announcement) === (0, f.GG)(B) ? e : null;
    }
    claimDiscoverAnnouncementExposure(e) {
        let t = this.getDiscoverAnnouncementSlot();
        return !(t?.loadId !== e || Date.now() >= t.expiresAt || eT.has(e)) && (eT.add(e), !0);
    }
    getVersion() {
        return Z;
    }
    getDehydratedItems() {
        return H;
    }
    getNewDehydratedItems() {
        return Y;
    }
    getDehydratedItem(e) {
        return z[e] ?? null;
    }
    getHydratedItem(e) {
        return X[e] ?? null;
    }
    getMessage(e) {
        let t = X[e];
        return null == t || t.type !== D.Mm.MESSAGE ? null : t.message;
    }
    getHydratedItems() {
        return X;
    }
    getUnreadDisplayItems() {
        return es;
    }
    getNewUnreadDehydratedItems() {
        return K;
    }
    getReadDisplayItems() {
        return el;
    }
    getNextIndexToHydrate() {
        return eo;
    }
    getMissingItems() {
        return q;
    }
    customMuted(e, t) {
        return this.getCustomGuildScore(e) === P.n$.MUTED || this.getCustomChannelScore(e, t) === P.n$.MUTED;
    }
    getCustomChannelScore(e, t) {
        return null == J[e] || null == J[e][t] ? P.n$.UNKNOWN : (0, P.Wu)(J[e][t]);
    }
    getCustomGuildScore(e) {
        return Q[e] ?? 0;
    }
    getCustomGuildScores() {
        return Q;
    }
    hasNewContent() {
        return et;
    }
    getCurrentStatusAttachments(e) {
        return null == ei || ei[0] !== e ? [] : ei[1];
    }
    getLoadId() {
        return j;
    }
    hasOpenedEnoughTimes() {
        return 5 === ea;
    }
    hasOpened() {
        return en;
    }
    getDiscoverableGuilds() {
        return ed;
    }
    videosMuted() {
        return ec;
    }
    isRefreshing() {
        return e_;
    }
    isHydrating() {
        return eE.size > 0;
    }
    notificationItem() {
        return er;
    }
    getIsTabFocused() {
        return ef;
    }
    isFirstPageHydrated() {
        return eA;
    }
    lastScrollEvent() {
        return eh;
    }
    lastTakenICYMISurvey() {
        return eI;
    }
    getIndexInHydratedFeed(e) {
        return "recommended_guilds" === e || "recommendedGuilds" === e
            ? [...es, ...el].findIndex((e) => e.type === D.Mm.RECOMMENDED_GUILDS)
            : [...es, ...el].filter((e) => null != X[e.id]).findIndex((t) => t.id === e);
    }
    getState() {
        return {
            dehydratedItems: H,
            numOpens: ea,
            customGuildScores: Q,
            customChannelScoresByGuild: J,
            lastOpened: W,
            lastJoinedRecommendedGuild: eu,
            lastTakenICYMISurvey: eI,
        };
    }
}
let eH = new eV(a.h, {
    LOGOUT: function () {
        (eN(),
            (H = []),
            (Y = []),
            (K = []),
            (z = {}),
            ($ = {}),
            (X = {}),
            (q = {}),
            (j = null),
            (Q = {}),
            (J = {}),
            (Z = 0),
            (ee = !1),
            (et = !1),
            (en = !1),
            (es = []),
            (el = []),
            (eo = 0),
            (W = 0),
            (eu = 0),
            (ec = !0),
            (e_ = !1),
            (eE = new Set()),
            (er = null),
            (ef = !1),
            (eA = !1),
            (ei = null),
            (eh = 0));
    },
    LOGIN_SUCCESS: eN,
    LOGIN_RESET: function (e) {
        let { isMultiAccount: t } = e;
        if (t) return !1;
        eN();
    },
    AGE_GATE_LOGOUT_UNDERAGE_NEW_USER: eN,
    CLOSE_SUSPENDED_USER: eN,
    CONNECTION_CLOSED: function (e) {
        let { code: t } = e;
        if (4004 !== t) return !1;
        eN();
    },
    CONNECTION_OPEN: eO,
    AUTH_SESSION_CHANGE: eO,
    CURRENT_USER_UPDATE: eO,
    USER_UPDATE: eO,
    CONNECTION_OPEN_STATE_UPDATE: eO,
    APEX_EXPERIMENT_OVERRIDE_CREATE: eO,
    APEX_EXPERIMENT_OVERRIDE_DELETE: eO,
    APEX_EXPERIMENT_OVERRIDE_CLEAR: eO,
    APEX_EXPERIMENT_SESSION_OVERRIDE_CREATE: eO,
    APEX_EXPERIMENT_SESSION_OVERRIDE_DELETE: eO,
    APEX_EXPERIMENT_CLEAR_FOR_TESTS: eO,
    APEX_EXPERIMENTS_METADATA_FETCH_SUCCESS: eO,
    APEX_EXPERIMENTS_FETCH_START: eO,
    APEX_EXPERIMENTS_FETCH_SUCCESS: eO,
    APEX_EXPERIMENTS_FETCH_FAILURE: eO,
    DISCOVER_PICKER_COMMIT: function (e) {
        let { identity: t, clearSnapshot: n } = e,
            i = (0, E.SL)(B);
        if ((y.C2.observeGate(i), !y.C2.matches(t) || !eC(t))) return !1;
        (n && eS(), (ep = (0, y.Sw)(ep, { type: "commit", enabled: i })), (em = t));
    },
    DISCOVER_REQUEST_STARTED: function (e) {
        let { identity: t } = e;
        if (!eR(t)) return !1;
        ((null != em && y.C2.matches(em)) || eS(), (ep = (0, y.Sw)(ep, { type: "start" })), (em = t));
    },
    DISCOVER_REQUEST_FAILED: function (e) {
        let { identity: t, retryAfterAt: n } = e;
        if (!eR(t)) return !1;
        ((ep = (0, y.Sw)(ep, { type: "error", retryAfterAt: n })), (em = t));
    },
    LOAD_ICYMI_FROM_NOTIFICATION: function (e) {
        let { messageItem: t, customStatusItem: n } = e;
        if (null != n) return ((er = n), null != j && ((Y = Y.length > 0 ? Y : [...H]), ev(), eP()), !0);
        if (null != t) {
            let e = {
                id: t.message.id,
                type: D.Mm.MESSAGE,
                score: 50,
                data: {
                    channel_id: t.channel_id,
                    message_id: t.message.id,
                    guild_id: t.guild_id,
                    channel_type: x.rbe.GUILD_TEXT,
                },
            };
            if (
                ((z[t.message.id] = e),
                (X[t.message.id] = { ...e, message: (0, _.rh)(t.message) }),
                null == j && null == $)
            ) {
                let [t, n] = eM((H = [e, ...H]));
                ((es = t), (el = n));
            } else ((Y = [e, ...Y]), eP());
            return !0;
        }
        return !1;
    },
    LOAD_ICYMI_DEHYDRATED: function (e) {
        let t,
            n,
            i,
            {
                items: r,
                loadId: a,
                startTime: s,
                isInitialLoad: l,
                isReloading: o,
                discoverRequest: d,
                announcement: u = null,
                announcement_eligible: c = !1,
            } = e;
        if (null != d && !eR(d)) return !1;
        let _ =
            ((t = new Set(D.H8)),
            (n = new Map()),
            (i = (0, E.SL)(B) ? (0, w.I)(r, (e, t) => n.set(e, t)) : []),
            {
                items: r
                    .filter((e) => t.has(e.type))
                    .filter((e) => {
                        if (e.type !== D.Mm.DISCOVER_ITEM) return !0;
                        let t = n.get(e);
                        return null != t && ((X[e.id] = t), !0);
                    })
                    .filter(eL)
                    .map((e) => {
                        if (e.type === D.Mm.MESSAGE && null != e.data.message_context) {
                            let t = {};
                            (null != e.data.message_context.reply_message_id &&
                                0 !== parseInt(e.data.message_context.reply_message_id) &&
                                (t.reply_message_id = e.data.message_context.reply_message_id),
                                null != e.data.message_context.before_message_id &&
                                    0 !== parseInt(e.data.message_context.before_message_id) &&
                                    (t.before_message_id = e.data.message_context.before_message_id),
                                null != e.data.message_context.after_message_id &&
                                    0 !== parseInt(e.data.message_context.after_message_id) &&
                                    (t.after_message_id = e.data.message_context.after_message_id),
                                null != e.data.message_context.external_content_application_id &&
                                    0 !== parseInt(e.data.message_context.external_content_application_id) &&
                                    (t.external_content_application_id =
                                        e.data.message_context.external_content_application_id),
                                null != e.data.message_context.reference_message_id &&
                                    0 !== parseInt(e.data.message_context.reference_message_id) &&
                                    (t.reference_message_id = e.data.message_context.reference_message_id),
                                (e.data.message_context = t));
                        }
                        return e;
                    }),
                discoverItems: i,
            });
        if (
            null != d &&
            0 === _.discoverItems.length &&
            ep.items.length > 0 &&
            null != ep.loadedAt &&
            Date.now() - ep.loadedAt < y.$I
        ) {
            ((ep = { ...ep, status: "success", retryAfterAt: null }), (em = d));
            return;
        }
        ((Y = _.items),
            null != d &&
                ((eg = null),
                _.discoverItems.length > 0 &&
                    c &&
                    (eg = { announcement: u, expiresAt: Date.now() + (u?.expiresInMs ?? f.sr), loadId: a }),
                (ep = (0, y.Sw)(ep, { type: "success", items: _.discoverItems, loadId: a })),
                (em = d)),
            ev(),
            ($ = {
                load_id: null != d && "none" === a && 0 === r.length ? null : a,
                load_time_millis: Date.now() - s,
                feed_item_ids: Y.flatMap((e) => {
                    let t = (0, L.v)(e);
                    return null == t ? [] : [t];
                }),
            }));
        let [A, h] = eM(Y);
        if (((K = eU(A)), !en || 0 === Z || l))
            ((Z = 0), !ef && ey(A, Y) ? ((et = !0), (ee = !0)) : (et = !1), eP({ newUnread: A, newRead: h }));
        else {
            Z > 0 && (er = null);
            let e = K.length > 3;
            (o || (et = e), e && ((0, P.kx)([...A, ...h], 0, 15, X), A.length + h.length === 0 && (eA = !0)));
        }
        (0, G.h)({
            newTrackingProps: $,
            hasNewContent: et,
            unreadFeedItems: A,
            readFeedItems: h,
            homeSessionId: ef ? "foreground_load" : "background_load",
        });
    },
    LOAD_ICYMI_HYDRATED: function (e) {
        let {
            messageItems: t,
            activityItems: n,
            requestMessageItems: i,
            requestActivityItems: r,
            startingIndex: a,
            endingIndex: s,
        } = e;
        ((eA = !0), (X = { ...X }));
        let l = t.reduce((e, t) => ((e[t.message.id] = t), e), {}),
            o = n.reduce((e, t) => ((e[t.id] = t), e), {});
        (i.forEach((e) => {
            let t = l[e.message_id];
            if (null == t) {
                q[e.message_id] = !0;
                return;
            }
            let n = z[e.message_id];
            null == n &&
                (n = {
                    id: e.message_id,
                    type: D.Mm.MESSAGE,
                    score: -1,
                    data: {
                        guild_id: t.guild_id,
                        channel_id: t.channel_id,
                        message_id: t.message.id,
                        channel_type: x.rbe.GUILD_TEXT,
                        has_mention: !1,
                    },
                });
            let i = m.A.getMessage(t.channel_id, t.message.id);
            if (null != i) {
                let e = (0, P.Rh)(t, n);
                X[t.message.id] = { ...e, message: i };
            } else X[t.message.id] = (0, P.Rh)(t, n);
        }),
            r.forEach((e) => {
                let t = o[e.content_id];
                if (null == t) {
                    q[e.content_id] = !0;
                    return;
                }
                let n = z[e.content_id];
                if (null == n) {
                    q[e.content_id] = !0;
                    return;
                }
                X[t.id] = { ...n, activity: t };
            }),
            a === eo && (eo = s),
            eE.delete((0, M.V)(a, s)));
    },
    LOAD_ICYMI_CUSTOM_SCORES: function (e) {
        let { scores: t } = e;
        for (let e of t)
            for (let t of ((Q[e.guild_id] = e.guild_score),
            ek(e.guild_id, e.guild_score),
            Object.keys(e.custom_channel_scores)))
                (null == J[e.guild_id] && (J[e.guild_id] = {}),
                    (J[e.guild_id][t] = e.custom_channel_scores[t]),
                    eG(t, e.custom_channel_scores[t]));
        ((Q = { ...Q }), (J = { ...J }));
    },
    LOAD_ICYMI_RECOMMENDED_GUILDS: function (e) {
        let { guilds: t } = e;
        ((ed = t.map((e) => (0, R.jE)(e.guild))), eD());
    },
    ICYMI_CUSTOM_SCORES_UPDATED: function (e) {
        let { channelScores: t, guildId: n, guildScore: i } = e;
        (null != i && ((Q[n] = i), ek(n, i), (Q = { ...Q })),
            t?.forEach((e) => {
                let { channelId: t, score: i } = e;
                (null == J[n] && (J[n] = {}), (J[n][t] = i), eG(t, i), (J = { ...J }));
            }));
    },
    RELOAD_ICYMI: function () {
        if (0 === Y.length) return !1;
        (eP(), (et = !1));
    },
    ICYMI_TAB_OPENED: function () {
        ((en = !0), (W = Date.now()), ee && ((ee = !1), (et = !1)), ea < 5 && ea++);
    },
    ICYMI_FEEDBACK_GIVEN: function () {
        ea = 6;
    },
    MESSAGE_REACTION_ADD: eF,
    MESSAGE_REACTION_ADD_MANY: function (e) {
        let { messageId: t, reactions: n } = e,
            i = X[t];
        if (null == i || i.type !== D.Mm.MESSAGE) return !1;
        let r = A.default.getId();
        i.message = i.message.addReactionBatch(n, r);
    },
    MESSAGE_REACTION_REMOVE: eF,
    MESSAGE_REACTION_REMOVE_ALL: function (e) {
        let { messageId: t } = e,
            n = X[t];
        if (null == n || n.type !== D.Mm.MESSAGE) return !1;
        n.message = n.message.set("reactions", []);
    },
    MESSAGE_REACTION_REMOVE_EMOJI: function (e) {
        let { messageId: t, emoji: n } = e,
            i = X[t];
        if (null == i || i.type !== D.Mm.MESSAGE) return !1;
        i.message = i.message.removeReactionsForEmoji(n);
    },
    CHANNEL_ACK: eB,
    MESSAGE_ACK: eB,
    ICYMI_JOINED_RECOMMENDED_GUILD: function () {
        eu = Date.now();
    },
    ICYMI_SET_VIDEOS_MUTED: function (e) {
        let { muted: t } = e;
        ec = t;
    },
    ICYMI_SET_REFRESHING: function (e) {
        let { refreshing: t } = e;
        e_ = t;
    },
    LOAD_ICYMI_HYDRATED_ATTEMPT: function (e) {
        let { hydrationId: t } = e;
        eE.add(t);
    },
    LOAD_ICYMI_HYDRATED_FAILED: function (e) {
        let { hydrationId: t } = e;
        eE.delete(t);
    },
    ICYMI_SET_FOCUSED_TAB: function (e) {
        let { focused: t } = e;
        ef = t;
    },
    LOAD_ICYMI_CURRENT_STATUS_MEDIA: function (e) {
        let { attachments: t, createdAtMs: n } = e;
        if (null == t || 0 === t.length) {
            ei = null;
            return;
        }
        ei = [n, [...t]];
    },
    ICYMI_SCROLL_EVENT: function (e) {
        let { timestamp: t } = e;
        eh = t;
    },
    ICYMI_TAKE_SURVEY: function (e) {
        let { takenAt: t } = e;
        eI = t;
    },
});
n.d(t, {}, { A: eH });
