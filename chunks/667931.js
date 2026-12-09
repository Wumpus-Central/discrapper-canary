n(321073);
var r = n(41797);
function s(e) {
    return e.spans.find((e) => null == e.parent) ?? null;
}
function i(e) {
    return e.spans.every((e) => null != e.end);
}
function o(e) {
    return !e.live && !i(e);
}
function l(e) {
    return { collapsed: p(e, (e) => e.depth > 0 && !e.children.some((e) => e.significant)), revealed: new Set() };
}
function a(e) {
    return null == e
        ? ""
        : Object.entries(e)
              .map((e) => {
                  let [t, n] = e;
                  return !0 === n ? t : `${t}=${String(n)}`;
              })
              .join(" ");
}
function c(e) {
    return e.count > 1 ? e.totalMs : e.end - e.start;
}
function d(e, t) {
    for (let n of (t(e), e.children)) d(n, t);
}
function u(e) {
    let t = e.name.search(/[.:]/),
        n = -1 === t ? e.name : e.name.slice(0, t),
        r = (-1 === t ? "" : e.name.slice(t + 1))
            .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
            .replace(/_/g, " ")
            .toLowerCase(),
        s = e.attrs?.cmd ?? e.attrs?.model;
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
function h(e) {
    return `${e.name} ${a(e.attrs)}`;
}
function _(e) {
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
    let s = t
            .map((t) => [Math.max(t.start, n), Math.min(f(e, t), r)])
            .filter((e) => {
                let [t, n] = e;
                return n > t;
            })
            .sort((e, t) => e[0] - t[0]),
        i = 0,
        o = -1 / 0;
    for (let [e, t] of s) t <= o || ((i += t - Math.max(e, o)), (o = t));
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
                d(t, (e) => {
                    (n.delete(e.key), r.add(e.key));
                }),
                { collapsed: n, revealed: r }
            );
        },
        IE: function (e, t) {
            let n = null;
            return (
                d(e, (e) => {
                    e.key === t && (n = e);
                }),
                n
            );
        },
        JQ: i,
        N5: u,
        Sj: a,
        TK: function (e, t) {
            let n = _(e);
            function i(e) {
                return !n.has(e.id) && null != e.end && null == e.error;
            }
            let o = s(e);
            if (null == o) return null;
            let l = (function s(o, l, a, c) {
                    let d = o[0],
                        p = Math.min(...o.map((e) => e.start)),
                        _ = Math.max(...o.map((t) => f(e, t))),
                        E = o.map((t) => f(e, t) - t.start),
                        S = 1 === o.length ? (n.get(d.id) ?? []) : [],
                        y = 1 === o.length && null != d.marker,
                        m = y && null != e.ended_at && "end" === d.marker,
                        T = null != e.ended_at && p >= e.ended_at,
                        { service: O, operation: N } = u(d),
                        b = t.categorize(d, O),
                        C = {
                            key: 1 === o.length ? `span-${d.id}` : `fold-${d.id}`,
                            depth: l,
                            span: d,
                            count: o.length,
                            start: p,
                            end: _,
                            totalMs: E.reduce((e, t) => e + t, 0),
                            maxMs: Math.max(...E),
                            selfMs: _ - p - g(e, S, p, _),
                            running: null == d.end,
                            failed: null != d.error,
                            parallel: o.some((t) =>
                                a.some((n) => {
                                    var r, s, i;
                                    return (
                                        !o.includes(n) &&
                                        ((r = e), (s = t), (i = n), s.start < f(r, i) && i.start < f(r, s))
                                    );
                                }),
                            ),
                            outlivedParent: _ > c && !T,
                            service: O,
                            operation: N,
                            category: b,
                            colorSlot: (0, r.bF)(t, b),
                            significant: !1,
                            marker: y,
                            endMark: m,
                            children: [],
                            descendants: 0,
                        },
                        A = new Map();
                    for (let e of S) i(e) && A.set(h(e), (A.get(h(e)) ?? 0) + 1);
                    let R = new Set(),
                        k = C.marker ? 1 / 0 : _;
                    for (let e of S) {
                        let t = h(e);
                        if (i(e) && (A.get(t) ?? 0) >= 4) {
                            if (R.has(t)) continue;
                            R.add(t);
                            let e = S.filter((e) => i(e) && h(e) === t);
                            C.children.push(s(e, l + 1, S, k));
                        } else C.children.push(s([e], l + 1, S, k));
                    }
                    return ((C.descendants = C.children.reduce((e, t) => e + t.count + t.descendants, 0)), C);
                })([o], 0, [], 1 / 0),
                a = 0.1 * (l.end - l.start);
            return (
                d(l, (e) => {
                    e.significant = e.marker || c(e) >= a;
                }),
                l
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
            let t = _(e),
                n = e.ended_at ?? 1 / 0;
            return new Map(
                e.spans.map((r) => {
                    let s = Math.min(r.start, n),
                        i = Math.min(f(e, r), n);
                    return [r.id, i - s - g(e, t.get(r.id) ?? [], s, i)];
                }),
            );
        },
        _0: function (e, t, n) {
            let r = [...l(t).collapsed].filter((e) => !n.has(e));
            return 0 === r.length ? e : { ...e, collapsed: new Set([...e.collapsed, ...r]) };
        },
        bM: s,
        dj: function (e) {
            return Math.max(1, ...e.spans.map((t) => f(e, t)));
        },
        hB: l,
        lQ: function (e) {
            return e.spans.some((e) => null != e.error) || s(e)?.attrs?.ok === !1 || o(e)
                ? "error"
                : i(e)
                  ? "ok"
                  : "running";
        },
        lp: o,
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
                        i = [];
                    function o() {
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
                                  totalMs: i.reduce((e, t) => e + c(t), 0),
                              }),
                            (i = []));
                    }
                    for (let t of r.children) s || t.significant ? (o(), e(t)) : i.push(t);
                    o();
                })(e),
                n
            );
        },
        x7: function (e) {
            let t = new Set();
            return (d(e, (e) => t.add(e.key)), t);
        },
    },
);
