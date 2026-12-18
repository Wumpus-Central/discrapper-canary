var a = s(855986),
    r = s(73153),
    i = s(152007),
    l = s(734057),
    d = s(596344),
    n = s(287809),
    u = s(661191),
    p = s(952604),
    c = s(385703),
    o = s(485389);
s(989388);
let h = [],
    f = new Map();
class A extends a.Ay.Store {
    static displayName = "CapArtifactStore";
    initialize() {
        (this.waitFor(l.A, d.A, i.A, n.default, c.A), this.syncWith([c.A, n.default], () => (f.clear(), !0)));
    }
    getArtifactGroups(e) {
        if (!(0, o.L)() || null == (0, p.l3)()) return h;
        let t = c.A.getThreadDetails(e);
        if (null == t) return (f.delete(e), h);
        let s = new Set([...(t.controlPanelMessageIds ?? [])]),
            a = [...s].sort().join(),
            r = f.get(e);
        if (r?.record !== t || r?.suppressedKey !== a) {
            let e = t.artifactGroups
                .filter((e) => !s.has(e.messageId))
                .sort((e, t) => u.default.compare(t.messageId, e.messageId));
            r = { record: t, groups: e, suppressedKey: a };
        }
        return (f.delete(e), f.set(e, r), f.size > 200 && f.delete(f.keys().next().value), r.groups);
    }
}
let g = new A(r.h, {});
s.d(t, {}, { A: g });
