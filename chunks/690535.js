r.d(t, { Vj: () => d, T8: () => i, lx: () => c });
var s = r(269082),
    n = r(916630),
    a = r(340724);
function l(e, t, r, s) {
    if (null == r) return !1;
    let n = t ?? 0,
        a = s ?? 0;
    return a > n || (a === n && u(e, r) === r);
}
function i() {
    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        t = arguments.length > 1 ? arguments[1] : void 0,
        r = Math.max(e.capUpdatedAt ?? 0, t.capUpdatedAt ?? 0),
        s = u(e.lastMessageId, t.lastMessageId);
    return {
        ...e,
        ...(function (e, t) {
            let r;
            if (!l(e.capMessageId, e.capMessageAt, t.capMessageId, t.capMessageAt)) return {};
            let s = e.capMessageId === t.capMessageId;
            null != t.capMessageKind && (!s || (t.capMessageUpdatedAt ?? 0) >= (e.capMessageUpdatedAt ?? 0))
                ? (r = t.capMessageKind)
                : s && (r = e.capMessageKind);
            let n = { capMessageId: t.capMessageId, capMessageAt: t.capMessageAt };
            return (
                (null != t.capMessageKind || null != e.capMessageKind) && (n.capMessageKind = r),
                (null != t.capMessageUpdatedAt || null != e.capMessageUpdatedAt) &&
                    (s
                        ? (n.capMessageUpdatedAt = Math.max(e.capMessageUpdatedAt ?? 0, t.capMessageUpdatedAt ?? 0))
                        : (n.capMessageUpdatedAt = t.capMessageUpdatedAt)),
                n
            );
        })(e, t),
        capUpdatedAt: r > 0 ? r : void 0,
        ...(!l(e.humanMessageId, e.humanMessageAt, t.humanMessageId, t.humanMessageAt)
            ? {}
            : { humanMessageId: t.humanMessageId, humanMessageAt: t.humanMessageAt }),
        lastMessageId: s,
        ...(function (e, t, r) {
            let s;
            if (null == t.lastMessageId || t.lastMessageId !== r) return {};
            let n = e.lastMessageId === t.lastMessageId;
            null != t.starterOnly ? (s = t.starterOnly) : n ? (s = e.starterOnly) : null != e.starterOnly && (s = !1);
            let a = n ? e : void 0;
            return {
                lastMessageAuthorId: t.lastMessageAuthorId ?? a?.lastMessageAuthorId,
                lastMessageAuthorIsBot: t.lastMessageAuthorIsBot ?? a?.lastMessageAuthorIsBot,
                starterOnly: s,
            };
        })(e, t, s),
    };
}
function u(e, t) {
    return null == e ? t : null == t || e.length > t.length || (e.length === t.length && e > t) ? e : t;
}
function d(e, t, r) {
    let n = {};
    for (let e of r?.links ?? [])
        e.task?.cardStatus != null &&
            (n[e.task.id] = {
                status: e.task.cardStatus,
                changedAt:
                    r?.linkMetadata[(0, s.So)(e)]?.taskCardState?.changedAt ??
                    r?.linkMetadata[(0, s.So)(e)]?.fields["task.cardStatus"]?.updatedAt ??
                    e.task.updatedAt,
            });
    return { titleEmoji: e, capMessageId: t.capMessageId, capMessageAt: t.capMessageAt, tasks: n };
}
function o(e, t, r, s, a) {
    let l = ["Inferred from the latest message", a].filter(Boolean).join(" \xb7 "),
        i = { ...e, inferredStatus: !0, statusTooltip: l },
        d = t.lastMessageId ?? u(t.capMessageId, t.humanMessageId);
    if (null == d && null == t.capMessageId && null == t.humanMessageId)
        return { ...e, status: n.x.UNKNOWN, statusTooltip: a };
    let o = (null != t.capMessageId && t.capMessageId === d) || (null != r && t.lastMessageAuthorId === r),
        c =
            (null != t.humanMessageId && t.humanMessageId === d) ||
            (null != t.lastMessageAuthorId && t.lastMessageAuthorId !== r && !1 === t.lastMessageAuthorIsBot);
    if (o) return { ...i, status: n.x.NEEDS_REVIEW };
    if (t.starterOnly && null == t.capMessageId && c) {
        let e = (t.humanMessageAt ?? s) + 18e5,
            r = s >= e;
        return {
            ...i,
            status: n.x.STARTING_UP,
            statusMuted: r,
            statusTooltip: `${l} \xb7 ${r ? "Cap hasn't replied yet" : "Waiting for Cap's first reply"}`,
            nextThreshold: r ? void 0 : e,
        };
    }
    let p = t.humanMessageAt,
        h = null != p && s >= p + 18e5;
    return c
        ? {
              ...i,
              status: n.x.WAITING_ON_CAP,
              statusDetail: "Waiting on Cap",
              statusMuted: h,
              statusTooltip: h ? `${l} \xb7 No response from Cap in 30 minutes` : l,
              nextThreshold: h || null == p ? void 0 : p + 18e5,
          }
        : {
              ...i,
              status: n.x.WAITING_ON_CAP,
              statusMuted: !0,
              statusTooltip: `${l} \xb7 Latest message author is unavailable`,
          };
}
function c(e) {
    let {
            titleStatus: t,
            titleChangedAt: r,
            basis: l,
            observation: i = {},
            details: u,
            manual: d,
            typing: c = !1,
            capUserId: p,
            now: h = Date.now(),
        } = e,
        f =
            null != d &&
            (d.basis.titleEmoji !== l.titleEmoji ||
                (l.capMessageId !== d.basis.capMessageId && (l.capMessageAt ?? 0) > d.setAt) ||
                Object.entries(l.tasks).some((e) => {
                    let [t, r] = e;
                    return r.status !== d.basis.tasks[t]?.status && r.changedAt > d.setAt;
                })),
        g = { manualExpired: f, taskOverride: !1, titleDerived: !1 };
    if (null != d && !f)
        return {
            ...g,
            status: d.status,
            manualStatus: !0,
            statusTooltip: "Set manually \xb7 clears on Cap's next update",
        };
    let m = (function (e, t, r) {
        let l = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now(),
            i = arguments.length > 4 ? arguments[4] : void 0,
            u = (t?.links ?? []).filter((e) => e.task?.cardStatus != null),
            d = u.filter((e) => e.task?.cardStatus === "running" && !(0, a.Nv)(e.task, l)).length;
        if (d > 0)
            return {
                status: n.x.WORKING,
                statusDetail: `${d} ${1 === d ? "task" : "tasks"} running`,
                taskOverride: !0,
            };
        let o = u
                .map((e) => ({
                    status: e.task.cardStatus,
                    messageId: e.task.cardMessageId ?? e.messageId,
                    changedAt:
                        t?.linkMetadata[(0, s.So)(e)]?.taskCardState?.changedAt ??
                        t?.linkMetadata[(0, s.So)(e)]?.fields["task.cardStatus"]?.updatedAt ??
                        e.task.updatedAt,
                }))
                .sort((e, t) => t.changedAt - e.changedAt)[0],
            c = Math.max(r ?? 0, i?.id === o?.messageId ? 0 : Math.max(i?.createdAt ?? 0, i?.updatedAt ?? 0));
        return o?.status === "failed" && o.changedAt > c
            ? { status: n.x.ERROR, taskOverride: !0 }
            : { status: e, taskOverride: !1 };
    })(t, u, r, h, { id: i.capMessageId, createdAt: i.capMessageAt, updatedAt: i.capMessageUpdatedAt });
    if (m.taskOverride) {
        let e;
        return {
            ...g,
            ...m,
            nextThreshold:
                0 ===
                (e = (u?.links ?? [])
                    .flatMap((e) => {
                        let { task: t } = e;
                        return t?.cardStatus === "running" ? [(t.cardUpdatedAt ?? t.updatedAt) + a.bZ + 1] : [];
                    })
                    .filter((e) => e > h)).length
                    ? void 0
                    : Math.min(...e),
        };
    }
    let v = t === n.x.UNKNOWN && "" === l.titleEmoji;
    if (c)
        return {
            ...g,
            status: n.x.TYPING,
            statusDetail: "Cap is typing\u2026",
            ...(v
                ? { inferredStatus: !0, statusTooltip: "Inferred from the latest message \xb7 Cap is typing\u2026" }
                : {}),
        };
    if (v) return o(g, i, p, h);
    if (t === n.x.UNKNOWN) return { ...g, status: t, titleDerived: !0 };
    if (null != i.humanMessageAt && (null == i.capMessageAt || i.humanMessageAt > i.capMessageAt)) {
        let e = i.humanMessageAt + 18e5,
            t = h >= e;
        return {
            ...g,
            status: n.x.WAITING_ON_CAP,
            statusDetail: "Waiting on Cap",
            statusMuted: t,
            statusTooltip: t ? "No response from Cap in 30 minutes" : "Waiting for Cap to respond",
            nextThreshold: t ? void 0 : e,
        };
    }
    if (t === n.x.WORKING) {
        let e = "progress" === i.capMessageKind || "notice" === i.capMessageKind,
            r = i.capMessageUpdatedAt ?? i.capMessageAt,
            s = null == r ? void 0 : r + 18e5;
        return e && null != s && h < s
            ? { ...g, status: t, titleDerived: !0, nextThreshold: s }
            : o(g, i, p, h, e ? "Cap said it was working, but there's been no activity in 30 minutes" : void 0);
    }
    return { ...g, status: t, titleDerived: !0 };
}
