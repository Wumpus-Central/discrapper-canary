var i,
    r =
        (((i = {}).DIRECT = "direct"),
        (i.ROLE = "role"),
        (i.EVERYONE = "everyone"),
        (i.UNKNOWN = "unknown"),
        (i.LOW_IMPORTANCE = "lowImportance"),
        i);
let a = ["direct", "everyone", "role", "lowImportance"];
function s(e) {
    return a.find((t) => (e[t] ?? 0) > 0) ?? "unknown";
}
n.d(
    t,
    {},
    {
        U0: function (e) {
            let t = {};
            for (let n of e) t[n] = (t[n] ?? 0) + 1;
            return s(t);
        },
        eN: r,
        wF: s,
    },
);
