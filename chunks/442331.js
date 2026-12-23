var r = n(855986),
    l = n(73153);
let s = new Map(),
    i = new Map(),
    a = [];
class c extends r.Ay.Store {
    getSettings(e) {
        return s.get(e) ?? null;
    }
    getLoadState(e) {
        return i.get(e) ?? null;
    }
    getDeclaredConnections(e) {
        return s.get(e)?.connections ?? a;
    }
}
let d = new c(l.h, {
    CONJURE_SETTINGS_SET: function (e) {
        let { projectId: t, settings: n } = e;
        (s.set(t, n), i.set(t, "loaded"));
    },
    CONJURE_SETTINGS_LOAD_STATE_SET: function (e) {
        let { projectId: t, state: n } = e,
            r = i.get(t);
        if (r === n || ("loaded" === r && "loaded" !== n)) return !1;
        i.set(t, n);
    },
    CONJURE_PROJECT_DELETE_SUCCESS: function (e) {
        let { projectId: t } = e,
            n = s.delete(t),
            r = i.delete(t);
        if (!n && !r) return !1;
    },
    LOGOUT: function () {
        if (0 === s.size && 0 === i.size) return !1;
        (s.clear(), i.clear());
    },
});
n.d(t, {}, { A: d });
