r(952604);
var s = r(329418);
r(542674);
var n = r(916630);
function a(e) {
    return (
        e.status === n.x.MERGED ||
        e.pullRequests.some((e) => {
            let { merged: t, status: r, state: s } = e;
            return !0 === t || "merged" === r || "merged" === s;
        })
    );
}
r.d(
    t,
    {},
    {
        BG: a,
        Ii: function (e) {
            let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now(),
                r = new Date(t);
            if ((r.setHours(0, 0, 0, 0), e >= r.getTime())) return "Today";
            let s = new Date(r);
            if ((s.setDate(s.getDate() - 1), e >= s.getTime())) return "Yesterday";
            let n = new Date(r);
            if ((n.setDate(n.getDate() - ((n.getDay() + 6) % 7)), e >= n.getTime())) return "This week";
            let a = new Date(n);
            return (a.setDate(a.getDate() - 7), e >= a.getTime())
                ? "Last week"
                : e >= new Date(r.getFullYear(), r.getMonth(), 1).getTime()
                  ? "This month"
                  : e >= new Date(r.getFullYear(), r.getMonth() - 1, 1).getTime()
                    ? "Last month"
                    : "Older";
        },
        T9: ["Today", "Yesterday", "This week", "Last week", "This month", "Last month", "Older"],
        Tu: function (e, t) {
            return null == e ? !t : e.isArchivedThread();
        },
        aR: { query: "", projectIds: [], statuses: [], channelIds: [], archiveStates: [] },
        lP: function (e, t, r) {
            let s = "" !== r.trim();
            return e.map((e) => {
                let r = !s && t(e.label);
                return { ...e, collapsed: r, rowCount: r ? 1 : e.threads.length };
            });
        },
        nG: function (e, t) {
            let r = t.query.trim().toLocaleLowerCase();
            return e
                .filter(
                    (e) =>
                        (!(t.projectIds.length > 0) || !!t.projectIds.includes(e.projectId ?? "uncategorized")) &&
                        (!(t.channelIds.length > 0) || !!t.channelIds.includes(e.parentId)) &&
                        (!(t.archiveStates.length > 0) ||
                            !!t.archiveStates.includes(e.archived ? "archived" : "active")) &&
                        (!(t.statuses.length > 0) ||
                            !!t.statuses.some((t) =>
                                t === n.x.MERGED ? a(e) : (0, s.l5)(e.status, e.archived, a(e)) === t,
                            )) &&
                        ("" === r ||
                            [
                                e.name,
                                e.snippet,
                                e.projectName,
                                e.parentName,
                                ...e.links.flatMap((e) => {
                                    let { url: t, title: r } = e;
                                    return [t, r ?? ""];
                                }),
                                ...e.pullRequests.map((e) => {
                                    let { number: t } = e;
                                    return `#${t}`;
                                }),
                            ].some((e) => e.toLocaleLowerCase().includes(r))),
                )
                .sort((e, t) => t.lastActivityAt - e.lastActivityAt);
        },
    },
);
