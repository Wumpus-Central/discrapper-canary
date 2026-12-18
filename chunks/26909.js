n(321073);
var i = n(435558),
    r = n.n(i),
    a = n(855986),
    s = n(73153),
    l = n(283047),
    o = n(617617);
(n(73510), n(705751));
var d = n(355097);
let u = { pendingUsages: [] },
    c = new l.A({ computeBonus: () => 1, lookupKey: (e) => e, afterCompute: () => {}, numFrequentlyItems: 100 });
function _(e, t) {
    return 0 > Number(t.id) ? t.id : e?.guild != null && null != t.guildId ? `${t.id}:${e.guild.id}` : t.id;
}
function E() {
    let e = o.A.frecencyWithoutFetchingLatest,
        t = e.applicationCommandFrecency?.applicationCommands ?? {};
    c.overwriteHistory(
        r().mapValues(t, (e) => ({ ...e, recentUses: e.recentUses.map(Number).filter((e) => e > 0) })),
        u.pendingUsages,
    );
}
class f extends a.Ay.PersistedStore {
    static displayName = "ApplicationCommandFrecencyStore";
    static persistKey = "ApplicationCommandFrecencyV2";
    initialize(e) {
        (null != e && (u = e), this.syncWith([o.A], E));
    }
    getState() {
        return u;
    }
    hasPendingUsage() {
        return u.pendingUsages.length > 0;
    }
    getCommandFrecencyWithoutLoadingLatest() {
        return c;
    }
    getScoreWithoutLoadingLatest(e, t) {
        return c.getScore(_(e, t)) ?? 0;
    }
    getTopCommandsWithoutLoadingLatest() {
        return c.frequently;
    }
}
let A = new f(s.h, {
    APPLICATION_COMMAND_USED: function (e) {
        let { command: t, context: n } = e,
            i = _(n, t);
        (u.pendingUsages.push({ key: i, timestamp: Date.now() }), c.track(i), c.compute());
    },
    USER_SETTINGS_PROTO_UPDATE: function (e) {
        let {
            settings: { type: t },
            wasSaved: n,
        } = e;
        if (t !== d.oD.FRECENCY_AND_FAVORITES_SETTINGS || !n) return !1;
        u.pendingUsages = [];
    },
});
n.d(
    t,
    {},
    {
        Ay: A,
        RG: function (e, t) {
            return e
                .filter((e) => {
                    if (e.includes(":"))
                        if (t?.guild != null) return t.guild.id === e.split(":")[1];
                        else return !1;
                    return !0;
                })
                .map((e) => e.split(":")[0]);
        },
    },
);
