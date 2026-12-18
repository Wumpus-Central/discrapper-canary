(r(323874), r(14289), r(35956));
var s = r(952604),
    n = r(637065),
    a = r(714176),
    l = r(353671),
    i = r(665043),
    u = r(566168),
    d = r(710834),
    o = r(689061),
    c = r(340724),
    p = r(358781);
r.d(
    t,
    {},
    {
        o: function e(t) {
            var r, h, f, g, m, v, b, k;
            let I,
                A,
                S,
                y,
                w,
                M,
                R = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            if ("" === s.CH || t.author?.id !== s.CH) return [];
            let C = (t.content ?? "").split("\n").filter((e) => "" !== e.trim());
            if (C.length > 0 && C.every(i.bz)) return [];
            let _ = (function (e) {
                    let t = (0, p.L)({ content: e.content, components: e.components }),
                        r = new Set(
                            t.flatMap((e) =>
                                e
                                    .split("\n")
                                    .filter(i.bz)
                                    .flatMap((e) =>
                                        [...e.matchAll(/https?:\/\/[^\s<>\[\]()"']+/gi)].map((e) => (0, i.Jr)(e[0])),
                                    ),
                            ),
                        ),
                        s = t.flatMap((e) => e.split("\n").filter((e) => !(0, i.bz)(e))).join("\n"),
                        n = new Set([...r].filter((e) => !s.includes(e))),
                        a = (0, p.L)(e).map((e) =>
                            e
                                .split("\n")
                                .filter((e) => !(0, i.bz)(e))
                                .join("\n"),
                        ),
                        l = a.join("\n"),
                        u = new Set(
                            [...l.matchAll(/https?:\/\/[^\s<>\[\]()"']+/gi)].map((e) =>
                                (0, i.Jr)(e[0].replace(/[`*~.,;:!?]+$/, "")),
                            ),
                        ).size,
                        d =
                            e.timestamp instanceof Date
                                ? e.timestamp.getTime()
                                : "number" == typeof e.timestamp
                                  ? e.timestamp
                                  : Date.parse(e.timestamp ?? ""),
                        o = Number.isFinite(d) ? d : 0,
                        c = /\bexpir(?:e[sd]?|ing)[^\n]*?(?:1|one)\s*(?:h(?:ou)?rs?|hours?)\b/i.test(l),
                        h = new Map(
                            [...l.matchAll(/\[([^\]\n]+)\]\(((?:[a-z][a-z0-9+.-]*:\/\/)[^\s)]+)\)/gi)].map((e) => [
                                e[2],
                                e[1],
                            ]),
                        );
                    return {
                        text: l,
                        blocks: a,
                        excludedUrls: n,
                        linkCount: u,
                        titles: h,
                        createdAt: o,
                        expiresInOneHour: c,
                    };
                })(t),
                E = (function (e, t, r) {
                    let {
                            text: l,
                            blocks: p,
                            excludedUrls: h,
                            linkCount: f,
                            titles: g,
                            createdAt: m,
                            expiresInOneHour: v,
                        } = r,
                        b = new Map();
                    for (let r of l.matchAll(/(?:[a-z][a-z0-9+.-]*:\/\/)[^\s<>\[\]()"']+/gi)) {
                        let k = (function (e, t) {
                            let r,
                                s = e[0],
                                n = /`+[.,;:!?]*$/.exec(s);
                            s =
                                null != n
                                    ? s.slice(0, n.index)
                                    : s.replace(/[*~]+[.,;:!?]*$/, "").replace(/[.,;:!?]+$/, "");
                            let a = /(?:^|\s)(_{1,2})$/.exec(t.slice(0, e.index))?.[1];
                            null != a && s.endsWith(a) && (s = s.slice(0, -a.length).replace(/[.,;:!?]+$/, ""));
                            try {
                                r = new URL(s);
                            } catch {
                                return;
                            }
                            return { raw: s, url: r, matchedText: e[0] };
                        })(r, l);
                        if (null == k) continue;
                        let { raw: I } = k;
                        if (
                            (0, d.hN)(I) ||
                            h.has((0, i.Jr)(I)) ||
                            ((0, o.F2)(I) && ((0, o.YR)(e)?.notices.length ?? 0) > 0)
                        )
                            continue;
                        let A = (0, u.te)(I);
                        if (!(0, i.cc)(I, e, f, t.threadId)) continue;
                        let S = (function (e, t, r, l) {
                            let { raw: i, url: o, matchedText: p } = e,
                                { createdAt: h } = t,
                                f = { kind: "other", ...t },
                                g = (0, d.QE)(o, f),
                                m = (0, c.RS)(i),
                                v = (0, n.bV)(o, (0, s.l3)()?.links?.buildOverride);
                            if (null != r) f = (0, u.Rj)(f);
                            else if (null != g) f = g;
                            else if (null != v) {
                                if (p.includes("..") || p.includes("\u2026") || !(0, d.vC)(v)) return;
                                f = { kind: "build_override", ...t, branch: v };
                            } else if (null != (0, a.Lm)(i)) f = { kind: "experiment", ...t };
                            else {
                                if ("https:" !== o.protocol && "http:" !== o.protocol) return;
                                null != m
                                    ? (f = { kind: "task", ...t, url: (0, c.T7)(m) ?? i })
                                    : null != (0, a.X7)(i)
                                      ? (f = { kind: "experiment", ...t })
                                      : (0, s.l3)()?.links?.tunnels?.some(
                                            (e) => o.hostname === e || o.hostname.endsWith(`.${e}`),
                                        ) === !0 &&
                                        (f = { kind: "preview", ...t, ...(l ? { expiresAt: h + 36e5 } : {}) });
                            }
                            return f;
                        })(
                            k,
                            {
                                url: I,
                                messageId: e.id,
                                channelId: e.channel_id ?? t.threadId,
                                createdAt: m,
                                title: g.get(I),
                            },
                            A,
                            v,
                        );
                        if (
                            null == S ||
                            null ==
                                (S = (function (e, t, r, s, n) {
                                    if (
                                        ("pull_request" === e.kind && (e = { ...e, context: (0, i.kP)(t, r, s, n) }),
                                        (0, i.HW)(e))
                                    ) {
                                        e = { ...e, context: (0, i.kP)(t, r, s, n) };
                                        let a = (0, i.Kv)(e, n.threadId);
                                        if (null == a) return;
                                        e = a;
                                    }
                                    return e;
                                })(S, e, I, p, t))
                        )
                            continue;
                        let y = "pull_request" === S.kind ? S.url.toLowerCase() : (0, i.Jr)(S.url);
                        b.has(y) || b.set(y, S);
                    }
                    return b;
                })(t, R, _),
                O =
                    ((r = t),
                    (h = E),
                    (A = (I = [
                        { content: r.content },
                        ...(Array.isArray(r.components)
                            ? r.components.map((e) => ({ components: e }))
                            : [{ components: r.components }]),
                        ...(Array.isArray(r.embeds) ? r.embeds.map((e) => ({ embeds: e })) : [{ embeds: r.embeds }]),
                    ]).map((e) =>
                        (0, p.L)(e)
                            .flatMap((e) => e.split("\n").filter((e) => !(0, i.bz)(e)))
                            .join("\n"),
                    )),
                    (S = (0, d.u6)(
                        [...h.values()],
                        I.map((e, t) => ({
                            text: A[t],
                            card: "components" in e,
                            embed: "embeds" in e ? e.embeds : void 0,
                        })),
                    )),
                    (y = (0, d.s6)(S)),
                    (w = (0, c.Wb)(
                        y,
                        I.map((e, t) => ({
                            text: A[t],
                            taskId: "components" in e ? (0, c.bA)(e.components) : void 0,
                            hasStop: "components" in e && (0, c.K8)(e.components),
                        })),
                        r,
                    )),
                    (0, u.Mt)(w, r));
            return (
                (function (e, t, r, s) {
                    for (let s of e) {
                        let n = s.pullRequest;
                        if ("pull_request" !== s.kind || null == n) continue;
                        let a = "pr_card" === n.titleSource || "pr_card" === n.statusSource,
                            l =
                                /\bfollowing this PR\b/i.test(r) &&
                                1 === e.filter((e) => "pull_request" === e.kind).length;
                        s.pullRequest = {
                            ...n,
                            ...(a || l
                                ? {
                                      cardBacked: !0,
                                      cardMessageId: t.id,
                                      ...(null == n.title ? {} : { titleSource: "pr_card" }),
                                  }
                                : {}),
                        };
                    }
                    for (let t of e) t.sourceAuthorId = s;
                })(O, t, _.text, t.author.id),
                (m = O),
                (v =
                    ((f = t),
                    (g = R),
                    (f.messageSnapshots ?? f.message_snapshots ?? []).flatMap((t) => {
                        let { message: r } = t;
                        return e({ ...r, id: f.id, author: f.author }, g)
                            .filter((e) => e.pullRequest?.statusSource === "pr_card")
                            .map((e) => ({
                                ...e,
                                pullRequest: {
                                    ...e.pullRequest,
                                    statusSource: "message",
                                    cardBacked: !0,
                                    branchSource: "message",
                                },
                            }));
                    }))),
                (b = t),
                (k = R),
                (M = new Set(
                    (0, l.c2)(b, k.threadId, (0, s.l3)()).map((e) =>
                        e.childThreadId === k.threadId
                            ? `/channels/${e.parentGuildId ?? e.guildId}/${e.parentThreadId}/${e.parentSourceMessageId}`
                            : `/channels/${e.guildId}/${e.childThreadId}`,
                    ),
                )),
                [...m, ...v.filter((e) => !m.some((t) => t.url === e.url))].filter((e) => {
                    try {
                        return !M.has(new URL(e.url).pathname);
                    } catch {
                        return !0;
                    }
                })
            );
        },
    },
);
