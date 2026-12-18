r(321073);
var s = r(825467);
function n(e) {
    if (!(0, s.n)(e)) throw Error("Expected a Cap storage object");
    for (let t of Object.keys(e))
        if ("__proto__" === t || "constructor" === t || "prototype" === t) throw Error("Invalid Cap storage key");
    return e;
}
function a(e, t) {
    return Object.prototype.hasOwnProperty.call(e, t);
}
function l(e, t) {
    let r = [];
    for (let s of new Set([...Object.keys(e), ...Object.keys(t)])) {
        if (e[s] === t[s]) continue;
        let n = JSON.stringify(t[s]);
        n !== JSON.stringify(e[s]) && r.push({ key: s, value: n });
    }
    return r;
}
function i(e, t) {
    let r = { ...e };
    return (delete r[t], r);
}
function u(e, t) {
    let r = { ...e };
    for (let { key: e, value: s } of t) void 0 === s ? delete r[e] : (r[e] = s);
    return r;
}
function d(e, t, r, s) {
    return JSON.stringify([e, t, r, s]);
}
r.d(
    t,
    {},
    {
        B9: function (e, t) {
            let r = { ...e, revision: e.revision + 1, fields: u(e.fields, t.fields), accounts: { ...e.accounts } };
            for (let s of t.accounts) {
                if (s.remove) {
                    delete r.accounts[s.id];
                    continue;
                }
                let t = e.accounts[s.id];
                if (null == t && !s.create) throw Error("A pending Cap account no longer exists");
                let n = { fields: u(t?.fields ?? {}, s.fields), collections: { ...t?.collections } };
                for (let [e, t] of Object.entries(s.collections))
                    t ? (n.collections[e] = [...(n.collections[e] ?? [])]) : delete n.collections[e];
                r.accounts[s.id] = n;
            }
            for (let e of t.records) {
                let t = r.accounts[e.accountId]?.collections[e.collection];
                if (null == t) continue;
                let s = t.indexOf(e.id);
                void 0 === e.value && s >= 0 ? t.splice(s, 1) : void 0 !== e.value && s < 0 && t.push(e.id);
            }
            return r;
        },
        Bj: function (e, t, r) {
            let s = Object.fromEntries(
                Object.entries(t.fields).map((e) => {
                    let [t, r] = e;
                    return [t, JSON.parse(r)];
                }),
            );
            n(s);
            let a = {},
                l = new Set(e.collections.map((e) => e.join("/")));
            for (let [s, i] of Object.entries(t.accounts)) {
                n({ [s]: !0 });
                let t = Object.fromEntries(
                    Object.entries(i.fields).map((e) => {
                        let [t, r] = e;
                        return [t, JSON.parse(r)];
                    }),
                );
                for (let [a, u] of (n(t), Object.entries(i.collections))) {
                    if (!l.has(a)) throw Error("Unsupported Cap record collection");
                    let i = t,
                        o = a.split("/");
                    for (let e of o.slice(0, -1)) ((i[e] = { ...n(i[e] ?? {}) }), (i = n(i[e])));
                    let c = {};
                    for (let t of u) {
                        let l = r(d(e.namespace, s, a, t));
                        if (void 0 === l) throw Error("A saved Cap record is missing");
                        (n({ [t]: !0 }), (c[t] = JSON.parse(l)));
                    }
                    (n(c), (i[o[o.length - 1]] = c));
                }
                a[s] = t;
            }
            return ((s[e.accountKey] = a), s);
        },
        J4: n,
        k0: d,
        vV: class {
            shape;
            accounts = new WeakMap();
            constructor(e) {
                this.shape = e;
            }
            split(e) {
                let t = n(e),
                    r = this.accounts.get(t);
                if (null != r) return r;
                let s = { ...t },
                    a = {};
                for (let e of this.shape.collections) {
                    let r = t,
                        l = s;
                    for (let [t, s] of e.entries()) {
                        let i = r[s];
                        if (t === e.length - 1) (null != i && (a[e.join("/")] = n(i)), delete l[s]);
                        else if (null == i) break;
                        else ((r = n(i)), (l[s] = { ...r }), (l = n(l[s])));
                    }
                }
                let l = { fields: s, collections: a };
                return (this.accounts.set(t, l), l);
            }
            plan(e, t) {
                let r = null == e ? {} : n(e),
                    s = n(t),
                    u = n(r[this.shape.accountKey] ?? {}),
                    d = n(s[this.shape.accountKey] ?? {}),
                    o = {
                        fields: l(i(r, this.shape.accountKey), i(s, this.shape.accountKey)),
                        accounts: [],
                        records: [],
                    };
                for (let e of new Set([...Object.keys(u), ...Object.keys(d)])) {
                    if (u[e] === d[e]) continue;
                    let t = null == u[e] ? { fields: {}, collections: {} } : this.split(u[e]),
                        r = null == d[e] ? { fields: {}, collections: {} } : this.split(d[e]),
                        s = {};
                    for (let n of new Set([...Object.keys(t.collections), ...Object.keys(r.collections)])) {
                        let l = t.collections[n] ?? {},
                            i = r.collections[n] ?? {};
                        if (l !== i)
                            for (let t of ((s[n] = a(r.collections, n)),
                            new Set([...Object.keys(l), ...Object.keys(i)])))
                                l[t] !== i[t] &&
                                    o.records.push({ accountId: e, collection: n, id: t, value: JSON.stringify(i[t]) });
                    }
                    o.accounts.push({
                        id: e,
                        remove: !a(d, e),
                        create: !a(u, e),
                        fields: l(t.fields, r.fields),
                        collections: s,
                    });
                }
                return o;
            }
        },
    },
);
