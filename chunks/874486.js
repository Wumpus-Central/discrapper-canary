var i = n(855986),
    r = n(73153),
    l = n(46653),
    s = n(415677),
    a = n(3137),
    o = n(559908);
let c = { unlockedAchievements: {} },
    u = { ...c };
class d extends i.Ay.PersistedStore {
    static displayName = "PoggermodeAchievementStore";
    static persistKey = "PoggermodeAchievementStore";
    initialize(e) {
        this.waitFor(l.default, a.A, o.Ay);
        let t = e ?? { ...c };
        for (let e in t) u[e] = t[e];
    }
    getState() {
        return u;
    }
    getAllUnlockedAchievements() {
        return u.unlockedAchievements;
    }
    getUnlocked(e) {
        return u.unlockedAchievements[e] ?? null;
    }
}
let h = new d(r.h, {
    POGGERMODE_ACHIEVEMENT_UNLOCK: function (e) {
        let { achievementId: t } = e;
        if (!a.A.isEnabled()) return !1;
        null != u.unlockedAchievements[t] ||
            ((u.unlockedAchievements = {
                ...u.unlockedAchievements,
                [t]: { achievementId: t, dateUnlocked: Date.now() },
            }),
            setTimeout(() => {
                (0, s.U)(t, !0);
            }, 2e3));
    },
});
n.d(t, {}, { A: h });
