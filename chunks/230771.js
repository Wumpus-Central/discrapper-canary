var r,
    o =
        (((r = {}).DIRECT = "direct"),
        (r.ROLE = "role"),
        (r.EVERYONE = "everyone"),
        (r.UNKNOWN = "unknown"),
        (r.LOW_IMPORTANCE = "lowImportance"),
        r);
let a = ["direct", "everyone", "role", "lowImportance"];
function i(e) {
    return a.find((t) => (e[t] ?? 0) > 0) ?? "unknown";
}
n.d(
    t,
    {},
    {
        U0: function (e) {
            let t = {};
            for (let n of e) t[n] = (t[n] ?? 0) + 1;
            return i(t);
        },
        eN: o,
        wF: i,
    },
);
