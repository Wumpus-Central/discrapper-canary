n.d(t, { A: () => R });
var r = n(855986),
    s = n(73153),
    l = n(242779);
(n(134528), n(947204));
let i = { pending: !1, info: null, error: null, observedAt: null },
    a = { phase: "idle" },
    o = [],
    d = new Map(),
    u = new Map(),
    c = new Map(),
    p = new Map(),
    _ = new Map(),
    h = new Map(),
    f = new Map(),
    E = new Map(),
    g = new Map(),
    T = new Map(),
    S = new Map();
class C extends r.Ay.Store {
    getStatus(e) {
        return d.get(e) ?? null;
    }
    getFetchState(e) {
        return u.get(e) ?? "idle";
    }
    getLastCompaction(e) {
        return E.get(e) ?? null;
    }
    getLastTurnUsage(e) {
        return T.get(e) ?? null;
    }
    getLastCompactionDecline(e) {
        return g.get(e) ?? null;
    }
    getForceCompactionState(e) {
        return c.get(e) ?? "idle";
    }
    getSandboxRestartState(e) {
        return p.get(e) ?? "idle";
    }
    getGitInfoState(e) {
        return _.get(e) ?? i;
    }
    getRestartAgentState(e) {
        return h.get(e) ?? a;
    }
    getInstancePollRequestedAt(e) {
        return f.get(e) ?? null;
    }
    getTimingTraces(e) {
        return S.get(e) ?? o;
    }
    getTimingTrace(e, t) {
        return S.get(e)?.find((e) => e.id === t) ?? null;
    }
}
function m(e, t, n) {
    let r = h.get(e);
    r?.phase === "restarting" &&
        null != t &&
        t !== r.instanceSince &&
        h.set(e, { phase: "restarted", instanceSince: t, observedAt: n });
}
let R = new C(s.h, {
    LOGOUT: function () {
        if (
            0 === d.size &&
            0 === u.size &&
            0 === c.size &&
            0 === p.size &&
            0 === _.size &&
            0 === h.size &&
            0 === f.size &&
            0 === E.size &&
            0 === g.size &&
            0 === T.size &&
            0 === S.size
        )
            return !1;
        (d.clear(),
            u.clear(),
            c.clear(),
            p.clear(),
            _.clear(),
            h.clear(),
            f.clear(),
            E.clear(),
            g.clear(),
            T.clear(),
            S.clear());
    },
    CONJURE_DEBUG_STATUS_REQUESTED: function (e) {
        let { projectId: t } = e;
        u.set(t, "loading");
    },
    CONJURE_CHAT_CONN_STATE: function (e) {
        let { projectId: t, connState: n } = e;
        if ("open" === n) return !1;
        let r = "pending" === c.get(t);
        r &&
            c.set(t, {
                outcome: "failed",
                reason: "Connection lost before the worker answered",
                observedAt: new Date().toISOString(),
            });
        let s = "pending" === p.get(t);
        s &&
            p.set(t, {
                outcome: "failed",
                reason: "Connection lost before the worker answered",
                observedAt: new Date().toISOString(),
            });
        let l = "loading" === u.get(t);
        l && u.set(t, "failed");
        let i = _.get(t),
            a = i?.pending === !0;
        (a && _.set(t, { ...i, pending: !1, error: "Connection lost before the worker answered" }), f.delete(t));
        let o = h.get(t)?.phase === "pending";
        if (
            (o &&
                h.set(t, {
                    phase: "failed",
                    reason: "Connection lost before the worker answered",
                    observedAt: new Date().toISOString(),
                }),
            !r && !s && !l && !a && !o)
        )
            return !1;
    },
    CONJURE_DEBUG_STATUS_SET: function (e) {
        let { projectId: t, status: n, failed: r } = e;
        r || null == n ? u.set(t, "failed") : (d.set(t, n), u.set(t, "loaded"));
    },
    CONJURE_DEBUG_COMPACTION_REPORT: function (e) {
        E.set(e.projectId, {
            tokensBefore: e.tokensBefore,
            tokensAfter: e.tokensAfter,
            retainedMessages: e.retainedMessages,
            promptCeiling: e.promptCeiling,
            observedAt: e.observedAt,
        });
    },
    CONJURE_DEBUG_COMPACTION_DECLINED: function (e) {
        g.set(e.projectId, {
            promptCeiling: e.promptCeiling,
            threshold: e.threshold,
            projected: e.projected,
            headroom: e.headroom,
            retainedMessages: e.retainedMessages,
            observedAt: e.observedAt,
        });
    },
    CONJURE_DEBUG_FORCE_COMPACTION_REQUESTED: function (e) {
        let { projectId: t } = e;
        c.set(t, "pending");
    },
    CONJURE_DEBUG_FORCE_COMPACTION_RESULT: function (e) {
        c.set(e.projectId, {
            outcome: e.outcome,
            reason: e.reason,
            ...(!0 === e.pendingTurn ? { pendingTurn: !0 } : {}),
            observedAt: e.observedAt,
        });
    },
    CONJURE_SANDBOX_RESTART_REQUESTED: function (e) {
        let { projectId: t } = e;
        p.set(t, "pending");
    },
    CONJURE_SANDBOX_RESTART_RESULT: function (e) {
        let { projectId: t, outcome: n, reason: r, observedAt: s } = e;
        p.set(t, { outcome: n, reason: r, observedAt: s });
    },
    CONJURE_DEBUG_GIT_INFO_REQUESTED: function (e) {
        let { projectId: t } = e;
        _.set(t, { ...(_.get(t) ?? i), pending: !0 });
    },
    CONJURE_DEBUG_GIT_INFO_RESULT: function (e) {
        let { projectId: t, info: n, error: r, instanceSince: s, observedAt: l } = e,
            a = _.get(t) ?? i;
        (_.set(
            t,
            null != n
                ? { pending: !1, info: n, error: null, observedAt: l }
                : { ...a, pending: !1, error: r ?? "No answer", observedAt: l },
        ),
            m(t, s, l));
    },
    CONJURE_DEBUG_INSTANCE_POLL_REQUESTED: function (e) {
        let { projectId: t, requestedAt: n } = e;
        return (f.set(t, n), !1);
    },
    CONJURE_DEBUG_INSTANCE_SEEN: function (e) {
        let { projectId: t, instanceSince: n, observedAt: r } = e;
        (f.delete(t), m(t, n, r));
    },
    CONJURE_RESTART_AGENT_REQUESTED: function (e) {
        let { projectId: t } = e;
        h.set(t, { phase: "pending" });
    },
    CONJURE_RESTART_AGENT_RESULT: function (e) {
        let { projectId: t, outcome: n, reason: r, instanceSince: s, observedAt: l } = e,
            i = h.get(t)?.phase;
        if ("restarting" === n) {
            if ("pending" !== i) return !1;
            h.set(t, { phase: "restarting", instanceSince: s ?? null, startedAt: Date.parse(l) });
        } else if ("timed_out" === n) {
            if ("restarting" !== i) return !1;
            h.set(t, { phase: "failed", reason: r ?? "No new agent instance answered in time", observedAt: l });
        } else h.set(t, { phase: "failed", reason: r ?? "no reason given", observedAt: l });
    },
    CONJURE_DEBUG_TIMING_TRACE: function (e) {
        let { projectId: t, batch: n, live: r } = e,
            s = S.get(t) ?? [],
            l = s.find((e) => e.id === n.trace_id) ?? null,
            i = s
                .filter((e) => e !== l)
                .concat(
                    (function (e, t, n) {
                        let r = new Map((e?.spans ?? []).map((e) => [e.id, e]));
                        for (let e of t.spans)
                            r.set(
                                e.id,
                                (function (e, t) {
                                    let n = e ?? { id: t.id, parent: null, name: "", start: 0, end: null };
                                    return {
                                        ...n,
                                        ...(void 0 !== t.parent ? { parent: t.parent } : {}),
                                        ...(null != t.name ? { name: t.name } : {}),
                                        ...(null != t.start ? { start: t.start } : {}),
                                        ...(null != t.end ? { end: t.end } : {}),
                                        ...(null != t.attrs ? { attrs: { ...n.attrs, ...t.attrs } } : {}),
                                        ...(null != t.details ? { details: { ...n.details, ...t.details } } : {}),
                                        ...(null != t.error ? { error: t.error } : {}),
                                        ...(null != t.waits_on ? { waits_on: t.waits_on } : {}),
                                    };
                                })(r.get(e.id), e),
                            );
                        let s = null == e || t.at >= e.as_of,
                            l = s ? t.name : e.name;
                        return {
                            id: t.trace_id,
                            name: l,
                            started_at: t.started_at,
                            as_of: s ? t.at : e.as_of,
                            started_by: t.started_by,
                            spans: [...r.values()]
                                .sort((e, t) => e.id - t.id)
                                .map((e) => (null == e.parent && e.name !== l ? { ...e, name: l } : e)),
                            dropped: Math.max(e?.dropped ?? 0, t.dropped),
                            live: s ? n : e.live,
                            category_set: "agent",
                        };
                    })(l, n, r),
                )
                .sort((e, t) => t.started_at + t.as_of - (e.started_at + e.as_of))
                .slice(0, 100)
                .sort((e, t) => e.started_at - t.started_at);
        S.set(t, i);
    },
    CONJURE_CHAT_USAGE_SET: function (e) {
        let { projectId: t, turn: n } = e;
        if (0 === (0, l.aM)(n.total)) return !1;
        T.set(t, n);
    },
    CONJURE_PROJECT_DELETE_SUCCESS: function (e) {
        let { projectId: t } = e;
        (d.delete(t),
            u.delete(t),
            c.delete(t),
            p.delete(t),
            _.delete(t),
            h.delete(t),
            f.delete(t),
            E.delete(t),
            g.delete(t),
            T.delete(t),
            S.delete(t));
    },
});
