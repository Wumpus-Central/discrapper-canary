var n = r(158390),
    a = r(531685);
let o = new Map(),
    i = new Map(),
    u = new Map(),
    c = 0,
    l = null,
    f = 0;
function s() {
    ((l = null), (f += 1), o.clear(), i.clear(), u.clear());
}
function d(e, t) {
    let r = o.get(t);
    if (null != r) return Promise.resolve(r);
    let a = i.get(t);
    if (null == a) {
        let r = u.get(t);
        if (null != r && performance.now() < r.retryAt) return Promise.reject(r.error);
        ((a = (async function (e, t) {
            let r = f;
            try {
                let n = await fetch(t);
                if (!n.ok) throw Error(`Void sound fetch failed with ${n.status}`);
                let a = await e.decodeAudioData(await n.arrayBuffer());
                return (r === f && (o.set(t, a), u.delete(t)), a);
            } catch (o) {
                var a, c;
                let e;
                throw (
                    r === f &&
                        ((a = t),
                        (c = o),
                        (e = u.get(a)?.backoff ?? new n.A(1e3, 6e4)),
                        u.set(a, {
                            backoff: e,
                            retryAt: performance.now() + e.fail(),
                            error: c instanceof Error ? c : Error(String(c)),
                        })),
                    o
                );
            } finally {
                r === f && i.delete(t);
            }
        })(e, t)),
            i.set(t, a));
    }
    return a;
}
async function p(e) {
    if ("running" !== e.state && "closed" !== e.state)
        try {
            await e.resume();
        } catch {}
}
function w(e) {
    return "running" === e.state && a.A.isVisible();
}
r.d(
    t,
    {},
    {
        H7: d,
        VD: function (e) {
            return o.get(e);
        },
        ky: p,
        n4: async function (e, t) {
            if (w(e)) return void t();
            if (!a.A.isVisible()) return;
            let r = performance.now();
            (await p(e), performance.now() - r <= 100 && w(e) && t());
        },
        u4: function () {
            ((c += 1), null != l && (clearTimeout(l), (l = null)));
            let e = !0;
            return () => {
                !e || ((e = !1), (c -= 1) > 0 || (l = setTimeout(s, 3e4)));
            };
        },
        wO: async function (e, t) {
            try {
                await d(e, t);
            } catch {}
        },
        zt: w,
    },
);
