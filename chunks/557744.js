var r = n(855986),
    s = n(73153);
let i = new Map();
class o extends r.Ay.Store {
    getModelSettings(e) {
        return i.get(e) ?? null;
    }
}
let l = new o(s.h, {
        CONJURE_MODEL_SETTINGS_SET: function (e) {
            let { projectId: t, tierSettings: n, tiers: r, choices: s } = e;
            i.set(t, { tierSettings: n, tiers: r, choices: s });
        },
    }),
    a = 221552 == n.j ? l : null;
n.d(t, {}, { A: a });
