(r(323874), r(14289), r(35956), r(205816), r(321073), r(134528), r(947204));
var s = r(448761),
    n = r(661191),
    a = r(952604),
    l = r(358781),
    i = r(113290),
    u = r(140182);
function d(e) {
    let t = (0, a.l3)()?.links?.scheduledRuns;
    if (null == t) return !1;
    try {
        let r = new URL(e),
            s = t.pathPrefix.replace(/\/$/, "");
        return r.origin === t.origin && (r.pathname === s || r.pathname.startsWith(`${s}/`));
    } catch {
        return !1;
    }
}
function o(e, t) {
    let r;
    return Number.isFinite((r = e instanceof Date ? e.getTime() : "number" == typeof e ? e : Date.parse(e ?? "")))
        ? r
        : t;
}
function c(e, t) {
    let r = e.createdAt - t.createdAt;
    if (0 !== r) return r;
    let s = e.messageId.length - t.messageId.length;
    return 0 !== s ? s : e.messageId.localeCompare(t.messageId);
}
r.d(
    t,
    {},
    {
        BV: function (e, t) {
            return {
                kind: "scheduled_run",
                url: e.manageUrl,
                title: e.name,
                scheduledRun: e,
                messageId: e.sourceMessageIds.at(-1),
                channelId: t,
                createdAt: e.createdAt,
            };
        },
        E_: function (e) {
            let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
            return (0, u.s)(e, t, c, 3e5);
        },
        F2: d,
        YR: function (e) {
            let t = (0, a.l3)(),
                r = t?.cardMarkers?.configNotice;
            if (t?.links?.scheduledRuns == null || e.author?.id !== t.botUserId) return;
            let u = o(e.timestamp, n.default.extractTimestamp(e.id)),
                c = Math.max(o(e.edited_timestamp ?? e.editedTimestamp, u), e.observedUpdateAt ?? 0),
                p = (0, l.L)(e).join("\n"),
                h = (function (e) {
                    let t = e.replace(/\r\n?/g, "\n"),
                        r = [...t.matchAll(/^-# Cadence: ([^\r\n]+)$/gm)].map((e) => e[1].trim()),
                        s = [...t.matchAll(/^-# Next run ([^\r\n]+)$/gm)].map((e) => e[1].trim()),
                        n = {};
                    if ((1 === r.length && r[0].length > 0 && r[0].length <= 500 && (n.cadence = r[0]), 1 !== s.length))
                        return n;
                    let a = { Paused: "paused", Deleted: "deleted", "No further runs": "no_further_runs" };
                    if (Object.hasOwn(a, s[0])) return { ...n, nextRunState: a[s[0]] };
                    let l = /^<t:(\d{1,12}):R> \xb7 <t:\1:f>$/.exec(s[0]);
                    if (null == l) return n;
                    let i = 1e3 * Number(l[1]);
                    return !(i <= 0) && Number.isSafeInteger(i) && Number.isFinite(new Date(i).getTime())
                        ? { ...n, nextRunAt: i, nextRunState: "scheduled" }
                        : n;
                })(p);
            if (null == r && null == h.nextRunState) return;
            let f = null != r && [...p.matchAll(/<a?:([^:>]+):\d+>/g)].some((e) => e[1] === r),
                g = [
                    ...new Set(
                        [...p.matchAll(/https?:\/\/[^\s<>\[\]()"']+/g)]
                            .map((e) => e[0].replace(/[.,;!]+$/, ""))
                            .filter(d),
                    ),
                ][0],
                m =
                    f ||
                    (null != h.nextRunState &&
                        /^-# (?:<a?:[^:>]+:\d+>\s*)?Scheduled run ["\u201c]/.test(p.trimStart())),
                v =
                    m && null != g
                        ? [
                              ...p.matchAll(
                                  /Scheduled run\s+["\u201c]([^"\u201d\n]+)["\u201d]\s+([a-z][a-z0-9 ,-]*?)[.:]/gi,
                              ),
                          ].flatMap((e) => {
                              let t = e[1].trim();
                              return "" === t ? [] : [{ name: t, verb: e[2].trim().toLowerCase(), manageUrl: g }];
                          })
                        : [];
            if (m && null != g)
                for (let e of p.matchAll(
                    /Scheduled run\s+["\u201c]([^"\u201d\n]+)["\u201d]:\s*Last ran\s*<t:(\d{1,12})(?::[tTdDfFR])?>/gi,
                ))
                    v.push({ name: e[1].trim(), verb: "started", manageUrl: g, lastStartedAt: 1e3 * Number(e[2]) });
            let b =
                0 === v.length &&
                "substantive" === (0, i.m)(e) &&
                (null == e.type || e.type === s.l.DEFAULT || e.type === s.l.REPLY);
            if (0 === v.length && !b) return;
            let k = p.replace(/^-# (?:Cadence:|Next run)[^\r\n]*$/gm, ""),
                I = [
                    ...[
                        ...k.matchAll(
                            /\b(?:(?:next|first)\s+(?:scheduled\s+)?run|runs?\s+next)\b[^\n.!?]{0,240}?<t:(\d{1,12})(?::[tTdDfFR])?>/gi,
                        ),
                    ].map((e) => 1e3 * Number(e[1])),
                    ...[
                        ...k.matchAll(
                            /\b(?:(?:next|first)\s+(?:scheduled\s+)?run|runs?\s+next)\b[^\n]{0,120}?(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(?::\d{2}(?:\.\d{1,3})?)?(?:Z|[+-]\d{2}:\d{2}))/gi,
                        ),
                    ].map((e) => Date.parse(e[1])),
                ].filter(Number.isSafeInteger);
            return {
                messageId: e.id,
                createdAt: u,
                updatedAt: c,
                notices: v,
                substantive: b,
                ...h,
                nextRunAt: h.nextRunAt ?? (null == h.nextRunState && 1 === new Set(I).size ? I[0] : void 0),
                schedule: (function (e) {
                    let t,
                        r = e.replaceAll("**", "").replaceAll("`", ""),
                        s = /(?:^|[\s:])([\d*\/,\-]+[ \t]+[\d*\/,\-]+(?:[ \t]+[\w*\/,\-]+){3})(?=[\s.)]|$)/m.exec(
                            r,
                        )?.[1],
                        n =
                            /\b(daily|every day|weekdays|every weekday|mon(?:day)?[-\u2013]fri(?:day)?)\s*:?\s*(?:at\s+)?(\d{1,2})(?::(\d{2}))?\s*(am|pm)?\b/i.exec(
                                r,
                            );
                    if (null == s && null == n) return;
                    let a = {
                            ET: "America/New_York",
                            PT: "America/Los_Angeles",
                            CT: "America/Chicago",
                            MT: "America/Denver",
                            GMT: "UTC",
                        },
                        l =
                            /\b(?:timezone|time zone|tzid)["']?\s*[:=]\s*["']?([A-Za-z_+-]+(?:\/[A-Za-z_+-]+){0,2})/i.exec(
                                r,
                            );
                    for (let e of null == l
                        ? [
                              ...r.matchAll(
                                  /\b(?:[A-Za-z_]+\/[A-Za-z_+-]+(?:\/[A-Za-z_+-]+)?|(?:UTC|GMT)(?![+-]\d)|ET|PT|CT|MT)\b/gi,
                              ),
                          ].map((e) => {
                              let [t] = e;
                              return t;
                          })
                        : [l[1]])
                        try {
                            t = new Intl.DateTimeFormat("en-US", {
                                timeZone: a[e.toUpperCase()] ?? e,
                            }).resolvedOptions().timeZone;
                            break;
                        } catch {
                            continue;
                        }
                    if (null == t) return;
                    if (null != s) return { cron: s.trim(), timezone: t };
                    let i = Number(n[2]),
                        u = Number(n[3] ?? 0),
                        d = n[4]?.toLowerCase();
                    if (!(u > 59) && (null == d ? !(i > 23) : !(i < 1) && !(i > 12)))
                        return (
                            null != d && (i = (i % 12) + 12 * ("pm" === d)),
                            { cron: `${u} ${i} * * ${/weekday|mon/i.test(n[1]) ? "1-5" : "*"}`, timezone: t }
                        );
                })(k),
            };
        },
        vl: function () {
            let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
                t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
                r = new Map(e.map((e) => [e.messageId, e]));
            for (let e of t) {
                let t = r.get(e.messageId);
                (null == t || e.updatedAt >= t.updatedAt) && r.set(e.messageId, e);
            }
            let s = [...r.values()].sort(c),
                n = s.filter((e) => e.notices.length > 0).slice(-200),
                a = new Set([...n, ...s.filter((e) => e.substantive).slice(-200)]);
            for (let e of n) {
                let t = s.find((t) => t.substantive && c(t, e) > 0 && t.createdAt - e.createdAt <= 3e5);
                null != t && a.add(t);
            }
            return s.filter((e) => a.has(e));
        },
    },
);
