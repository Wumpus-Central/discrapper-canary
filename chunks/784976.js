function r(e) {
    return null != e && "object" == typeof e && !Array.isArray(e);
}
(a(134528),
    a(947204),
    a.d(
        t,
        {},
        {
            I: function (e, t, a, n) {
                if (t.deleted || a.deleted) return n;
                if (e.includes('"messageRecords"') || e.includes('"threadSummaries"')) {
                    let n = JSON.parse(e);
                    if (
                        "account" === n[0] &&
                        (("threadDetails" === n[1] && "messageRecords" === n[3]) ||
                            ("threadSummaries" === n[1] && "messages" === n[3]))
                    ) {
                        let e = "messageRecords" === n[3] && r(t.value) ? t.value.summary : t.value,
                            s = "messageRecords" === n[3] && r(a.value) ? a.value.summary : a.value;
                        if (
                            r(e) &&
                            r(s) &&
                            "number" == typeof e.updatedAt &&
                            "number" == typeof s.updatedAt &&
                            e.updatedAt !== s.updatedAt
                        )
                            return e.updatedAt > s.updatedAt ? t : a;
                    }
                }
                if (e.includes('"historyCursors"')) {
                    let s = JSON.parse(e);
                    if (
                        "account" === s[0] &&
                        "threadDetails" === s[1] &&
                        "historyCursors" === s[3] &&
                        r(t.value) &&
                        r(a.value) &&
                        "string" == typeof t.value.messageId &&
                        "string" == typeof a.value.messageId &&
                        "number" == typeof t.value.at &&
                        "number" == typeof a.value.at
                    ) {
                        let e = t.value.messageId,
                            r = a.value.messageId;
                        return e !== r
                            ? e.length === r.length
                                ? e > r
                                    ? t
                                    : a
                                : e.length > r.length
                                  ? t
                                  : a
                            : t.value.at > a.value.at
                              ? t
                              : a.value.at > t.value.at
                                ? a
                                : n;
                    }
                }
                if (!e.includes('"linkMetadata"') && !e.includes('"entityHistory"')) return n;
                let s = JSON.parse(e);
                if (
                    "account" !== s[0] ||
                    "threadDetails" !== s[1] ||
                    !["linkMetadata", "entityHistory"].includes(s[3]) ||
                    !r(t.value) ||
                    !r(a.value) ||
                    !r(n.value)
                )
                    return n;
                let i = { ...n.value },
                    u = t.value,
                    l = a.value;
                for (let [e, t] of ("number" == typeof u.firstSeenAt &&
                    "number" == typeof l.firstSeenAt &&
                    (i.firstSeenAt = Math.min(u.firstSeenAt, l.firstSeenAt)),
                [
                    ["previousBaseBranches", "branch"],
                    ["previousTitles", "title"],
                ])) {
                    let a = new Map();
                    for (let n of [u, l])
                        if (Array.isArray(n[e]))
                            for (let s of n[e]) {
                                if (!r(s) || "string" != typeof s[t] || "number" != typeof s.changedAt) continue;
                                let e = a.get(s[t]);
                                (null == e || e.changedAt > s.changedAt) &&
                                    a.set(s[t], { ...s, changedAt: s.changedAt });
                            }
                    a.size > 0 &&
                        (i[e] = [...a]
                            .sort((e, t) => {
                                let [a] = e,
                                    [r] = t;
                                return a < r ? -1 : +(a > r);
                            })
                            .map((e) => {
                                let [, t] = e;
                                return t;
                            }));
                }
                if ("entityHistory" === s[3]) {
                    let e = [u, l].filter((e) => "string" == typeof e.originalBaseBranch);
                    (e.sort((e, t) => {
                        let a = Number(e.firstSeenAt) - Number(t.firstSeenAt);
                        return 0 !== a
                            ? a
                            : String(e.originalBaseBranch) < String(t.originalBaseBranch)
                              ? -1
                              : +(String(e.originalBaseBranch) > String(t.originalBaseBranch));
                    }),
                        e.length > 0 && (i.originalBaseBranch = e[0].originalBaseBranch));
                }
                return { ...n, value: i };
            },
        },
    ));
