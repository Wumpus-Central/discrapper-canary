var r = n(855986),
    s = n(73153);
let l = new Map();
class i extends r.Ay.Store {
    getLiveReload(e) {
        return l.get(e) ?? null;
    }
}
let a = new i(s.h, {
    CONJURE_LIVE_RELOAD_SET: function (e) {
        let { projectId: t, enabled: n, error: r, phase: s, step: i, background: a } = e;
        l.set(t, { enabled: n, error: r, phase: s, step: i, ...(!0 === a ? { background: a } : {}) });
    },
});
n.d(t, {}, { A: a });
