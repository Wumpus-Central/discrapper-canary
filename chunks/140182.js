(r(321073),
    r.d(
        t,
        {},
        {
            s: function (e, t, r, s) {
                let n = new Map(),
                    a = new Map(),
                    l = { schedules: n, pending: a };
                for (let t of [...e].sort(r)) {
                    for (let e of t.notices) {
                        let r = (function (e, t, r) {
                                let { schedules: s, pending: n } = e,
                                    a = s.get(r.name);
                                if (null == a && "updated" === r.verb) {
                                    let e = [...s.values()].filter(
                                        (e) =>
                                            "deleted" !== e.state &&
                                            !t.notices.some((t) => {
                                                let { name: r } = t;
                                                return r === e.name;
                                            }),
                                    );
                                    if (1 === e.length) {
                                        ((a = e[0]), s.delete(a.name));
                                        let t = n.get(a.name);
                                        (n.delete(a.name), null != t && n.set(r.name, t));
                                    }
                                }
                                return a;
                            })(l, t, e),
                            s = (function (e, t) {
                                switch (e) {
                                    case "paused":
                                    case "completed":
                                        return "paused";
                                    case "deleted":
                                    case "removed":
                                        return "deleted";
                                    case "created":
                                    case "started":
                                    case "resumed":
                                        return "active";
                                    default:
                                        return t?.state ?? "active";
                                }
                            })(e.verb, r),
                            i = 1 === t.notices.length ? t.nextRunState : void 0,
                            u = "scheduled" === i ? "active" : "deleted" === i ? "deleted" : null != i ? "paused" : s,
                            d =
                                "created" === e.verb ||
                                "updated" === e.verb ||
                                !["started", "paused", "resumed", "deleted", "removed", "completed"].includes(e.verb),
                            o = {
                                ...r,
                                key: r?.key ?? `${t.messageId}:${encodeURIComponent(e.name)}`,
                                name: e.name,
                                state: u,
                                createdAt: r?.createdAt ?? t.createdAt,
                                lastStartedAt:
                                    e.lastStartedAt ?? ("started" === e.verb ? t.createdAt : r?.lastStartedAt),
                                lastUpdatedAt: t.updatedAt,
                                cadence: (1 === t.notices.length ? t.cadence : void 0) ?? r?.cadence,
                                nextRunState: i,
                                schedule: (1 === t.notices.length ? t.schedule : void 0) ?? (d ? void 0 : r?.schedule),
                                nextRunAt: (function (e) {
                                    let { message: t, notice: r, old: s, state: n, nextRunState: a, updated: l } = e;
                                    return null != a
                                        ? "scheduled" === a
                                            ? t.nextRunAt
                                            : void 0
                                        : 1 === t.notices.length && null != t.nextRunAt
                                          ? t.nextRunAt
                                          : l || "started" === r.verb || "active" !== n
                                            ? void 0
                                            : s?.nextRunAt;
                                })({ message: t, notice: e, old: r, state: u, nextRunState: i, updated: d }),
                                manageUrl: e.manageUrl,
                                sourceMessageIds: [...new Set([...(r?.sourceMessageIds ?? []), t.messageId])].slice(
                                    -256,
                                ),
                            };
                        (n.set(e.name, o),
                            d && null == i && null == t.cadence ? a.set(e.name, t.createdAt) : a.delete(e.name));
                    }
                    t.substantive &&
                        (function (e, t, r) {
                            let { schedules: s, pending: n } = e,
                                a = [...n.entries()].filter((e) => {
                                    let [, s] = e;
                                    return t.createdAt >= s && t.createdAt - s <= r;
                                });
                            if (1 === a.length && (null != t.nextRunAt || null != t.schedule)) {
                                let e = s.get(a[0][0]);
                                null != e &&
                                    s.set(e.name, { ...e, nextRunAt: t.nextRunAt, schedule: t.schedule ?? e.schedule });
                            }
                            for (let [e] of a) n.delete(e);
                        })(l, t, s);
                }
                let i = [...n.values()].map((e) => {
                        let r = t.find(
                            (t) => t.name === e.name || t.sourceMessageIds.some((t) => e.sourceMessageIds.includes(t)),
                        );
                        return null == r
                            ? e
                            : {
                                  ...e,
                                  key: r.key,
                                  cadence: e.cadence ?? r.cadence,
                                  createdAt: Math.min(r.createdAt, e.createdAt),
                                  lastStartedAt:
                                      null == r.lastStartedAt
                                          ? e.lastStartedAt
                                          : Math.max(r.lastStartedAt, e.lastStartedAt ?? 0),
                              };
                    }),
                    u = new Set(
                        i.flatMap((e) => {
                            let { sourceMessageIds: t } = e;
                            return t;
                        }),
                    );
                for (let e of t)
                    i.some((t) => {
                        let { name: r } = t;
                        return r === e.name;
                    }) ||
                        e.sourceMessageIds.some((e) => u.has(e)) ||
                        i.push(e);
                return i.sort((e, t) => t.lastUpdatedAt - e.lastUpdatedAt).slice(0, 200);
            },
        },
    ));
