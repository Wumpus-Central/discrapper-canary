(n.d(t, { s: () => r }), n(323874), n(14289), n(35956));
var i = n(430593);
function r(e) {
    let t,
        n = i.A.getGrant();
    if (null == n) return e;
    try {
        t = new URL(e);
    } catch {
        return e;
    }
    return (t.searchParams.set("discord_trace_grant", n), t.toString());
}
