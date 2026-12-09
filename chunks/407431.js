e.d(l, { A: () => c });
var t = e(477900);
e(582128);
var a = e(683071),
    i = e(5377),
    u = e(258576),
    r = e(792996),
    s = e(838117);
function c(n) {
    let { projectId: l } = n,
        e = (0, s.Ay)(l),
        c = (0, s.cg)(l);
    if (null == e) return null;
    let o = e.updatesPaused;
    return (0, t.jsx)(a.w, {
        type: o || c?.status !== "failed" ? "info" : "critical",
        role: "none",
        title: r.intl.string(u.default["+QBNDE"]),
        message: `${(function (n, l) {
            let { sourceName: e } = n;
            return null == e
                ? r.intl.string(l ? u.default["5wuDGB"] : u.default.rxvuqx)
                : r.intl.formatToPlainString(l ? u.default.HHthpS : u.default.qpGg7d, { name: e });
        })(e, o)} ${(function (n, l) {
            if (l) return r.intl.string(u.default["uV/luq"]);
            if (null == n || null == n.atMs) return r.intl.string(u.default.gHndTq);
            let e = (0, i.i$)(new Date(n.atMs), "LLL");
            switch (n.status) {
                case "updated":
                    return r.intl.formatToPlainString(u.default["6rQ8So"], { time: e });
                case "failed":
                    return r.intl.formatToPlainString(u.default.HZnsMq, { time: e });
                case "held":
                    return r.intl.string(u.default.AwPHix);
                case "current":
                case "paused":
                    return r.intl.formatToPlainString(u.default.yc0AaP, { time: e });
            }
        })(c, o)}`,
    });
}
