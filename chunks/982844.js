var i,
    r = n(956518),
    a = n(744230),
    s = n(559447),
    l = n(645131),
    o = n(296872),
    d =
        (((i = {}).SKIPPED = "skipped"),
        (i.CACHED = "cached"),
        (i.IN_FLIGHT = "in_flight"),
        (i.FETCHED = "fetched"),
        (i.HOVER_PREFETCHED = "hover_prefetched"),
        (i.HOVER_IN_FLIGHT = "hover_in_flight"),
        i);
let u = new Set(),
    c = new Set(),
    _ = new Set();
async function E(e) {
    try {
        await (0, s.yr)(e);
    } catch {
        throw new a.A(a.A.Reasons.CSP_UNAVAILABLE);
    }
}
function f(e) {
    let t = (0, r.Ay)(e);
    return null != t ? (0, r.S)(t) : null;
}
n.d(
    t,
    {},
    {
        Ay: async function (e, t) {
            if (!(0, o.ac)("loadEmbeddedAppCSPForLaunch", t)) return "skipped";
            let n = f(e);
            if (null == n) return "skipped";
            let i = u.delete(n);
            if (null != l.A.getPolicy(n)) return i ? "hover_prefetched" : "cached";
            let r = (0, s.h2)(n),
                a = c.has(n);
            try {
                await E(n);
            } catch (t) {
                if (!a) throw t;
                let e = (0, s.h2)(n);
                return (await E(n), e ? "in_flight" : "fetched");
            }
            return r ? (i ? "hover_in_flight" : "in_flight") : "fetched";
        },
        eA: function (e) {
            let t = f(e);
            null == t ||
                _.has(t) ||
                !(0, o.ac)("prefetchEmbeddedAppCSPOnHover", { autoTrackExposure: !1 }) ||
                null != l.A.getPolicy(t) ||
                (0, s.h2)(t) ||
                (_.add(t),
                u.add(t),
                (async function (e) {
                    c.add(e);
                    try {
                        await (0, s.yr)(e);
                    } catch {
                        u.delete(e);
                    } finally {
                        c.delete(e);
                    }
                })(t));
        },
        jv: d,
        pl: function (e) {
            let t = f(e);
            return null != t ? (0, s.Fb)(t) : null;
        },
    },
);
