function n(e, t) {
    let r;
    try {
        r = e();
    } catch (e) {
        return;
    }
    return {
        getItem: (e) => {
            var n;
            let i = (e) => (null === e ? null : JSON.parse(e, null == t ? void 0 : t.reviver)),
                a = null != (n = r.getItem(e)) ? n : null;
            return a instanceof Promise ? a.then(i) : i(a);
        },
        setItem: (e, n) => r.setItem(e, JSON.stringify(n, null == t ? void 0 : t.replacer)),
        removeItem: (e) => r.removeItem(e),
    };
}
let i = (e) => (t) => {
    try {
        let r = e(t);
        if (r instanceof Promise) return r;
        return {
            then: (e) => i(e)(r),
            catch(e) {
                return this;
            },
        };
    } catch (e) {
        return {
            then(e) {
                return this;
            },
            catch: (t) => i(t)(e),
        };
    }
};
r.d(
    t,
    {},
    {
        KU: n,
        Zr: (e, t) => (r, a, o) => {
            let s,
                l = {
                    storage: n(() => localStorage),
                    partialize: (e) => e,
                    version: 0,
                    merge: (e, t) => ({ ...t, ...e }),
                    ...t,
                },
                u = !1,
                c = new Set(),
                d = new Set(),
                f = l.storage;
            if (!f)
                return e(
                    (...e) => {
                        (console.warn(
                            `[zustand persist middleware] Unable to update item '${l.name}', the given storage is currently unavailable.`,
                        ),
                            r(...e));
                    },
                    a,
                    o,
                );
            let h = () => {
                    let e = l.partialize({ ...a() });
                    return f.setItem(l.name, { state: e, version: l.version });
                },
                p = o.setState;
            o.setState = (e, t) => (p(e, t), h());
            let m = e((...e) => (r(...e), h()), a, o);
            o.getInitialState = () => m;
            let g = () => {
                var e, t;
                if (!f) return;
                ((u = !1),
                    c.forEach((e) => {
                        var t;
                        return e(null != (t = a()) ? t : m);
                    }));
                let n = (null == (t = l.onRehydrateStorage) ? void 0 : t.call(l, null != (e = a()) ? e : m)) || void 0;
                return i(f.getItem.bind(f))(l.name)
                    .then((e) => {
                        if (e)
                            if ("number" != typeof e.version || e.version === l.version) return [!1, e.state];
                            else {
                                if (l.migrate) {
                                    let t = l.migrate(e.state, e.version);
                                    return t instanceof Promise ? t.then((e) => [!0, e]) : [!0, t];
                                }
                                console.error(
                                    "State loaded from storage couldn't be migrated since no migrate function was provided",
                                );
                            }
                        return [!1, void 0];
                    })
                    .then((e) => {
                        var t;
                        let [n, i] = e;
                        if ((r((s = l.merge(i, null != (t = a()) ? t : m)), !0), n)) return h();
                    })
                    .then(() => {
                        (null == n || n(s, void 0), (s = a()), (u = !0), d.forEach((e) => e(s)));
                    })
                    .catch((e) => {
                        null == n || n(void 0, e);
                    });
            };
            return (
                (o.persist = {
                    setOptions: (e) => {
                        ((l = { ...l, ...e }), e.storage && (f = e.storage));
                    },
                    clearStorage: () => {
                        null == f || f.removeItem(l.name);
                    },
                    getOptions: () => l,
                    rehydrate: () => g(),
                    hasHydrated: () => u,
                    onHydrate: (e) => (
                        c.add(e),
                        () => {
                            c.delete(e);
                        }
                    ),
                    onFinishHydration: (e) => (
                        d.add(e),
                        () => {
                            d.delete(e);
                        }
                    ),
                }),
                l.skipHydration || g(),
                s || m
            );
        },
        eh: (e) => (t, r, n) => {
            let i = n.subscribe;
            return (
                (n.subscribe = (e, t, r) => {
                    let a = e;
                    if (t) {
                        let i = (null == r ? void 0 : r.equalityFn) || Object.is,
                            o = e(n.getState());
                        ((a = (r) => {
                            let n = e(r);
                            if (!i(o, n)) {
                                let e = o;
                                t((o = n), e);
                            }
                        }),
                            (null == r ? void 0 : r.fireImmediately) && t(o, o));
                    }
                    return i(a);
                }),
                e(t, r, n)
            );
        },
    },
);
