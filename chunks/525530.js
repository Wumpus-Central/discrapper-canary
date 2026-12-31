(n(323874), n(14289), n(35956));
var r = n(73153),
    l = n(273431),
    s = n(209489),
    i = n(382541),
    a = n(975189);
n.d(
    t,
    {},
    {
        CM: function (e) {
            return (0, a.b4)(e, "retry remix", (e) => e.sendRetryRemix());
        },
        Io: async function (e, t) {
            let n,
                r = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
                [a, o] = await Promise.all([e, (0, i.dv)(t)]),
                d = new URLSearchParams({ ticket: a.ticket }),
                u = 0;
            try {
                n = await (0, l.A)(
                    async () => {
                        let e = await fetch(`${a.baseUrl}/agent/fork?${d}`, {
                            method: "POST",
                            headers: { "content-type": "application/json" },
                            body: JSON.stringify({ dest_ticket: o.ticket, ...(r ? { copy: !0 } : {}) }),
                        }).then(
                            (e) => e.status,
                            () => null,
                        );
                        if (null == e || e >= 500 || 429 === e) throw Error(`Remix accept failed with status ${e}`);
                        return e;
                    },
                    {
                        maxAttempts: 3,
                        delayMs: () => 1e3 * !!s.A.isOnline(),
                        onRetry: () => {
                            u = Date.now() + 1e3;
                        },
                        onlineTimeoutMs: () => Math.max(0, u - Date.now()),
                        onUserChange: "ignore",
                    },
                );
            } catch {
                return "unreachable";
            }
            return n < 300 ? "accepted" : 409 === n ? "unreachable" : "rejected";
        },
        ow: {
            request_upstream_ticket(e, t) {
                let { ws: n } = t;
                !(async function (e, t, n) {
                    try {
                        let { ticket: r } = await (0, i.gA)(n);
                        e.sendUpstreamTicketAck(t, r);
                    } catch (r) {
                        let n = r?.status;
                        e.sendUpstreamTicketAck(t, void 0, 403 === n ? "forbidden" : "failed");
                    }
                })(n, e.id, e.project_id);
            },
            remix_state(e, t) {
                let { projectId: n } = t;
                r.h.dispatch({
                    type: "CONJURE_REMIX_STATE_SET",
                    projectId: n,
                    pending: e.pending,
                    failed: e.failed,
                    stage: e.stage,
                    sourceLive: e.source_live,
                });
            },
        },
    },
);
