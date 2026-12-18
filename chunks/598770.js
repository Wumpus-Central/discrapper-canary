var l = n(536637),
    i = n.n(l),
    s = n(855986),
    r = n(73153),
    o = n(661191);
let a = { lastSeenNewlyAddedEmojiIds: {} },
    c = a,
    u = {};
function d() {
    for (let e in u) c.lastSeenNewlyAddedEmojiIds[e] = u[e];
}
class m extends s.Ay.PersistedStore {
    static displayName = "NewlyAddedEmojiStore";
    static persistKey = "NewlyAddedEmojiStore";
    static migrations = [
        (e) => {
            let t = e.lastSeenNewlyAddedEmojiIds,
                n = {};
            for (let e in t) {
                let l = t[e];
                n[e] = { id: l, lastSeen: Date.now(), acknowledged: !1 };
            }
            return { lastSeenNewlyAddedEmojiIds: n };
        },
    ];
    initialize(e) {
        c = e ?? a;
    }
    getState() {
        return c;
    }
    getLastSeenEmojiByGuild(e) {
        return c.lastSeenNewlyAddedEmojiIds[e];
    }
    isNewerThanLastSeen(e, t) {
        if (null == e || null == t) return !1;
        let n = this.getLastSeenEmojiByGuild(e);
        if (null == n || o.default.compare(t, n.id) > 0) return !0;
        {
            let e = i()(n.lastSeen);
            return i()().isBefore(e.add(2, "weeks")) && !n.acknowledged;
        }
    }
}
let f = new m(r.h, {
    LOGOUT: function () {
        ((c = a), (u = {}));
    },
    NEWLY_ADDED_EMOJI_SEEN_ACKNOWLEDGED: function (e) {
        let { guildId: t, emojiId: n } = e,
            l = u[t] ?? c.lastSeenNewlyAddedEmojiIds[t];
        null == l || 0 > o.default.compare(l.id, n)
            ? (u[t] = { id: n, lastSeen: Date.now(), acknowledged: !0 })
            : (u[t] = { ...l, acknowledged: !0 });
    },
    NEWLY_ADDED_EMOJI_SEEN_PENDING: function (e) {
        let { guildId: t, emojiId: n } = e,
            l = u[t] ?? c.lastSeenNewlyAddedEmojiIds[t];
        (null == l || 0 > o.default.compare(l.id, n)) && (u[t] = { id: n, lastSeen: Date.now(), acknowledged: !1 });
    },
    NEWLY_ADDED_EMOJI_SEEN_UPDATED: d,
    CLEAR_CACHES: function () {
        ((c = a), d());
    },
    CONNECTION_CLOSED: d,
});
n.d(t, {}, { A: f });
