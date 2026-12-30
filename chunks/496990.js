(n.d(t, { A: () => L }), n(938796));
var i = n(665260),
    r = n(855986),
    l = n(73153),
    s = n(46653),
    a = n(734057),
    o = n(71393),
    u = n(309010),
    c = n(543465),
    d = n(927813),
    h = n(661191),
    f = n(832712),
    g = n(477427),
    p = n(393432),
    m = n(790782),
    A = n(355097),
    C = n(652215);
let E = [
        { timeSinceJoin: +d.A.Millis.HOUR, sends: 1, viewTime: +d.A.Millis.MINUTE },
        { timeSinceJoin: +d.A.Millis.DAY, sends: 2, viewTime: 2 * d.A.Millis.MINUTE },
        { timeSinceJoin: +d.A.Millis.WEEK, sends: 5, viewTime: 5 * d.A.Millis.MINUTE },
        { timeSinceJoin: +d.A.Millis.DAYS_30, sends: 10, viewTime: 30 * d.A.Millis.MINUTE },
    ],
    _ = 5 * E[E.length - 1].viewTime,
    S = d.A.Millis.WEEK,
    N = { channels: {} },
    y = new Set(),
    R = null,
    I = 0,
    v = 0;
function T() {
    if (null == R || !D(R)) return !1;
    let e = M(R);
    if (e.lastActionTime > Date.now() - d.A.Millis.DAY && e.viewDuration > _) return !1;
    let t = Date.now();
    return ((e.lastActionTime = t), (e.viewDuration += t - I), (I = t), !0);
}
function P() {
    return (
        0 !== v && (clearInterval(v), (v = 0)),
        c.Ay.useNewNotifications &&
            (v = setInterval(() => {
                T() && b.emitChange();
            }, 15 * d.A.Millis.SECOND)),
        !1
    );
}
function M(e) {
    return (e in N.channels || (N.channels[e] = { lastActionTime: 0, viewDuration: 0, numSends: 0 }), N.channels[e]);
}
function D(e) {
    if (!c.Ay.useNewNotifications || y.has(e)) return !1;
    let t = a.A.getBasicChannel(e);
    if (
        null == t ||
        null == t.guild_id ||
        c.Ay.isGuildOrCategoryOrChannelMuted(t.guild_id, t.id) ||
        w(t.guild_id, t.id) ||
        w(t.guild_id, t.parent_id)
    )
        return !1;
    let n = c.Ay.resolveUnreadSetting(t);
    return c.Ay.getChannelUnreadSetting(t.guild_id, t.id) === m.e.UNSET && n !== m.e.ALL_MESSAGES;
}
function w(e, t) {
    if (null == t) return !1;
    let n = c.Ay.getChannelOverrides(e)[t];
    return (
        null != n &&
        !!(
            (null != n.message_notifications && n.message_notifications !== C.orn.NULL) ||
            (null != n.flags && (0, i.br)(n.flags, A.vv.UNREADS_ALL_MESSAGES | A.vv.UNREADS_ONLY_MENTIONS))
        )
    );
}
class x extends r.Ay.PersistedStore {
    static displayName = "UnreadSettingNoticeStore2";
    static persistKey = "UnreadSettingNoticeStore2";
    initialize(e) {
        (null != e && (N.channels = e.channels),
            this.syncWith([c.Ay], P),
            this.waitFor(s.default, a.A, o.A, u.Ay, c.Ay));
    }
    getState() {
        return N;
    }
    getLastActionTime(e) {
        return N.channels[e]?.lastActionTime ?? 0;
    }
    maybeAutoUpgradeChannel(e) {
        var t, n, i;
        let r;
        if (!D(e)) return !1;
        let l = a.A.getBasicChannel(e);
        return (
            null != l &&
            null != l.guild_id &&
            !!(function (e) {
                let t = o.A.getGuild(e.guild_id),
                    n = t?.joinedAt ?? new Date(),
                    i = Math.min(h.default.age(e.id), Date.now() - n.getTime()),
                    r = N.channels[e.id];
                if (null == r || r.lastActionTime < Date.now() - S) return !1;
                for (let e of E)
                    if (i < e.timeSinceJoin && (r.numSends >= e.sends || r.viewDuration >= e.viewTime)) return !0;
                return !1;
            })(l) &&
            (delete N.channels[e],
            y.add(e),
            (t = l.guild_id),
            (n = l.id),
            (i = m.e.ALL_MESSAGES),
            (r = c.Ay.getChannelIdFlags(t, n)),
            f.A.updateChannelOverrideSettings({
                guildId: t,
                channelId: n,
                settings: {
                    flags: (0, p.mD)(
                        r,
                        i === m.e.ALL_MESSAGES ? A.vv.UNREADS_ALL_MESSAGES : A.vv.UNREADS_ONLY_MENTIONS,
                    ),
                },
                label: g.G_.unreads(i),
            }),
            !0)
        );
    }
}
let b = new x(l.h, {
        CHANNEL_SELECT: function () {
            let e = T();
            return ((R = u.Ay.getChannelId()), (I = Date.now()), e);
        },
        CONNECTION_OPEN: function () {
            ((R = u.Ay.getChannelId()), (I = Date.now()), P());
            let e = Date.now() - S;
            h.default.forEach(N.channels, (t, n) => {
                let { lastActionTime: i } = t;
                i < e && delete N.channels[n];
            });
        },
        MESSAGE_CREATE: function (e) {
            if (e.optimistic || e.isPushNotification || e.message.author?.id !== s.default.getId() || !D(e.channelId))
                return !1;
            let t = M(e.channelId);
            ((t.lastActionTime = Date.now()), t.numSends++);
        },
    }),
    L = b;
