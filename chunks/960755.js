var i = n(435558),
    r = n.n(i),
    a = n(855986),
    s = n(73153),
    l = n(933958),
    o = n(969151),
    d = n(717125),
    c = n(698441),
    u = n(863005),
    _ = n(152007),
    E = n(617617),
    A = n(46653),
    f = n(924985),
    h = n(734057),
    I = n(945886),
    p = n(576705),
    m = n(217366),
    g = n(309010),
    T = n(543465),
    S = n(403362),
    N = n(661191),
    C = n(791513),
    O = n(355097);
let R = null,
    y = null,
    L = new C.Ay();
function b() {
    let e = g.Ay.getChannelId(),
        t = g.Ay.getVoiceChannelId();
    return ((R = e), (y = t), L.clear());
}
function D(e) {
    let {
        guild: { id: t },
    } = e;
    return L.clearGuildId(t);
}
function v(e) {
    let {
        channel: { guild_id: t },
    } = e;
    return L.clearGuildId(t);
}
function P(e) {
    let { guildId: t } = e;
    return L.clearGuildId(t);
}
function M(e) {
    let { channelId: t } = e;
    return L.nonPositionalChannelIdUpdate(t);
}
function U(e) {
    let { channel: t } = e;
    return L.nonPositionalChannelIdUpdate(t.id);
}
function w(e) {
    let { id: t } = e;
    return L.nonPositionalChannelIdUpdate(t);
}
function G() {
    let e = g.Ay.getChannelId(),
        t = g.Ay.getVoiceChannelId(),
        n = R !== e || y !== t;
    return (
        !!n &&
        (r()([R, y, e, t])
            .uniq()
            .forEach((e) => {
                null != e && L.nonPositionalChannelIdUpdate(e) && (n = !0);
            }),
        (R = e),
        (y = t),
        !0)
    );
}
function x(e) {
    let { id: t } = e,
        n = h.A.getChannel(t);
    return null == n ? L.clearGuildId(t) : L.clearGuildId(n.guild_id);
}
function k(e) {
    let { guildId: t } = e;
    return L.clearGuildId(t);
}
function F() {
    return L.updateSubtitles();
}
function B(e) {
    let { guildScheduledEvent: t } = e;
    return L.updateSubtitles(t.guild_id);
}
class V extends a.Ay.Store {
    static displayName = "ChannelListStore";
    initialize() {
        this.waitFor(u.A, A.default, f.A, h.A, I.A, l.Ay, d.A, c.Ay, _.A, p.A, m.Ay, g.Ay, T.Ay, E.A);
    }
    getGuild(e, t) {
        let n = L.getGuild(e, t?.guildActionRows ?? [], t?.channelNoticeRows ?? []);
        return { guildChannelsVersion: n.version, guildChannels: n };
    }
    getGuildWithoutChangingGuildActionRows(e) {
        let t = L.getGuildChannelRowsOnly(e);
        return { guildChannelsVersion: t.version, guildChannels: t };
    }
    recentsChannelCount(e) {
        if (null == e) return 0;
        let t = L.getGuildChannelRowsOnly(e);
        return t.getCategoryFromSection(t.recentsSectionNumber).getShownChannelIds().length;
    }
}
let H = new V(s.h, {
    APPLICATION_FETCH_FAIL: F,
    APPLICATION_FETCH_SUCCESS: F,
    APPLICATION_FETCH: F,
    APPLICATIONS_FETCH_FAIL: F,
    APPLICATIONS_FETCH_SUCCESS: F,
    APPLICATIONS_FETCH: F,
    BACKGROUND_SYNC: b,
    BULK_ACK: function (e) {
        let { channels: t } = e,
            n = !1;
        return (
            r()(t)
                .map((e) => h.A.getChannel(e.channelId)?.guild_id)
                .filter(S.Vq)
                .uniq()
                .forEach((e) => {
                    L.clearGuildId(e) && (n = !0);
                }),
            n
        );
    },
    BULK_CLEAR_RECENTS: P,
    CACHE_LOADED_LAZY: b,
    CATEGORY_COLLAPSE_ALL: P,
    CATEGORY_COLLAPSE: x,
    CATEGORY_EXPAND_ALL: P,
    CATEGORY_EXPAND: x,
    CHANNEL_ACK: M,
    CHANNEL_COLLAPSE: function (e) {
        let { channelId: t } = e;
        return L.clearGuildId(h.A.getChannel(t)?.guild_id);
    },
    CHANNEL_CREATE: v,
    CHANNEL_DELETE: v,
    CHANNEL_LOCAL_ACK: M,
    CHANNEL_MUTE_EXPIRED: P,
    CHANNEL_RTC_UPDATE_CHAT_OPEN: M,
    CHANNEL_SELECT: G,
    CHANNEL_INFO: function (e) {
        let { guildId: t } = e;
        return L.clearGuildId(t);
    },
    CHANNEL_UPDATES: function (e) {
        let { channels: t } = e,
            n = !1;
        return (
            r()(t)
                .map((e) => e.guild_id)
                .uniq()
                .forEach((e) => {
                    L.clearGuildId(e) && (n = !0);
                }),
            n
        );
    },
    CONNECTION_OPEN_SUPPLEMENTAL: F,
    CONNECTION_OPEN: b,
    CURRENT_USER_UPDATE: b,
    DECAY_READ_STATES: b,
    DEV_TOOLS_DESIGN_TOGGLE_SET: b,
    DISABLE_AUTOMATIC_ACK: M,
    DISMISS_FAVORITE_SUGGESTION: function (e) {
        let { channelId: t } = e;
        return L.nonPositionalChannelIdUpdate(t);
    },
    EMBEDDED_ACTIVITY_UPDATE_V2: function (e) {
        let { instance: t } = e;
        return L.updateSubtitles((0, o.D)(t.location), (0, o.H)(t.location));
    },
    EMBEDDED_ACTIVITY_LAUNCH_START: function (e) {
        F();
    },
    EMBEDDED_ACTIVITY_LAUNCH_SUCCESS: F,
    ENABLE_AUTOMATIC_ACK: M,
    FETCH_GUILD_EVENTS_FOR_GUILD: function (e) {
        let { guildId: t } = e;
        return L.updateSubtitles(t);
    },
    GAMES_DATABASE_FETCH_FAIL: F,
    GAMES_DATABASE_FETCH: F,
    GAMES_DATABASE_UPDATE: F,
    GUILD_APPLICATIONS_FETCH_SUCCESS: F,
    GUILD_CREATE: D,
    GUILD_DELETE: D,
    GUILD_MEMBER_UPDATE: function (e) {
        let { guildId: t, user: n } = e;
        return A.default.getId() === n.id && L.clearGuildId(t);
    },
    GUILD_MUTE_EXPIRED: P,
    GUILD_ROLE_CREATE: P,
    GUILD_ROLE_DELETE: P,
    GUILD_ROLE_SUBSCRIPTIONS_FETCH_RESTRICTIONS_FAILURE: P,
    GUILD_ROLE_SUBSCRIPTIONS_FETCH_RESTRICTIONS_SUCCESS: P,
    GUILD_ROLE_UPDATE: P,
    GUILD_SCHEDULED_EVENT_CREATE: B,
    GUILD_SCHEDULED_EVENT_DELETE: B,
    GUILD_SCHEDULED_EVENT_UPDATE: B,
    GUILD_TOGGLE_COLLAPSE_MUTED: P,
    GUILD_UPDATE: D,
    IMPERSONATE_STOP: P,
    IMPERSONATE_UPDATE: P,
    LOAD_CHANNELS: function (e) {
        e.channels.forEach((e) => {
            let { guildId: t } = e;
            return L.clearGuildId(t);
        });
    },
    LOAD_MESSAGES_SUCCESS: M,
    MESSAGE_ACK: M,
    MESSAGE_CREATE: function (e) {
        let { channelId: t } = e;
        return L.nonPositionalChannelIdUpdate(t);
    },
    MESSAGE_DELETE_BULK: M,
    MESSAGE_DELETE: M,
    NOTIFICATION_SETTINGS_UPDATE: b,
    OVERLAY_INITIALIZE: b,
    PASSIVE_UPDATE_V2: function (e) {
        return L.clearGuildId(e.guildId);
    },
    RECOMPUTE_READ_STATES: b,
    RESORT_THREADS: M,
    SET_RECENTLY_ACTIVE_COLLAPSED: b,
    THREAD_CREATE: U,
    THREAD_DELETE: function (e) {
        let { channel: t } = e;
        return L.nonPositionalChannelUpdate(t);
    },
    THREAD_LIST_SYNC: P,
    THREAD_MEMBER_UPDATE: w,
    THREAD_MEMBERS_UPDATE: w,
    THREAD_UPDATE: U,
    TRY_ACK: M,
    UPDATE_CHANNEL_DIMENSIONS: M,
    UPDATE_CHANNEL_LIST_SUBTITLES: function (e) {
        let { guildId: t } = e;
        L.updateSubtitles(t);
    },
    USER_GUILD_SETTINGS_CHANNEL_UPDATE_BULK: P,
    USER_GUILD_SETTINGS_CHANNEL_UPDATE: P,
    USER_GUILD_SETTINGS_FULL_UPDATE: function (e) {
        let { userGuildSettings: t } = e;
        t.forEach((e) => {
            let { guild_id: t } = e;
            return L.clearGuildId(t);
        });
    },
    USER_GUILD_SETTINGS_GUILD_AND_CHANNELS_UPDATE: P,
    USER_GUILD_SETTINGS_GUILD_UPDATE: P,
    USER_SETTINGS_PROTO_UPDATE: function (e) {
        let { settings: t } = e;
        if (t.type !== O.oD.PRELOADED_USER_SETTINGS) return !1;
        let n = t.proto.guilds?.guilds,
            i = !1;
        return (
            null != n &&
                N.default.keys(n).forEach((e) => {
                    null != n[e].guildRecentsDismissedAt && (i = L.updateRecentsCategory(e) || i);
                }),
            i
        );
    },
    VOICE_CATEGORY_COLLAPSE: k,
    VOICE_CATEGORY_EXPAND: k,
    VOICE_CHANNEL_SELECT: G,
    VOICE_CHANNEL_STATUS_UPDATE: function (e) {
        return L.nonPositionalChannelIdUpdate(e.id);
    },
    VOICE_STATE_UPDATES: function (e) {
        let { voiceStates: t } = e,
            n = G(),
            i = new Set();
        for (let { channelId: e, oldChannelId: r } of t)
            (null == r || i.has(r) || (L.nonPositionalChannelIdUpdate(r) && (n = !0), i.add(r)),
                null == e || i.has(e) || (L.nonPositionalChannelIdUpdate(e) && (n = !0), i.add(e)));
        return n;
    },
    WINDOW_FOCUS: function () {
        return null != R && L.nonPositionalChannelIdUpdate(R);
    },
});
n.d(t, {}, { A: H });
