var r = n(855986),
    l = n(73153);
let s = [],
    i = [],
    a = new Map(),
    o = new Map();
class d extends r.Ay.Store {
    getSessions(e) {
        return a.get(e) ?? s;
    }
    getTabs(e) {
        return o.get(e) ?? i;
    }
    getTab(e, t) {
        return this.getTabs(e).find((e) => e.session.id === t) ?? null;
    }
}
let u = new d(l.h, {
    CONJURE_BROWSER_SESSIONS_SET: function (e) {
        var t;
        let { projectId: n, sessions: r } = e;
        if (
            ((t = a.get(n) ?? s),
            t.length === r.length && t.every((e, t) => e.id === r[t].id && e.started_at === r[t].started_at))
        )
            return !1;
        let l = [...r].sort((e, t) => e.started_at - t.started_at),
            d = new Set(l.map((e) => e.id)),
            u = (o.get(n) ?? i).filter((e) => !d.has(e.session.id)),
            c = [
                ...u
                    .filter((e) => !e.ended)
                    .map((e) => {
                        let { session: t } = e;
                        return { session: t, ended: !0 };
                    }),
                ...u.filter((e) => e.ended),
            ].slice(0, 12);
        return (a.set(n, r), o.set(n, [...l.map((e) => ({ session: e, ended: !1 })), ...c]), !0);
    },
});
n.d(t, {}, { A: u });
