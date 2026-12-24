l.d(n, { A: () => c });
var e = l(477900);
l(582128);
var r = l(683071),
    a = l(5377),
    u = l(215380),
    i = l(146587),
    s = l(60498);
function c(t) {
    let { projectId: n } = t,
        l = (0, s.Ay)(n),
        { lastSync: c, checking: o, manualPublish: f } = (0, s.cg)(n);
    if (null == l) return null;
    let d = l.updatesPaused,
        g = (function (t, n) {
            let { sourceName: l } = t;
            return null == l
                ? i.intl.string(n ? u.default["5wuDGB"] : u.default.rxvuqx)
                : i.intl.formatToPlainString(n ? u.default.HHthpS : u.default.qpGg7d, { name: l });
        })(l, d || f),
        b =
            f && !d
                ? null
                : (function (t, n) {
                      let l = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
                      if (n) return i.intl.string(u.default["uV/luq"]);
                      if (t?.status === "updating") return i.intl.string(u.default.sFOiWF);
                      if (l) return i.intl.string(u.default.ZZaGps);
                      if (null == t || null == t.atMs) return i.intl.string(u.default.gHndTq);
                      let e = (0, a.i$)(new Date(t.atMs), "LLL");
                      switch (t.status) {
                          case "updated":
                              return i.intl.formatToPlainString(u.default["6rQ8So"], { time: e });
                          case "failed":
                              return i.intl.formatToPlainString(u.default.HZnsMq, { time: e });
                          case "held":
                              return i.intl.string(u.default.AwPHix);
                          case "current":
                          case "paused":
                              return i.intl.formatToPlainString(u.default.yc0AaP, { time: e });
                      }
                  })(c, d, o);
    return (0, e.jsx)(r.w, {
        type: d || f || c?.status !== "failed" ? "info" : "critical",
        role: "none",
        title: i.intl.string(u.default["+QBNDE"]),
        message: null == b ? g : `${g} ${b}`,
    });
}
