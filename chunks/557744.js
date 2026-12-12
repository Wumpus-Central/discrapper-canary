var r = n(855986),
    l = n(73153);
let i = new Map(),
    s = null;
class a extends r.Ay.Store {
    getModelSettings(e) {
        return i.get(e) ?? null;
    }
    getLandingCatalog() {
        return s;
    }
}
let o = new a(l.h, {
        CONJURE_MODEL_SETTINGS_SET: function (e) {
            let { projectId: t, tierSettings: n, tiers: r, choices: l } = e;
            i.set(t, { tierSettings: n, tiers: r, choices: l });
        },
        CONJURE_MODEL_CATALOG_SET: function (e) {
            let { catalog: t } = e;
            s = t;
        },
        LOGOUT: function () {
            (i.clear(), (s = null));
        },
    }),
    d = 221552 == n.j ? o : null;
n.d(t, {}, { A: d });
