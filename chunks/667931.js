n(321073);
var r = n(41797);
function s(e) {
    return e.spans.find((e) => null == e.parent) ?? null;
}
function l(e) {
    return e.spans.every((e) => null != e.end);
}
function i(e) {
    return !e.live && !l(e);
}
function a(e) {
    return { collapsed: p(e, (e) => e.depth > 0 && !e.children.some((e) => e.significant)), revealed: new Set() };
}
function o(e) {
    return null == e
        ? ""
        : Object.entries(e)
              .map((e) => {
                  let [t, n] = e;
                  return !0 === n ? t : `${t}=${String(n)}`;
              })
              .join(" ");
}
function d(e) {
    return e.count > 1 ? e.totalMs : e.end - e.start;
}
function u(e, t) {
    for (let n of (t(e), e.children)) u(n, t);
}
function c(e) {
    let t = e.name.search(/[.:]/),
        n = -1 === t ? e.name : e.name.slice(0, t),
        r = (-1 === t ? "" : e.name.slice(t + 1))
            .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
            .replace(/_/g, " ")
            .toLowerCase(),
        s = e.attrs?.cmd ?? e.attrs?.model ?? e.attrs?.label ?? e.attrs?.summary;
    return { service: n, operation: "string" == typeof s && "" !== s ? `${r} \xb7 ${s}` : r };
}
function p(e, t) {
    let n = new Set();
    return (
        !(function e(r) {
            for (let s of (r.children.length > 0 && t(r) && n.add(r.key), r.children)) e(s);
        })(e),
        n
    );
}
function _(e) {
    return `${e.name} ${o(e.attrs)}`;
}
function h(e) {
    let t = new Map();
    for (let n of e.spans) {
        let e = t.get(n.parent) ?? [];
        (e.push(n), t.set(n.parent, e));
    }
    for (let e of t.values()) e.sort((e, t) => e.start - t.start);
    return t;
}
function f(e, t) {
    return t.end ?? e.as_of;
}
function E(e, t, n, r) {
    let s = t
            .map((t) => [Math.max(t.start, n), Math.min(f(e, t), r)])
            .filter((e) => {
                let [t, n] = e;
                return n > t;
            })
            .sort((e, t) => e[0] - t[0]),
        l = 0,
        i = -1 / 0;
    for (let [e, t] of s) t <= i || ((l += t - Math.max(e, i)), (i = t));
    return l;
}
n.d(
    t,
    {},
    {
        H$: function (e, t) {
            let n = new Set(e.collapsed),
                r = new Set(e.revealed);
            return (
                u(t, (e) => {
                    (n.delete(e.key), r.add(e.key));
                }),
                { collapsed: n, revealed: r }
            );
        },
        IE: function (e, t) {
            let n = null;
            return (
                u(e, (e) => {
                    e.key === t && (n = e);
                }),
                n
            );
        },
        JQ: l,
        N5: c,
        Sj: o,
        TK: function (e, t) {
            let n = h(e);
            function l(e) {
                return e.browserPhase ? (n.get(e.id) ?? []).flatMap(l) : [e];
            }
            function i(e) {
                return e.requestTiming?.phases == null && !n.has(e.id) && null != e.end && null == e.error;
            }
            let a = s(e);
            if (null == a) return null;
            let o = (function s(a, o, d, u) {
                    let p = a[0],
                        h = Math.min(...a.map((e) => e.start)),
                        g = Math.max(...a.map((t) => f(e, t))),
                        T = a.map((t) => f(e, t) - t.start),
                        S = 1 === a.length ? (n.get(p.id) ?? []) : [],
                        C = null == p.requestTiming ? S : S.flatMap(l),
                        m = 1 === a.length && null != p.marker,
                        R = m && null != e.ended_at && "end" === p.marker,
                        A = null != e.ended_at && h >= e.ended_at,
                        { service: O, operation: U } = c(p),
                        y = t.categorize(p, O),
                        N = {
                            key: 1 === a.length ? `span-${p.id}` : `fold-${p.id}`,
                            depth: o,
                            span: p,
                            count: a.length,
                            start: h,
                            end: g,
                            totalMs: T.reduce((e, t) => e + t, 0),
                            maxMs: Math.max(...T),
                            selfMs: g - h - E(e, C, h, g),
                            running: null == p.end,
                            failed: null != p.error,
                            parallel: a.some((t) =>
                                d.some((n) => {
                                    var r, s, l;
                                    return (
                                        !a.includes(n) &&
                                        ((r = e), (s = t), (l = n), s.start < f(r, l) && l.start < f(r, s))
                                    );
                                }),
                            ),
                            outlivedParent: g > u && !A,
                            service: O,
                            operation: U,
                            category: y,
                            colorSlot: (0, r.bF)(t, y),
                            significant: !1,
                            marker: m,
                            endMark: R,
                            children: [],
                            descendants: 0,
                        },
                        w = new Map();
                    for (let e of C) i(e) && w.set(_(e), (w.get(_(e)) ?? 0) + 1);
                    let v = new Set(),
                        b = N.marker ? 1 / 0 : g;
                    for (let e of C) {
                        let t = _(e);
                        if (i(e) && (w.get(t) ?? 0) >= 4) {
                            if (v.has(t)) continue;
                            v.add(t);
                            let e = C.filter((e) => i(e) && _(e) === t);
                            N.children.push(s(e, o + 1, C, b));
                        } else N.children.push(s([e], o + 1, C, b));
                    }
                    return ((N.descendants = N.children.reduce((e, t) => e + t.count + t.descendants, 0)), N);
                })([a], 0, [], 1 / 0),
                p = 0.1 * (o.end - o.start);
            return (
                u(o, (e) => {
                    e.significant = e.marker || d(e) >= p;
                }),
                o
            );
        },
        TN: function (e, t) {
            if (!e.collapsed.has(t.key)) return { ...e, collapsed: new Set(e.collapsed).add(t.key) };
            let n = new Set(e.collapsed);
            return (
                n.delete(t.key),
                {
                    collapsed: n,
                    revealed: t.children.some((e) => e.significant) ? e.revealed : new Set(e.revealed).add(t.key),
                }
            );
        },
        W7: function (e, t) {
            let n = h(e),
                r = e.ended_at ?? 1 / 0;
            function s(t) {
                return [Math.min(t.start, r), Math.min(f(e, t), r)];
            }
            let l = new Map(
                e.spans.map((t) => {
                    let [r, l] = s(t);
                    return [t.id, l - r - E(e, n.get(t.id) ?? [], r, l)];
                }),
            );
            if (null != t)
                for (let e of n.get(null) ?? [])
                    !(function e(r) {
                        if (t?.within(r) === !0)
                            return void (function (e, t, r) {
                                let i = (function e(t) {
                                        return [t, ...(n.get(t.id) ?? []).flatMap(e)];
                                    })(e),
                                    a = new Map(i.map((e) => [e.id, e]));
                                function o(t) {
                                    let n = t === e || null == t.parent ? void 0 : a.get(t.parent);
                                    return null == n ? [t] : [...o(n), t];
                                }
                                function d(e) {
                                    let [t, n] = s(e);
                                    return n - t;
                                }
                                for (let e of i) l.set(e.id, 0);
                                let u = [...new Set(i.flatMap(s))].sort((e, t) => e - t);
                                for (let e = 0; e + 1 < u.length; e++) {
                                    let n = i.filter((t) => {
                                            let [n, r] = s(t);
                                            return n <= u[e] && r >= u[e + 1];
                                        }),
                                        a = new Set(n.map((e) => e.parent)),
                                        c = n
                                            .filter((e) => !a.has(e.id))
                                            .reduce(
                                                (e, n) =>
                                                    null == e ||
                                                    (function (e, n) {
                                                        if (t(e) !== t(n)) return t(e) < t(n);
                                                        let [s, l] = [o(e), o(n)],
                                                            i = s.findIndex((e, t) => e !== l[t]),
                                                            a = d(s[i] ?? e) - d(l[i] ?? n);
                                                        return Math.abs(a) >= 0.001 ? a > 0 : r(e) && !r(n);
                                                    })(n, e)
                                                        ? n
                                                        : e,
                                                null,
                                            );
                                    null != c && l.set(c.id, (l.get(c.id) ?? 0) + u[e + 1] - u[e]);
                                }
                            })(r, t.rank ?? (() => 0), t.wins ?? (() => !1));
                        for (let t of n.get(r.id) ?? []) e(t);
                    })(e);
            return l;
        },
        _0: function (e, t, n) {
            let r = [...a(t).collapsed].filter((e) => !n.has(e));
            return 0 === r.length ? e : { ...e, collapsed: new Set([...e.collapsed, ...r]) };
        },
        bM: s,
        dj: function (e) {
            return Math.max(1, ...e.spans.map((t) => f(e, t)));
        },
        hB: a,
        lQ: function (e) {
            return e.spans.some((e) => null != e.error) || s(e)?.attrs?.ok === !1 || i(e)
                ? "error"
                : l(e)
                  ? "ok"
                  : "running";
        },
        lp: i,
        nF: function (e) {
            let t = e / 6,
                n = 10 ** Math.floor(Math.log10(t)),
                r = [1, 2, 5, 10].map((e) => e * n).find((e) => e >= t) ?? t,
                s = [];
            for (let t = 0; t <= e; t += r) s.push(t);
            return s;
        },
        rQ: function (e) {
            return { collapsed: p(e, (e) => e.depth > 0), revealed: new Set() };
        },
        vH: function (e) {
            return { collapsed: new Set(), revealed: p(e, () => !0) };
        },
        wu: function (e, t) {
            let n = [];
            return (
                !(function e(r) {
                    if ((n.push({ kind: "node", key: r.key, node: r }), t.collapsed.has(r.key))) return;
                    let s = t.revealed.has(r.key),
                        l = [];
                    function i() {
                        (1 === l.length
                            ? e(l[0])
                            : l.length > 1 &&
                              n.push({
                                  kind: "smaller",
                                  key: `smaller-${l[0].key}`,
                                  parentKey: r.key,
                                  depth: r.depth + 1,
                                  count: l.reduce((e, t) => e + t.count, 0),
                                  start: Math.min(...l.map((e) => e.start)),
                                  end: Math.max(...l.map((e) => e.end)),
                                  totalMs: l.reduce((e, t) => e + d(t), 0),
                              }),
                            (l = []));
                    }
                    for (let t of r.children) s || t.significant ? (i(), e(t)) : l.push(t);
                    i();
                })(e),
                n
            );
        },
        x7: function (e) {
            let t = new Set();
            return (u(e, (e) => t.add(e.key)), t);
        },
    },
);
