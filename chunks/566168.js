r(321073);
var s = r(952604),
    n = r(637065),
    a = r(535047);
function l(e) {
    if ("string" == typeof e)
        switch (e.toLowerCase()) {
            case "html":
                return "HTML";
            case "doc":
            case "markdown":
                return "Markdown";
            case "slides":
            case "marp":
                return "Marp";
            default:
                return;
        }
}
function i(e) {
    let t = (0, n.mZ)(e, (0, s.l3)()?.links?.pages)?.split("/")[0];
    return null != t && "" !== t ? t : void 0;
}
function u(e) {
    let t = i(e.url);
    return null == t
        ? e
        : {
              ...e,
              kind: "page",
              url: (0, n.Of)(t, (0, s.l3)()?.links?.pages) ?? e.url,
              page: { slug: t, updatedAt: e.createdAt, title: e.title, ...e.page, type: l(e.page?.type) },
          };
}
function d(e) {
    return e
        .replace(/\[([^\]]+)\]\([^\s)]+\)/g, "$1")
        .replace(/^\s*(?:-#|#{1,6})\s*/gm, "")
        .replace(/[*`]/g, "")
        .replace(/\s+/g, " ")
        .trim();
}
function o(e) {
    return [...e.matchAll(/\[([^\]\n]+)\]\(<?(https:\/\/[^\s)>]+)>?\)/gi)].flatMap((e) => {
        let t = i(e[2]),
            r = d(e[1]);
        return null == t || "" === r ? [] : [{ slug: t, title: r }];
    });
}
function c(e) {
    let t = [],
        r = new WeakSet();
    return (
        !(function e(s, n) {
            null == s ||
                "object" != typeof s ||
                r.has(s) ||
                n > 20 ||
                (r.add(s),
                Array.isArray(s)
                    ? s.forEach((t) => e(t, n + 1))
                    : (t.push(s), e(s.components, n + 1), e(s.accessory, n + 1)));
        })(e, 0),
        t
    );
}
function p(e) {
    return [e.content, e.text, e.title].filter((e) => "string" == typeof e);
}
r.d(
    t,
    {},
    {
        Mt: function (e, t) {
            let r = (function (e) {
                    let t = c(e).filter((e) => 17 === e.type),
                        r = new Map();
                    for (let s of t.length > 0 ? t : [e]) {
                        let e = c(s),
                            t = e.flatMap((e) => p(e).flatMap(o)),
                            n = new Set([
                                ...t.map((e) => {
                                    let { slug: t } = e;
                                    return t;
                                }),
                                ...e.flatMap((e) => {
                                    let t = "string" == typeof e.url ? i(e.url) : void 0;
                                    return null == t ? [] : [t];
                                }),
                            ]);
                        if (1 !== n.size) continue;
                        let u = [...n][0],
                            h = e.flatMap((e) => {
                                if ("string" != typeof e.url || i(e.url) !== u) return [];
                                let t = d(p(e)[0] ?? ("string" == typeof e.label ? e.label : ""));
                                return "" === t || /^(?:open page|v\d+)$/i.test(t) ? [] : [t];
                            })[0],
                            f = e.flatMap(p),
                            g = f[0]?.split("\n")[0],
                            m = null != g && /^\s*#{1,6}\s+/.test(g) ? d(g) : void 0,
                            v = f.flatMap((e) => e.split("\n").map(d)),
                            b = v
                                .map((e) =>
                                    /^(?:In trash\s*\u00B7\s*)?(HTML|Markdown|Marp|Doc|Slides)(?:\s*\u00B7\s*|$)(?:(v\d+)\b)?/i.exec(
                                        e,
                                    ),
                                )
                                .find(Boolean);
                        if (null == b) continue;
                        let k = v.findIndex((e) => /^activity(?: log)?\b/i.test(e)),
                            I = (-1 === k ? v : v.slice(0, k))
                                .map((e) => /^(In review|Approved|Changes requested)\b/i.exec(e)?.[1]?.toLowerCase())
                                .find((e) => null != e);
                        r.set(u, {
                            title: t[0]?.title ?? h ?? m,
                            type: l(b?.[1]),
                            typeVersion: 2,
                            revision: b?.[2]?.toLowerCase(),
                            reviewEvidence: (0, a.n)(v),
                            reviewState:
                                "in review" === I
                                    ? "in_review"
                                    : "approved" === I
                                      ? "approved"
                                      : "changes requested" === I
                                        ? "changes_requested"
                                        : null == b
                                          ? void 0
                                          : "none",
                        });
                    }
                    return r;
                })(t.components),
                s = Array.isArray(t.embeds) ? t.embeds : [],
                n = o(t.content ?? ""),
                h = t.edited_timestamp ?? t.editedTimestamp ?? t.timestamp,
                f = h instanceof Date ? h.getTime() : "number" == typeof h ? h : Date.parse(h ?? "");
            return e.map((e) => {
                let a = u(e);
                if (null == a.page) return a;
                let { slug: l } = a.page,
                    o = r.get(l),
                    c = s.flatMap((e) => {
                        if (null == e || "object" != typeof e) return [];
                        let { url: t, title: r, rawTitle: s } = e,
                            n = "string" == typeof s ? s : r;
                        return "string" == typeof t && i(t) === l && "string" == typeof n && "" !== n.trim()
                            ? [d(n)]
                            : [];
                    })[0],
                    p = o?.title ?? c ?? n.find((e) => e.slug === l)?.title;
                return {
                    ...a,
                    title: p,
                    page: {
                        ...a.page,
                        ...o,
                        ...(null == o ? {} : { cardMessageId: t.id }),
                        title: p,
                        updatedAt: Number.isFinite(f) ? f : e.createdAt,
                    },
                };
            });
        },
        Rj: u,
        mx: { HTML: "HTML", Markdown: "Doc", Marp: "Slides" },
        te: i,
    },
);
