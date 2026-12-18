(r.d(t, { MV: () => l, tc: () => a }), r(134528), r(947204), r(321073), r(435558));
var s = r(661191),
    n = r(710834);
function a(e, t) {
    var r;
    return (
        e.fieldUpdatedAt?.[t] ??
        (r = e).sourceUpdatedAt ??
        (null == r.messageId ? 0 : s.default.extractTimestamp(r.messageId))
    );
}
function l(e, t, r) {
    if (null == r) return [];
    let s = new Map();
    for (let i of Object.entries(e)
        .filter((e) => {
            let [s] = e;
            return t[s] === r;
        })
        .flatMap((e) => {
            let [, t] = e;
            return t;
        })) {
        let e = s.get(i.id);
        if (null == e) {
            s.set(i.id, { ...i, threadIds: [i.threadId] });
            continue;
        }
        function l(t) {
            return [e, i].sort((e, r) =>
                "status" === t && (0, n.nZ)(e.statusSource) !== (0, n.nZ)(r.statusSource)
                    ? (0, n.nZ)(r.statusSource) - (0, n.nZ)(e.statusSource)
                    : "title" === t && (0, n.Zn)(e.titleSource) !== (0, n.Zn)(r.titleSource)
                      ? (0, n.Zn)(r.titleSource) - (0, n.Zn)(e.titleSource)
                      : a(r, t) === a(e, t)
                        ? r.updatedAt - e.updatedAt
                        : a(r, t) - a(e, t),
            );
        }
        let t = l("title").find((e) => {
                let { title: t } = e;
                return null != t;
            }),
            r = l("branch").find((e) => {
                let { branch: t } = e;
                return null != t;
            }),
            u = l("status").find((e) => {
                let { state: t } = e;
                return "unknown" !== t;
            });
        s.set(i.id, {
            ...(e.updatedAt > i.updatedAt ? i : e),
            ...(e.updatedAt > i.updatedAt ? e : i),
            title: t?.title,
            titleSource: t?.titleSource,
            branch: r?.branch,
            state: u?.state ?? "unknown",
            status: u?.status,
            statusSource: u?.statusSource,
            mergeReady: u?.mergeReady ?? !1,
            fieldUpdatedAt: {
                title: null == t ? void 0 : a(t, "title"),
                branch: null == r ? void 0 : a(r, "branch"),
                status: null == u ? void 0 : a(u, "status"),
            },
            firstSeenAt: Math.min(e.firstSeenAt, i.firstSeenAt),
            updatedAt: Math.max(e.updatedAt, i.updatedAt),
            threadIds: [...new Set([...e.threadIds, i.threadId])],
            previousTitles: [
                ...e.previousTitles,
                ...i.previousTitles,
                ...(null != e.title && null != i.title && e.title !== i.title
                    ? [{ title: t === e ? i.title : e.title, changedAt: a(t, "title") }]
                    : []),
            ]
                .filter(
                    (e, t, r) =>
                        r.findIndex((t) => {
                            let { title: r } = t;
                            return r === e.title;
                        }) === t,
                )
                .sort((e, t) => e.changedAt - t.changedAt),
        });
    }
    return [...s.values()].sort((e, t) =>
        e.updatedAt === t.updatedAt ? e.id.localeCompare(t.id) : t.updatedAt - e.updatedAt,
    );
}
(r(916630), r(952604), r(358781), r(542674));
