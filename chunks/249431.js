var l = n(477900);
n(582128);
var i = n(503698),
    r = n.n(i),
    s = n(339200),
    a = n(891031),
    o = n(106972),
    u = n(881013);
let c = {
        strong: a.bold,
        em: a.italics,
        u: a.underline,
        s: a.strikethrough,
        inlineCode: a.inlineCode,
        link: a.fakeLink,
        url: a.fakeLink,
        autolink: a.fakeLink,
        silentPrefix: a.silentPrefix,
        spoiler: r()(u.ur, u.F0, u.kx, a.spoiler),
        staticRouteLink: a.fakeLink,
        syntaxBefore: a.syntaxBefore,
        syntaxAfter: a.syntaxAfter,
        codeBlockText: a.codeBlockText,
        codeBlockSyntax: a.codeBlockSyntax,
        codeBlockLang: a.codeBlockLang,
        subtext: a.subtext,
        characterLimitOverflow: o.Hl,
    },
    d = new Set(["link", "url", "autolink"]);
n.d(
    t,
    {},
    {
        A: function (e, t) {
            let n,
                i,
                { attributes: u, children: h, leaf: f, text: m } = t,
                p = e.chatInputType.markdown?.disableLinks === !0,
                g = !1,
                [x] = s.VW.node(e, s.PW.parent(s.VW.findPath(e, m)));
            switch (s.VW.isEditor(x) ? "editor" : x.type) {
                case "line":
                case "blockQuote": {
                    g = void 0;
                    let e = Object.entries(f)
                        .filter((e) => {
                            let [t] = e;
                            return "text" !== t;
                        })
                        .flatMap((e) => {
                            let [t, n] = e;
                            if ("hljsTypes" === t) return n;
                            if ("ansiStyle" === t) return [];
                            if (!0 === n) {
                                if (
                                    (("codeBlockLang" === t || "codeBlockSyntax" === t) && (g = !1),
                                    t.startsWith("before_") || t.startsWith("after_"))
                                )
                                    return [a[t]];
                                if (p && d.has(t)) return [];
                                if (t in c) return [c[t]];
                                throw Error(`Slate: Unknown decoration attribute: ${t}`);
                            }
                        })
                        .filter((e) => null != e)
                        .join(" ");
                    ((i = f.ansiStyle), (n = r()(e, { [a.syntaxOverride]: "||" === f.text || "\\" === f.text })));
                }
            }
            return (
                (n = r()(n, { [o.BI]: "" === m.text })),
                (0, l.jsx)("span", { ...u, className: n, style: i, spellCheck: g, children: h })
            );
        },
        Y: c,
    },
);
