n.d(e, { A: () => c });
var l = n(477900);
n(582128);
var a = n(683071),
    u = n(5377),
    i = n(215380),
    r = n(146587),
    s = n(60498);
function c(t) {
    let { projectId: e } = t,
        n = (0, s.Ay)(e),
        { lastSync: c, checking: d, manualPublish: f } = (0, s.cg)(e);
    if (null == n) return null;
    let o = n.updatesPaused,
        p = (function (t, e) {
            let { sourceName: n } = t;
            return null == n
                ? r.intl.string(e ? i.default["5wuDGB"] : i.default.rxvuqx)
                : r.intl.formatToPlainString(e ? i.default.HHthpS : i.default.qpGg7d, { name: n });
        })(n, o || f),
        h =
            f && !o
                ? null
                : (function (t, e) {
                      let n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
                      if (e) return r.intl.string(i.default["uV/luq"]);
                      if (t?.status === "updating") return r.intl.string(i.default.sFOiWF);
                      if (n) return r.intl.string(i.default.ZZaGps);
                      if (null == t || null == t.atMs) return r.intl.string(i.default.gHndTq);
                      let l = (0, u.i$)(new Date(t.atMs), "LLL");
                      switch (t.status) {
                          case "updated":
                              return r.intl.formatToPlainString(i.default["6rQ8So"], { time: l });
                          case "failed":
                              return r.intl.formatToPlainString(i.default.HZnsMq, { time: l });
                          case "held":
                              return r.intl.string(i.default.AwPHix);
                          case "current":
                          case "paused":
                              return r.intl.formatToPlainString(i.default.yc0AaP, { time: l });
                      }
                  })(c, o, d);
    return (0, l.jsx)(a.w, {
        type: o || f || c?.status !== "failed" ? "info" : "critical",
        role: "none",
        title: r.intl.string(i.default["+QBNDE"]),
        message: null == h ? p : `${p} ${h}`,
    });
}
