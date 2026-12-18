(r(323874), r(14289), r(35956));
var s = r(952604),
    n = r(637065),
    a = r(710834),
    l = r(896168);
let i = new Map();
function u(e) {
    let t = i.get(e);
    if (null != t) return t;
    let r = (function (e) {
        try {
            let t = new URL(e);
            for (let e of [...t.searchParams.keys()])
                /^(?:utm_.+|fbclid|gclid|dclid|msclkid|mc_cid|mc_eid|igshid)$/i.test(e) && t.searchParams.delete(e);
            return (
                t.searchParams.sort(),
                /^(?:(?:canary|ptb)\.)?discord(?:app)?\.com$/.test(t.hostname) && (t.hostname = "discord.com"),
                "github.com" === t.hostname &&
                    ((t.pathname = t.pathname.replace(
                        /^\/([^/]+)\/([^/]+)/,
                        (e, t, r) => `/${t.toLowerCase()}/${r.toLowerCase()}`,
                    )),
                    /^\/[^/]+\/[^/]+\/?$/.test(t.pathname) &&
                        ((t.pathname = t.pathname.replace(/\/$/, "")), (t.hash = ""))),
                t.hash.startsWith("#:~:text=") && (t.hash = ""),
                t.href
            );
        } catch {
            return e;
        }
    })(e);
    return (i.size >= 2048 && i.delete(i.keys().next().value), i.set(e, r), r);
}
function d(e) {
    try {
        return decodeURIComponent(e);
    } catch {
        return e;
    }
}
function o(e) {
    let t,
        r = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
    try {
        t = new URL(e);
    } catch {
        return { kind: "website", label: e, domain: "" };
    }
    let a = t.hostname,
        l = (0, s.l3)()?.links?.otherLabelers?.find((e) => null != (0, n.mZ)(t, e));
    if (null != l) return { kind: "website", label: l.label, domain: a };
    let i = t.pathname.split("/").filter(Boolean).map(d);
    if ("github.com" === a && i.length >= 2) {
        let e = i.slice(0, 2).join("/"),
            r = i.slice(3).join("/");
        if ("blob" === i[2] && i.length >= 5) {
            let r = /^#L(\d+)(?:-L?(\d+))?$/.exec(t.hash),
                s = null == r ? "" : `:L${r[1]}${null == r[2] ? "" : `\u{2013}L${r[2]}`}`;
            return { kind: "github_file", label: `${i.slice(4).join("/")}${s} \u00B7 ${e}`, domain: a };
        }
        return "tree" === i[2]
            ? { kind: "github_tree", label: `${e} \u00B7 ${r}`, domain: a }
            : "compare" === i[2]
              ? { kind: "github_compare", label: `${e} \u00B7 ${r}`, domain: a }
              : "issues" === i[2]
                ? { kind: "github_issue", label: `Issue #${i[3]} \u00B7 ${e}`, domain: a }
                : "discussions" === i[2]
                  ? { kind: "github_discussion", label: `Discussion #${i[3]} \u00B7 ${e}`, domain: a }
                  : "actions" === i[2] && "runs" === i[3]
                    ? { kind: "github_run", label: `Actions run #${i[4]} \u00B7 ${e}`, domain: a }
                    : {
                          kind: "github_repository",
                          label: 2 === i.length ? e : `${e} \u00B7 ${i.slice(2).join("/")}`,
                          domain: a,
                      };
    }
    if ("discord.com" === a && "channels" === i[0] && null != i[2]) {
        let e = r.resolveDiscordLink?.(i[2], i[3]),
            t = e?.channelName == null ? void 0 : `#${e.channelName}`;
        return null == i[3]
            ? { kind: "discord_channel", label: t ?? "Discord channel", domain: a }
            : {
                  kind: "discord_message",
                  label:
                      null == t
                          ? "Discord message"
                          : `${t} \u00B7 message${e?.authorName == null ? "" : ` from ${e.authorName}`}`,
                  domain: a,
              };
    }
    return { kind: "website", label: `${a}${"/" === t.pathname ? "" : d(t.pathname)}`, domain: a };
}
function c(e) {
    return "other" === e.kind || "repository" === e.kind || "compare" === e.kind;
}
function p(e, t) {
    if (null == t) return !1;
    try {
        let r = new URL(u(e));
        return "discord.com" === r.hostname && RegExp(`^/channels/[^/]+/${t}/?$`).test(r.pathname);
    } catch {
        return !1;
    }
}
function h(e) {
    try {
        let t = new URL(e);
        return "github.com" === t.hostname && /^\/[^/]+\/[^/]+\/?$/.test(t.pathname);
    } catch {
        return !1;
    }
}
function f(e) {
    return g(e, (0, s.l3)()?.cardMarkers);
}
function g(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, s.l3)()?.cardMarkers,
        r = t?.progressIconPrefix,
        n = /^\s*-#\s+<a?:([^:>]+):\d+>(?:\s|$)/u.exec(e)?.[1];
    return (
        (null != r && n?.startsWith(r) === !0) ||
        (t?.configNotice != null && n === t.configNotice) ||
        /^\s*-#\s+[\u2705\ud83d\udd0d\ud83d\udd0e\ud83d\udee0\ufe0f\u2699\ufe0f\u23f3](?:\s|$)/u.test(e) ||
        /^\s*-#\s+(?:Searched for tools|Sent task instruction|Skill\s)/i.test(e)
    );
}
function m(e) {
    return e
        .replace(/\[([^\]]+)\]\([^\s)]+\)/g, "$1")
        .replace(/[*`]/g, "")
        .replace(/\s+/g, " ")
        .trim();
}
function v(e, t) {
    function r(e) {
        return null == e || null == (0, a.rL)(e) ? void 0 : m(e);
    }
    let s = r(e),
        n = r(t);
    function l(e) {
        return null == e
            ? -1
            : /^(?:open|view|click here|link|here|learn more)$/i.test(e)
              ? 0
              : /[\p{L}\p{N}]/u.test(e)
                ? 2 + Math.min(e.length, 300)
                : 1;
    }
    return l(n) > l(s) ? n : s;
}
r.d(
    t,
    {},
    {
        HW: c,
        J: o,
        J0: function (e) {
            let t = e.context;
            if (null == t) return e;
            let r = [t.snippet, t.embedDescription].some((e) => null != e && e.split("\n").some(f));
            function s(e) {
                let t = e
                    ?.split("\n")
                    .filter((e) => !f(e))
                    .join("\n")
                    .trim();
                return "" === t ? void 0 : t;
            }
            return {
                ...e,
                title: r ? void 0 : e.title,
                context: {
                    ...t,
                    markdownText: r ? void 0 : t.markdownText,
                    snippet: s(t.snippet),
                    sourceText: s(t.sourceText),
                    embedDescription: s(t.embedDescription),
                },
            };
        },
        Jr: u,
        Kv: function (e, t) {
            if (
                p(e.url, t) ||
                ("github_file" === o(e.url).kind && !/^#L\d+(?:-L?\d+)?$/.test(new URL(e.url).hash)) ||
                [e.context?.snippet, e.context?.embedDescription].some((e) => e?.split("\n").some(f))
            )
                return;
            let r = u(e.url);
            return c(e)
                ? h(r) && e.context?.authorId == null
                    ? void 0
                    : {
                          ...e,
                          url: r,
                          kind: "repository" !== e.kind || h(r) ? e.kind : "other",
                          context: { ...o(r), updatedAt: e.createdAt, ...e.context },
                      }
                : { ...e, url: r };
        },
        MM: v,
        QP: g,
        YJ: function (e) {
            let t = (e.content ?? "").split("\n").filter((e) => "" !== e.trim());
            return e.author?.id === (0, s.l3)()?.botUserId && t.length > 0 && t.every(f);
        },
        bz: f,
        cc: function (e, t, r, n) {
            return !p(e, n) && (!h(e) || (null != t.author && t.author.id !== s.CH && !0 !== t.author.bot && 1 === r));
        },
        kP: function (e, t, r) {
            var n, a;
            let l,
                i,
                d = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
                c = u(t);
            function p(e) {
                return "string" == typeof e && u(e) === c;
            }
            let { markdownText: h, snippet: g } = (function (e, t, r) {
                    let s, n;
                    for (let a of e) {
                        let e = a
                            .split("\n")
                            .filter((e) => !f(e))
                            .join("\n");
                        for (let t of e.matchAll(/\[([^\]\n]+)\]\(<?(https?:\/\/[^\s)>]+)>?\)/gi))
                            r(t[2]) && (s = v(s, m(t[1]).slice(0, 300)));
                        if (null == n && e.includes(t)) {
                            let r = e.indexOf(t),
                                s = e.lastIndexOf("\n", r) + 1,
                                a = e.indexOf("\n", r),
                                l = e.slice(s, a < 0 ? void 0 : a).trim(),
                                i = l
                                    .replace(/\[([^\]]+)\]\((?:[^()]|\([^()]*\))*\)/g, "$1")
                                    .replace(/https?:\/\/[^\s<>]+/gi, "")
                                    .trim();
                            l !== t && "" !== i && (n = i.slice(0, 300));
                        }
                    }
                    return { markdownText: s, snippet: n };
                })(r, t, p),
                b = v(
                    h,
                    ((n = e.components),
                    (i = new WeakSet()),
                    !(function e(t) {
                        if (!(null == t || "object" != typeof t || i.has(t))) {
                            if ((i.add(t), Array.isArray(t))) return t.forEach(e);
                            if (2 === t.type && (null == t.style || 5 === t.style) && p(t.url)) {
                                let e = "string" == typeof t.label ? m(t.label).trim() : "",
                                    r = t.emoji;
                                l = v(l, (e.length > 0 ? e : r?.name)?.slice(0, 300));
                            }
                            (e(t.components), e(t.accessory));
                        }
                    })(n),
                    l),
                ),
                { embedTitle: k, embedDescription: I } = (function (e, t) {
                    let r, s;
                    if (Array.isArray(e))
                        for (let n of e)
                            null != n &&
                                "object" == typeof n &&
                                t(n.url) &&
                                ("string" == typeof n.title && (r = m(n.title).slice(0, 300)),
                                "string" == typeof n.description &&
                                    (s = n.description
                                        .split("\n")
                                        .filter((e) => !f(e))
                                        .join("\n")
                                        .slice(0, 500)));
                    return { embedTitle: r, embedDescription: s };
                })(e.embeds, p),
                A =
                    (a = e.edited_timestamp ?? e.editedTimestamp ?? e.timestamp) instanceof Date
                        ? a.getTime()
                        : "number" == typeof a
                          ? a
                          : Date.parse(a ?? ""),
                S = o(c, d),
                y =
                    "github_file" === S.kind && e.author?.id === s.CH
                        ? r
                              .flatMap((e) => e.split("\n").filter((e) => !f(e)))
                              .join("\n")
                              .trim()
                        : void 0;
            return (
                "" === y && (y = void 0),
                {
                    ...S,
                    sourceText: y,
                    sourceMessageId: null == y ? void 0 : e.id,
                    sourceChannelId: null == y ? void 0 : (e.channel_id ?? d.threadId),
                    markdownText: b,
                    embedTitle: k,
                    embedDescription: I,
                    snippet: g ?? I,
                    authorId: e.author?.id,
                    authorName: e.author?.global_name ?? e.author?.username ?? (e.author?.id === s.CH ? "Cap" : void 0),
                    updatedAt: Number.isFinite(A) ? A : 0,
                }
            );
        },
        rB: function (e) {
            return null != (0, l.vU)(e.url)
                ? ([
                      "cache" === e.titleSource ? e.title : void 0,
                      e.context?.embedTitle,
                      e.title,
                      e.context?.markdownText,
                  ]
                      .map((e) => (null == e ? void 0 : (0, a.rL)(e)))
                      .find((e) => null != e) ?? (0, l.kc)(e.url))
                : (e.context?.markdownText ??
                      e.context?.embedTitle ??
                      e.title ??
                      e.context?.label ??
                      o(e.url).label ??
                      e.url);
        },
        vh: p,
    },
);
