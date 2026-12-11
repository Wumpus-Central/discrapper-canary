var r = n(258576),
    l = n(146587);
function a(e) {
    switch (e) {
        case "simple":
            return r.default["/tlOR5"];
        case "balanced":
            return r.default.wNhuGQ;
        case "complex":
            return r.default.FxoUwB;
        default:
            return null;
    }
}
n.d(
    t,
    {},
    {
        Q7: function (e, t) {
            let n = a(t);
            return null != n ? { title: e, body: l.intl.string(n) } : { body: e };
        },
        bF: a,
        hW: { low: "Low", medium: "Medium", high: "High", xhigh: "Extra high", max: "Max" },
    },
);
