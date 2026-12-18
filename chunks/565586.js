let i;
n.d(t, { A: () => J });
var r = n(506774),
    a = n(73153),
    s = n(157559),
    l = n(138399),
    o = n(56562),
    d = n(439372),
    c = n(755364);
n(628983);
var u = n(343328),
    _ = n(626584),
    E = n(448388),
    f = n(334465),
    A = n(976860),
    h = n(940382),
    I = n(95701),
    p = n(799704),
    m = n(734057),
    g = n(71393),
    T = n(217366),
    S = n(309010),
    N = n(967198),
    C = n(927813),
    O = n(679164);
let R = (0, n(945810).mj)({
    name: "2026-10-restore-first-unread-recovery",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
});
var y = n(326337),
    L = n(652215),
    b = n(746080),
    D = n(146587);
let v = 10 * C.A.Millis.SECOND,
    P = new _.A("MessageManager");
function M(e) {
    let {
        guildId: t,
        channelId: n,
        messageId: a,
        forceFetch: s,
        isPreload: d,
        skipFirstUnreadRecovery: _,
        jumpType: f,
        skipLocalFetch: A,
        avoidInitialScroll: h,
        fetchKey: I,
        useNativeMessagePrefetch: p,
    } = e;
    if (null == n || (0, b.jq)(n)) return;
    let S,
        N = m.A.getChannel(n);
    if (N?.type === L.rbe.GUILD_STORE || (N?.type != null && L.kvI.GUILD_THREADS_ONLY.has(N.type))) return;
    let C = c.A.getOrCreate(n);
    (C.some(O.$r) &&
        (P.log("Found expired attachment link, clearing messages"), c.A.clear(n), (C = c.A.getOrCreate(n))),
        null != C.jumpTargetId &&
            null == a &&
            ((C = C.mutate({ jumpTargetId: null, jumped: !1, jumpType: o.vx.ANIMATED })), c.A.commit(C)),
        null != C.focusTargetId && null == a && ((C = C.mutate({ focusTargetId: null })), c.A.commit(C)));
    let D = !(
            null == a &&
            !d &&
            !_ &&
            C.ready &&
            !C.hasMoreAfter &&
            !C.cached &&
            !C.loadingMore &&
            T.Ay.hasTrackedUnread(n)
        )
            ? null
            : T.Ay.getOldestUnreadMessageId(n),
        v = null != D && !C.has(D, !1) && R.getConfig({ location: "MessageManager.restoreFirstUnread" }).enabled,
        M = s;
    if (
        (!d || E.A.isConnected() || C.loadingMore
            ? C.loadingMore || (C.ready && !C.cached)
                ? null != a && (M = !0)
                : (null == t || null != g.A.getGuild(t)) && (M = !0)
            : (M = !0),
        (0, u.A)(n) && T.Ay.hasUnread(n) && (M = !0),
        M || v)
    )
        if ((c.A.commit(C.mutate({ loadingMore: !0, isRecoveringFirstUnread: v })), null != a))
            l.A.jumpToMessage({
                channelId: n,
                messageId: a,
                flash: !0,
                isPreload: d,
                skipLocalFetch: A,
                jumpType: f,
                avoidInitialScroll: h,
                nitroPrefetchKey: S,
            });
        else if (
            N?.isThread() &&
            (function (e) {
                if (T.Ay.hasOpenedThread(e) || (null == i && (i = r.w.get(w, {}) ?? {}), e in i)) return !1;
                i[e] = Date.now();
                let t = Date.now() - U;
                for (let e in i) i[e] < t && delete i[e];
                return (r.w.set(w, i), !0);
            })(n)
        )
            return (
                P.log(`Jumping to start of thread ${N.id}`),
                l.A.fetchMessages({
                    channelId: n,
                    limit: (0, y.h)("MessageManager.threadStart"),
                    jump: { messageId: n, flash: !1 },
                    isPreload: d,
                    skipLocalFetch: A,
                    avoidInitialScroll: h,
                    fetchKey: I,
                })
            );
        else if (N?.isThread() && T.Ay.hasTrackedUnread(N.id) && !C.ready) {
            let e = T.Ay.getTrackedAckMessageId(N.id);
            return (
                P.log(`Jumping to most recent message in thread ${N.id} - ${e}`),
                l.A.fetchMessages({
                    channelId: n,
                    limit: (0, y.h)("MessageManager.threadUnread"),
                    jump: { messageId: e, flash: !1, offset: 1 },
                    isPreload: d,
                    skipLocalFetch: A,
                    avoidInitialScroll: h,
                    fetchKey: I,
                })
            );
        } else {
            let e = null != S ? 30 : (0, y.h)("MessageManager.initialFetch");
            return l.A.fetchMessages({
                channelId: n,
                limit: e,
                isPreload: d,
                skipLocalFetch: A || v,
                jump: v ? { messageId: D, flash: !1 } : { jumpType: o.vx.ANIMATED },
                avoidInitialScroll: h,
                fetchKey: I,
                nitroPrefetchKey: S,
            });
        }
}
let U = 90 * C.A.Millis.DAY,
    w = "viewedThreadIds";
function G(e) {
    let t = (0, f.B)((0, A.JK)().location.pathname, {
        path: L.BVt.CHANNEL(":guild", ":channel", ":message"),
        exact: !0,
    });
    return { channelId: e, messageId: t?.params?.message };
}
function x() {
    let e = S.Ay.getChannelId();
    if (null == e) return;
    let t = m.A.getChannel(e);
    if (null == t) return;
    let n = G(t.id);
    (M({ guildId: t.getGuildId(), channelId: t.id, messageId: n.messageId, avoidInitialScroll: null != n.messageId }),
        H(t.getGuildId(), t.id));
}
function k() {
    let e = S.Ay.getChannelId();
    if (null == e) return;
    let t = m.A.getChannel(e);
    if (null == t) return;
    if (!(0, I.pQ)(t.type)) return void H(t.getGuildId(), t.id);
    let n = c.A.getOrCreate(e);
    (n.loadingMore ||
        (n.ready && n.hasFetched) ||
        M({ guildId: t.getGuildId(), channelId: t.id, messageId: G(t.id).messageId }),
        H(t.getGuildId(), t.id));
}
function F(e) {
    let { guildId: t, channelId: n, messageId: i, jumpType: r, skipMessageFetch: a } = e;
    if (a) return !1;
    (M({ guildId: t, channelId: n, messageId: i, jumpType: r }), H(t, n));
}
function B(e) {
    let { guildId: t, channelId: n } = e;
    M({ guildId: t, channelId: n });
}
function V(e) {
    let { guildId: t, channelId: n, messageId: i, jumpType: r } = e;
    M({ guildId: t, channelId: n, messageId: i, jumpType: r });
}
function H(e, t, n) {
    let i = p.Ay.getCurrentSidebarChannelId(t);
    null == i ||
        M({ guildId: e, channelId: i, messageId: p.Ay.getCurrentSidebarMessageId(t), skipFirstUnreadRecovery: n });
}
function j() {
    let e = S.Ay.getChannelId(),
        t = N.A.getGuildId();
    if (null == t || null == e) return;
    let n = p.Ay.getSidebarState(e);
    (n?.type !== h.PE.VIEW_CHANNEL || n.channelId !== e) && H(t, e);
}
function W(e) {
    let { guildId: t, channelId: n, context: i } = e;
    i === L.QCW && (M({ guildId: t, channelId: n, skipFirstUnreadRecovery: !0 }), H(t, n, !0));
}
function Y(e) {
    let { channel: t, messageId: n } = e,
        i = t.guild_id;
    null != i && S.Ay.getChannelId(i) === t.id && M({ guildId: i, channelId: t.id, messageId: n });
}
function K(e) {
    let { response: t } = e;
    if (null == t || null == t.body) return null;
    if (t.body.code === L.t02.CHANNEL_FOLLOWING_EDIT_RATE_LIMITED) {
        let e = t.body.retry_after;
        null != e &&
            s.A.show({
                title: D.intl.string(D.t.Whhv4w),
                body: D.intl.formatToPlainString(D.t.qoxdQB, { retryAfterMinutes: Math.ceil(e / 60) }),
            });
    }
}
let $ = {};
function z(e) {
    let { channelId: t, jump: n, isStale: i, isPreview: r = !1 } = e;
    if (r) return;
    let a = $[t] ?? 0;
    if (Date.now() - a < v) return;
    $[t] = Date.now();
    let s = S.Ay.getChannelId(),
        o = p.Ay.getCurrentSidebarChannelId(s),
        d = t === s || t === o;
    i &&
        E.A.isConnected() &&
        d &&
        l.A.fetchMessages({ channelId: t, limit: (0, y.h)("MessageManager.staleFetch"), jump: n });
}
function X(e) {
    let { channelId: t, messageId: n, reason: i, noSendFailed: r, shouldSendNotification: s } = e;
    null == n ||
        (!0 !== r &&
            a.h.dispatch({
                type: "MESSAGE_SEND_FAILED",
                channelId: t,
                messageId: n,
                reason: i ?? null,
                shouldNotify: !1,
            }));
}
function q() {
    let e = S.Ay.getChannelId();
    if (null == e) return !1;
    l.A.fetchNewLocalMessages(e, 30);
}
class Q extends d.A {
    fetchMessages = M;
    loadSelectedChannelIfNecessary = k;
    stores = new Map().set(p.Ay, j);
    actions = {
        APP_STATE_UPDATE_WILL_BECOME_ACTIVE: q,
        OVERLAY_INITIALIZE: x,
        CHANNEL_SELECT: F,
        VOICE_CHANNEL_SELECT: B,
        THREAD_CREATE: Y,
        THREAD_LIST_SYNC: () => k(),
        CHANNEL_CREATE: Y,
        CHANNEL_PRELOAD: W,
        GUILD_CREATE: () => k(),
        MESSAGE_END_EDIT: K,
        LOAD_MESSAGES_SUCCESS: z,
        UPLOAD_FAIL: X,
        CHANNEL_DELETE: () => k(),
        THREAD_DELETE: () => k(),
        CHANNEL_RTC_JUMP_TO_VOICE_CHANNEL_MESSAGE: V,
    };
    _initialize() {
        a.h.subscribe("CONNECTION_OPEN", x);
    }
    _terminate() {
        a.h.unsubscribe("CONNECTION_OPEN", x);
    }
}
let J = new Q();
