e.d(n, { A: () => d });
var u = e(477900);
e(582128);
var r = e(683071),
    l = e(5377),
    a = e(258576),
    i = e(146587),
    s = e(838117);
function d(t) {
    let { projectId: n } = t,
        e = (0, s.Ay)(n),
        d = (0, s.cg)(n);
    if (null == e) return null;
    let f = e.updatesPaused;
    return (0, u.jsx)(r.w, {
        type: f || d?.status !== "failed" ? "info" : "critical",
        role: "none",
        title: i.intl.string(a.default["+QBNDE"]),
        message: `${(function (t, n) {
            let { sourceName: e } = t;
            return null == e
                ? i.intl.string(n ? a.default["5wuDGB"] : a.default.rxvuqx)
                : i.intl.formatToPlainString(n ? a.default.HHthpS : a.default.qpGg7d, { name: e });
        })(e, f)} ${(function (t, n) {
            if (n) return i.intl.string(a.default["uV/luq"]);
            if (null == t || null == t.atMs) return i.intl.string(a.default.gHndTq);
            let e = (0, l.i$)(new Date(t.atMs), "LLL");
            switch (t.status) {
                case "updated":
                    return i.intl.formatToPlainString(a.default["6rQ8So"], { time: e });
                case "failed":
                    return i.intl.formatToPlainString(a.default.HZnsMq, { time: e });
                case "held":
                    return i.intl.string(a.default.AwPHix);
                case "current":
                case "paused":
                    return i.intl.formatToPlainString(a.default.yc0AaP, { time: e });
            }
        })(d, f)}`,
    });
}
