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
let c = new Set(),
    u = new Set(),
    _ = new Set();
async function E(e) {
    try {
        await (0, s.yr)(e);
    } catch {
        throw new a.A(a.A.Reasons.CSP_UNAVAILABLE);
    }
}
function A(e) {
    let t = (0, r.Ay)(e);
    return null != t ? (0, r.S)(t) : null;
}
n.d(
    t,
    {},
    {
        Ay: async function (e) {
            if (!(0, o.ac)("loadEmbeddedAppCSPForLaunch")) return "skipped";
            let t = A(e);
            if (null == t) return "skipped";
            let n = c.delete(t);
            if (null != l.A.getPolicy(t)) return n ? "hover_prefetched" : "cached";
            let i = (0, s.h2)(t),
                r = u.has(t);
            try {
                await E(t);
            } catch (n) {
                if (!r) throw n;
                let e = (0, s.h2)(t);
                return (await E(t), e ? "in_flight" : "fetched");
            }
            return i ? (n ? "hover_in_flight" : "in_flight") : "fetched";
        },
        eA: function (e) {
            let t = A(e);
            null == t ||
                _.has(t) ||
                !(0, o.ac)("prefetchEmbeddedAppCSPOnHover", { autoTrackExposure: !1 }) ||
                null != l.A.getPolicy(t) ||
                (0, s.h2)(t) ||
                (_.add(t),
                c.add(t),
                (async function (e) {
                    u.add(e);
                    try {
                        await (0, s.yr)(e);
                    } catch {
                        c.delete(e);
                    } finally {
                        u.delete(e);
                    }
                })(t));
        },
        jv: d,
        pl: function (e) {
            let t = A(e);
            return null != t ? (0, s.Fb)(t) : null;
        },
    },
);
