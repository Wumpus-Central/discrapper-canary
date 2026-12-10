var r = n(855986),
    l = n(73153);
let s = new Map();
class i extends r.Ay.Store {
    getModelSettings(e) {
        return s.get(e) ?? null;
    }
}
let a = new i(l.h, {
        CONJURE_MODEL_SETTINGS_SET: function (e) {
            let { projectId: t, tierSettings: n, tiers: r, choices: l } = e;
            s.set(t, { tierSettings: n, tiers: r, choices: l });
        },
    }),
    o = 221552 == n.j ? a : null;
n.d(t, {}, { A: o });
