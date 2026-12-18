var s = r(115560),
    n = r(771754),
    a = r(414782);
let l = "CapLocalRecord:",
    i = {
        namespace: "CapLocalStore",
        accountKey: "users",
        collections: [
            ["threadDetails"],
            ["rememberedThreads"],
            ["threadPullRequests"],
            ["threadSummaries"],
            ["githubTitleCache"],
            ["capRequests"],
            ["stackNames"],
            ["subconversations"],
            ["statusObservations"],
            ["manualStatuses"],
        ],
    };
function u(e) {
    let t = (0, a.J4)(e),
        r = (0, a.J4)(t.recordStorage);
    if (1 !== r.format || "string" != typeof r.id || !Number.isSafeInteger(r.revision))
        throw Error("Unsupported Cap record storage header");
    if (
        null != r.applied &&
        (!Array.isArray(r.applied) || r.applied.some((e) => "string" != typeof e || !e.startsWith(n.Q)))
    )
        throw Error("Invalid Cap applied journal list");
    let s = (0, a.J4)(r.fields),
        i = (0, a.J4)(r.accounts),
        u = (0, a.J4)(r.locations);
    for (let e of Object.values(s)) if ("string" != typeof e) throw Error("Invalid Cap record storage field");
    for (let e of Object.values(i)) {
        let t = (0, a.J4)(e);
        for (let e of Object.values((0, a.J4)(t.fields)))
            if ("string" != typeof e) throw Error("Invalid Cap record storage account");
        for (let e of Object.values((0, a.J4)(t.collections)))
            if (!Array.isArray(e) || e.some((e) => "string" != typeof e))
                throw Error("Invalid Cap record storage collection");
    }
    for (let e of Object.values(u))
        if ("string" != typeof e || !e.startsWith(l)) throw Error("Invalid Cap record storage location");
    return r;
}
function d(e, t) {
    return (0, a.Bj)(i, e, (r) => {
        let s = e.locations[r];
        return null == s ? void 0 : (t.getRaw(s) ?? void 0);
    });
}
let o = new Set(i.collections.map((e) => e.join("/")));
function c(e, t) {
    let r = new Set(e.applied ?? []);
    return t.filter((e) => !r.has(e.key)).map((e) => e.plan);
}
function p(e, t) {
    let r = { ...e, locations: { ...e.locations } },
        n = new Map();
    for (let e of t)
        for (let t of ((r = { ...(0, a.B9)(r, e), locations: r.locations }), e.records)) {
            let e = (0, a.k0)(i.namespace, t.accountId, t.collection, t.id);
            if (void 0 === t.value) delete r.locations[e];
            else {
                let a = `${l}${(0, s.A)()}`;
                ((r.locations[e] = a), n.set(a, t.value));
            }
        }
    return { updated: r, staged: n };
}
r.d(
    t,
    {},
    {
        $V: u,
        I: o,
        PF: d,
        PK: p,
        RI: l,
        W6: c,
        dR: function () {
            return { format: 1, id: (0, s.A)(), revision: 0, fields: {}, accounts: {}, locations: {} };
        },
        jy: i,
        n4: function (e, t) {
            let r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
                s = e;
            for (;;) {
                let e = t.getRaw("CapLocalStore");
                try {
                    let a = u(s);
                    if (null == a) throw Error("Missing Cap record storage manifest");
                    let l = (0, n.u)(t, o, r),
                        i = p(a, c(a, l)),
                        h = d(i.updated, { ...t, getRaw: (e) => i.staged.get(e) ?? t.getRaw(e) });
                    if (e === t.getRaw("CapLocalStore")) return h;
                } catch (r) {
                    if (e === t.getRaw("CapLocalStore")) throw r;
                }
                let l = t.getRaw("CapLocalStore"),
                    i = u((null == l ? {} : (0, a.J4)(JSON.parse(l)))._state);
                if (null == i) throw Error("Cap storage changed while loading records");
                s = { recordStorage: i };
            }
        },
    },
);
