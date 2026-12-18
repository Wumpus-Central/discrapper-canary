l(321073);
var n = l(478676),
    r = l.n(n);
let i = /^:?-+:?$/,
    a = /^\s*(?:```|~~~|>|#{1,6}\s)/,
    s = /^\s*(`{3,}|~{3,})/,
    u = /\n *$/;
function o(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        l = e.replace(/\r$/, "").trim();
    if ("" === l || "|" === l) return null;
    let n = 0,
        r = l.length,
        i = !1;
    (124 === l.charCodeAt(0) && ((i = !0), (n = 1)),
        r > n &&
            (function (e) {
                if (!e.endsWith("|")) return !1;
                let t = 0;
                for (let l = e.length - 2; l >= 0 && 92 === e.charCodeAt(l); l--) t++;
                return t % 2 == 0;
            })(l.slice(n, r)) &&
            ((i = !0), (r -= 1)));
    let a = l.slice(n, r),
        s = [],
        u = "";
    for (let e = 0; e < a.length;) {
        let t = a.charCodeAt(e);
        if (92 === t && e + 1 < a.length) {
            (124 === a.charCodeAt(e + 1) ? (u += "|") : (u += a.slice(e, e + 2)), (e += 2));
            continue;
        }
        if (96 === t) {
            let t = 1;
            for (; e + t < a.length && 96 === a.charCodeAt(e + t);) t++;
            let l = (function (e, t, l) {
                let n = t;
                for (; n < e.length;)
                    if (96 === e.charCodeAt(n)) {
                        let t = 1;
                        for (; n + t < e.length && 96 === e.charCodeAt(n + t);) t++;
                        if (t === l) return n;
                        n += t;
                    } else n++;
                return -1;
            })(a, e + t, t);
            if (-1 !== l) {
                ((u += a.slice(e, l + t).replace(/\\\|/g, "|")), (e = l + t));
                continue;
            }
            ((u += a.slice(e, e + t)), (e += t));
            continue;
        }
        if (124 === t) {
            ((i = !0), s.push(u.trim()), (u = ""), (e += 1));
            continue;
        }
        ((u += a[e]), (e += 1));
    }
    return (s.push(u.trim()), i && (t || s.some((e) => "" !== e))) ? s : null;
}
function d(e, t) {
    if (!e.includes("|") || !e.includes("-")) return null;
    let l = o(e, !0);
    if (null == l || l.length !== t) return null;
    let n = [];
    for (let e of l) {
        if (!i.test(e)) return null;
        let t = e.startsWith(":"),
            l = e.endsWith(":");
        t && l ? n.push("center") : t ? n.push("left") : l ? n.push("right") : n.push(null);
    }
    return n;
}
function c(e, t) {
    if (e.length === t) return [...e];
    if (e.length > t) return e.slice(0, t);
    let l = [...e];
    for (; l.length < t;) l.push("");
    return l;
}
function f(e, t) {
    let l = e.indexOf("\n", t);
    return -1 === l ? { lineEnd: e.length, nextStart: e.length } : { lineEnd: l, nextStart: l + 1 };
}
function h(e) {
    let t = f(e, 0);
    if (t.nextStart >= e.length) return null;
    let l = e.slice(0, t.lineEnd);
    if (!l.includes("|") || a.test(l)) return null;
    let n = f(e, t.nextStart),
        r = e.slice(t.nextStart, n.lineEnd);
    if (!r.includes("|") || !r.includes("-")) return null;
    let i = o(l, !1);
    if (null == i || 0 === i.length) return null;
    let s = d(r, i.length);
    if (null == s) return null;
    let u = [],
        h = n.nextStart,
        g = n.lineEnd;
    for (; h < e.length;) {
        let t = f(e, h),
            l = e.slice(h, t.lineEnd);
        if ("" === l.replace(/\r$/, "").trim() || a.test(l)) break;
        let n = o(l, !0);
        if (null == n) break;
        (u.push(c(n, i.length)), (g = t.lineEnd), (h = t.nextStart));
    }
    let m = g,
        p = 0;
    for (; p < 2 && m < e.length;)
        if (e.startsWith("\r\n", m)) ((m += 2), (p += 1));
        else if (10 === e.charCodeAt(m)) ((m += 1), (p += 1));
        else break;
    return { table: { headers: i, alignments: s, rows: u }, consumedLength: m };
}
function g(e, t) {
    return Object.assign([e], { table: t });
}
l.d(
    t,
    {},
    {
        JF: function (e) {
            return {
                order: r().defaultRules.table.order,
                match: (e, t) => {
                    if (!0 === t.formatInline || !0 === t.inTable) return null;
                    let l = null == t.prevCapture ? "" : t.prevCapture[0];
                    if (e.startsWith("\n") || e.startsWith("\r\n")) {
                        let t = "" === l || u.test(l) ? 1 : 2,
                            n = 0,
                            r = 0;
                        for (; r < t;)
                            if (e.startsWith("\r\n", n)) ((n += 2), (r += 1));
                            else if (10 === e.charCodeAt(n)) ((n += 1), (r += 1));
                            else break;
                        if (0 === n) return null;
                        let i = h(e.slice(n));
                        return null == i ? null : g(e.slice(0, n + i.consumedLength), i.table);
                    }
                    if ("" !== l && !u.test(l)) return null;
                    let n = h(e);
                    return null == n ? null : g(e.slice(0, n.consumedLength), n.table);
                },
                parse: (e, t, l) => {
                    let { table: n } = e,
                        r = { ...l, inline: !0, inTable: !0, allowHeading: !1, allowList: !1 };
                    return {
                        table: {
                            headers: n.headers.map((e) => ("" === e ? [] : t(e, r))),
                            alignments: n.alignments,
                            rows: n.rows.map((e) => e.map((e) => ("" === e ? [] : t(e, r)))),
                        },
                    };
                },
                react: (t, l, n) => e(t.table, l, n),
            };
        },
        qG: function (e) {
            if (!e.includes("|") || !e.includes("-") || !e.includes("\n")) return !1;
            let t = e.split("\n"),
                l = null;
            for (let e = 0; e < t.length; e++) {
                let n = t[e];
                if (null != l) {
                    (function (e, t) {
                        let l = e.replace(/\r$/, "").trim();
                        if (l.length < t.length) return !1;
                        if ("`" === t[0] && l.endsWith(t)) return !0;
                        let n = t[0];
                        for (let e = 0; e < l.length; e++) if (l[e] !== n) return !1;
                        return !0;
                    })(n, l) && (l = null);
                    continue;
                }
                let r = (function (e) {
                    let t = s.exec(e);
                    if (null == t) return null;
                    let l = t[1];
                    return e
                        .slice(t.index + t[0].length)
                        .replace(/\r$/, "")
                        .includes(l)
                        ? null
                        : l;
                })(n);
                if (null != r) {
                    l = r;
                    continue;
                }
                if (
                    null !=
                    (function (e, t) {
                        if (t + 1 >= e.length) return null;
                        let l = e[t];
                        if (!l.includes("|") || a.test(l)) return null;
                        let n = o(l, !1);
                        if (null == n || 0 === n.length) return null;
                        let r = d(e[t + 1], n.length);
                        if (null == r) return null;
                        let i = [],
                            s = t + 2;
                        for (; s < e.length;) {
                            let t = e[s];
                            if ("" === t.replace(/\r$/, "").trim() || a.test(t)) break;
                            let l = o(t, !0);
                            if (null == l) break;
                            (i.push(c(l, n.length)), (s += 1));
                        }
                        return { table: { headers: n, alignments: r, rows: i }, endIndex: s };
                    })(t, e)
                )
                    return !0;
            }
            return !1;
        },
        rT: /^[\s\S]+?(?=[^0-9A-Za-z\s\u00c0-\uffff]|\n\n| {2,}\n|\w+:\S|[0-9]+\.|\n(?=[^\n]*\|)|$)/,
    },
);
