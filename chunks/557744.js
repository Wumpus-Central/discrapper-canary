var r = n(855986),
    l = n(73153);
let s = new Map(),
    i = null;
class a extends r.Ay.Store {
    getModelSettings(e) {
        return s.get(e) ?? null;
    }
    getLandingCatalog() {
        return i;
    }
}
let o = new a(l.h, {
        CONJURE_MODEL_SETTINGS_SET: function (e) {
            let { projectId: t, tierSettings: n, tiers: r, choices: l } = e;
            s.set(t, { tierSettings: n, tiers: r, choices: l });
        },
        CONJURE_MODEL_CATALOG_SET: function (e) {
            let { catalog: t } = e;
            i = t;
        },
        LOGOUT: function () {
            (s.clear(), (i = null));
        },
    }),
    d = 221552 == n.j ? o : null;
n.d(t, {}, { A: d });
