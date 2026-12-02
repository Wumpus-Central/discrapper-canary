e.d(n, { A: () => c });
var l = e(477900);
e(582128);
var i = e(683071),
    u = e(5377),
    r = e(258576),
    a = e(792996),
    s = e(838117);
function c(t) {
    let { projectId: n } = t,
        e = (0, s.Ay)(n),
        c = (0, s.cg)(n);
    if (null == e) return null;
    let d = e.updatesPaused;
    return (0, l.jsx)(i.w, {
        type: d || c?.status !== "failed" ? "info" : "critical",
        role: "none",
        title: a.intl.string(r.default["+QBNDE"]),
        message: `${(function (t, n) {
            let { sourceName: e } = t;
            return null == e
                ? a.intl.string(n ? r.default["5wuDGB"] : r.default.rxvuqx)
                : a.intl.formatToPlainString(n ? r.default.HHthpS : r.default.qpGg7d, { name: e });
        })(e, d)} ${(function (t, n) {
            if (n) return a.intl.string(r.default["uV/luq"]);
            if (null == t || null == t.atMs) return a.intl.string(r.default.gHndTq);
            let e = (0, u.i$)(new Date(t.atMs), "LLL");
            switch (t.status) {
                case "updated":
                    return a.intl.formatToPlainString(r.default["6rQ8So"], { time: e });
                case "failed":
                    return a.intl.formatToPlainString(r.default.HZnsMq, { time: e });
                case "held":
                    return a.intl.string(r.default.AwPHix);
                case "current":
                case "paused":
                    return a.intl.formatToPlainString(r.default.yc0AaP, { time: e });
            }
        })(c, d)}`,
    });
}
