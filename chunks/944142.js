var r = n(855986),
    l = n(73153);
let i = new Map();
class s extends r.Ay.Store {
    getLiveReload(e) {
        return i.get(e) ?? null;
    }
}
let a = new s(l.h, {
    CONJURE_LIVE_RELOAD_SET: function (e) {
        let { projectId: t, enabled: n, error: r, phase: l, step: s, background: a } = e;
        i.set(t, { enabled: n, error: r, phase: l, step: s, ...(!0 === a ? { background: a } : {}) });
    },
});
n.d(t, {}, { A: a });
