var s = r(308050),
    n = r(952604),
    a = r(916630),
    l = r(987949),
    i = r(358781);
let u = {
    typing: { emoji: [], label: "Cap is typing\u2026" },
    starting_up: { emoji: [], label: "Starting up" },
    waiting_on_cap: { emoji: [], label: "Waiting on Cap" },
    unknown: { emoji: [], label: "Unknown" },
    working: { emoji: ["\uD83D\uDD28", "\uD83D\uDEE0", "\uD83D\uDD04"], label: "Working" },
    testing: { emoji: ["\uD83E\uDDEA"], label: "Testing" },
    needs_review: { emoji: ["\uD83D\uDC40", "\uD83D\uDE4B"], label: "Your turn" },
    waiting_on_ci: { emoji: ["\uD83D\uDD50"], label: "Waiting on CI" },
    draft_pr: { emoji: ["\u26AA"], label: "Draft PR" },
    merge_ready: { emoji: ["\uD83D\uDFE2"], label: "Merge ready" },
    error: { emoji: ["\uD83D\uDD34"], label: "Error" },
    merged: { emoji: ["\uD83D\uDEA2", "\uD83D\uDFE3"], label: "Merged" },
    paused: { emoji: ["\u23F8"], label: "Paused" },
    firing: { emoji: ["\uD83D\uDD25"], label: "Firing" },
    warning: { emoji: ["\u26A0"], label: "Warning" },
    unclear: { emoji: ["\u2754"], label: "Unclear" },
    resolved: { emoji: ["\u2705"], label: "Resolved" },
    duplicate: { emoji: ["\uD83D\uDD01"], label: "Duplicate" },
};
Object.fromEntries(
    Object.entries(u).map((e) => {
        let [t, { emoji: r }] = e;
        return [t, r[0] ?? ""];
    }),
);
let d = Object.fromEntries(
    Object.entries(u).map((e) => {
        let [t, { label: r }] = e;
        return [t, r];
    }),
);
function o(e, t) {
    return null != e && (null == t || e.length > t.length || (e.length === t.length && e > t));
}
r.d(
    t,
    {},
    {
        Ag: function (e, t) {
            return (
                e.author?.id === n.CH &&
                ((e.mentions?.some((e) => ("string" == typeof e ? e : e.id) === t) ?? !1) ||
                    (0, i.L)(e).some((e) => e.includes(`<@${t}>`) || e.includes(`<@!${t}>`)))
            );
        },
        Cl: function (e) {
            if (!e.unread || [a.x.PAUSED, a.x.TYPING, a.x.WAITING_ON_CAP, a.x.STARTING_UP].includes(e.status))
                return !1;
            let t = e.status === a.x.NEEDS_REVIEW || e.status === a.x.ERROR,
                r = t ? e.lastCapMessageId : e.lastHandoffMessageId;
            return null == r ? t && e.unread : o(r, e.ackMessageId) && o(r, e.lastReplyMessageId);
        },
        PA: function (e) {
            let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            return (0, l.o)(e, t);
        },
        Qb: d,
        VX: function (e) {
            return e.reduce(
                (e, t) => ({
                    needsYou:
                        e.needsYou +
                        Number(
                            t.needsYou &&
                                ![a.x.PAUSED, a.x.TYPING, a.x.WAITING_ON_CAP, a.x.STARTING_UP].includes(t.status),
                        ),
                    unread:
                        e.unread +
                        Number(t.unread && ![a.x.TYPING, a.x.WAITING_ON_CAP, a.x.STARTING_UP].includes(t.status)),
                    running: e.running + Number(t.status === a.x.WORKING || t.status === a.x.TESTING),
                }),
                { needsYou: 0, unread: 0, running: 0 },
            );
        },
        Zs: function (e) {
            let { unread: t, ackMessageId: r, lastCapMessageId: s } = e;
            return !t && null != r && null != s && !o(s, r);
        },
        lJ: function (e) {
            let t,
                r,
                n = a.x.UNKNOWN,
                l = e;
            for (; "" !== l;) {
                let e = /^\[done\]\s*[:\u2013\u2014-]?\s*/i.exec(l);
                if (null != e) {
                    l = l.slice(e[0].length);
                    continue;
                }
                let i = /^<a?:[a-zA-Z0-9_]+:(\d+)>/.exec(l),
                    d = i ?? (0, s.A)().exec(l);
                if (d?.index !== 0) break;
                let o = Object.values(a.x).find((e) => u[e].emoji.includes(d[0].replace(/\uFE0F/g, "")));
                if (null != o) {
                    (n === a.x.UNKNOWN && null == t && (n = o),
                        (l = l.slice(d[0].length).trimStart()),
                        o === a.x.RESOLVED && (l = l.replace(/^done(?:\s*[:\u2013\u2014-]\s*|\s+|$)/i, "")));
                    continue;
                }
                if (!/^\s/.test(l.slice(d[0].length))) break;
                (n === a.x.UNKNOWN && ((t = d[0]), (r = i?.[1])), (l = l.slice(d[0].length).trimStart()));
                break;
            }
            return {
                status: n,
                displayName: l,
                ...(null != t ? { statusEmoji: t } : {}),
                ...(null == r ? {} : { statusEmojiId: r }),
            };
        },
        ts: function (e) {
            e = e.replace(/^(?:\[done\]\s*[:\u2013\u2014-]?\s*)+/i, "");
            let t = /^<a?:[a-zA-Z0-9_]+:\d+>/.exec(e) ?? (0, s.A)().exec(e);
            return t?.index === 0 ? t[0].replace(/\uFE0F/g, "") : "";
        },
    },
);
