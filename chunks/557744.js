var r = n(855986),
    s = n(73153);
let l = new Map(),
    i = null;
class a extends r.Ay.Store {
    getModelSettings(e) {
        return l.get(e) ?? null;
    }
    getLandingCatalog() {
        return i;
    }
}
let o = new a(s.h, {
        CONJURE_MODEL_SETTINGS_SET: function (e) {
            let { projectId: t, tierSettings: n, tiers: r, choices: s } = e;
            l.set(t, { tierSettings: n, tiers: r, choices: s });
        },
        CONJURE_MODEL_CATALOG_SET: function (e) {
            let { catalog: t } = e;
            i = t;
        },
        LOGOUT: function () {
            (l.clear(), (i = null));
        },
    }),
    d = 221552 == n.j ? o : null;
n.d(t, {}, { A: d });
