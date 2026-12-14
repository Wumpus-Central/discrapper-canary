l(321073);
var n = l(381849),
    i = l(5377),
    a = l(258576),
    r = l(146587);
function u(e) {
    let t = Date.parse(e);
    return Number.isNaN(t) ? null : t;
}
function s(e) {
    return (0, i.i$)(new Date(e), "LLL");
}
function o(e) {
    let t = new Date(e);
    return (t.setHours(0, 0, 0, 0), t.getTime());
}
function d(e) {
    return r.intl.string("preview" === e ? a.default.Ebk40C : a.default.S65Rv3);
}
l.d(
    t,
    {},
    {
        FA: function (e) {
            return e.previewSha ?? e.entries[0]?.sha ?? null;
        },
        K1: d,
        KA: function (e, t) {
            return { shown: t ? e : e.slice(0, 3), collapsible: e.length > 3 };
        },
        Nc: function (e, t) {
            let l = s(t);
            return "stable" === e
                ? {
                      title: r.intl.string(a.default.G9wD92),
                      body: r.intl.formatToPlainString(a.default.vyxJO8, { time: l }),
                      confirmText: r.intl.string(a.default.kap49k),
                      critical: !0,
                  }
                : {
                      title: r.intl.string(a.default.rR8rgj),
                      body: r.intl.formatToPlainString(a.default.KfgzUO, { environment: d(e), time: l }),
                      confirmText: r.intl.string(a.default.XfeFw5),
                      critical: !1,
                  };
        },
        T4: function (e) {
            let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
                l = (function (e) {
                    let t = e
                        .replace(/^(Build|Turn):\s*/, "")
                        .replace(/\s+/g, " ")
                        .trim();
                    if ("" === t || "Deploy" === t) {
                        let e = r.intl.string(a.default.sFC5fT);
                        return { short: e, full: e };
                    }
                    if (/^Restore version [0-9a-f]{7,40}$/.test(t) || "Already at this version" === t) {
                        let e = r.intl.string(a.default.Vk8vB1);
                        return { short: e, full: e };
                    }
                    return { short: t.length > 90 ? `${t.slice(0, 89).trimEnd()}\u{2026}` : t, full: t };
                })(e);
            return t
                ? {
                      short: r.intl.formatToPlainString(a.default.Z4n6LX, { title: l.short }),
                      full: r.intl.formatToPlainString(a.default.Z4n6LX, { title: l.full }),
                  }
                : l;
        },
        YD: u,
        fd: function (e, t) {
            let l = u(e.createdAt),
                n = null != e.sourceSha ? t.get(e.sourceSha) : void 0;
            return {
                title: (function (e) {
                    switch (e.origin) {
                        case "auto_deploy":
                            if ("stable" === e.deployEnvironment) return r.intl.string(a.default["4TpI2y"]);
                            if ("preview" === e.deployEnvironment) return r.intl.string(a.default.NdyxPu);
                            return r.intl.string(a.default["4JCH6A"]);
                        case "undo":
                            return r.intl.string(a.default.VjJT5R);
                        default: {
                            let t = e.label.trim();
                            return "" === t || "Manual restore point" === t
                                ? r.intl.string(a.default.ObcM6b)
                                : r.intl.formatToPlainString(a.default["UKyQ+E"], { label: t });
                        }
                    }
                })(e),
                restoreToMs: e.expired ? null : l,
                detail: [
                    null != l ? s(l) : null,
                    null != n ? r.intl.formatToPlainString(a.default.V7YNvf, { title: n }) : null,
                ]
                    .filter((e) => null != e)
                    .join(" \xb7 "),
            };
        },
        lG: function (e) {
            let t = u(e);
            return null == t
                ? { relative: null, absolute: null }
                : {
                      relative: (0, n.WR)({
                          seconds: Math.max(0, Math.round((Date.now() - t) / 1e3)),
                          getFormatter: n._e,
                      }),
                      absolute: (0, i.i$)(new Date(t), "LLL"),
                  };
        },
        nY: function (e) {
            return (0, i.i$)(new Date(e), "LT");
        },
        u4: function (e, t) {
            return t
                ? r.intl.string(a.default.h3WBgO)
                : r.intl.string("preview" === e ? a.default.cjJdqL : a.default.yLsAhA);
        },
        v9: function (e, t, l) {
            let n = [];
            for (let i of e) {
                let e = t(i),
                    u = null == e ? "unknown" : String(o(e)),
                    s = n[n.length - 1];
                null != s && s.key === u
                    ? s.items.push(i)
                    : n.push({
                          key: u,
                          label:
                              null == e
                                  ? null
                                  : (function (e, t) {
                                        let l = o(e),
                                            n = o(t);
                                        if (l === n) return r.intl.string(a.default.CADyoV);
                                        let i = new Date(n);
                                        if ((i.setDate(i.getDate() - 1), l === i.getTime()))
                                            return r.intl.string(a.default.mghe4b);
                                        let u = new Date(e).getFullYear() === new Date(t).getFullYear();
                                        return new Date(e).toLocaleDateString(r.intl.currentLocale, {
                                            weekday: "long",
                                            month: "long",
                                            day: "numeric",
                                            year: u ? void 0 : "numeric",
                                        });
                                    })(e, l),
                          items: [i],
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
