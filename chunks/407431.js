l.d(n, { A: () => c });
var e = l(477900);
l(582128);
var r = l(683071),
    a = l(5377),
    u = l(334414),
    i = l(146587),
    s = l(60498);
function c(t) {
    let { projectId: n } = t,
        l = (0, s.Ay)(n),
        { lastSync: c, manualPublish: o } = (0, s.cg)(n);
    if (null == l) return null;
    let f = l.updatesPaused,
        d = (function (t, n) {
            let { sourceName: l } = t;
            return null == l
                ? i.intl.string(n ? u.default["5wuDGB"] : u.default.rxvuqx)
                : i.intl.formatToPlainString(n ? u.default.HHthpS : u.default.qpGg7d, { name: l });
        })(l, f || o),
        g =
            o && !f
                ? null
                : (function (t, n) {
                      if (n) return i.intl.string(u.default["uV/luq"]);
                      if (null == t || null == t.atMs) return i.intl.string(u.default.gHndTq);
                      let l = (0, a.i$)(new Date(t.atMs), "LLL");
                      switch (t.status) {
                          case "updated":
                              return i.intl.formatToPlainString(u.default["6rQ8So"], { time: l });
                          case "failed":
                              return i.intl.formatToPlainString(u.default.HZnsMq, { time: l });
                          case "held":
                              return i.intl.string(u.default.AwPHix);
                          case "current":
                          case "paused":
                              return i.intl.formatToPlainString(u.default.yc0AaP, { time: l });
                      }
                  })(c, f);
    return (0, e.jsx)(r.w, {
        type: f || o || c?.status !== "failed" ? "info" : "critical",
        role: "none",
        title: i.intl.string(u.default["+QBNDE"]),
        message: null == g ? d : `${d} ${g}`,
    });
}
