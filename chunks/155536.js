r(321073);
var s = r(234627);
let n = {},
    a = { groups: [], items: new Map(), skippedClosed: 0 };
function l(e) {
    return `thread:${e}`;
}
r.d(
    t,
    {},
    {
        bm: function (e) {
            let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : n,
                r = !(arguments.length > 2) || void 0 === arguments[2] || arguments[2],
                a = arguments.length > 3 ? arguments[3] : void 0,
                i = new Map(),
                u = new Map(),
                d = e.groups.map((e) => {
                    function n() {
                        let n,
                            a,
                            i,
                            u,
                            d,
                            o,
                            c,
                            p = new Map(),
                            h = new Map();
                        return {
                            group:
                                ((a = {
                                    reference: {
                                        ...(n = (0, s.CQ)(e, l(e.thread.id), e.title)),
                                        title: "Automatic context",
                                    },
                                    checked: r,
                                    effective: r,
                                }),
                                (i = (0, s.cL)(n, t, a)),
                                (u = (0, s.cL)((0, s.CQ)(e, `kind:${e.thread.id}:stacks`, "PR Stacks"), t, i)),
                                (0, s.hg)(e, t, u, p, h),
                                (d = e.stacks.filter((e) => (p.get(e)?.items.length ?? 0) > 0)),
                                (o = e.sections.map((r) => {
                                    let n = (0, s.cL)((0, s.CQ)(e, `kind:${e.thread.id}:${r.kind}`, r.title), t, i);
                                    for (let a of r.items) h.set((0, s.B9)(e.thread.id, a.key), (0, s.cL)(a, t, n));
                                    return {
                                        ...r,
                                        check: n,
                                        included: r.items.filter((t) => h.get((0, s.B9)(e.thread.id, t.key))?.effective)
                                            .length,
                                    };
                                })),
                                (c = e.items.filter((t) => h.get((0, s.B9)(e.thread.id, t.key))?.effective).length),
                                {
                                    ...e,
                                    check: i,
                                    stackCheck: u,
                                    stacks: d,
                                    sections: o,
                                    included: c,
                                    total: e.items.length,
                                    includedStacks: d.filter((e) => (p.get(e)?.included ?? 0) > 0).length,
                                    stackIncluded: d.reduce((e, t) => e + (p.get(t)?.included ?? 0), 0),
                                    stackTotal: d.reduce((e, t) => e + (p.get(t)?.items.length ?? 0), 0),
                                }),
                            stackSelections: p,
                            itemChecks: h,
                        };
                    }
                    let d = a?.get(e, r, n) ?? n();
                    for (let [e, t] of d.stackSelections) i.set(e, t);
                    for (let [e, t] of d.itemChecks) u.set(e, t);
                    return d.group;
                }),
                o = new Map(),
                c = new Set(),
                p = new Map(),
                h = [];
            for (let e of d) {
                for (let t of (p.set(e.thread.id, e.title), e.items))
                    (c.add(t.key), u.get((0, s.B9)(e.thread.id, t.key))?.effective && o.set(t.key, t));
                e.included > 0 && h.push(e.thread);
            }
            let f = [...o.values()];
            return {
                source: e,
                choices: t,
                groups: d,
                included: o.size,
                total: c.size,
                pullRequests: f.flatMap((e) => (null == e.pullRequest ? [] : [e.pullRequest])),
                links: f.flatMap((e) => (null == e.link ? [] : [e.link])),
                threads: h,
                threadNames: p,
                stackSelections: i,
                itemChecks: u,
            };
        },
        do: a,
        tR: function (e, t, r) {
            let s = { ...e };
            for (let e of t)
                if ("included" === r) {
                    var n;
                    (delete s[e.key], e.key === l(e.threadId) && delete s[((n = e.threadId), `thread-group:${n}`)]);
                } else {
                    let { key: t, kind: n, title: a, threadId: l, url: i } = e;
                    s[t] = { state: r, item: { key: t, kind: n, title: a, threadId: l, url: i } };
                }
            return s;
        },
    },
);
