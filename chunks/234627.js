r(321073);
var s = r(269082);
function n(e, t) {
    return `${e}:${t}`;
}
function a(e, t, r) {
    let s = e.key === `thread:${e.threadId}` ? t[`thread-group:${e.threadId}`] : void 0,
        n = null == t[e.key] && null == s,
        a = r?.disabledReason;
    return (
        null == r || r.checked || null != a || (a = `Disabled because ${r.reference.title} is excluded`),
        { reference: e, checked: n, effective: n && (r?.effective ?? !0), disabledReason: a }
    );
}
function l(e, t, r) {
    return { key: t, title: r, kind: "thread", threadId: e.thread.id };
}
r.d(
    t,
    {},
    {
        B9: n,
        CQ: l,
        cL: a,
        hg: function (e, t, r, i, u) {
            let d = new Map(e.items.map((e) => [e.key, e]));
            for (let o of e.stacks)
                !(function r(o, c) {
                    let p = a(l(e, `stack:${e.thread.id}:${o.id}`, "PR stack"), t, c),
                        h = new Set();
                    for (let e of Object.values(o.branches ?? {}))
                        for (let t of e) if (null != t.stack) for (let e of r(t.stack, p)) h.add(e.key);
                    let f = [];
                    for (let r of o.members) {
                        let l = d.get((0, s.So)(r.link));
                        null != l && (f.push(l), h.has(l.key) || u.set(n(e.thread.id, l.key), a(l, t, p)));
                    }
                    let g = f.filter((t) => u.get(n(e.thread.id, t.key))?.effective).length;
                    return (
                        i.set(o, { check: p, items: f, itemsByKey: new Map(f.map((e) => [e.key, e])), included: g }), f
                    );
                })(o, r);
        },
    },
);
