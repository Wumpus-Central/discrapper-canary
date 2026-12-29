var i = e(661191);
let n = Object.freeze({ NEEDS_INPUT: 0, UNREAD: 1, WORKING: 2, IDLE: 3 });
function u(t) {
    var r;
    let e,
        { project: n, turnStartedAt: u, finishedAt: l } = t;
    return Math.max(
        /^\d+$/.test(n.id) ? i.default.extractTimestamp(n.id) : 0,
        Number.isNaN((e = null == (r = n.updated_at) ? 0 : Date.parse(r))) ? 0 : e,
        u ?? 0,
        l ?? 0,
    );
}
e.d(
    r,
    {},
    {
        Hz: function (t) {
            return u({ project: t, turnStartedAt: null, finishedAt: null });
        },
        Mr: n,
        Nu: function (t) {
            return t
                .map((t) => ({ project: t.project, priority: t.priority ?? n.IDLE, time: u(t) }))
                .sort((t, r) => {
                    var e, i;
                    return t.priority !== r.priority
                        ? t.priority - r.priority
                        : t.time !== r.time
                          ? r.time - t.time
                          : ((e = t.project.id),
                            (i = r.project.id),
                            e.length !== i.length ? i.length - e.length : e < i ? 1 : e > i ? -1 : 0);
                })
                .map((t) => {
                    let { project: r } = t;
                    return r;
                });
        },
        kN: u,
    },
);
