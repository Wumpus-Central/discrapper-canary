var a = r(258576),
    n = r(792996);
function i(e) {
    switch (e) {
        case "simple":
            return a.default["/tlOR5"];
        case "balanced":
            return a.default.wNhuGQ;
        case "complex":
            return a.default.FxoUwB;
        default:
            return null;
    }
}
r.d(
    t,
    {},
    {
        Q7: function (e, t) {
            let r = i(t);
            return null != r ? { title: e, body: n.intl.string(r) } : { body: e };
        },
        bF: i,
        hW: { low: "Low", medium: "Medium", high: "High", xhigh: "Extra high", max: "Max" },
    },
);
