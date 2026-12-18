(r(134528), r(947204));
var s = r(665043),
    n = r(710834);
function a(e, t) {
    return null == t || e.updatedAt !== t.updatedAt
        ? null == t || e.updatedAt > t.updatedAt
        : e.messageId.length === t.messageId.length
          ? e.messageId >= t.messageId
          : e.messageId.length > t.messageId.length;
}
function l(e) {
    return e
        .filter((e) => null != e)
        .sort((e, t) => (e.length === t.length ? e.localeCompare(t) : e.length - t.length))
        .at(-1);
}
function i(e, t) {
    return t.fieldSources?.[`${t.prefix}${e}`] ?? t.source;
}
function u(e, t, r, s) {
    let { force: n = !1, mergeNested: l = d } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
    if (null == r || "" === r || "unknown" === r || ("filename" === t && "Attachment" === r && null != e[t])) return !1;
    let u = `${s.prefix}${t}`;
    if ("object" == typeof r && !Array.isArray(r)) return ((e[t] = l(t, e[t], r, { ...s, prefix: `${u}.` })), !1);
    let o = i(t, s);
    return !!(null == e[t] || n || a(o, s.meta.fields[u])) && ((e[t] = r), (s.meta.fields[u] = o), !0);
}
function d(e, t, r, s) {
    return "pullRequest" === e ? c(t, r, s, !1) : o(t, r, s);
}
function o(e, t, r) {
    let s = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : d,
        n = { ...e };
    for (let [e, a] of Object.entries(t)) u(n, e, a, r, { mergeNested: s });
    return n;
}
function c(e, t, r, s) {
    let a = { ...e };
    for (let [e, d] of Object.entries(t)) {
        if (
            "statusSource" === e ||
            "titleSource" === e ||
            (s &&
                (("cardBacked" === e && !0 === a.cardBacked) ||
                    ("branchSource" === e && "pr_card" === a.branchSource) ||
                    ("branch" === e && "pr_card" === a.branchSource && "pr_card" !== t.branchSource)))
        )
            continue;
        if ("cardMessageId" === e && null != d && "" !== d && "unknown" !== d) {
            a[e] = l([a[e], d]);
            continue;
        }
        let o = "status" === e ? (0, n.nZ)(t.statusSource) : void 0,
            c = (0, n.nZ)(a.statusSource);
        if (null != o && o < c) continue;
        let p = "title" === e ? (0, n.Zn)(t.titleSource) : void 0,
            h = (0, n.Zn)(a.titleSource);
        if (null != p && (0 === p || p < h)) continue;
        let f = a.title;
        if (u(a, e, d, r, { force: (null != o && o > c) || (null != p && p > h) })) {
            if (s && "title" === e && "string" == typeof f && f !== d) {
                let t = r.meta.previousTitles ?? [];
                t.some((e) => {
                    let { title: t } = e;
                    return t === f;
                }) || (r.meta.previousTitles = [...t, { title: f, changedAt: i(e, r).updatedAt }].slice(-20));
            }
            (null != o && (a.statusSource = t.statusSource),
                null != p && ((a.titleSource = t.titleSource), (r.meta.fields[`${r.prefix}titleSource`] = i(e, r))));
        }
    }
    return a;
}
r.d(
    t,
    {},
    {
        KV: function (e, t) {
            let r =
                "pull_request" === e.kind
                    ? e.pullRequest?.cardMessageId
                    : "task" === e.kind
                      ? e.task?.cardMessageId
                      : "page" === e.kind
                        ? e.page?.cardMessageId
                        : void 0;
            if (r === e.messageId)
                return {
                    messageId: r,
                    channelId: e.channelId,
                    updatedAt: t,
                    title: e.title,
                    createdAt: e.createdAt,
                    context: e.context,
                    pullRequest: e.pullRequest,
                    task: e.task,
                    page: e.page,
                };
        },
        Le: function (e, t, r, s) {
            let { prefix: n = "", fieldSources: a } =
                arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
            return o(e, t, { meta: r, source: s, prefix: n, fieldSources: a });
        },
        OO: function (e, t, r) {
            let s =
                null == e
                    ? {
                          firstSeenMessageId: t.messageId,
                          lastSeenMessageId: t.messageId,
                          firstSeenAt: r,
                          lastSeenAt: r,
                          sourceUpdatedAt: t.updatedAt,
                          fields: {},
                      }
                    : { ...e, fields: { ...e.fields } };
            return (
                (r < s.firstSeenAt ||
                    (r === s.firstSeenAt && !a(t, { messageId: s.firstSeenMessageId, updatedAt: t.updatedAt }))) &&
                    ((s.firstSeenAt = r), (s.firstSeenMessageId = t.messageId)),
                (r > s.lastSeenAt ||
                    (r === s.lastSeenAt && a(t, { messageId: s.lastSeenMessageId, updatedAt: t.updatedAt }))) &&
                    ((s.lastSeenAt = r), (s.lastSeenMessageId = t.messageId)),
                (s.sourceMessageIds = [
                    ...new Set(
                        [
                            ...(e?.sourceMessageIds ?? []),
                            e?.firstSeenMessageId,
                            e?.lastSeenMessageId,
                            ...Object.values(e?.fields ?? {}).map((e) => e.messageId),
                            t.messageId,
                        ].filter((e) => null != e),
                    ),
                ]
                    .sort((e, t) => (e.length === t.length ? e.localeCompare(t) : e.length - t.length))
                    .slice(-64)),
                (s.sourceUpdatedAt = Math.max(s.sourceUpdatedAt, t.updatedAt)),
                s
            );
        },
        QV: function (e, t, r, n, a) {
            return o(e, t, { meta: r, source: n, fieldSources: a, prefix: "" }, (e, t, r, n) => {
                switch (e) {
                    case "pullRequest":
                        return c(t, r, n, !0);
                    case "task":
                        let a = { ...t };
                        for (let [e, t] of Object.entries(r))
                            if (
                                "cardUpdatedAt" !== e ||
                                "number" != typeof t ||
                                "number" != typeof a[e] ||
                                !(t < a[e])
                            ) {
                                if ("cardMessageId" === e && null != t && "" !== t && "unknown" !== t) {
                                    a[e] = l([a[e], t]);
                                    continue;
                                }
                                u(a, e, t, n);
                            }
                        return a;
                    case "page":
                        let i = { ...t };
                        for (let [e, t] of Object.entries(r)) {
                            if ("cardMessageId" === e && null != t && "" !== t && "unknown" !== t) {
                                i[e] = l([i[e], t]);
                                continue;
                            }
                            u(i, e, t, n);
                        }
                        return i;
                    case "context":
                        let o = { ...t };
                        for (let [e, t] of Object.entries(r))
                            ("markdownText" !== e || "string" != typeof t || (0, s.MM)(o[e], t) === t) && u(o, e, t, n);
                        return o;
                    default:
                        return d(e, t, r, n);
                }
            });
        },
        ey: function (e) {
            if ("commit" === e.kind || (0, n.hN)(e.url)) return;
            let { commit: t, ...r } = e;
            return (0, s.Kv)(r);
        },
        iJ: function (e, t) {
            return {
                ...e,
                messageId: t.messageId,
                channelId: t.channelId ?? e.channelId,
                createdAt: t.createdAt,
                context: t.context,
                title: t.title,
                pullRequest: null == t.pullRequest ? void 0 : { ...t.pullRequest },
                task: null == t.task ? void 0 : { ...t.task },
                page: null == t.page ? void 0 : { ...t.page },
            };
        },
        ku: function (e, t, r) {
            if ("pull_request" === e.kind && null != e.pullRequest) {
                let s = e.pullRequest,
                    n = l([
                        s.cardMessageId,
                        "pr_card" === s.titleSource ? t?.fields["pullRequest.title"]?.messageId : void 0,
                        "pr_card" === s.statusSource ? t?.fields["pullRequest.status"]?.messageId : void 0,
                        "pr_card" === s.branchSource ? t?.fields["pullRequest.branch"]?.messageId : void 0,
                    ]),
                    a = n ?? (r ? t?.trackedMessageId : void 0) ?? t?.firstSeenMessageId;
                return null == a ? e : { ...e, messageId: a, pullRequest: { ...s, cardMessageId: n } };
            }
            if ("page" === e.kind && null != e.page) {
                let r = l([
                    e.page.cardMessageId,
                    ...["type", "revision", "reviewState"].map((e) => t?.fields[`page.${e}`]?.messageId),
                ]);
                if (null != r) return { ...e, messageId: r, page: { ...e.page, cardMessageId: r } };
            }
            if ("task" === e.kind && null != e.task) {
                let r = l([e.task.cardMessageId, t?.fields["task.cardStatus"]?.messageId]);
                if (null != r) return { ...e, messageId: r, task: { ...e.task, cardMessageId: r } };
            }
            return "scheduled_run" !== e.kind && null != t ? { ...e, messageId: t.firstSeenMessageId } : e;
        },
        yF: l,
    },
);
