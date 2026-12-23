n(321073);
var l = n(478676),
    r = n.n(l);
let i = /^:?-+:?$/,
    a = /^\s*(?:```|~~~|>|#{1,6}\s)/,
    u = /^\s*(`{3,}|~{3,})/,
    s = /\n *$/;
function o(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        n = e.replace(/\r$/, "").trim();
    if ("" === n || "|" === n) return null;
    let l = 0,
        r = n.length,
        i = !1;
    (124 === n.charCodeAt(0) && ((i = !0), (l = 1)),
        r > l &&
            (function (e) {
                if (!e.endsWith("|")) return !1;
                let t = 0;
                for (let n = e.length - 2; n >= 0 && 92 === e.charCodeAt(n); n--) t++;
                return t % 2 == 0;
            })(n.slice(l, r)) &&
            ((i = !0), (r -= 1)));
    let a = n.slice(l, r),
        u = [],
        s = "";
    for (let e = 0; e < a.length;) {
        let t = a.charCodeAt(e);
        if (92 === t && e + 1 < a.length) {
            (124 === a.charCodeAt(e + 1) ? (s += "|") : (s += a.slice(e, e + 2)), (e += 2));
            continue;
        }
        if (96 === t) {
            let t = 1;
            for (; e + t < a.length && 96 === a.charCodeAt(e + t);) t++;
            let n = (function (e, t, n) {
                let l = t;
                for (; l < e.length;)
                    if (96 === e.charCodeAt(l)) {
                        let t = 1;
                        for (; l + t < e.length && 96 === e.charCodeAt(l + t);) t++;
                        if (t === n) return l;
                        l += t;
                    } else l++;
                return -1;
            })(a, e + t, t);
            if (-1 !== n) {
                ((s += a.slice(e, n + t).replace(/\\\|/g, "|")), (e = n + t));
                continue;
            }
            ((s += a.slice(e, e + t)), (e += t));
            continue;
        }
        if (124 === t) {
            ((i = !0), u.push(s.trim()), (s = ""), (e += 1));
            continue;
        }
        ((s += a[e]), (e += 1));
    }
    return (u.push(s.trim()), i && (t || u.some((e) => "" !== e))) ? u : null;
}
function c(e, t) {
    if (!e.includes("|") || !e.includes("-")) return null;
    let n = o(e, !0);
    if (null == n || n.length !== t) return null;
    let l = [];
    for (let e of n) {
        if (!i.test(e)) return null;
        let t = e.startsWith(":"),
            n = e.endsWith(":");
        t && n ? l.push("center") : t ? l.push("left") : n ? l.push("right") : l.push(null);
    }
    return l;
}
function d(e, t) {
    if (e.length === t) return [...e];
    if (e.length > t) return e.slice(0, t);
    let n = [...e];
    for (; n.length < t;) n.push("");
    return n;
}
function f(e, t) {
    let n = e.indexOf("\n", t);
    return -1 === n ? { lineEnd: e.length, nextStart: e.length } : { lineEnd: n, nextStart: n + 1 };
}
function h(e) {
    let t = f(e, 0);
    if (t.nextStart >= e.length) return null;
    let n = e.slice(0, t.lineEnd);
    if (!n.includes("|") || a.test(n)) return null;
    let l = f(e, t.nextStart),
        r = e.slice(t.nextStart, l.lineEnd);
    if (!r.includes("|") || !r.includes("-")) return null;
    let i = o(n, !1);
    if (null == i || 0 === i.length) return null;
    let u = c(r, i.length);
    if (null == u) return null;
    let s = [],
        h = l.nextStart,
        p = l.lineEnd;
    for (; h < e.length;) {
        let t = f(e, h),
            n = e.slice(h, t.lineEnd);
        if ("" === n.replace(/\r$/, "").trim() || a.test(n)) break;
        let l = o(n, !0);
        if (null == l) break;
        (s.push(d(l, i.length)), (p = t.lineEnd), (h = t.nextStart));
    }
    let g = p,
        m = 0;
    for (; m < 2 && g < e.length;)
        if (e.startsWith("\r\n", g)) ((g += 2), (m += 1));
        else if (10 === e.charCodeAt(g)) ((g += 1), (m += 1));
        else break;
    return { table: { headers: i, alignments: u, rows: s }, consumedLength: g };
}
function p(e, t) {
    return Object.assign([e], { table: t });
}
n.d(
    t,
    {},
    {
        JF: function (e) {
            return {
                order: r().defaultRules.table.order,
                match: (e, t) => {
                    if (!0 === t.formatInline || !0 === t.inTable) return null;
                    let n = null == t.prevCapture ? "" : t.prevCapture[0];
                    if (e.startsWith("\n") || e.startsWith("\r\n")) {
                        let t = "" === n || s.test(n) ? 1 : 2,
                            l = 0,
                            r = 0;
                        for (; r < t;)
                            if (e.startsWith("\r\n", l)) ((l += 2), (r += 1));
                            else if (10 === e.charCodeAt(l)) ((l += 1), (r += 1));
                            else break;
                        if (0 === l) return null;
                        let i = h(e.slice(l));
                        return null == i ? null : p(e.slice(0, l + i.consumedLength), i.table);
                    }
                    if ("" !== n && !s.test(n)) return null;
                    let l = h(e);
                    return null == l ? null : p(e.slice(0, l.consumedLength), l.table);
                },
                parse: (e, t, n) => {
                    let { table: l } = e,
                        r = { ...n, inline: !0, inTable: !0, allowHeading: !1, allowList: !1 };
                    return {
                        table: {
                            headers: l.headers.map((e) => ("" === e ? [] : t(e, r))),
                            alignments: l.alignments,
                            rows: l.rows.map((e) => e.map((e) => ("" === e ? [] : t(e, r)))),
                        },
                    };
                },
                react: (t, n, l) => e(t.table, n, l),
            };
        },
        qG: function (e) {
            if (!e.includes("|") || !e.includes("-") || !e.includes("\n")) return !1;
            let t = e.split("\n"),
                n = null;
            for (let e = 0; e < t.length; e++) {
                let l = t[e];
                if (null != n) {
                    (function (e, t) {
                        let n = e.replace(/\r$/, "").trim();
                        if (n.length < t.length) return !1;
                        if ("`" === t[0] && n.endsWith(t)) return !0;
                        let l = t[0];
                        for (let e = 0; e < n.length; e++) if (n[e] !== l) return !1;
                        return !0;
                    })(l, n) && (n = null);
                    continue;
                }
                let r = (function (e) {
                    let t = u.exec(e);
                    if (null == t) return null;
                    let n = t[1];
                    return e
                        .slice(t.index + t[0].length)
                        .replace(/\r$/, "")
                        .includes(n)
                        ? null
                        : n;
                })(l);
                if (null != r) {
                    n = r;
                    continue;
                }
                if (
                    null !=
                    (function (e, t) {
                        if (t + 1 >= e.length) return null;
                        let n = e[t];
                        if (!n.includes("|") || a.test(n)) return null;
                        let l = o(n, !1);
                        if (null == l || 0 === l.length) return null;
                        let r = c(e[t + 1], l.length);
                        if (null == r) return null;
                        let i = [],
                            u = t + 2;
                        for (; u < e.length;) {
                            let t = e[u];
                            if ("" === t.replace(/\r$/, "").trim() || a.test(t)) break;
                            let n = o(t, !0);
                            if (null == n) break;
                            (i.push(d(n, l.length)), (u += 1));
                        }
                        return { table: { headers: l, alignments: r, rows: i }, endIndex: u };
                    })(t, e)
                )
                    return !0;
            }
            return !1;
        },
        rT: /^[\s\S]+?(?=[^0-9A-Za-z\s\u00c0-\uffff]|\n\n| {2,}\n|\w+:\S|[0-9]+\.|\n(?=[^\n]*\|)|$)/,
    },
);
