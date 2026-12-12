n(321073);
var r = n(41797);
function l(e) {
    return e.spans.find((e) => null == e.parent) ?? null;
}
function i(e) {
    return e.spans.every((e) => null != e.end);
}
function s(e) {
    return !e.live && !i(e);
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
        l = e.attrs?.cmd ?? e.attrs?.model ?? e.attrs?.label;
    return { service: n, operation: "string" == typeof l && "" !== l ? `${r} \xb7 ${l}` : r };
}
function p(e, t) {
    let n = new Set();
    return (
        !(function e(r) {
            for (let l of (r.children.length > 0 && t(r) && n.add(r.key), r.children)) e(l);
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
function g(e, t, n, r) {
    let l = t
            .map((t) => [Math.max(t.start, n), Math.min(f(e, t), r)])
            .filter((e) => {
                let [t, n] = e;
                return n > t;
            })
            .sort((e, t) => e[0] - t[0]),
        i = 0,
        s = -1 / 0;
    for (let [e, t] of l) t <= s || ((i += t - Math.max(e, s)), (s = t));
    return i;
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
        JQ: i,
        N5: c,
        Sj: o,
        TK: function (e, t) {
            let n = h(e);
            function i(e) {
                return !n.has(e.id) && null != e.end && null == e.error;
            }
            let s = l(e);
            if (null == s) return null;
            let a = (function l(s, a, o, d) {
                    let u = s[0],
                        p = Math.min(...s.map((e) => e.start)),
                        h = Math.max(...s.map((t) => f(e, t))),
                        E = s.map((t) => f(e, t) - t.start),
                        m = 1 === s.length ? (n.get(u.id) ?? []) : [],
                        T = 1 === s.length && null != u.marker,
                        S = T && null != e.ended_at && "end" === u.marker,
                        C = null != e.ended_at && p >= e.ended_at,
                        { service: y, operation: R } = c(u),
                        A = t.categorize(u, y),
                        O = {
                            key: 1 === s.length ? `span-${u.id}` : `fold-${u.id}`,
                            depth: a,
                            span: u,
                            count: s.length,
                            start: p,
                            end: h,
                            totalMs: E.reduce((e, t) => e + t, 0),
                            maxMs: Math.max(...E),
                            selfMs: h - p - g(e, m, p, h),
                            running: null == u.end,
                            failed: null != u.error,
                            parallel: s.some((t) =>
                                o.some((n) => {
                                    var r, l, i;
                                    return (
                                        !s.includes(n) &&
                                        ((r = e), (l = t), (i = n), l.start < f(r, i) && i.start < f(r, l))
                                    );
                                }),
                            ),
                            outlivedParent: h > d && !C,
                            service: y,
                            operation: R,
                            category: A,
                            colorSlot: (0, r.bF)(t, A),
                            significant: !1,
                            marker: T,
                            endMark: S,
                            children: [],
                            descendants: 0,
                        },
                        N = new Map();
                    for (let e of m) i(e) && N.set(_(e), (N.get(_(e)) ?? 0) + 1);
                    let U = new Set(),
                        b = O.marker ? 1 / 0 : h;
                    for (let e of m) {
                        let t = _(e);
                        if (i(e) && (N.get(t) ?? 0) >= 4) {
                            if (U.has(t)) continue;
                            U.add(t);
                            let e = m.filter((e) => i(e) && _(e) === t);
                            O.children.push(l(e, a + 1, m, b));
                        } else O.children.push(l([e], a + 1, m, b));
                    }
                    return ((O.descendants = O.children.reduce((e, t) => e + t.count + t.descendants, 0)), O);
                })([s], 0, [], 1 / 0),
                o = 0.1 * (a.end - a.start);
            return (
                u(a, (e) => {
                    e.significant = e.marker || d(e) >= o;
                }),
                a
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
        W7: function (e) {
            let t = h(e),
                n = e.ended_at ?? 1 / 0;
            return new Map(
                e.spans.map((r) => {
                    let l = Math.min(r.start, n),
                        i = Math.min(f(e, r), n);
                    return [r.id, i - l - g(e, t.get(r.id) ?? [], l, i)];
                }),
            );
        },
        _0: function (e, t, n) {
            let r = [...a(t).collapsed].filter((e) => !n.has(e));
            return 0 === r.length ? e : { ...e, collapsed: new Set([...e.collapsed, ...r]) };
        },
        bM: l,
        dj: function (e) {
            return Math.max(1, ...e.spans.map((t) => f(e, t)));
        },
        hB: a,
        lQ: function (e) {
            return e.spans.some((e) => null != e.error) || l(e)?.attrs?.ok === !1 || s(e)
                ? "error"
                : i(e)
                  ? "ok"
                  : "running";
        },
        lp: s,
        nF: function (e) {
            let t = e / 6,
                n = 10 ** Math.floor(Math.log10(t)),
                r = [1, 2, 5, 10].map((e) => e * n).find((e) => e >= t) ?? t,
                l = [];
            for (let t = 0; t <= e; t += r) l.push(t);
            return l;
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
                    let l = t.revealed.has(r.key),
                        i = [];
                    function s() {
                        (1 === i.length
                            ? e(i[0])
                            : i.length > 1 &&
                              n.push({
                                  kind: "smaller",
                                  key: `smaller-${i[0].key}`,
                                  parentKey: r.key,
                                  depth: r.depth + 1,
                                  count: i.reduce((e, t) => e + t.count, 0),
                                  start: Math.min(...i.map((e) => e.start)),
                                  end: Math.max(...i.map((e) => e.end)),
                                  totalMs: i.reduce((e, t) => e + d(t), 0),
                              }),
                            (i = []));
                    }
                    for (let t of r.children) l || t.significant ? (s(), e(t)) : i.push(t);
                    s();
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
