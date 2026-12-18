r(321073);
var s = r(414782);
let n = "CapLocalPending:";
function a(e) {
    if (!Array.isArray(e)) throw Error("Invalid Cap pending fields");
    for (let t of e) {
        let e = (0, s.J4)(t);
        if ("string" != typeof e.key || (void 0 !== e.value && "string" != typeof e.value))
            throw Error("Invalid Cap pending field");
        ((0, s.J4)({ [e.key]: !0 }), void 0 !== e.value && JSON.parse(e.value));
    }
}
r.d(
    t,
    {},
    {
        Q: n,
        u: function (e, t, r) {
            let l = [];
            for (let i of e.keys()) {
                if (!i.startsWith(n)) continue;
                let u = e.getRaw(i);
                if (null == u) continue;
                let d = (0, s.J4)(JSON.parse(u));
                if (
                    1 !== d.format ||
                    "number" != typeof d.createdAt ||
                    !Number.isFinite(d.createdAt) ||
                    d.createdAt < 0
                )
                    throw Error("Unsupported Cap pending journal");
                let o = d.plan;
                (!(function (e, t) {
                    let r = (0, s.J4)(e);
                    if ((a(r.fields), !Array.isArray(r.accounts) || !Array.isArray(r.records)))
                        throw Error("Invalid Cap pending records");
                    for (let e of r.accounts) {
                        let r = (0, s.J4)(e);
                        if ("string" != typeof r.id || "boolean" != typeof r.remove || "boolean" != typeof r.create)
                            throw Error("Invalid Cap pending account");
                        for (let [e, n] of ((0, s.J4)({ [r.id]: !0 }),
                        a(r.fields),
                        Object.entries((0, s.J4)(r.collections))))
                            if (!t.has(e) || "boolean" != typeof n) throw Error("Invalid Cap pending collection");
                    }
                    for (let e of r.records) {
                        let r = (0, s.J4)(e);
                        if (
                            "string" != typeof r.accountId ||
                            "string" != typeof r.id ||
                            "string" != typeof r.collection ||
                            !t.has(r.collection) ||
                            (void 0 !== r.value && "string" != typeof r.value)
                        )
                            throw Error("Invalid Cap pending record");
                        ((0, s.J4)({ [r.id]: !0, [r.accountId]: !0 }), void 0 !== r.value && JSON.parse(r.value));
                    }
                })(o, t),
                    r(o),
                    l.push({ key: i, createdAt: d.createdAt, plan: o }));
            }
            return l.sort((e, t) => {
                let r = e.createdAt - t.createdAt;
                return 0 !== r ? r : e.key.localeCompare(t.key);
            });
        },
    },
);
