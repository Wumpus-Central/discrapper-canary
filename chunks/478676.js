e.exports = (function () {
    "use strict";
    var e,
        t,
        r,
        n,
        i,
        a,
        o,
        s,
        l = /\r\n?/g,
        u = /\t/g,
        c = /\f/g,
        d = function (e) {
            return e.replace(l, "\n").replace(c, "").replace(u, "    ");
        },
        f = function (e, t) {
            var r = e || {};
            if (null != t) for (var n in t) Object.prototype.hasOwnProperty.call(t, n) && (r[n] = t[n]);
            return r;
        },
        p = function (e, t) {
            var r,
                n = Object.keys(e).filter(function (t) {
                    var r = e[t];
                    if (null == r || null == r.match) return !1;
                    var n = r.order;
                    return (
                        ("number" != typeof n || !isFinite(n)) &&
                            "u" > typeof console &&
                            console.warn("simple-markdown: Invalid order for rule `" + t + "`: " + String(n)),
                        !0
                    );
                });
            n.sort(function (t, r) {
                var n = e[t],
                    i = e[r],
                    a = n.order,
                    o = i.order;
                if (a !== o) return a - o;
                var s = +!n.quality,
                    l = +!i.quality;
                return s !== l ? s - l : t < r ? -1 : 1 * !!(t > r);
            });
            for (var i = new Map(), a = [], o = 0; o < n.length; o++) {
                var s = n[o],
                    l = e[s].requiredFirstCharacters;
                null == l
                    ? a.push(s)
                    : l.map((e) => {
                          let t = e.charCodeAt(0);
                          (i.has(t) || i.set(t, []), i.get(t).push(s));
                      });
            }
            var u = function (t, o) {
                    var s = [];
                    r = o = o || r;
                    var l = (o._parseDepth ?? 0) + 1;
                    if (l > 1e3) return (t && s.push({ type: "text", content: t }), s);
                    for (r = o = Object.assign({}, o, { _parseDepth: l }); t;) {
                        for (
                            var c = null, d = null, f = null, p = -1e5, h = 1e5, m = [i.get(t.charCodeAt(0)), a], g = 0;
                            g < m.length;
                            g++
                        ) {
                            var y = m[g];
                            if (null != y)
                                for (var v = 0; v < y.length; v++) {
                                    var b = y[v],
                                        w = e[b],
                                        _ = w.order;
                                    if (_ > h) break;
                                    var E = null == o.prevCapture ? "" : o.prevCapture[0],
                                        C = w.match(t, o, E);
                                    if (C) {
                                        var x = w.quality ? w.quality(C, o, E) : 0;
                                        (_ < h || x > p) && ((c = b), (d = w), (f = C), (p = x), (h = _));
                                    }
                                }
                        }
                        if (null == d || null == f)
                            throw Error(
                                "Could not find a matching rule for the below content. The rule with highest `order` should always match content provided to it. Check the definition of `match` for '" +
                                    n[n.length - 1] +
                                    "'. It seems to not match the following source:\n" +
                                    t,
                            );
                        if (f.index)
                            throw Error(
                                "`match` must return a capture starting at index 0 (the current parse index). Did you forget a ^ at the start of the RegExp?",
                            );
                        var T = d.parse(f, u, o);
                        (Array.isArray(T)
                            ? Array.prototype.push.apply(s, T)
                            : (null == T.type && (T.type = c), s.push(T)),
                            (o.prevCapture = f),
                            (t = t.substring(o.prevCapture[0].length)));
                    }
                    return s;
                },
                c = function (e, n) {
                    return (
                        (r = f(n, t)).inline || r.disableAutoBlockNewlines || (e += "\n\n"),
                        (r.prevCapture = null),
                        u(d(e), r)
                    );
                };
            return ((u.rules = e), (c.rules = e), c);
        },
        h = function (e) {
            var t = function (t, r) {
                return r.inline ? e.exec(t) : null;
            };
            return ((t.regex = e), t);
        },
        m = function (e) {
            var t = function (t, r) {
                return r.inline ? null : e.exec(t);
            };
            return ((t.regex = e), t);
        },
        g = function (e) {
            var t = function (t, r) {
                return e.exec(t);
            };
            return ((t.regex = e), t);
        },
        y = ("function" == typeof Symbol && Symbol.for && Symbol.for("react.transitional.element")) || 60103,
        v = function (e, t, r) {
            return { $$typeof: y, type: e, key: null == t ? void 0 : t, ref: null, props: r, _owner: null };
        },
        b = function (e, t, r, n) {
            n = void 0 === n || n;
            var i = "";
            for (var a in (r = r || {})) {
                var o = r[a];
                Object.prototype.hasOwnProperty.call(r, a) && o && (i += " " + x(a) + '="' + x(o) + '"');
            }
            var s = "<" + e + i + ">";
            return n ? s + t + "</" + e + ">" : s;
        },
        w = {},
        _ = function (e) {
            if (null == e) return null;
            try {
                var t = new URL(e, "https://localhost").protocol;
                if (0 === t.indexOf("javascript:") || 0 === t.indexOf("vbscript:") || 0 === t.indexOf("data:"))
                    return null;
            } catch (e) {
                return null;
            }
            return e;
        },
        E = /[<>&"']/g,
        C = { "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;", "'": "&#x27;", "/": "&#x2F;", "`": "&#96;" },
        x = function (e) {
            return String(e).replace(E, function (e) {
                return C[e];
            });
        },
        T = /\\([^0-9A-Za-z\s])/g,
        S = function (e) {
            return e.replace(T, "$1");
        },
        P = function (e, t, r) {
            var n = r.inline || !1;
            r.inline = !0;
            var i = e(t, r);
            return ((r.inline = n), i);
        },
        M = function (e, t, r) {
            return { content: P(t, e[1], r) };
        },
        k = function () {
            return {};
        },
        A = "(?:[*+-]|\\d+\\.)",
        R = "( *)(" + A + ") +",
        O = RegExp("^" + R),
        I = RegExp(R + "[^\\n]*(?:\\n(?!\\1" + A + " )[^\\n]*)*(\n|$)", "gm"),
        D = /\n{2,}$/,
        N = /^ (?= *`)|(` *) $/g,
        L = / *\n+$/,
        F = RegExp("^( *)(" + A + ") [\\s\\S]+?(?:\n{2,}(?! )(?!\\1" + A + " )\\n*|\\s*\n*$)"),
        j = /(?:^|\n)( *)$/,
        B =
            ((e = /^ *\| *| *\| *$/g),
            (t = / *$/),
            (r = /^ *-+: *$/),
            (n = /^ *:-+: *$/),
            (i = /^ *:-+ *$/),
            (a = function (e) {
                return r.test(e) ? "right" : n.test(e) ? "center" : i.test(e) ? "left" : null;
            }),
            (o = function (e, r, n, i) {
                var a = n.inTable;
                n.inTable = !0;
                var o = r(e.trim(), n);
                n.inTable = a;
                var s = [[]];
                return (
                    o.forEach(function (e, r) {
                        "tableSeparator" === e.type
                            ? (i && (0 === r || r === o.length - 1)) || s.push([])
                            : ("text" === e.type &&
                                  (null == o[r + 1] || "tableSeparator" === o[r + 1].type) &&
                                  (e.content = e.content.replace(t, "")),
                              s[s.length - 1].push(e));
                    }),
                    s
                );
            }),
            {
                parseTable: (s = function (t) {
                    return function (r, n, i) {
                        i.inline = !0;
                        var s,
                            l,
                            u = o(r[1], n, i, t),
                            c = ((s = r[2]), t && (s = s.replace(e, "")), s.trim().split("|").map(a)),
                            d =
                                ((l = r[3]),
                                l
                                    .trim()
                                    .split("\n")
                                    .map(function (e) {
                                        return o(e, n, i, t);
                                    }));
                        return ((i.inline = !1), { type: "table", header: u, align: c, cells: d });
                    };
                })(!0),
                parseNpTable: s(!1),
                TABLE_REGEX: /^ *(\|.+)\n *\|( *[-:]+[-| :]*)\n((?: *\|.*(?:\n|$))*)\n*/,
                NPTABLE_REGEX: /^ *(\S.*\|.*)\n *([-:]+ *\|[-| :]*)\n((?:.*\|.*(?:\n|$))*)\n*/,
            }),
        $ = "(?:\\[[^\\]]*\\]|[^\\[\\]]|\\](?=[^\\[]*\\]))*",
        U = "\\s*<?((?:\\([^)]*\\)|[^\\s\\\\()]|\\\\.)*?)>?(?:\\s+['\"]([\\s\\S]*?)['\"])?\\s*",
        W = /mailto:/i,
        V = function (e, t, r) {
            var n = (e[2] || e[1]).replace(/\s+/g, " ").toLowerCase();
            if (t._defs && t._defs[n]) {
                var i = t._defs[n];
                ((r.target = i.target), (r.title = i.title));
            }
            return ((t._refs = t._refs || {}), (t._refs[n] = t._refs[n] || []), t._refs[n].push(r), r);
        },
        H = !1;
    try {
        (RegExp("(?<=a)"), RegExp("(?<!a)"), (H = !1));
    } catch (e) {}
    var z = 0,
        K = {
            Array: {
                react: function (e, t, r) {
                    for (var n = r.key, i = [], a = 0, o = 0; a < e.length; a++, o++) {
                        r.key = "" + a;
                        var s = e[a];
                        if ("text" === s.type)
                            for (
                                s = { type: "text", content: s.content };
                                a + 1 < e.length && "text" === e[a + 1].type;
                                a++
                            )
                                s.content += e[a + 1].content;
                        i.push(t(s, r));
                    }
                    return ((r.key = n), i);
                },
                html: function (e, t, r) {
                    for (var n = "", i = 0; i < e.length; i++) {
                        var a = e[i];
                        if ("text" === a.type)
                            for (
                                a = { type: "text", content: a.content };
                                i + 1 < e.length && "text" === e[i + 1].type;
                                i++
                            )
                                a.content += e[i + 1].content;
                        n += t(a, r);
                    }
                    return n;
                },
            },
            heading: {
                order: z++,
                match: m(/^ *(#{1,6})([^\n]+?)#* *(?:\n *)+\n/),
                parse: function (e, t, r) {
                    return { level: e[1].length, content: P(t, e[2].trim(), r) };
                },
                react: function (e, t, r) {
                    return v("h" + e.level, r.key, { children: t(e.content, r) });
                },
                html: function (e, t, r) {
                    return b("h" + e.level, t(e.content, r));
                },
            },
            nptable: { order: z++, match: m(B.NPTABLE_REGEX), parse: B.parseNpTable, react: null, html: null },
            lheading: {
                order: z++,
                match: m(/^([^\n]+)\n *(=|-){3,} *(?:\n *)+\n/),
                parse: function (e, t, r) {
                    return { type: "heading", level: "=" === e[2] ? 1 : 2, content: P(t, e[1], r) };
                },
                react: null,
                html: null,
            },
            hr: {
                order: z++,
                match: m(/^( *[-*_]){3,} *(?:\n *)+\n/),
                parse: k,
                react: function (e, t, r) {
                    return v("hr", r.key, w);
                },
                html: function (e, t, r) {
                    return "<hr>";
                },
            },
            codeBlock: {
                order: z++,
                match: m(/^(?:    [^\n]+\n*)+(?:\n *)+\n/),
                parse: function (e, t, r) {
                    return { lang: void 0, content: e[0].replace(/^    /gm, "").replace(/\n+$/, "") };
                },
                react: function (e, t, r) {
                    var n = e.lang ? "markdown-code-" + e.lang : void 0;
                    return v("pre", r.key, { children: v("code", null, { className: n, children: e.content }) });
                },
                html: function (e, t, r) {
                    var n = e.lang ? "markdown-code-" + e.lang : void 0,
                        i = b("code", x(e.content), { class: n });
                    return b("pre", i);
                },
            },
            fence: {
                order: z++,
                match: m(/^ *(`{3,}|~{3,}) *(?:(\S+) *)?\n([\s\S]+?)\n?\1 *(?:\n *)+\n/),
                parse: function (e, t, r) {
                    return { type: "codeBlock", lang: e[2] || void 0, content: e[3] };
                },
                react: null,
                html: null,
            },
            blockQuote: {
                order: z++,
                match: m(/^( *>[^\n]+(\n[^\n]+)*\n*)+\n{2,}/),
                parse: function (e, t, r) {
                    return { content: t(e[0].replace(/^ *> ?/gm, ""), r) };
                },
                react: function (e, t, r) {
                    return v("blockquote", r.key, { children: t(e.content, r) });
                },
                html: function (e, t, r) {
                    return b("blockquote", t(e.content, r));
                },
            },
            list: {
                order: z++,
                match: function (e, t) {
                    var r = null == t.prevCapture ? "" : t.prevCapture[0],
                        n = j.exec(r),
                        i = t._list || !t.inline;
                    return n && i ? ((e = n[1] + e), F.exec(e)) : null;
                },
                parse: function (e, t, r) {
                    var n = e[2],
                        i = n.length > 1,
                        a = i ? +n : void 0,
                        o = e[0].replace(D, "\n").match(I),
                        s = !1;
                    return {
                        ordered: i,
                        start: a,
                        items: o.map(function (e, n) {
                            var i,
                                a = O.exec(e),
                                l = RegExp("^ {1," + (a ? a[0].length : 0) + "}", "gm"),
                                u = e.replace(l, "").replace(O, ""),
                                c = n === o.length - 1,
                                d = -1 !== u.indexOf("\n\n") || (c && s);
                            s = d;
                            var f = r.inline,
                                p = r._list;
                            ((r._list = !0),
                                d
                                    ? ((r.inline = !1), (i = u.replace(L, "\n\n")))
                                    : ((r.inline = !0), (i = u.replace(L, ""))));
                            var h = t(i, r);
                            return ((r.inline = f), (r._list = p), h);
                        }),
                    };
                },
                react: function (e, t, r) {
                    return v(e.ordered ? "ol" : "ul", r.key, {
                        start: e.start,
                        children: e.items.map(function (e, n) {
                            return v("li", "" + n, { children: t(e, r) });
                        }),
                    });
                },
                html: function (e, t, r) {
                    var n = e.items
                        .map(function (e) {
                            return b("li", t(e, r));
                        })
                        .join("");
                    return b(e.ordered ? "ol" : "ul", n, { start: e.start });
                },
            },
            def: {
                order: z++,
                match: m(/^ *\[([^\]]+)\]: *<?([^\s>]*)>?(?: +["(]([^\n]+)[")])? *\n(?: *\n)*/),
                parse: function (e, t, r) {
                    var n = e[1].replace(/\s+/g, " ").toLowerCase(),
                        i = e[2],
                        a = e[3];
                    return (
                        r._refs &&
                            r._refs[n] &&
                            r._refs[n].forEach(function (e) {
                                ((e.target = i), (e.title = a));
                            }),
                        (r._defs = r._defs || {}),
                        (r._defs[n] = { target: i, title: a }),
                        { def: n, target: i, title: a }
                    );
                },
                react: function () {
                    return null;
                },
                html: function () {
                    return "";
                },
            },
            table: {
                order: z++,
                match: m(B.TABLE_REGEX),
                parse: B.parseTable,
                react: function (e, t, r) {
                    var n = function (t) {
                            return null == e.align[t] ? {} : { textAlign: e.align[t] };
                        },
                        i = e.header.map(function (e, i) {
                            return v("th", "" + i, { style: n(i), scope: "col", children: t(e, r) });
                        }),
                        a = e.cells.map(function (e, i) {
                            return v("tr", "" + i, {
                                children: e.map(function (e, i) {
                                    return v("td", "" + i, { style: n(i), children: t(e, r) });
                                }),
                            });
                        });
                    return v("table", r.key, {
                        children: [
                            v("thead", "thead", { children: v("tr", null, { children: i }) }),
                            v("tbody", "tbody", { children: a }),
                        ],
                    });
                },
                html: function (e, t, r) {
                    var n = function (t) {
                            return null == e.align[t] ? "" : "text-align:" + e.align[t] + ";";
                        },
                        i = e.header
                            .map(function (e, i) {
                                return b("th", t(e, r), { style: n(i), scope: "col" });
                            })
                            .join(""),
                        a = e.cells
                            .map(function (e) {
                                var i = e
                                    .map(function (e, i) {
                                        return b("td", t(e, r), { style: n(i) });
                                    })
                                    .join("");
                                return b("tr", i);
                            })
                            .join(""),
                        o = b("thead", b("tr", i)),
                        s = b("tbody", a);
                    return b("table", o + s);
                },
            },
            newline: {
                order: z++,
                requiredFirstCharacters: ["\n"],
                match: m(/^(?:\n *)*\n/),
                parse: k,
                react: function (e, t, r) {
                    return "\n";
                },
                html: function (e, t, r) {
                    return "\n";
                },
            },
            paragraph: {
                order: z++,
                match: m(/^((?:[^\n]|\n(?! *\n))+)(?:\n *)+\n/),
                parse: M,
                react: function (e, t, r) {
                    return v("div", r.key, { className: "paragraph", children: t(e.content, r) });
                },
                html: function (e, t, r) {
                    return b("div", t(e.content, r), { class: "paragraph" });
                },
            },
            escape: {
                order: z++,
                requiredFirstCharacters: ["\\"],
                match: h(/^\\([^0-9A-Za-z\s])/),
                parse: function (e, t, r) {
                    return { type: "text", content: e[1] };
                },
                react: null,
                html: null,
            },
            tableSeparator: {
                order: z++,
                match: function (e, t) {
                    return t.inTable ? /^ *\| */.exec(e) : null;
                },
                parse: function () {
                    return { type: "tableSeparator" };
                },
                react: function () {
                    return " | ";
                },
                html: function () {
                    return " &vert; ";
                },
            },
            autolink: {
                order: z++,
                requiredFirstCharacters: ["<"],
                match: h(/^<([^: >]+:\/[^ >]+)>/),
                parse: function (e, t, r) {
                    return { type: "link", content: [{ type: "text", content: e[1] }], target: e[1] };
                },
                react: null,
                html: null,
            },
            mailto: {
                order: z++,
                match: h(/^<([^ >]+@[^ >]+)>/),
                parse: function (e, t, r) {
                    var n = e[1],
                        i = e[1];
                    return (
                        W.test(i) || (i = "mailto:" + i),
                        { type: "link", content: [{ type: "text", content: n }], target: i }
                    );
                },
                react: null,
                html: null,
            },
            url: {
                order: z++,
                requiredFirstCharacters: ["h"],
                match: h(/^(https?:\/\/[^\s<]+[^<.,:;"')\]\s])/),
                parse: function (e, t, r) {
                    return { type: "link", content: [{ type: "text", content: e[1] }], target: e[1], title: void 0 };
                },
                react: null,
                html: null,
            },
            link: {
                order: z++,
                requiredFirstCharacters: ["["],
                match: h(RegExp("^\\[(" + $ + ")\\]\\(" + U + "\\)")),
                parse: function (e, t, r) {
                    return { content: t(e[1], r), target: S(e[2]), title: e[3] };
                },
                react: function (e, t, r) {
                    return v("a", r.key, { href: _(e.target), title: e.title, children: t(e.content, r) });
                },
                html: function (e, t, r) {
                    var n = { href: _(e.target), title: e.title };
                    return b("a", t(e.content, r), n);
                },
            },
            image: {
                order: z++,
                match: h(RegExp("^!\\[(" + $ + ")\\]\\(" + U + "\\)")),
                parse: function (e, t, r) {
                    return { alt: e[1], target: S(e[2]), title: e[3] };
                },
                react: function (e, t, r) {
                    return v("img", r.key, { src: _(e.target), alt: e.alt, title: e.title });
                },
                html: function (e, t, r) {
                    return b("img", "", { src: _(e.target), alt: e.alt, title: e.title }, !1);
                },
            },
            reflink: {
                order: z++,
                match: h(RegExp("^\\[(" + $ + ")\\]\\s*\\[([^\\]]*)\\]")),
                parse: function (e, t, r) {
                    return V(e, r, { type: "link", content: t(e[1], r) });
                },
                react: null,
                html: null,
            },
            refimage: {
                order: z++,
                match: h(RegExp("^!\\[(" + $ + ")\\]\\s*\\[([^\\]]*)\\]")),
                parse: function (e, t, r) {
                    return V(e, r, { type: "image", alt: e[1] });
                },
                react: null,
                html: null,
            },
            em: {
                order: z,
                match: h(
                    RegExp(
                        (H
                            ? "^\\b_((?:_[_(]|\\\\[\\s\\S]|(?<!_)\\B_\\B|[^\\\\_])+?)_(?![(])\\b"
                            : "^\\b_((?:__|\\\\[\\s\\S]|[^\\\\_])+?)_\\b") +
                            "|^\\*(?=\\S)((?:\\*\\*|\\\\[\\s\\S]|\\s+(?:\\\\[\\s\\S]|[^\\s\\*\\\\]|\\*\\*)|[^\\s\\*\\\\])+?)\\*(?!\\*)",
                    ),
                ),
                quality: function (e) {
                    return e[0].length + 0.2;
                },
                parse: function (e, t, r) {
                    return { content: t(e[2] || e[1], r) };
                },
                react: function (e, t, r) {
                    return v("em", r.key, { children: t(e.content, r) });
                },
                html: function (e, t, r) {
                    return b("em", t(e.content, r));
                },
            },
            strong: {
                order: z,
                requiredFirstCharacters: ["*"],
                match: h(/^\*\*((?:\\[\s\S]|[^\\])+?)\*\*(?!\*)/),
                quality: function (e) {
                    return e[0].length + 0.1;
                },
                parse: M,
                react: function (e, t, r) {
                    return v("strong", r.key, { children: t(e.content, r) });
                },
                html: function (e, t, r) {
                    return b("strong", t(e.content, r));
                },
            },
            u: {
                order: z++,
                requiredFirstCharacters: ["_"],
                match: h(/^__((?:\\[\s\S]|[^\\])+?)__(?!_)/),
                quality: function (e) {
                    return e[0].length;
                },
                parse: M,
                react: function (e, t, r) {
                    return v("u", r.key, { children: t(e.content, r) });
                },
                html: function (e, t, r) {
                    return b("u", t(e.content, r));
                },
            },
            del: {
                order: z++,
                requiredFirstCharacters: ["~"],
                match: h(/^~~(?=\S)((?:\\[\s\S]|~(?!~)|[^\s~]|\s(?!~~))+?)~~/),
                parse: M,
                react: function (e, t, r) {
                    return v("del", r.key, { children: t(e.content, r) });
                },
                html: function (e, t, r) {
                    return b("del", t(e.content, r));
                },
            },
            inlineCode: {
                order: z++,
                requiredFirstCharacters: ["`"],
                match: h(/^(`+)([\s\S]*?[^`])\1(?!`)/),
                parse: function (e, t, r) {
                    return { content: e[2].replace(N, "$1") };
                },
                react: function (e, t, r) {
                    return v("code", r.key, { children: e.content });
                },
                html: function (e, t, r) {
                    return b("code", x(e.content));
                },
            },
            br: {
                order: z++,
                requiredFirstCharacters: [" "],
                match: g(/^ {2,}\n/),
                parse: k,
                react: function (e, t, r) {
                    return v("br", r.key, w);
                },
                html: function (e, t, r) {
                    return "<br>";
                },
            },
            text: {
                order: z++,
                match: g(/^[\s\S]+?(?=[^0-9A-Za-z\s\u00c0-\uffff]|\n\n| {2,}\n|\w+:\S|$)/),
                parse: function (e, t, r) {
                    return { content: e[0] };
                },
                react: function (e, t, r) {
                    return e.content;
                },
                html: function (e, t, r) {
                    return x(e.content);
                },
            },
        },
        Y = function (e, t, r) {
            if (!t)
                throw Error(
                    "simple-markdown: outputFor: `property` must be defined. if you just upgraded, you probably need to replace `outputFor` with `reactFor`",
                );
            var n,
                i = (e.Array || K.Array)[t];
            if (!i)
                throw Error(
                    "simple-markdown: outputFor: to join nodes of type `" +
                        t +
                        "` you must provide an `Array:` joiner rule with that type, Please see the docs for details on specifying an Array rule.",
                );
            var a = function (r, o) {
                return ((n = o = o || n), Array.isArray(r)) ? i(r, a, o) : e[r.type][t](r, a, o);
            };
            return function (e, t) {
                return a(e, (n = f(t, r)));
            };
        },
        G = p(K),
        q = function (e, t) {
            return (((t = t || {}).inline = !1), G(e, t));
        },
        X = function (e, t) {
            var r = D.test(e);
            return (((t = t || {}).inline = !r), G(e, t));
        },
        J = Y(K, "react"),
        Z = Y(K, "html"),
        Q = function (e, t) {
            return J(q(e, t), t);
        };
    return {
        defaultRules: K,
        parserFor: p,
        outputFor: Y,
        inlineRegex: h,
        blockRegex: m,
        anyScopeRegex: g,
        parseInline: P,
        parseBlock: function (e, t, r) {
            var n = r.inline || !1;
            r.inline = !1;
            var i = e(t + "\n\n", r);
            return ((r.inline = n), i);
        },
        markdownToReact: Q,
        markdownToHtml: function (e, t) {
            return Z(q(e, t), t);
        },
        ReactMarkdown: function (e) {
            var t = {};
            for (var r in e) "source" !== r && Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]);
            return ((t.children = Q(e.source)), v("div", null, t));
        },
        defaultBlockParse: q,
        defaultInlineParse: function (e, t) {
            return (((t = t || {}).inline = !0), G(e, t));
        },
        defaultImplicitParse: X,
        defaultReactOutput: J,
        defaultHtmlOutput: Z,
        preprocess: d,
        sanitizeText: x,
        sanitizeUrl: _,
        unescapeUrl: S,
        htmlTag: b,
        reactElement: v,
        defaultRawParse: G,
        ruleOutput: function (e, t) {
            return (
                !t &&
                    "u" > typeof console &&
                    console.warn("simple-markdown ruleOutput should take 'react' or 'html' as the second argument."),
                function (r, n, i) {
                    return e[r.type][t](r, n, i);
                }
            );
        },
        reactFor: function (e) {
            var t = function (r, n) {
                if (((n = n || {}), !Array.isArray(r))) return e(r, t, n);
                for (var i = n.key, a = [], o = null, s = 0; s < r.length; s++) {
                    n.key = "" + s;
                    var l = t(r[s], n);
                    "string" == typeof l && "string" == typeof o
                        ? ((o += l), (a[a.length - 1] = o))
                        : (a.push(l), (o = l));
                }
                return ((n.key = i), a);
            };
            return t;
        },
        htmlFor: function (e) {
            var t = function (r, n) {
                return ((n = n || {}), Array.isArray(r))
                    ? r
                          .map(function (e) {
                              return t(e, n);
                          })
                          .join("")
                    : e(r, t, n);
            };
            return t;
        },
        defaultParse: function () {
            return (
                "u" > typeof console && console.warn("defaultParse is deprecated, please use `defaultImplicitParse`"),
                X.apply(null, arguments)
            );
        },
        defaultOutput: function () {
            return (
                "u" > typeof console && console.warn("defaultOutput is deprecated, please use `defaultReactOutput`"),
                J.apply(null, arguments)
            );
        },
    };
})();
