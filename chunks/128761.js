t(321073);
var n = t(381849),
    r = t(5377),
    i = t(215380),
    a = t(146587);
function s(e) {
    let l = Date.parse(e);
    return Number.isNaN(l) ? null : l;
}
function u(e) {
    return (0, r.i$)(new Date(e), "LT");
}
function o(e) {
    return (0, r.i$)(new Date(e), "LLL");
}
function d(e) {
    let l = new Date(e);
    return (l.setHours(0, 0, 0, 0), l.getTime());
}
function c(e) {
    let l = e
        .replace(/^(Build|Turn):\s*/, "")
        .replace(/\s+/g, " ")
        .trim();
    return "" === l || "Deploy" === l
        ? null
        : /^Restore version [0-9a-f]{7,40}$/.test(l) || "Already at this version" === l
          ? a.intl.string(i.default.Vk8vB1)
          : l;
}
function f(e) {
    return a.intl.string("preview" === e ? i.default.Ebk40C : i.default.S65Rv3);
}
t.d(
    l,
    {},
    {
        FA: function (e) {
            return e.previewSha ?? e.entries[0]?.sha ?? null;
        },
        K1: f,
        KA: function (e, l) {
            return { shown: l ? e : e.slice(0, 3), collapsible: e.length > 3 };
        },
        Nc: function (e, l) {
            let t = o(l);
            return "stable" === e
                ? {
                      title: a.intl.string(i.default.G9wD92),
                      body: a.intl.formatToPlainString(i.default.vyxJO8, { time: t }),
                      confirmText: a.intl.string(i.default.kap49k),
                      critical: !0,
                  }
                : {
                      title: a.intl.string(i.default.rR8rgj),
                      body: a.intl.formatToPlainString(i.default.KfgzUO, { environment: f(e), time: t }),
                      confirmText: a.intl.string(i.default.XfeFw5),
                      critical: !1,
                  };
        },
        T4: function (e) {
            let l = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
                t = (function (e) {
                    let l = c(e);
                    if (null == l) {
                        let e = a.intl.string(i.default.sFC5fT);
                        return { short: e, full: e };
                    }
                    return { short: l.length > 90 ? `${l.slice(0, 89).trimEnd()}\u{2026}` : l, full: l };
                })(e);
            return l
                ? {
                      short: a.intl.formatToPlainString(i.default.Z4n6LX, { title: t.short }),
                      full: a.intl.formatToPlainString(i.default.Z4n6LX, { title: t.full }),
                  }
                : t;
        },
        YD: s,
        ag: c,
        fd: function (e, l, t) {
            let n = s(e.createdAt),
                r = t?.nowMs ?? Date.now(),
                c = t?.sharedDatabase ?? !1,
                f =
                    null != n
                        ? (function (e, l) {
                              let t = u(e),
                                  n = d(e),
                                  r = d(l);
                              if (n === r) return `${a.intl.string(i.default.CADyoV)}, ${t}`;
                              let s = new Date(r);
                              if ((s.setDate(s.getDate() - 1), n === s.getTime()))
                                  return `${a.intl.string(i.default.mghe4b)}, ${t}`;
                              let o = new Date(e).getFullYear() === new Date(l).getFullYear(),
                                  c = new Date(e).toLocaleDateString(a.intl.currentLocale, {
                                      month: "short",
                                      day: "numeric",
                                      year: o ? void 0 : "numeric",
                                  });
                              return `${c}, ${t}`;
                          })(n, r)
                        : null,
                m = null != n ? o(n) : null,
                { title: g, kind: h } = (function (e, l, t) {
                    switch (e.origin) {
                        case "auto_deploy": {
                            let n = (function (e, l) {
                                    if (l) {
                                        if ("stable" === e.deployEnvironment) return a.intl.string(i.default["4TpI2y"]);
                                        if ("preview" === e.deployEnvironment) return a.intl.string(i.default.NdyxPu);
                                    }
                                    return a.intl.string(i.default.kOm6hN);
                                })(e, t),
                                r = null != e.sourceSha ? l.get(e.sourceSha) : void 0;
                            if (null != r && "" !== r) return { title: r, kind: t ? n : null };
                            return { title: n, kind: null };
                        }
                        case "undo":
                            return { title: a.intl.string(i.default.VjJT5R), kind: null };
                        default: {
                            let l = e.label.trim();
                            if ("" === l || "Manual restore point" === l)
                                return { title: a.intl.string(i.default.NBvxo0), kind: null };
                            return { title: l, kind: a.intl.string(i.default.wVzCFS) };
                        }
                    }
                })(e, l, c);
            return {
                title: g,
                time: f,
                fullTime: m,
                restoreToMs: e.expired ? null : n,
                detail: [f, h].filter((e) => null != e).join(" \xb7 "),
            };
        },
        lG: function (e) {
            let l = s(e);
            return null == l
                ? { relative: null, absolute: null }
                : {
                      relative: (0, n.WR)({
                          seconds: Math.max(0, Math.round((Date.now() - l) / 1e3)),
                          getFormatter: n._e,
                      }),
                      absolute: (0, r.i$)(new Date(l), "LLL"),
                  };
        },
        nY: u,
        u4: function (e, l) {
            return l
                ? a.intl.string(i.default.h3WBgO)
                : a.intl.string("preview" === e ? i.default.cjJdqL : i.default.yLsAhA);
        },
        v9: function (e, l, t) {
            let n = [];
            for (let r of e) {
                let e = l(r),
                    s = null == e ? "unknown" : String(d(e)),
                    u = n[n.length - 1];
                null != u && u.key === s
                    ? u.items.push(r)
                    : n.push({
                          key: s,
                          label:
                              null == e
                                  ? null
                                  : (function (e, l) {
                                        let t = d(e),
                                            n = d(l);
                                        if (t === n) return a.intl.string(i.default.CADyoV);
                                        let r = new Date(n);
                                        if ((r.setDate(r.getDate() - 1), t === r.getTime()))
                                            return a.intl.string(i.default.mghe4b);
                                        let s = new Date(e).getFullYear() === new Date(l).getFullYear();
                                        return new Date(e).toLocaleDateString(a.intl.currentLocale, {
                                            weekday: "long",
                                            month: "long",
                                            day: "numeric",
                                            year: s ? void 0 : "numeric",
                                        });
                                    })(e, t),
                          items: [r],
                      });
            }
            return n;
        },
        y0: function (e, l) {
            let t = null;
            for (let n of l)
                "auto_deploy" === n.origin &&
                    "preview" === n.environment &&
                    "preview" === n.deployEnvironment &&
                    n.sourceSha === e.sha &&
                    !n.expired &&
                    (null == t || n.createdAt < t.createdAt) &&
                    (t = n);
            return t;
        },
    },
);
