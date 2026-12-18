var r = n(661191);
n.d(
    t,
    {},
    {
        $: function (e, t) {
            let n = t?.isArchivedThread() === !0 ? t.threadMetadata?.archiveTimestamp : null,
                o = null == n ? 0 / 0 : Date.parse(n);
            return Number.isFinite(o)
                ? o
                : null != e.archivedAt && Number.isFinite(e.archivedAt)
                  ? e.archivedAt
                  : t?.lastMessageId != null
                    ? r.default.extractTimestamp(t.lastMessageId)
                    : (e.lastActivityAt ?? e.lastSeenAt);
        },
        E: function (e, t) {
            let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now(),
                r = Math.max(0, Math.floor((n - e) / 6e4));
            if (0 === r) return "<1m";
            if (r < 60) return `${r}m`;
            let o = Math.floor(r / 60);
            if (o < 24) return `${o}h`;
            let a = Math.floor(o / 24);
            if (a < 7) return `${a}d`;
            let i = new Date(e);
            return new Intl.DateTimeFormat(t, {
                month: "short",
                day: "numeric",
                ...(i.getFullYear() !== new Date(n).getFullYear() ? { year: "numeric" } : {}),
            }).format(i);
        },
    },
);
