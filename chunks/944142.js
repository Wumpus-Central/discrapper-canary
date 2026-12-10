var r = n(855986),
    l = n(73153);
let s = new Map();
class i extends r.Ay.Store {
    getLiveReload(e) {
        return s.get(e) ?? null;
    }
}
let a = new i(l.h, {
    CONJURE_LIVE_RELOAD_SET: function (e) {
        let { projectId: t, enabled: n, error: r, phase: l, step: i, background: a } = e;
        s.set(t, { enabled: n, error: r, phase: l, step: i, ...(!0 === a ? { background: a } : {}) });
    },
});
n.d(t, {}, { A: a });
