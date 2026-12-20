l(321073);
var n = l(381849),
    r = l(5377),
    i = l(817784),
    a = l(146587);
function s(e) {
    let t = Date.parse(e);
    return Number.isNaN(t) ? null : t;
}
function u(e) {
    return (0, r.i$)(new Date(e), "LT");
}
function o(e) {
    return (0, r.i$)(new Date(e), "LLL");
}
function d(e) {
    let t = new Date(e);
    return (t.setHours(0, 0, 0, 0), t.getTime());
}
function c(e) {
    let t = e
        .replace(/^(Build|Turn):\s*/, "")
        .replace(/\s+/g, " ")
        .trim();
    return "" === t || "Deploy" === t
        ? null
        : /^Restore version [0-9a-f]{7,40}$/.test(t) || "Already at this version" === t
          ? a.intl.string(i.default.Vk8vB1)
          : t;
}
function f(e) {
    return a.intl.string("preview" === e ? i.default.Ebk40C : i.default.S65Rv3);
}
l.d(
    t,
    {},
    {
        FA: function (e) {
            return e.previewSha ?? e.entries[0]?.sha ?? null;
        },
        K1: f,
        KA: function (e, t) {
            return { shown: t ? e : e.slice(0, 3), collapsible: e.length > 3 };
        },
        Nc: function (e, t) {
            let l = o(t);
            return "stable" === e
                ? {
                      title: a.intl.string(i.default.G9wD92),
                      body: a.intl.formatToPlainString(i.default.vyxJO8, { time: l }),
                      confirmText: a.intl.string(i.default.kap49k),
                      critical: !0,
                  }
                : {
                      title: a.intl.string(i.default.rR8rgj),
                      body: a.intl.formatToPlainString(i.default.KfgzUO, { environment: f(e), time: l }),
                      confirmText: a.intl.string(i.default.XfeFw5),
                      critical: !1,
                  };
        },
        T4: function (e) {
            let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
                l = (function (e) {
                    let t = c(e);
                    if (null == t) {
                        let e = a.intl.string(i.default.sFC5fT);
                        return { short: e, full: e };
                    }
                    return { short: t.length > 90 ? `${t.slice(0, 89).trimEnd()}\u{2026}` : t, full: t };
                })(e);
            return t
                ? {
                      short: a.intl.formatToPlainString(i.default.Z4n6LX, { title: l.short }),
                      full: a.intl.formatToPlainString(i.default.Z4n6LX, { title: l.full }),
                  }
                : l;
        },
        YD: s,
        ag: c,
        fd: function (e, t, l) {
            let n = s(e.createdAt),
                r = l?.nowMs ?? Date.now(),
                c = l?.sharedDatabase ?? !1,
                f =
                    null != n
                        ? (function (e, t) {
                              let l = u(e),
                                  n = d(e),
                                  r = d(t);
                              if (n === r) return `${a.intl.string(i.default.CADyoV)}, ${l}`;
                              let s = new Date(r);
                              if ((s.setDate(s.getDate() - 1), n === s.getTime()))
                                  return `${a.intl.string(i.default.mghe4b)}, ${l}`;
                              let o = new Date(e).getFullYear() === new Date(t).getFullYear(),
                                  c = new Date(e).toLocaleDateString(a.intl.currentLocale, {
                                      month: "short",
                                      day: "numeric",
                                      year: o ? void 0 : "numeric",
                                  });
                              return `${c}, ${l}`;
                          })(n, r)
                        : null,
                h = null != n ? o(n) : null,
                { title: g, kind: m } = (function (e, t, l) {
                    switch (e.origin) {
                        case "auto_deploy": {
                            let n = (function (e, t) {
                                    if (t) {
                                        if ("stable" === e.deployEnvironment) return a.intl.string(i.default["4TpI2y"]);
                                        if ("preview" === e.deployEnvironment) return a.intl.string(i.default.NdyxPu);
                                    }
                                    return a.intl.string(i.default.kOm6hN);
                                })(e, l),
                                r = null != e.sourceSha ? t.get(e.sourceSha) : void 0;
                            if (null != r && "" !== r) return { title: r, kind: l ? n : null };
                            return { title: n, kind: null };
                        }
                        case "undo":
                            return { title: a.intl.string(i.default.VjJT5R), kind: null };
                        default: {
                            let t = e.label.trim();
                            if ("" === t || "Manual restore point" === t)
                                return { title: a.intl.string(i.default.NBvxo0), kind: null };
                            return { title: t, kind: a.intl.string(i.default.wVzCFS) };
                        }
                    }
                })(e, t, c);
            return {
                title: g,
                time: f,
                fullTime: h,
                restoreToMs: e.expired ? null : n,
                detail: [f, m].filter((e) => null != e).join(" \xb7 "),
            };
        },
        lG: function (e) {
            let t = s(e);
            return null == t
                ? { relative: null, absolute: null }
                : {
                      relative: (0, n.WR)({
                          seconds: Math.max(0, Math.round((Date.now() - t) / 1e3)),
                          getFormatter: n._e,
                      }),
                      absolute: (0, r.i$)(new Date(t), "LLL"),
                  };
        },
        nY: u,
        u4: function (e, t) {
            return t
                ? a.intl.string(i.default.h3WBgO)
                : a.intl.string("preview" === e ? i.default.cjJdqL : i.default.yLsAhA);
        },
        v9: function (e, t, l) {
            let n = [];
            for (let r of e) {
                let e = t(r),
                    s = null == e ? "unknown" : String(d(e)),
                    u = n[n.length - 1];
                null != u && u.key === s
                    ? u.items.push(r)
                    : n.push({
                          key: s,
                          label:
                              null == e
                                  ? null
                                  : (function (e, t) {
                                        let l = d(e),
                                            n = d(t);
                                        if (l === n) return a.intl.string(i.default.CADyoV);
                                        let r = new Date(n);
                                        if ((r.setDate(r.getDate() - 1), l === r.getTime()))
                                            return a.intl.string(i.default.mghe4b);
                                        let s = new Date(e).getFullYear() === new Date(t).getFullYear();
                                        return new Date(e).toLocaleDateString(a.intl.currentLocale, {
                                            weekday: "long",
                                            month: "long",
                                            day: "numeric",
                                            year: s ? void 0 : "numeric",
                                        });
                                    })(e, l),
                          items: [r],
                      });
            }
            return n;
        },
        y0: function (e, t) {
            let l = null;
            for (let n of t)
                "auto_deploy" === n.origin &&
                    "preview" === n.environment &&
                    "preview" === n.deployEnvironment &&
                    n.sourceSha === e.sha &&
                    !n.expired &&
                    (null == l || n.createdAt < l.createdAt) &&
                    (l = n);
            return l;
        },
    },
);
