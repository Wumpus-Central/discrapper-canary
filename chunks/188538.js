(n(134528), n(947204), n(321073), n(667532));
var r = n(621466),
    l = n(646514),
    i = n(617025),
    a = n(472587);
let o = Object.keys(l.A.space).map((e) => `--space-${e.replace(/^PX_/, "").toLowerCase()}`),
    s = Object.keys(l.A.radii).map((e) => `--radius-${e}`),
    u = ["--font-primary", "--font-headline", "--font-code"];
function c(e) {
    let t = new Map();
    if (!e.includes(a.Az)) return t;
    for (let n of e.matchAll(a.kF)) {
        let e = Number(n[1]);
        t.set(e, (t.get(e) ?? 0) + 1);
    }
    return t;
}
function d(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 240;
    return e.replace(/\s+/g, " ").trim().slice(0, t);
}
let f = '[aria-hidden="true"], [inert], [hidden]';
function p(e, t) {
    if (null != e.closest(f)) return "";
    let n = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
            acceptNode: (e) =>
                (0, r.vq)(e, Element)
                    ? e.matches(f)
                        ? NodeFilter.FILTER_REJECT
                        : NodeFilter.FILTER_SKIP
                    : NodeFilter.FILTER_ACCEPT,
        }),
        l = "";
    for (; l.length < t && null != n.nextNode();) l += n.currentNode.nodeValue ?? "";
    return l;
}
function g(e) {
    return e.replace(/`/g, "'");
}
n.d(
    t,
    {},
    {
        $B: c,
        Cw: function (e) {
            return [...c(e).values()].reduce((e, t) => e + t, 0);
        },
        Hb: function (e, t, n) {
            let r = [
                (0, a.jB)(n),
                `\u{1F50D} Capture: ${t}. ${g(e.name)}`,
                `tag: ${e.tag}`,
                e.components.length > 0 ? `component: ${e.components.join(" \u203A ")}` : null,
                null != e.source ? `source: ${e.source}` : null,
                `class: ${"" !== e.classes ? e.classes : "(none)"}`,
                `aria/text: ${e.signals}`,
                `size: ${e.size} \xb7 ${e.styles}`,
                "" !== e.tokens ? `token matches: ${e.tokens}` : null,
                `path: ${e.path}`,
                `route: ${e.route}`,
            ]
                .filter((e) => null != e)
                .map((e) => g(e))
                .join("\n");
            return `\`\`\`
${r}
\`\`\``;
        },
        XV: function (e) {
            return {
                ...e,
                components: e.components.slice(0, 2),
                classes: d(e.classes, 80),
                signals: d(e.signals, 80),
                tokens: "",
                path: e.path.split(" > ").slice(-2).join(" > "),
            };
        },
        oT: function (e, t) {
            return 0 === e.length
                ? t
                : `${e}

${t}`;
        },
        xY: function (e) {
            let t,
                n,
                l = e.getBoundingClientRect(),
                a = getComputedStyle(e),
                c = [],
                f = Object.keys(e).find((e) => e.startsWith("__reactFiber$")),
                g = null == f ? void 0 : e[f];
            for (let e = 0; null != g && e < 40; e++, g = g.return) {
                let e = g.type,
                    n =
                        "object" == typeof e || "function" == typeof e
                            ? e?.displayName != null && "" !== e.displayName
                                ? e.displayName
                                : e?.name
                            : void 0;
                (null != n && "" !== n && c.length < 4 && c.at(-1) !== n && c.push(n),
                    null == t &&
                        null != g._debugSource &&
                        (t = `${g._debugSource.fileName}:${g._debugSource.lineNumber}`),
                    (t ??= (function (e) {
                        for (let t of e?.split("\n") ?? []) {
                            if (t.includes("node_modules/")) continue;
                            let e = /(?:\(|\s)([^()\s]+\.[jt]sx?):(\d+):\d+\)?$/.exec(t);
                            if (null != e) return `${e[1]}:${e[2]}`;
                        }
                    })(g._debugStack?.stack)));
            }
            let m = [];
            for (let t = e; null != t && m.length < 5; t = t.parentElement)
                m.unshift(
                    t.tagName.toLowerCase() +
                        Array.from(t.classList)
                            .slice(0, 2)
                            .map((e) => `.${e}`)
                            .join(""),
                );
            let h = (function (e) {
                    let t = e.closest('button, a, input, [role="button"], [role="link"]');
                    if (null != t) return t;
                    let n = e;
                    for (let e = 0; null != n && e <= 3; e++, n = n.parentElement)
                        if (n.hasAttribute("aria-label")) return n;
                    return e;
                })(e),
                b = h.getAttribute("aria-label"),
                y =
                    (0, r.vq)(e, HTMLInputElement) || (0, r.vq)(e, HTMLTextAreaElement)
                        ? ""
                        : d([p(e, 200), p(h, 200)].find((e) => "" !== e.trim()) ?? "", 100),
                w = Array.from(new Set([e, h]))
                    .flatMap((e) => Array.from(e.attributes))
                    .filter((e) => e.name.startsWith("data-"))
                    .slice(0, 6)
                    .map((e) => `${e.name}=${d(e.value, 80)}`)
                    .join(" "),
                x = [];
            for (let [e, t] of [
                ["color", a.color],
                ["bg", a.backgroundColor],
            ]) {
                let n = (0, i.KM)(a, t, e);
                null != n && x.push(`${e} ${n}: ${(0, i.SG)(t)}`);
            }
            for (let [e, t] of [
                [
                    o,
                    [
                        a.gap,
                        a.rowGap,
                        a.columnGap,
                        a.paddingTop,
                        a.paddingRight,
                        a.paddingBottom,
                        a.paddingLeft,
                        a.marginTop,
                        a.marginRight,
                        a.marginBottom,
                        a.marginLeft,
                    ],
                ],
                [s, [a.borderRadius]],
                [u, [a.fontFamily]],
            ]) {
                let n = 0;
                for (let r of e) {
                    let e = a.getPropertyValue(r).trim(),
                        l = r.startsWith("--font-")
                            ? t.some((t) => t.replace(/[\"']/g, "") === e.replace(/[\"']/g, ""))
                            : t.includes(e);
                    if ("" !== e && l && (x.push(`${r}: ${e}`), 2 == ++n)) break;
                }
            }
            return {
                name: d([b, c[0], y].find((e) => null != e && "" !== e) ?? e.tagName.toLowerCase(), 80),
                tag: e.tagName.toLowerCase(),
                components: c,
                source:
                    null == t
                        ? void 0
                        : ((n = t
                              .replace(/\\/g, "/")
                              .replace(/^webpack-internal:\/\/\//, "")
                              .replace(/^[a-z][\w+.-]*:\/\/[^/]*\//i, "")
                              .replace(/^.*?\/(?=(?:discord_app|discord_common)\/)/, "")
                              .replace(/^(?:\.\.\/|\.\/)+/, "")),
                          /^(?:\/|[a-z]:\/)/i.test(n) ? n.split("/").slice(-3).join("/") : n),
                classes: d(Array.from(e.classList).join(" "), 240),
                signals: d(
                    [
                        b,
                        "img" === e.getAttribute("role")
                            ? h.getAttribute("role")
                            : (e.getAttribute("role") ?? h.getAttribute("role")),
                        y,
                        w,
                    ]
                        .filter(Boolean)
                        .join(" \xb7 "),
                    240,
                ),
                size: `${Math.round(l.width)}\xd7${Math.round(l.height)}`,
                styles: `padding ${a.padding} \xb7 margin ${a.margin} \xb7 color ${a.color} \xb7 bg ${a.backgroundColor} \xb7 font ${a.fontSize}/${a.lineHeight} ${a.fontWeight} \xb7 radius ${a.borderRadius} \xb7 display ${a.display} \xb7 gap ${a.gap}`,
                tokens: x.join(" \xb7 "),
                path: m
                    .slice(-3)
                    .map((e) => d(e, 76))
                    .join(" > "),
                route: location.pathname,
            };
        },
    },
);
