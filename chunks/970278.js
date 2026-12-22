var i = n(435558),
    r = n.n(i),
    a = n(855986),
    s = n(73153),
    l = n(95701),
    o = n(734057),
    d = n(661191);
let u = {},
    c = new Set();
function _(e) {
    return { id: e.id, parentId: e.parent_id };
}
function E(e) {
    e in u && delete u[e];
}
function f(e) {
    (null != e.threads &&
        e.threads.length > 0 &&
        ((u[e.id] = {}), e.threads.filter((e) => l.A_.has(e.type)).forEach((t) => A(e.id, t))),
        e.hasThreadsSubscription && c.add(e.id));
}
function A(e, t) {
    let n = u[e],
        i = t.parent_id;
    (i in n || (n[i] = {}), (u[e][i][t.id] = _(t)));
}
function h(e) {
    let { channel: t } = e;
    if (!l.A_.has(t.type)) return !1;
    if (t.threadMetadata?.archived === !0) return I(t);
    {
        let e = u[t.guild_id] ?? {};
        u[t.guild_id] = { ...e, [t.parent_id]: { ...e[t.parent_id], [t.id]: _(t) } };
    }
}
function I(e) {
    let { guild_id: t, parent_id: n, id: i } = e;
    if (null == t || null == n || !(t in u) || !(n in u[t]) || !(i in u[t][n])) return !1;
    ((u[t] = { ...u[t], [n]: { ...u[t][n] } }), delete u[t][n][i], r().isEmpty(u[t][n]) && delete u[t][n]);
}
let p = {};
class m extends a.Ay.Store {
    static displayName = "ActiveThreadsStore";
    initialize() {
        this.waitFor(o.A);
    }
    isActive(e, t, n) {
        return null != e && null != this.getThreadsForParent(e, t)[n];
    }
    getThreadsForGuild(e) {
        return u[e] ?? p;
    }
    getThreadsForParent(e, t) {
        return this.getThreadsForGuild(e)[t] ?? p;
    }
    hasThreadsForChannel(e, t) {
        return !r().isEmpty(this.getThreadsForParent(e, t));
    }
    forEachGuild(e) {
        d.default.keys(u).forEach((t) => {
            e(t, u[t]);
        });
    }
    hasLoaded(e) {
        return c.has(e);
    }
}
let g = new m(s.h, {
    CONNECTION_OPEN: function (e) {
        ((u = {}),
            c.clear(),
            e.guilds.forEach((e) => {
                f(e);
            }));
    },
    OVERLAY_INITIALIZE: function (e) {
        let { channels: t } = e;
        ((u = {}),
            r()(t)
                .filter((e) => l.Le.has(e.type))
                .groupBy("guild_id")
                .forEach((e, t) => {
                    ((u[t] = {}), e.forEach((e) => A(t, e)));
                }));
    },
    GUILD_CREATE: function (e) {
        let { guild: t } = e;
        (E(t.id), f(t));
    },
    GUILD_DELETE: function (e) {
        let { guild: t } = e;
        E(t.id);
    },
    THREAD_CREATE: h,
    THREAD_UPDATE: h,
    THREAD_LIST_SYNC: function (e) {
        let { guildId: t, threads: n, channelIds: i } = e;
        for (let e in (null == i && c.add(t), (u[t] = { ...u[t] }), u[t])) u[t][e] = { ...u[t][e] };
        n.forEach((e) => A(t, e));
    },
    THREAD_DELETE: function (e) {
        let { channel: t } = e;
        return I(t);
    },
    CHANNEL_DELETE: function (e) {
        let { channel: t } = e;
        if (null == t.guild_id || !(t.guild_id in u)) return !1;
        ((u[t.guild_id] = { ...u[t.guild_id] }), delete u[t.guild_id][t.id]);
    },
});
n.d(t, {}, { A: g });
