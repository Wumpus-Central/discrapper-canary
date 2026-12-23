(n.d(t, { Ay: () => v, Q9: () => M, W: () => w }), n(321073));
var l = n(626551),
    i = n(635377),
    r = n.n(i),
    s = n(181370),
    a = n.n(s),
    o = n(611599),
    u = n(873119),
    c = n(98424),
    d = n(689894),
    h = n(280164),
    f = n(927813),
    m = n(856383),
    p = n(186306),
    g = n(818948),
    x = n(323350),
    S = n(35277),
    E = n(339200),
    y = n(551483),
    A = n(891031),
    C = n(611818);
let I = new o.Vy("withCodeBlocks"),
    b = new Set(["line"]),
    N = /^[a-z0-9_+\-.#]+$/i;
function v(e) {
    let { onChange: t } = e,
        n = null,
        l = null,
        i = !1;
    function r() {
        let t = { v1: new Set(), v2: new Set() };
        for (let l of ((function (e, t) {
            let n = (function (e, t) {
                let n = (0, g.p0)(e);
                if (null != n)
                    return (function (e, t, n) {
                        let l = e.children.map((e, t) => ({
                            blockEntry: [e, [t]],
                            wasInCodeBlock: !1,
                            isInCodeBlock: !1,
                            isStyledCodeBlockLine: !1,
                            lang: null,
                            hljsTypes: null,
                            closesCodeBlock: !1,
                            opensCodeBlock: !1,
                            opensCodeBlockOnOwnLine: !1,
                        }));
                        for (let e of t.codeBlocks) {
                            if (e.openLine === e.closeLine) continue;
                            let t = e.onOwnLine ? e.lang : null,
                                n = l[e.openLine];
                            ((n.opensCodeBlock = !0), (n.opensCodeBlockOnOwnLine = e.onOwnLine), (n.lang = t));
                            let i = e.closeLine ?? l.length;
                            for (let n = e.openLine + 1; n < i; n++)
                                ((l[n].wasInCodeBlock = !0),
                                    (l[n].isInCodeBlock = !0),
                                    (l[n].isStyledCodeBlockLine = e.onOwnLine),
                                    (l[n].lang = t));
                            null != e.closeLine &&
                                ((l[e.closeLine].wasInCodeBlock = !0), (l[e.closeLine].closesCodeBlock = !0));
                        }
                        return (k(l, n), l);
                    })(e, n, t);
                let l = [],
                    i = null;
                for (let t of E.VW.blocks(e))
                    ((i = (function (e, t, n, l, i) {
                        let r = (function (e) {
                                let t,
                                    [n, l] = e;
                                if (!b.has(n.type)) return [];
                                let i = [],
                                    r = /\\|```/g;
                                for (let e = 0; e < n.children.length; e++) {
                                    let s = n.children[e];
                                    if (E.l5.isText(s))
                                        for (r.lastIndex = 0; null != (t = r.exec(s.text));) {
                                            if ("\\" === t[0]) {
                                                r.lastIndex += 1;
                                                continue;
                                            }
                                            i.push({ path: E.PW.child(l, e), offset: t.index });
                                        }
                                }
                                return i;
                            })(t),
                            s = r[0],
                            a = r[r.length - 1],
                            o = null;
                        if (null != a) {
                            let [t] = E.VW.node(e, a.path);
                            o = t.text.substring(a.offset + 3);
                        }
                        let u = n && null != s,
                            c = n && 0 === r.length,
                            d = l && 0 === r.length,
                            h = (u ? r.slice(1) : r).length % 2 == 1,
                            f = h && (null == o || "" === o || null != o.match(N)),
                            m = f && null != o && "" !== o ? o.toLowerCase() : null;
                        return {
                            blockEntry: t,
                            wasInCodeBlock: n,
                            isInCodeBlock: c,
                            isStyledCodeBlockLine: d,
                            lang: h || u ? m : i,
                            hljsTypes: null,
                            closesCodeBlock: u,
                            opensCodeBlock: h,
                            opensCodeBlockOnOwnLine: f,
                        };
                    })(
                        e,
                        t,
                        null != i && (i.isInCodeBlock || i.opensCodeBlock),
                        null != i && (i.isStyledCodeBlockLine || i.opensCodeBlockOnOwnLine),
                        null != i && (i.opensCodeBlock || !i.closesCodeBlock) ? i.lang : null,
                    )),
                        l.push(i));
                return (k(l, t), l);
            })(e, t);
            var l,
                i = e,
                r = n;
            for (let e of r) {
                let [t, n] = e.blockEntry,
                    r =
                        (l = e).isStyledCodeBlockLine || l.wasInCodeBlock
                            ? {
                                  lang: l.lang,
                                  wasInCodeBlock: l.wasInCodeBlock,
                                  isInCodeBlock: l.isInCodeBlock,
                                  isStyledCodeBlockLine: l.isStyledCodeBlockLine,
                                  hljsTypes: l.hljsTypes,
                              }
                            : null;
                t?.codeBlockState != r && S.b.setNodes(i, { codeBlockState: r }, { at: n });
            }
        })(e, (e, n) => t[n].add(e)),
        ["v1", "v2"]))
            t[l].size > 0 &&
                (async function (t, l) {
                    (await (0, h.jr)(t, l)) &&
                        (i ||
                            ((i = !0),
                            queueMicrotask(() => {
                                i = !1;
                                try {
                                    (p.o.withoutSaving(e, () => {
                                        E.VW.withoutNormalizing(e, r);
                                    }),
                                        (n = E.VW.richValue(e)));
                                } catch (e) {
                                    I.warn("error applying syntax highlighting to editor", e);
                                }
                            })));
                })(t[l], l);
    }
    return (
        (e.onChange = () => {
            let i = (0, g.Sd)(e);
            ((E.VW.richValue(e) !== n || i !== l) &&
                (p.o.withoutSaving(e, () => {
                    E.VW.withoutNormalizing(e, r);
                }),
                (n = E.VW.richValue(e)),
                (l = i)),
                t());
        }),
        e
    );
}
let T = new Map();
for (let [e, t] of Object.entries(C)) e.startsWith("a-") && null != t && T.set(e, t);
function k(e, t) {
    let n = [],
        i = !1;
    for (let r of e) {
        let s = r === e[e.length - 1];
        if ((r.closesCodeBlock || s) && (i && s && !r.closesCodeBlock && n.push(r), (i = !1), n.length > 0)) {
            let e = n.map((e) => (0, x.IQ)(e.blockEntry[0])).join("\n"),
                i = n[0].lang;
            if (null != i && "ansi" === (0, d.py)(i)) {
                let t = (function (e, t) {
                    let n = a()(e),
                        i = L.get(n);
                    if (null != i && i.length === t) return i;
                    let r = [[]],
                        s = 0;
                    function o(e, t, n) {
                        let l = e.split("\n");
                        for (let e = 0; e < l.length; e++) {
                            e > 0 && (r.push([]), (s = 0));
                            let i = l[e].length;
                            if (i > 0 && t.length > 0) {
                                let e = { types: t, start: s, end: s + i };
                                (null != n && (e.style = n), r[r.length - 1].push(e));
                            }
                            s += i;
                        }
                    }
                    let u = 0;
                    for (let t of (0, l.$M)(e)) {
                        o(e.substring(u, t.position), [A.ansiControlSequence]);
                        let n = (0, d.OT)(t);
                        (o(t.value, null != n ? [C.ansi] : [], n), (u = t.position + t.value.length));
                    }
                    return (o(e.substring(u), [A.ansiControlSequence]), r.length !== t) ? null : (L.set(n, r), r);
                })(e, n.length);
                for (let e = 0; e < n.length; e++) n[e].hljsTypes = t?.[e] ?? [];
            } else
                null != i &&
                    (function (e, t, n, l) {
                        let i = (function (e, t, n, l) {
                            let i,
                                r = (0, d.py)(t);
                            if (null == r) return null;
                            let s = c.mC.getConfig({ location: "syntax_highlighting_editor" }),
                                o = (0, c.js)(r, s),
                                u = (0, h.F0)(r, o),
                                f = (0, h.Hv)(r, o);
                            if (null == f) return (l?.(r, u), null);
                            let p = a()(`${u}\0${r}\0${e}`),
                                g = j.get(p);
                            if (null === g) return null;
                            if (null != g && g.length === n) {
                                for (let e of P.get(p) ?? []) l?.(e, u);
                                return g;
                            }
                            if (R.has(p)) return null;
                            try {
                                let t = (0, c.jL)(u, "editor", () =>
                                    "v1" !== u || (0, d.VB)(e) ? f.highlightToSpans(e) : null,
                                );
                                if (null == t) return (j.set(p, null), null);
                                if (((i = t.spans), null != l && t.missingInjections.length > 0)) {
                                    let e = P.get(p);
                                    for (let n of (null == e &&
                                        O(p) &&
                                        ((e = t.missingInjections),
                                        !(async function (e, t, n) {
                                            (P.set(e, t), await (0, h.jr)(t, n), P.delete(e));
                                        })(p, e, u)),
                                    e ?? []))
                                        l(n, u);
                                }
                            } catch (e) {
                                return (
                                    R.set(p, !0),
                                    m.A.captureException(e instanceof Error ? e : Error(String(e)), {
                                        tags: { app_context: "syntax_highlighting" },
                                        extra: { lang: r, surface: "editor", engine: u },
                                    }),
                                    null
                                );
                            }
                            let x = (function (e, t, n) {
                                let l = e.split("\n"),
                                    i = l.map(() => []),
                                    r = t
                                        .filter((e) => e.start < e.end)
                                        .sort((e, t) => (e.start === t.start ? t.end - e.end : e.start - t.start)),
                                    s = r
                                        .flatMap((e, t) => [
                                            { position: e.start, opening: !0, index: t },
                                            { position: e.end, opening: !1, index: t },
                                        ])
                                        .sort((e, t) =>
                                            e.position === t.position
                                                ? Number(e.opening) - Number(t.opening)
                                                : e.position - t.position,
                                        ),
                                    a = [],
                                    o = 0,
                                    u = 0,
                                    c = 0;
                                function d(t) {
                                    let s = Math.min(t, e.length);
                                    for (; o < s;) {
                                        let e = c + l[u].length,
                                            t = Math.min(s, e),
                                            d = a[a.length - 1],
                                            h = null == d ? void 0 : n.get(`a-${r[d].tag}`);
                                        if (o < t && null != h) {
                                            let e = i[u],
                                                n = e[e.length - 1],
                                                l = o - c,
                                                r = t - c;
                                            null != n && n.end === l && n.types[0] === h
                                                ? (n.end = r)
                                                : e.push({ types: [h], start: l, end: r });
                                        }
                                        (o = t) < s && o === e && ((o += 1), (u += 1), (c = o));
                                    }
                                }
                                for (let e of s)
                                    if ((d(e.position), e.opening)) a.push(e.index);
                                    else {
                                        let t = a.lastIndexOf(e.index);
                                        t >= 0 && a.splice(t, 1);
                                    }
                                return (d(e.length), i);
                            })(e, i, T);
                            return x.length !== n ? null : (j.set(p, x), x);
                        })(e, t, n.length, l);
                        if (null != i) for (let e = 0; e < n.length; e++) n[e].hljsTypes = i[e];
                        else for (let e = 0; e < n.length; e++) n[e].hljsTypes = [];
                    })(e, i, n, t);
            n = [];
        }
        (i && n.push(r), r.opensCodeBlock && (i = !0));
    }
}
let _ = { max: 250, maxAge: +f.A.Millis.MINUTE, updateAgeOnGet: !0 },
    j = new (r())(_),
    R = new (r())(_),
    O = (0, u.Gn)(),
    P = new Map();
(0, h.cP)(() => {
    j.reset();
});
let L = new (r())(_);
function w(e, t) {
    let n = (0, g.p0)(e);
    return null != n && null != (0, g.Sd)(e) ? (0, g.tA)(n, t) : D(e, t);
}
function D(e, t) {
    let n = 0;
    for (let l of E.VW.nodes(e, {
        at: { anchor: { path: y.fP, offset: 0 }, focus: t },
        mode: "lowest",
        match: (e) => E.l5.isText(e),
    })) {
        let e = l[0].text;
        E.PW.equals(l[1], t.path) && (e = e.substring(0, t.offset));
        let i = e.match(/```/g);
        n += i?.length ?? 0;
    }
    return n % 2 != 0;
}
function M(e) {
    if (null == e.selection) return !1;
    let t = E.ZF.start(e.selection);
    return D(e, t);
}
