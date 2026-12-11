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
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        l = i ?? `m${++o}`;
    return {
        id: l,
        render_id: l,
        role: e,
        content: t,
        ...(null != r ? { user_id: r } : {}),
        ...(null != s ? { turn_id: s } : {}),
        steps: [],
        created_at: null != n ? Date.parse(n) : Date.now(),
        attachments: a,
    };
}
function s(e) {
    var t;
    let n,
        s = a(e.role, e.content, { ts: e.ts, id: e.id, userId: e.user_id, attachments: e.attachments }),
        o =
            ((t = e.id),
            null != (n = t?.startsWith(l) === !0 ? t.slice(l.length) : t) && i.default.isProbablyAValidSnowflake(n)
                ? i.default.extractTimestamp(n)
                : null);
    if (
        (null != o && ("assistant" === e.role || null == e.ts) && (s.created_at = o),
        "assistant" === e.role && null != e.ts)
    ) {
        let t = Date.parse(e.ts);
        Number.isFinite(t) && (s.settled_at = t);
    }
    for (let t of (null != e.kind && "context_boundary" !== e.kind && (s.kind = e.kind),
    "interrupted" === e.kind && ((s.interrupted = !0), (s.content = ""), (s.finished = !0)),
    null != e.proposal && (s.proposal = e.proposal),
    null != e.ideas && e.ideas.length > 0 && (s.ideas = e.ideas),
    null != e.publish_cta && (s.publishCta = e.publish_cta),
    null != e.publish_notice && (s.publishNotice = e.publish_notice),
    null != e.project_event && (s.projectEvent = e.project_event),
    null != e.clarification && e.clarification.questions.length > 0 && (s.clarification = e.clarification),
    null != e.restore_proposal && (s.restoreProposal = e.restore_proposal),
    null != e.publish_schedule_proposal && (s.publishScheduleProposal = e.publish_schedule_proposal),
    null != e.app_build_request && (s.appBuildRequest = e.app_build_request),
    null != e.server_change && (s.serverChange = e.server_change),
    null != e.discord_access_request && (s.discordAccessRequest = e.discord_access_request),
    null != e.source_sha && (s.sourceSha = e.source_sha),
    null == e.steps && null == e.events && null != e.todos && e.todos.length > 0 && (s.todos = e.todos),
    null != e.steps
        ? (s.steps = (0, r.Zu)(e.steps))
        : null != e.events &&
          (s.steps = e.events.flatMap((e) =>
              "todos" === e.type ? [{ type: "step", kind: "todos", items: e.items }] : [],
          )),
    null != e.secret_request && e.secret_request.fields.length > 0 && (s.secretRequest = e.secret_request),
    null != e.settings_request && (s.settingsRequest = e.settings_request),
    null != e.intake && e.intake.questions.length > 0 && (s.intake = e.intake),
    e.steps ?? []))
        ("publish_schedule_proposal" === t.kind &&
            null != t.publish_schedule_proposal &&
            (s.publishScheduleProposal = t.publish_schedule_proposal),
            "awaiting_user" === t.kind && "secrets" === t.action && (s.awaitingUser = { action: t.action }));
    return s;
}
let l = "turn:",
    o = 0;
n.d(
    t,
    {},
    {
        Bd: function (e) {
            let t = e.filter((e) => "context_boundary" !== e.kind),
                n = t.map(s),
                i = new Map(),
                a = [];
            for (let [e, s] of n.entries()) {
                var o;
                let d =
                    ((o = t[e]),
                    "publish_notice" === o.kind
                        ? null != o.ts
                            ? s.created_at
                            : null
                        : "user" === o.role
                          ? (o.steered_at ?? null)
                          : null);
                if (null != d) {
                    a.push({ index: e, at: d });
                    continue;
                }
                if (!s.id.startsWith(l)) continue;
                let c = s.settled_at ?? -1 / 0,
                    u = a.filter((e) => s.created_at < e.at && e.at < c);
                a = [];
                let _ = [...u].sort((e, t) => e.at - t.at),
                    E = _.map((e) => e.at),
                    A =
                        0 === _.length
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
                              })(t[e].steps, E);
                if (null == A || A.slice(0, -1).every((e) => 0 === e.length)) continue;
                let f = s.id.slice(l.length),
                    h = s.created_at;
                for (let [e, t] of _.entries()) {
                    let a = `${s.id}:${e}`,
                        l = {
                            id: a,
                            render_id: a,
                            role: "assistant",
                            content: "",
                            turn_id: f,
                            steps: (0, r.Zu)(A[e]),
                            created_at: h,
                            continued: !0,
                            finished_at: t.at,
                        };
                    (i.set(u[e].index, A[e].length > 0 ? [l, n[t.index]] : [n[t.index]]), (h = t.at));
                }
                n[e] = { ...s, turn_id: f, steps: (0, r.Zu)(A[_.length]), created_at: h };
            }
            return 0 === i.size ? n : n.flatMap((e, t) => i.get(t) ?? [e]);
        },
        iW: a,
    },
);
