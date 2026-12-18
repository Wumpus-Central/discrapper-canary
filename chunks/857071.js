var i = n(855986),
    r = n(73153),
    a = n(260509),
    s = n(696451),
    l = n(71393),
    o = n(287809),
    d = n(652215);
let u = [],
    c = {},
    _ = {};
function E(e) {
    let t = u.indexOf(e);
    if (t > -1) {
        let n = [...u];
        return (n.splice(t, 1), (u = n), delete c[e], delete _[e], !0);
    }
    return !1;
}
function f(e) {
    return !(e === d.ME || u.includes(e)) && ((u = [...u, e]), !0);
}
function A(e, t) {
    null == t ? delete _[e] : (_[e] = t);
}
class h extends i.Ay.Store {
    static displayName = "LurkingStore";
    initialize() {
        this.waitFor(s.Ay, l.A, o.default);
    }
    lurkingGuildIds() {
        return u;
    }
    mostRecentLurkedGuildId() {
        return 0 === u.length ? null : u[u.length - 1];
    }
    isLurking(e) {
        let t = l.A.getGuild(e);
        if (null == t) return !1;
        let n = s.Ay.isCurrentUserGuest(e),
            i = (0, a.DG)(t);
        return !!(!n && i);
    }
    getLurkingSourceForGuild(e) {
        return null == e ? null : (_[e] ?? null);
    }
    getLoadId(e) {
        return null != e ? c[e] : null;
    }
}
let I = new h(r.h, {
    CONNECTION_OPEN: function () {
        ((u = l.A.getGuildsArray()
            .filter((e) => (0, a.DG)(e))
            .map((e) => e.id)),
            (_ = {}));
    },
    GUILD_JOIN: function (e) {
        let { guildId: t, lurker: n, source: i, directoryChannelId: r, loadId: a } = e;
        if (n) {
            switch ((f(t), null != a && (c[t] = a), i)) {
                case d.Q4z.MOBILE_GUILD_DISCOVERY:
                    A(t, { type: d.Q4z.MOBILE_GUILD_DISCOVERY });
                    break;
                case d.Q4z.DIRECTORY_ENTRY:
                    A(t, { type: d.Q4z.DIRECTORY_ENTRY, directoryChannelId: r });
                    break;
                case d.Q4z.GAME_COMMUNITY_UPSELL:
                    A(t, { type: d.Q4z.GAME_COMMUNITY_UPSELL });
                    break;
                default:
                    A(t, null);
            }
            return !0;
        }
        return !1;
    },
    GUILD_STOP_LURKING: function (e) {
        let t,
            { ignoredGuildIds: n } = e;
        return ((t = new Set([...(n ?? [])])), [...u].reduce((e, n) => (t.has(n) ? e : E(n) || e), !1));
    },
    GUILD_STOP_LURKING_FAILURE: function (e) {
        let { lurkingGuildId: t, lurkingSource: n } = e;
        return (f(t), A(t, n), !0);
    },
    GUILD_CREATE: function (e) {
        let { guild: t } = e;
        return !!(null != t.joined_at && u.includes(t.id)) && (E(t.id), !0);
    },
    GUILD_DELETE: function (e) {
        let { guild: t } = e;
        return !!u.includes(t.id) && (E(t.id), !0);
    },
    GUILD_MEMBER_ADD: function (e) {
        let { guildId: t, joinedAt: n, user: i } = e;
        return i.id === o.default.getCurrentUser()?.id && null != n && !!u.includes(t) && (E(t), !0);
    },
});
n.d(t, {}, { A: I });
