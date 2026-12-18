(r(323874), r(14289), r(35956), r(134528), r(947204), r(321073));
var s = r(952604),
    n = r(269082),
    a = r(665043);
function l(e) {
    let t;
    if (e.context?.kind !== "github_file" && "github_file" !== (0, a.J)(e.url).kind) return;
    let r = new URL(e.url),
        s = r.pathname.split("/").filter(Boolean),
        n = s.slice(0, 2).join("/");
    try {
        t = decodeURIComponent(s.slice(4).join("/"));
    } catch {
        t = s.slice(4).join("/");
    }
    let l = /^#L(\d+)(?:-L?(\d+))?$/.exec(r.hash);
    if (null != l)
        return {
            key: `${n.toLowerCase()}/${t}`,
            repository: n,
            path: t,
            filename: t.split("/").at(-1) ?? t,
            location: `L${l[1]}${null == l[2] ? "" : `\u2013${l[2]}`}`,
            link: e,
        };
}
function i(e, t) {
    let r = e.references.map((e) => {
        let { link: t } = e;
        return t.context?.updatedAt ?? t.createdAt;
    });
    return "oldest" === t ? Math.min(...r) : Math.max(...r);
}
let u =
        /^(?:skill\.md|readme(?:\.[a-z0-9]+)?|index\.[cm]?[jt]sx?|__init__\.py|__main__\.py|build(?:\.bazel)?|package\.json|owners\.ya?ml|cargo\.toml|mod\.rs|main\.(?:py|rs|go|[jt]sx?)|types(?:\.d)?\.[jt]sx?|constants\.[jt]sx?|pyproject\.toml|go\.mod)$/i,
    d =
        /^(?:as you can see|here|this|link|see|this file|that|source|code|the code|click here|more|details|implementation details|see here|see this|see this file|see the code|in|at)$/i;
function o(e) {
    return e
        .replace(/!?\[([^\]]*)\]\((?:[^()]|\([^()]*\))*\)/g, "$1")
        .replace(/https?:\/\/[^\s<>]+/gi, "")
        .replace(/^\s*(?:[-*+]|\d+[.)])\s+/gm, "")
        .replace(/(^|\n)\s*#{1,6}\s+/g, "$1")
        .replace(/[`*_>]/g, "")
        .replace(/\s+/g, " ")
        .replace(/\s+([.,;:!?])/g, "$1")
        .replace(/[,;:]+([.!?])/g, "$1")
        .replace(/^[\s:.,;()]+|[\s:;,()]+$/g, "")
        .trim();
}
function c(e, t) {
    return (
        e === t ||
        /^(?:[\w.@-]+\/)*[\w.@-]+\.[\w.-]+(?:(?::|#)L?\d+(?:[-\u2013]L?\d+)?)?$/.test(e) ||
        /^(?:line\s+)?L?\d+(?:[-\u2013:]L?\d+)*$/i.test(e)
    );
}
function p(e, t) {
    return !d.test(e) && e.split(/\s+/).length >= 3 && !e.includes(t) && !e.includes("/") && !/^L?\d/.test(e);
}
function h(e) {
    let t = e.indexOf("\uE000"),
        r = Math.max(0, t - 48),
        s = Math.min(e.length, r + 74);
    if ((s === e.length && (r = Math.max(0, s - 74)), r > 0)) {
        let s = e.indexOf(" ", r);
        s >= 0 && s < t && (r = s + 1);
    }
    if (s < e.length) {
        let r = e.lastIndexOf(" ", s);
        r > t && (s = r);
    }
    let n = o(e.slice(r, s).replace("\uE000", "")).trim();
    return `${r > 0 ? "\u2026" : ""}${n}${s < e.length ? "\u2026" : ""}`;
}
function f(e, t) {
    let r = e.context;
    if (r?.why !== void 0 && null == r.sourceText) return r.why ?? void 0;
    let s = r?.sourceText ?? r?.snippet;
    if (null == s || "" === s) return;
    let n = t ?? l(e);
    if (null == n) return;
    let i = (function (e, t) {
        let r,
            s = t.context,
            n = (0, a.Jr)(t.url);
        for (let t of e.matchAll(/\[([^\]\n]+)\]\(<?(https?:\/\/[^\s)>]+)>?\)/g))
            if ((0, a.Jr)(t[2]) === n) {
                r = { index: t.index, value: t[0], label: o(t[1]) };
                break;
            }
        if (null == r) {
            let s = e.indexOf(t.url);
            s >= 0 &&
                (r =
                    "<" === e[s - 1] && ">" === e[s + t.url.length]
                        ? { index: s - 1, value: `<${t.url}>` }
                        : { index: s, value: t.url });
        }
        if (null == r && s?.sourceText == null && s?.markdownText != null) {
            let t = e.indexOf(s.markdownText);
            t >= 0 && (r = { index: t, value: s.markdownText });
        }
        return r;
    })(s, e);
    if (null == i) {
        if (r?.sourceText != null) return;
        let e = o(s);
        return p(e, n.filename) ? h(`${e}\uE000`) : void 0;
    }
    let u = s.slice(0, i.index),
        f = s.slice(i.index + i.value.length),
        g = u.split("\n").at(-1)?.trim() ?? "",
        m = f.split("\n")[0].trim();
    if (
        /^(?:[-*+]\s*)?(?:\*\*[^*]+\*\*\s*)?$/.test(g) &&
        /^[.!?]?\s*$/.test(m) &&
        null != i.label &&
        p(i.label, n.filename)
    )
        return i.label;
    let v = o(
            `${u}\uE000${f}`
                .replace(/([.!?])\s+/g, "$1\n")
                .split("\n")
                .find((e) => e.includes("\uE000")) ?? "\uE000",
        )
            .replace(/\(\s*\uE000\s*\)/g, "\uE000")
            .replace(/\s+(?:as described in|in|at)\s*\uE000(?=[.!?]?$)/i, "\uE000")
            .replace(/^(?:A\s+so\s+|so\s+)\uE000?\s*/i, "")
            .replace(/\s+/g, " "),
        b = o(v.replace("\uE000", "")).replace(/[.]+$/, "");
    if (b.length > 14 && !d.test(b) && !c(b, n.filename)) return h(v);
    let k = [...u.matchAll(/(?:^|\n)\s*(?:[-*+]\s+)?(?:\*\*([^*\n]+)\*\*|#{1,6}\s+([^\n]+))/g)].at(-1);
    if (null != k) {
        let e = o(k[1] ?? k[2]).replace(/:$/, "");
        if ("" !== e && !d.test(e) && !c(e, n.filename)) return e;
    }
    let I = o(g).replace(/:$/, "");
    return !(I.length > 3) || d.test(I) || c(I, n.filename) ? void 0 : h(`${I}\uE000`);
}
r.d(
    t,
    {},
    {
        KP: function (e) {
            let t =
                    arguments.length > 1 && void 0 !== arguments[1]
                        ? arguments[1]
                        : ((0, s.l3)()?.links?.buildOverrideRepositories ?? []),
                r = new Map();
            for (let t of e) {
                let e = r.get(t.repository);
                null == e ? r.set(t.repository, [t]) : e.push(t);
            }
            return [...r].map((e) => {
                let [r, s] = e,
                    n = t.some((e) => {
                        let { owner: t, repo: s } = e;
                        return `${t}/${s}`.toLowerCase() === r.toLowerCase();
                    }),
                    a = new Map();
                for (let e of s) {
                    let t = n && e.path.includes("/") ? e.path.split("/")[0] : "",
                        r = a.get(t);
                    null == r ? a.set(t, { area: t, groups: [e] }) : r.groups.push(e);
                }
                return { repository: r, areas: [...a.values()] };
            });
        },
        KQ: i,
        Th: f,
        Xy: function (e) {
            if (
                (null != (e = { ...e }).title && (e.title = e.title.slice(0, 300)),
                null != e.task && (e.task = { ...e.task, title: e.task.title?.slice(0, 300) }),
                null != e.page && (e.page = { ...e.page, title: e.page.title?.slice(0, 300) }),
                e.pullRequest?.title != null &&
                    (e.pullRequest = { ...e.pullRequest, title: e.pullRequest.title.slice(0, 300) }),
                null == e.context)
            )
                return e;
            let { sourceText: t, ...r } = e.context,
                s = null != e.context.sourceText || void 0 === r.why ? (f(e)?.slice(0, 160) ?? null) : r.why;
            return {
                ...e,
                title: e.title?.slice(0, 300),
                context: {
                    ...r,
                    why: s,
                    label: r.label.slice(0, 300),
                    authorName: r.authorName?.slice(0, 100),
                    snippet: "github_file" === r.kind ? void 0 : r.snippet?.slice(0, 300),
                    markdownText: "github_file" === r.kind ? void 0 : r.markdownText?.slice(0, 300),
                    embedTitle: "github_file" === r.kind ? void 0 : r.embedTitle?.slice(0, 300),
                    embedDescription: "github_file" === r.kind ? void 0 : r.embedDescription?.slice(0, 500),
                },
            };
        },
        fi: function (e, t) {
            let r = e.path.split("/"),
                s = r.pop() ?? e.path,
                n = u.test(s),
                a = n ? (r.at(-1) ?? e.repository.split("/").at(-1) ?? s) : s,
                l = (n ? r.slice(0, -1) : r).join("/");
            return (
                "" !== t &&
                    (l === t || t.startsWith(`${l}/`)
                        ? (l = "")
                        : l.startsWith(`${t}/`) && (l = l.slice(t.length + 1))),
                { label: a, staticFilename: n ? `/${s}` : void 0, path: "" === l ? "" : `${l}/` }
            );
        },
        lf: function (e, t) {
            return [...e].sort((e, r) => {
                let s = ("oldest" === t ? 1 : -1) * (i(e, t) - i(r, t));
                return 0 !== s ? s : e.key.localeCompare(r.key);
            });
        },
        p6: l,
        qy: function (e, t, r) {
            if (null != r) return e.filter((e) => (0, n.So)(e) === r);
            let s = e.find((e) => e.url === t);
            if (null == s) return [];
            let a = l(s);
            return null == a ? [s] : e.filter((e) => l(e)?.key === a.key);
        },
        vu: function (e) {
            let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : l,
                r = new Map();
            for (let s of [...e].sort((e, t) => e.createdAt - t.createdAt)) {
                let e = t(s);
                if (null == e) continue;
                let n = r.get(e.key);
                if (null == n) r.set(e.key, { ...e, references: [e] });
                else {
                    let t = n.references.findIndex((t) => {
                        let { location: r } = t;
                        return r === e.location;
                    });
                    t < 0
                        ? n.references.push(e)
                        : (s.context?.updatedAt ?? s.createdAt) >=
                              (n.references[t].link.context?.updatedAt ?? n.references[t].link.createdAt) &&
                          (n.references[t] = e);
                }
            }
            for (let e of r.values())
                (e.references.sort(
                    (e, t) => Number(e.location.match(/\d+/)?.[0]) - Number(t.location.match(/\d+/)?.[0]),
                ),
                    (e.link = e.references[0].link));
            return [...r.values()];
        },
    },
);
