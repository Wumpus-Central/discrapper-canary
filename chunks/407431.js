n.d(e, { A: () => c });
var l = n(477900);
n(582128);
var a = n(683071),
    i = n(5377),
    r = n(215380),
    u = n(146587),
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
                ? u.intl.string(e ? r.default["5wuDGB"] : r.default.rxvuqx)
                : u.intl.formatToPlainString(e ? r.default.HHthpS : r.default.qpGg7d, { name: n });
        })(n, o || f),
        h =
            f && !o
                ? null
                : (function (t, e) {
                      let n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
                      if (e) return u.intl.string(r.default["uV/luq"]);
                      if (t?.status === "updating") return u.intl.string(r.default.sFOiWF);
                      if (n) return u.intl.string(r.default.ZZaGps);
                      if (null == t || null == t.atMs) return u.intl.string(r.default.gHndTq);
                      let l = (0, i.i$)(new Date(t.atMs), "LLL");
                      switch (t.status) {
                          case "updated":
                              return u.intl.formatToPlainString(r.default["6rQ8So"], { time: l });
                          case "failed":
                              return u.intl.formatToPlainString(r.default.HZnsMq, { time: l });
                          case "held":
                              return u.intl.string(r.default.AwPHix);
                          case "current":
                          case "paused":
                              return u.intl.formatToPlainString(r.default.yc0AaP, { time: l });
                      }
                  })(c, o, d);
    return (0, l.jsx)(a.w, {
        type: o || f || c?.status !== "failed" ? "info" : "critical",
        role: "none",
        title: u.intl.string(r.default["+QBNDE"]),
        message: null == h ? p : `${p} ${h}`,
    });
}
