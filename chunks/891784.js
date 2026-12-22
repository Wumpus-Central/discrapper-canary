(n(321073), n(134528), n(947204));
var i = n(661191),
    r = n(149987);
function a(e, t) {
    let {
            ts: n,
            id: i,
            userId: r,
            attachments: a,
            turnId: s,
            inReplyTo: l,
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        d = i ?? `m${++o}`;
    return {
        id: d,
        render_id: d,
        role: e,
        content: t,
        ...(null != r ? { user_id: r } : {}),
        ...(null != s ? { turn_id: s } : {}),
        ...(null != l ? { in_reply_to: l } : {}),
        steps: [],
        created_at: null != n ? Date.parse(n) : Date.now(),
        attachments: a,
    };
}
function s(e) {
    let t = a(e.role, e.content, {
            ts: e.ts,
            id: e.id,
            userId: e.user_id,
            attachments: e.attachments,
            inReplyTo: e.in_reply_to,
        }),
        n = d(e.id);
    if (
        (null != n && ("assistant" === e.role || null == e.ts) && (t.created_at = n),
        "assistant" === e.role && null != e.ts)
    ) {
        let n = Date.parse(e.ts);
        Number.isFinite(n) && (t.settled_at = n);
    }
    for (let n of (null != e.kind && "context_boundary" !== e.kind && (t.kind = e.kind),
    "interrupted" === e.kind && ((t.interrupted = !0), (t.content = ""), (t.finished = !0)),
    null != e.proposal && (t.proposal = e.proposal),
    null != e.ideas && e.ideas.length > 0 && (t.ideas = e.ideas),
    null != e.publish_cta && (t.publishCta = e.publish_cta),
    null != e.publish_notice && (t.publishNotice = e.publish_notice),
    null != e.project_event && (t.projectEvent = e.project_event),
    null != e.clarification && e.clarification.questions.length > 0 && (t.clarification = e.clarification),
    null != e.restore_proposal && (t.restoreProposal = e.restore_proposal),
    null != e.publish_schedule_proposal && (t.publishScheduleProposal = e.publish_schedule_proposal),
    null != e.app_build_request && (t.appBuildRequest = e.app_build_request),
    null != e.server_change && (t.serverChange = e.server_change),
    null != e.discord_access_request && (t.discordAccessRequest = e.discord_access_request),
    null != e.source_sha && (t.sourceSha = e.source_sha),
    null == e.steps && null == e.events && null != e.todos && e.todos.length > 0 && (t.todos = e.todos),
    null != e.steps
        ? (t.steps = (0, r.Zu)(e.steps))
        : null != e.events &&
          (t.steps = e.events.flatMap((e) =>
              "todos" === e.type ? [{ type: "step", kind: "todos", items: e.items }] : [],
          )),
    null != e.secret_request && e.secret_request.fields.length > 0 && (t.secretRequest = e.secret_request),
    e.setup_request_canceled && (t.setupRequestCanceled = !0),
    null != e.settings_request && (t.settingsRequest = e.settings_request),
    null != e.intake && e.intake.questions.length > 0 && (t.intake = e.intake),
    e.steps ?? []))
        ("publish_schedule_proposal" === n.kind &&
            null != n.publish_schedule_proposal &&
            (t.publishScheduleProposal = n.publish_schedule_proposal),
            "awaiting_user" === n.kind && "secrets" === n.action && (t.awaitingUser = { action: n.action }));
    return t;
}
let l = "turn:",
    o = 0;
function d(e) {
    let t = e?.startsWith(l) === !0 ? e.slice(l.length) : e;
    return null != t && i.default.isProbablyAValidSnowflake(t) ? i.default.extractTimestamp(t) : null;
}
n.d(
    t,
    {},
    {
        Bd: function (e) {
            let t = e.filter((e) => "context_boundary" !== e.kind),
                n = t.map(s),
                i = new Map(),
                a = [];
            for (let e = 0; e < n.length; e++) {
                let s = t[e],
                    o = n[e];
                if ("side_reply" === s.kind) {
                    let i = e;
                    for (; i > 0 && "user" === t[i - 1].role && null == t[i - 1].steered_at;) i--;
                    let r = [];
                    for (let t = i; t <= e; t++) r.push(t);
                    let s = n[i].created_at;
                    Number.isFinite(s) && a.push({ indices: r, at: s });
                    continue;
                }
                let u =
                    "publish_notice" === s.kind
                        ? null != s.ts
                            ? o.created_at
                            : null
                        : "user" === s.role
                          ? (s.steered_at ?? null)
                          : null;
                if (null != u) {
                    a.push({ indices: [e], at: u });
                    continue;
                }
                let c = o.id.startsWith(l),
                    _ =
                        c || "assistant" !== s.role || null != s.ts || null != s.kind
                            ? void 0
                            : s.steps?.find((e) => null != e.turn_id)?.turn_id;
                if (!c && null == _) continue;
                let E = _ ?? o.id.slice(l.length),
                    f = null != _ ? (d(_) ?? s.steps?.[0]?.ts ?? o.created_at) : o.created_at,
                    A = null != _ ? 1 / 0 : (o.settled_at ?? -1 / 0),
                    h = a
                        .map((e) => {
                            if (e.indices.length <= 1) return e;
                            let t = e.indices.filter((t) => t === e.indices.at(-1) || n[t].created_at > f);
                            return 0 === t.length ? e : { indices: t, at: n[t[0]].created_at };
                        })
                        .filter((e) => f < e.at && e.at < A);
                a = [];
                let I = [...h].sort((e, t) => e.at - t.at),
                    p = I.map((e) => e.at),
                    m =
                        0 === I.length
                            ? null
                            : (function (e, t) {
                                  if (null == e) return null;
                                  let n = [[], ...t.map(() => [])],
                                      i = 0;
                                  for (let r of e) {
                                      if (null == r.ts) return null;
                                      for (; i < t.length && t[i] <= r.ts;) i++;
                                      n[i].push(r);
                                  }
                                  return n;
                              })(s.steps, p),
                    g = h.every((e, t) => e === I[t]);
                if (null == m || (g && m.slice(0, -1).every((e) => 0 === e.length))) continue;
                let T = f;
                for (let [e, t] of I.entries()) {
                    let a = `${c ? o.id : `${l}${E}`}:${e}`,
                        s = {
                            id: a,
                            render_id: a,
                            role: "assistant",
                            content: "",
                            turn_id: E,
                            steps: (0, r.Zu)(m[e]),
                            created_at: T,
                            continued: !0,
                            finished_at: t.at,
                        },
                        d = h[e].indices,
                        u = t.indices.map((e) => n[e]);
                    for (let t of (i.set(d[0], m[e].length > 0 ? [s, ...u] : u), d.slice(1))) i.set(t, []);
                    T = t.at;
                }
                n[e] = { ...o, turn_id: E, steps: (0, r.Zu)(m[I.length]), created_at: T };
            }
            return 0 === i.size ? n : n.flatMap((e, t) => i.get(t) ?? [e]);
        },
        iW: a,
    },
);
