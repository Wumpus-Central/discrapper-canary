var l = n(258576),
    a = n(792996);
function r(e) {
    switch (e) {
        case "simple":
            return l.default["/tlOR5"];
        case "balanced":
            return l.default.wNhuGQ;
        case "complex":
            return l.default.FxoUwB;
        default:
            return null;
    }
}
n.d(
    t,
    {},
    {
        Q7: function (e, t) {
            let n = r(t);
            return null != n ? { title: e, body: a.intl.string(n) } : { body: e };
        },
        bF: r,
        hW: { low: "Low", medium: "Medium", high: "High", xhigh: "Extra high", max: "Max" },
    },
);
