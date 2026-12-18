var i,
    r = n(582128),
    a = n(735420),
    s = n(229977),
    l = n(167789),
    o = n(116711),
    d = (((i = {}).Loading = "loading"), (i.Loaded = "loaded"), i);
let u = (0, s.v)(() => ({ riveAssetCache: new Map(), riveOverrideCache: {} })),
    c = new Set();
function _(e, t) {
    let n = { status: "loaded", buffer: t };
    u.setState((t) => ({ riveAssetCache: t.riveAssetCache.set(e, n) }));
}
function E(e, t) {
    console.error("Rive file load error", e, t);
}
function f(e) {
    let t = u((e) => e.riveOverrideCache);
    return null == e ? null : t[e];
}
n.d(
    t,
    {},
    {
        BW: d,
        CE: function (e) {
            let t = e instanceof ArrayBuffer ? e.byteLength.toString() : e?.toString(),
                n = "object" == typeof e && e instanceof ArrayBuffer,
                i = f(t),
                s = (function () {
                    let e = (0, o.G9)().experiments?.enabledExperiments,
                        [t] = (0, r.useState)(() => e?.includes("rive-web-perf") ?? !1);
                    return t;
                })(),
                d = u((e) => (null == t ? null : e.riveAssetCache.get(t)));
            return ((0, r.useEffect)(() => {
                if (null == t || null != i || n || u.getState().riveAssetCache.has(t)) return;
                if (s) {
                    if (c.has(t)) return;
                    (c.add(t),
                        (0, l.O)(() => {
                            !(async function (e) {
                                let t;
                                try {
                                    t = await (async function (e) {
                                        let t = await fetch(new Request(e));
                                        if (!t.ok) throw Error(`Failed to fetch the Rive file: HTTP ${t.status}`);
                                        return t.arrayBuffer();
                                    })(e);
                                } catch (t) {
                                    (c.delete(e), E(e, t));
                                    return;
                                }
                                (c.delete(e), _(e, t));
                            })(t);
                        }));
                    return;
                }
                let e = new a.RiveFile({ src: t });
                (0, l.O)(() => {
                    (e.init(),
                        e.on(a.EventType.Load, () => {
                            _(t, e.buffer);
                        }),
                        e.on(a.EventType.LoadError, (e) => E(t, e)));
                });
            }, [t, i, n, s]),
            null != i)
                ? { status: "loaded", buffer: i }
                : n
                  ? { status: "loaded", buffer: e }
                  : (d ?? { status: "loading", buffer: null });
        },
        DS: function (e, t) {
            let n = u.getState().riveOverrideCache;
            u.setState({ riveOverrideCache: { ...n, [e]: t } });
        },
        Gy: f,
        m2: function (e) {
            return null != u((e) => e.riveOverrideCache)[e];
        },
    },
);
