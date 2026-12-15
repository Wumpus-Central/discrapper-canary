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
                return !n.has(e.id) && null != e.end && null == e.error;
            }
            let i = s(e);
            if (null == i) return null;
            let a = (function s(i, a, o, d) {
                    let u = i[0],
                        p = Math.min(...i.map((e) => e.start)),
                        h = Math.max(...i.map((t) => f(e, t))),
                        g = i.map((t) => f(e, t) - t.start),
                        T = 1 === i.length ? (n.get(u.id) ?? []) : [],
                        S = 1 === i.length && null != u.marker,
                        C = S && null != e.ended_at && "end" === u.marker,
                        m = null != e.ended_at && p >= e.ended_at,
                        { service: R, operation: A } = c(u),
                        O = t.categorize(u, R),
                        y = {
                            key: 1 === i.length ? `span-${u.id}` : `fold-${u.id}`,
                            depth: a,
                            span: u,
                            count: i.length,
                            start: p,
                            end: h,
                            totalMs: g.reduce((e, t) => e + t, 0),
                            maxMs: Math.max(...g),
                            selfMs: h - p - E(e, T, p, h),
                            running: null == u.end,
                            failed: null != u.error,
                            parallel: i.some((t) =>
                                o.some((n) => {
                                    var r, s, l;
                                    return (
                                        !i.includes(n) &&
                                        ((r = e), (s = t), (l = n), s.start < f(r, l) && l.start < f(r, s))
                                    );
                                }),
                            ),
                            outlivedParent: h > d && !m,
                            service: R,
                            operation: A,
                            category: O,
                            colorSlot: (0, r.bF)(t, O),
                            significant: !1,
                            marker: S,
                            endMark: C,
                            children: [],
                            descendants: 0,
                        },
                        U = new Map();
                    for (let e of T) l(e) && U.set(_(e), (U.get(_(e)) ?? 0) + 1);
                    let N = new Set(),
                        w = y.marker ? 1 / 0 : h;
                    for (let e of T) {
                        let t = _(e);
                        if (l(e) && (U.get(t) ?? 0) >= 4) {
                            if (N.has(t)) continue;
                            N.add(t);
                            let e = T.filter((e) => l(e) && _(e) === t);
                            y.children.push(s(e, a + 1, T, w));
                        } else y.children.push(s([e], a + 1, T, w));
                    }
                    return ((y.descendants = y.children.reduce((e, t) => e + t.count + t.descendants, 0)), y);
                })([i], 0, [], 1 / 0),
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
                    let s = Math.min(r.start, n),
                        l = Math.min(f(e, r), n);
                    return [r.id, l - s - E(e, t.get(r.id) ?? [], s, l)];
                }),
            );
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
