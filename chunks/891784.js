(n(134528), n(947204), n(321073));
var i = n(661191),
    r = n(115982),
    a = n(149987);
function s(e, t) {
    let {
            ts: n,
            id: i,
            userId: r,
            attachments: a,
            turnId: s,
            inReplyTo: l,
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        o = i ?? `m${++d}`;
    return {
        id: o,
        render_id: o,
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
function l(e) {
    let t = s(e.role, e.content, {
            ts: e.ts,
            id: e.id,
            userId: e.user_id,
            attachments: e.attachments,
            inReplyTo: e.in_reply_to,
        }),
        n = u(e.id);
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
        ? (t.steps = (0, a.Zu)(e.steps))
        : null != e.events &&
          (t.steps = e.events.flatMap((e) =>
              "todos" === e.type ? [{ type: "step", kind: "todos", items: e.items }] : [],
          )),
    null != e.secret_request && e.secret_request.fields.length > 0 && (t.secretRequest = e.secret_request),
    e.setup_request_canceled && (t.setupRequestCanceled = !0),
    null != e.settings_request && (t.settingsRequest = e.settings_request),
    e.steps ?? []))
        ("publish_schedule_proposal" === n.kind &&
            null != n.publish_schedule_proposal &&
            (t.publishScheduleProposal = n.publish_schedule_proposal),
            "awaiting_user" === n.kind && "secrets" === n.action && (t.awaitingUser = { action: n.action }));
    return t;
}
let o = "turn:",
    d = 0;
function u(e) {
    let t = e?.startsWith(o) === !0 ? e.slice(o.length) : e;
    return null != t && i.default.isProbablyAValidSnowflake(t) ? i.default.extractTimestamp(t) : null;
}
n.d(
    t,
    {},
    {
        Bd: function (e) {
            let t = e.filter((e) => "context_boundary" !== e.kind),
                n = t.map(l),
                i = new Map(),
                s = [];
            for (let e = 0; e < n.length; e++) {
                let l = t[e],
                    d = n[e];
                if ("side_reply" === l.kind) {
                    if (null != l.in_reply_to && t[e - 1]?.id === l.in_reply_to) {
                        let i = t[e - 1].steered_after_seq;
                        (null == i && s.push({ indices: [e - 1], at: n[e - 1].created_at }),
                            s.push({ indices: [e], at: d.created_at, afterSeq: i }));
                        continue;
                    }
                    let i = e;
                    for (
                        ;
                        i > 0 &&
                        "user" === t[i - 1].role &&
                        null == t[i - 1].steered_at &&
                        null == t[i - 1].steered_after_seq;
                    )
                        i--;
                    let r = [];
                    for (let t = i; t <= e; t++) r.push(t);
                    let a = n[i].created_at;
                    Number.isFinite(a) && s.push({ indices: r, at: a, afterSeq: t[i].steered_after_seq });
                    continue;
                }
                let c =
                    "publish_notice" === l.kind
                        ? null != l.ts
                            ? d.created_at
                            : null
                        : "user" !== l.role
                          ? null
                          : null != l.steered_after_seq
                            ? d.created_at
                            : (l.steered_at ?? null);
                if (null != c) {
                    s.push({ indices: [e], at: c, afterSeq: l.steered_after_seq });
                    continue;
                }
                let _ = d.id.startsWith(o),
                    E =
                        _ || "assistant" !== l.role || null != l.ts || null != l.kind
                            ? void 0
                            : l.steps?.find((e) => null != e.turn_id)?.turn_id;
                if (!_ && null == E) continue;
                let f = E ?? d.id.slice(o.length),
                    A = null != E ? (u(E) ?? l.steps?.[0]?.ts ?? d.created_at) : d.created_at,
                    h = null != E ? 1 / 0 : (d.settled_at ?? -1 / 0),
                    I = s
                        .map((e) => {
                            if (e.indices.length <= 1) return e;
                            let t = e.indices.filter((t) => t === e.indices.at(-1) || n[t].created_at > A);
                            return 0 === t.length ? e : { ...e, indices: t, at: n[t[0]].created_at };
                        })
                        .filter((e) => (null != e.afterSeq ? A <= e.at && e.at <= h : A < e.at && e.at < h));
                s = [];
                let p = [...I].sort((e, t) => n[e.indices[0]].created_at - n[t.indices[0]].created_at);
                for (let e = 1; e < p.length; e++) {
                    let n = p[e],
                        i = p[e - 1];
                    "side_reply" === t[n.indices[0]].kind &&
                        null != n.afterSeq &&
                        null != i.afterSeq &&
                        n.afterSeq < i.afterSeq &&
                        (p[e] = { ...n, afterSeq: i.afterSeq });
                }
                for (let e = p.length - 2; e >= 0; e--) {
                    let t = p[e + 1],
                        n = p[e];
                    (null != n.afterSeq && null != t.afterSeq ? n.afterSeq > t.afterSeq : n.at > t.at) &&
                        (p[e] = { ...n, at: t.at, afterSeq: t.afterSeq });
                }
                let m =
                        0 === p.length
                            ? null
                            : (function (e, t) {
                                  if (null == e) return null;
                                  let n = [[], ...t.map(() => [])],
                                      { segmentOf: i } = (0, r.L3)(e),
                                      a = 0;
                                  for (let [r, s] of e.entries()) {
                                      for (; a < t.length;) {
                                          let { afterSeq: e, at: n } = t[a];
                                          if (null != e && null != s.turn_seq) {
                                              if (s.turn_seq <= e) break;
                                          } else {
                                              if (null == s.ts) return null;
                                              if (s.ts < n) break;
                                          }
                                          a++;
                                      }
                                      let e = i[r];
                                      n[a].push(a > 0 && e > 0 && null == s.segment ? { ...s, segment: e } : s);
                                  }
                                  return n;
                              })(l.steps, p),
                    g = I.every((e, t) => e === p[t]);
                if (null == m || (g && m.slice(0, -1).every((e) => 0 === e.length))) {
                    null != E && null == d.turn_id && (n[e] = { ...d, turn_id: E });
                    continue;
                }
                let T = A;
                for (let [e, t] of p.entries()) {
                    let r = `${_ ? d.id : `${o}${f}`}:${e}`,
                        s = {
                            id: r,
                            render_id: r,
                            role: "assistant",
                            content: "",
                            turn_id: f,
                            steps: (0, a.Zu)(m[e]),
                            created_at: T,
                            continued: !0,
                            finished_at: t.at,
                        },
                        l = I[e].indices,
                        u = t.indices.map((e) => n[e]);
                    for (let t of (i.set(l[0], m[e].length > 0 ? [s, ...u] : u), l.slice(1))) i.set(t, []);
                    T = t.at;
                }
                n[e] = { ...d, turn_id: f, steps: (0, a.Zu)(m[p.length]), created_at: T };
            }
            return 0 === i.size ? n : n.flatMap((e, t) => i.get(t) ?? [e]);
        },
        iW: s,
    },
);
