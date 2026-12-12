var r = n(855986),
    l = n(73153);
let i = new Map();
class s extends r.Ay.Store {
    getModelSettings(e) {
        return i.get(e) ?? null;
    }
}
let a = new s(l.h, {
        CONJURE_MODEL_SETTINGS_SET: function (e) {
            let { projectId: t, tierSettings: n, tiers: r, choices: l } = e;
            i.set(t, { tierSettings: n, tiers: r, choices: l });
        },
    }),
    o = 221552 == n.j ? a : null;
n.d(t, {}, { A: o });
