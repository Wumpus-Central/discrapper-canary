e.d(n, { A: () => d });
var l = e(477900);
e(582128);
var a = e(683071),
    u = e(5377),
    i = e(258576),
    r = e(146587),
    s = e(838117);
function d(t) {
    let { projectId: n } = t,
        e = (0, s.Ay)(n),
        { lastSync: d, manualPublish: f } = (0, s.cg)(n);
    if (null == e) return null;
    let c = e.updatesPaused,
        o = (function (t, n) {
            let { sourceName: e } = t;
            return null == e
                ? r.intl.string(n ? i.default["5wuDGB"] : i.default.rxvuqx)
                : r.intl.formatToPlainString(n ? i.default.HHthpS : i.default.qpGg7d, { name: e });
        })(e, c || f),
        g =
            f && !c
                ? null
                : (function (t, n) {
                      if (n) return r.intl.string(i.default["uV/luq"]);
                      if (null == t || null == t.atMs) return r.intl.string(i.default.gHndTq);
                      let e = (0, u.i$)(new Date(t.atMs), "LLL");
                      switch (t.status) {
                          case "updated":
                              return r.intl.formatToPlainString(i.default["6rQ8So"], { time: e });
                          case "failed":
                              return r.intl.formatToPlainString(i.default.HZnsMq, { time: e });
                          case "held":
                              return r.intl.string(i.default.AwPHix);
                          case "current":
                          case "paused":
                              return r.intl.formatToPlainString(i.default.yc0AaP, { time: e });
                      }
                  })(d, c);
    return (0, l.jsx)(a.w, {
        type: c || f || d?.status !== "failed" ? "info" : "critical",
        role: "none",
        title: r.intl.string(i.default["+QBNDE"]),
        message: null == g ? o : `${o} ${g}`,
    });
}
