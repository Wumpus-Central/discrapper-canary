var i = t(855986),
    l = t(73153),
    s = t(988794);
let r = {};
class a extends i.Ay.PersistedStore {
    static displayName = "EventBannerStore";
    static persistKey = "EventBanner";
    initialize(e) {
        null != e && (r = e.dismissedEventIds ?? {});
    }
    isEventDismissed(e) {
        return null != r[e];
    }
    getState() {
        return { dismissedEventIds: r };
    }
}
let o = new a(l.h, {
    EVENT_BANNER_DISMISS: function (e) {
        let { eventId: n } = e;
        r = { ...r, [n]: !0 };
    },
    GUILD_SCHEDULED_EVENT_UPDATE: function (e) {
        let { guildScheduledEvent: n } = e;
        if ((n.status !== s.XG.CANCELED && n.status !== s.XG.COMPLETED) || null == r[n.id]) return !1;
        let t = { ...r };
        (delete t[n.id], (r = t));
    },
    GUILD_SCHEDULED_EVENT_DELETE: function (e) {
        let { guildScheduledEvent: n } = e;
        if (null == r[n.id]) return !1;
        let t = { ...r };
        (delete t[n.id], (r = t));
    },
});
t.d(n, {}, { A: o });
