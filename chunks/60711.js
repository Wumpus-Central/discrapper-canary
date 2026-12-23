(n.r(t), n.d(t, { default: () => L }));
var r = n(477900),
    l = n(582128),
    i = n(503698),
    a = n.n(i),
    s = n(95362),
    c = n(834730),
    h = n(9578),
    o = n(689894),
    u = n(421682);
n(321073);
var d = n(874663),
    g = n(670553),
    m = n(780788),
    p = n(694403),
    f = n(417964);
let x = new d.A({ html: !1, linkify: !1, typographer: !1 }).use(g.h, {
        allow_space: !1,
        allow_digits: !1,
        allow_labels: !1,
    }),
    k = new Set([
        "h1",
        "h2",
        "h3",
        "h4",
        "h5",
        "h6",
        "p",
        "ul",
        "ol",
        "li",
        "em",
        "strong",
        "s",
        "blockquote",
        "table",
        "thead",
        "tbody",
        "tr",
        "th",
        "td",
    ]),
    y = /(?:https?|steam):\/\/[^\s<]/i;
function b(e, t) {
    let n = t.linkTextChecks.get(e);
    if (null != n) return n;
    let r = y.test((0, f.El)(e)) || (0, m.F9)(e);
    return (t.linkTextChecks.set(e, r), r);
}
function j(e) {
    return { type: "element", tag: "span", attrs: {}, children: e };
}
function _(e) {
    let { attrs: t, children: n, markup: r } = e;
    if ("autolink" === r) return j(["<", ...n, ">"]);
    let l = null != t.title && "" !== t.title && t.title.length <= 1024 ? ` "${t.title}"` : "",
        i = `](${t.href ?? ""}${l})`;
    return j(["image" === r ? "![" : "[", ...n, i]);
}
function w(e, t) {
    let { attrs: n, children: r } = e,
        l = n.href ?? "";
    if (((t.destinationLength -= l.length), t.destinationLength < 0)) return ((t.remaining = 0), j(r));
    let i = (0, p.W1)(l);
    if ("autolink" === e.markup)
        return null == i ? _(e) : { type: "link", href: i.target, title: i.displayTarget, children: [i.displayTarget] };
    if (e.text.length > 1024 || (n.title?.length ?? 0) > 1024) return _(e);
    let a = (0, f.Fd)(e.text).trim(),
        s = (0, f.Fd)(n.title ?? "").trim();
    if (null == i || !0 === e.hasMath || (r.length > 0 && "" === a) || b(a, t) || b(s, t)) return _(e);
    let c = "" !== s ? s : "" !== a ? a : i.displayTarget;
    return { type: "link", href: i.target, title: c, children: r.length > 0 ? r : [i.displayTarget] };
}
function M(e, t) {
    let n = e.pop(),
        r = e[e.length - 1];
    if (((r.text += n.text), !0 === n.hasMath && (r.hasMath = !0), n.hidden)) r.children.push(...n.children);
    else
        r.children.push(
            "a" === n.tag
                ? w(n, t)
                : k.has(n.tag)
                  ? {
                        type: "element",
                        tag: n.tag,
                        attrs: n.attrs,
                        children: n.children,
                        loose: n.loose,
                        align: n.align,
                    }
                  : j(n.children),
        );
}
var v = n(464866);
let N = [
    "\\def",
    "\\gdef",
    "\\edef",
    "\\xdef",
    "\\global",
    "\\long",
    "\\let",
    "\\futurelet",
    "\\newcommand",
    "\\renewcommand",
    "\\providecommand",
    "\\show",
    "\\message",
    "\\errmessage",
];
function C(e, t, n) {
    if (e.length > 2048 || n.expressions <= 0 || e.length > n.characters || n.elements <= 0 || n.milliseconds <= 0)
        return null;
    (n.expressions--, (n.characters -= e.length));
    let r = 0;
    for (let t of e) {
        if ("{" === t && ++r > 64) return null;
        "}" === t && (r = Math.max(0, r - 1));
    }
    let l = performance.now();
    try {
        let r = v.Ay.renderToString(e, {
            displayMode: t,
            throwOnError: !1,
            trust: !1,
            strict: "error",
            output: "htmlAndMathml",
            maxSize: 20,
            maxExpand: 1e3,
            macros: (function () {
                let e = {};
                for (let t of N)
                    e[t] = () => {
                        throw new v.Ay.ParseError(`${t} is disabled`);
                    };
                return e;
            })(),
        });
        if (r.includes('class="katex-error"')) return null;
        let l = (function (e, t) {
            let n = 0,
                r = 0,
                l = 0;
            for (let i = e.indexOf("<"); -1 !== i; i = e.indexOf("<", i + 1)) {
                if ("/" === e[i + 1]) {
                    r--;
                    continue;
                }
                if (
                    (n++,
                    (l = Math.max(l, r + 1)),
                    "/" !== e[e.indexOf(">", i) - 1] && r++,
                    n > t.elements || l > t.depth)
                )
                    return null;
            }
            return { elements: n, depth: l };
        })(r, { elements: Math.min(1e4, n.elements), depth: 256 });
        if (null == l) return null;
        return ((n.elements -= l.elements), r);
    } catch {
        return null;
    } finally {
        n.milliseconds -= performance.now() - l;
    }
}
var T = n(540168),
    S = n(176002),
    E = n(165648);
function A(e, t, n) {
    if (null != (0, o.py)(t) && (0, o.VB)(n) && !(n.length > e.highlightCharacters))
        return ((e.highlightCharacters -= n.length), t);
}
function B(e) {
    let { content: t, html: n } = e;
    return null == n
        ? (0, r.jsx)("code", { className: "inline", children: t })
        : (0, r.jsx)("span", { className: S.Dy, dangerouslySetInnerHTML: { __html: n } });
}
function I(e) {
    let { html: t } = e;
    return (0, r.jsx)(s.Ip, {
        className: a()(S.Dy, S.$S),
        orientation: "auto",
        tabIndex: 0,
        children: (0, r.jsx)("span", { className: S.uM, dangerouslySetInnerHTML: { __html: t } }),
    });
}
function L(e) {
    let { text: t, notice: n } = e,
        i = l.useMemo(() => {
            let e;
            return (function e(t, n) {
                return t.map((t, i) =>
                    (function (t, n, i) {
                        if ("string" == typeof t) return t;
                        switch (t.type) {
                            case "element":
                                return (function (t, n, i) {
                                    let { tag: s, attrs: c } = t,
                                        h = e(t.children, i),
                                        o = a()(S.p_, { [S.J2]: !0 === t.loose });
                                    switch (s) {
                                        case "blockquote":
                                            return (0, r.jsxs)(
                                                "div",
                                                {
                                                    className: a()(E.h, S.aV),
                                                    children: [
                                                        (0, r.jsx)("div", { className: E.r }),
                                                        (0, r.jsx)("blockquote", { children: h }),
                                                    ],
                                                },
                                                n,
                                            );
                                        case "ul":
                                            return (0, r.jsx)("ul", { className: o, children: h }, n);
                                        case "ol": {
                                            let e = null != c.start ? parseInt(c.start) : 0 / 0,
                                                t = Number.isNaN(e) ? 1 : e,
                                                l = String(t + Math.max(h.length - 1, 0)).length;
                                            return (0, r.jsx)(
                                                "ol",
                                                {
                                                    className: o,
                                                    start: 1 === t ? void 0 : t,
                                                    style: { "--totalCharacters": l },
                                                    children: h,
                                                },
                                                n,
                                            );
                                        }
                                        case "th":
                                        case "td":
                                            return l.createElement(
                                                s,
                                                { key: n, style: null != t.align ? { textAlign: t.align } : void 0 },
                                                h,
                                            );
                                        default:
                                            return l.createElement(s, { key: n }, h);
                                    }
                                })(t, n, i);
                            case "link":
                                return (0, r.jsx)(
                                    h.A,
                                    {
                                        href: t.href,
                                        title: t.title,
                                        trusted: () => (0, u.m)(t.href, t.title),
                                        children: e(t.children, i),
                                    },
                                    n,
                                );
                            case "inlineCode":
                                return (0, r.jsx)("code", { className: "inline", children: t.content }, n);
                            case "inlineMath":
                                return (0, r.jsx)(B, { content: t.content, html: C(t.content, t.display, i.math) }, n);
                            case "mathBlock": {
                                let e = C(t.content, !0, i.math);
                                if (null != e) return (0, r.jsx)(I, { html: e }, n);
                                return (0, r.jsx)(T.d, { language: A(i, "latex", t.content), text: t.content }, n);
                            }
                            case "codeBlock":
                                return (0, r.jsx)(T.d, { language: A(i, t.language, t.content), text: t.content }, n);
                            case "br":
                                return (0, r.jsx)("br", {}, n);
                            case "hr":
                                return (0, r.jsx)("hr", {}, n);
                        }
                    })(t, i, n),
                );
            })(
                (!(function e(t, n) {
                    for (let r = 0; r < t.length; r++) {
                        if (n.remaining <= 0) {
                            t.length = r;
                            break;
                        }
                        let l = t[r];
                        if ("string" != typeof l && "link" === l.type) {
                            let e = l.href.length + l.title.length;
                            if (e >= n.remaining) {
                                ((t[r] = "\u2026"), (t.length = r + 1), (n.remaining = 0));
                                break;
                            }
                            n.remaining -= e;
                        }
                        if ("string" != typeof l && ("element" === l.type || "link" === l.type)) {
                            e(l.children, n);
                            continue;
                        }
                        let i = "string" == typeof l ? l : "content" in l ? l.content : "",
                            a = i.length > n.remaining ? i.slice(0, n.remaining - 1) + "\u2026" : i;
                        ((n.remaining -= a.length),
                            "string" == typeof l ? (t[r] = a) : "content" in l && (l.content = a));
                    }
                })(
                    (e = (function e(t, n) {
                        let r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
                            l = [{ tag: "", attrs: {}, children: [], text: "", markup: "" }];
                        for (let i = 0; i < t.length && !(n.remaining <= 0); i++) {
                            n.remaining--;
                            let a = t[i],
                                s = l[l.length - 1];
                            if (1 === a.nesting) {
                                if (r + l.length >= 99) {
                                    n.remaining = 0;
                                    break;
                                }
                                ("p" === a.tag &&
                                    !a.hidden &&
                                    "li" === s.tag &&
                                    l.length >= 2 &&
                                    (l[l.length - 2].loose = !0),
                                    l.push({
                                        tag: a.tag,
                                        attrs: Object.fromEntries(
                                            (a.attrs ?? []).map((e) => {
                                                let [t, n] = e;
                                                return [t, String(n)];
                                            }),
                                        ),
                                        children: [],
                                        text: "",
                                        markup: a.markup,
                                        align: (function (e) {
                                            if ("th" !== e.tag && "td" !== e.tag) return;
                                            let t = e.attrGet("style"),
                                                n =
                                                    "string" == typeof t
                                                        ? t.match(/text-align:\s*(left|center|right)/)
                                                        : null;
                                            return null != n ? n[1] : void 0;
                                        })(a),
                                        hidden: a.hidden,
                                    }));
                                continue;
                            }
                            if (-1 === a.nesting) {
                                l.length > 1 && M(l, n);
                                continue;
                            }
                            switch (a.type) {
                                case "inline":
                                    s.children.push(...e(a.children ?? [], n, r + l.length - 1));
                                    break;
                                case "text":
                                case "text_special":
                                    (s.children.push(a.content), (s.text += a.content));
                                    break;
                                case "code_inline":
                                    (s.children.push({ type: "inlineCode", content: a.content }),
                                        (s.text += a.content));
                                    break;
                                case "math_inline":
                                case "math_inline_double":
                                    (s.children.push({
                                        type: "inlineMath",
                                        content: a.content,
                                        display: "math_inline_double" === a.type,
                                    }),
                                        (s.text += a.content),
                                        (s.hasMath = !0));
                                    break;
                                case "fence":
                                case "code_block":
                                    s.children.push({
                                        type: "codeBlock",
                                        language: (function (e) {
                                            let t = e.trim().split(/\s+/)[0];
                                            return "" !== t ? t : void 0;
                                        })(a.info),
                                        content: a.content,
                                    });
                                    break;
                                case "math_block":
                                    s.children.push({ type: "mathBlock", content: a.content });
                                    break;
                                case "softbreak":
                                    (s.children.push(" "), (s.text += " "));
                                    break;
                                case "hardbreak":
                                    (s.children.push({ type: "br" }), (s.text += " "));
                                    break;
                                case "hr":
                                    s.children.push({ type: "hr" });
                                    break;
                                case "image": {
                                    let e = a.content;
                                    if (l.some((e) => "a" === e.tag)) {
                                        (s.children.push(e), (s.text += e));
                                        break;
                                    }
                                    s.children.push(
                                        w(
                                            {
                                                tag: "a",
                                                attrs: {
                                                    href: String(a.attrGet("src") ?? ""),
                                                    title: String(a.attrGet("title") ?? ""),
                                                },
                                                children: "" !== e ? [e] : [],
                                                text: e,
                                                markup: "image",
                                            },
                                            n,
                                        ),
                                    );
                                    break;
                                }
                                default:
                                    "" !== a.content && (s.children.push(a.content), (s.text += a.content));
                            }
                        }
                        for (; l.length > 1;) M(l, n);
                        return (n.remaining <= 0 && l[0].children.push("\u2026"), l[0].children);
                    })(x.parse(t, {}), { remaining: 5e3, linkTextChecks: new Map(), destinationLength: 65536 })),
                    { remaining: 65536 },
                ),
                e),
                {
                    math: { expressions: 128, characters: 16384, elements: 5e4, milliseconds: 250 },
                    highlightCharacters: 1e4,
                },
            );
        }, [t]);
    return (0, r.jsxs)(r.Fragment, {
        children: [
            (0, r.jsx)("div", { className: a()(E.PT, S.l_), children: i }),
            "" !== n
                ? (0, r.jsx)(c.E, { variant: "body-sm/normal", color: "text-subtle", className: S.VX, children: n })
                : null,
        ],
    });
}
