n(321073);
var i = n(620632),
    r = n(73153),
    a = n(129230),
    s = n(927813),
    l = n(403362),
    o = n(652215);
n.d(
    t,
    {},
    {
        $: function (e) {
            r.h.dispatch({ type: "APPLICATION_COMMAND_INDEX_FETCH_REQUEST", target: e });
        },
        E: async function (e, t) {
            let n,
                d = performance.now(),
                u = 0,
                c = [];
            switch (e.type) {
                case "channel":
                    n = o.Rsh.APPLICATION_COMMAND_INDEX_CHANNEL(e.channelId);
                    break;
                case "guild":
                    n = o.Rsh.APPLICATION_COMMAND_INDEX_GUILD(e.guildId);
                    break;
                case "user":
                    n = o.Rsh.APPLICATION_COMMAND_INDEX_USER;
                    break;
                case "application":
                    n = o.Rsh.APPLICATION_COMMAND_INDEX_APPLICATION(e.applicationId);
            }
            async function _(t) {
                return u >= 3
                    ? (c.push(1002),
                      f({ error: !0 }),
                      r.h.dispatch({ type: "APPLICATION_COMMAND_INDEX_FETCH_FAILURE", target: e }))
                    : (await new Promise((e) => setTimeout(e, t)), E());
            }
            let E = () =>
                i.Bo.get({
                    url: n,
                    retries: 3 - u - 1,
                    signal: t.signal,
                    onRequestCreated: () => u++,
                    rejectWithError: !1,
                }).then(
                    (t) =>
                        202 === t.status
                            ? (c.push(202), _(5e3))
                            : (f({ error: !1 }),
                              r.h.dispatch({
                                  type: "APPLICATION_COMMAND_INDEX_FETCH_SUCCESS",
                                  target: e,
                                  index: t.body,
                              })),
                    (n) => {
                        if (t.signal.aborted) {
                            (c.push(1001), f({ error: !0 }));
                            return;
                        }
                        return 429 === n.status
                            ? (c.push(429), _(n.body.retry_after * s.A.Millis.SECOND))
                            : (c.push(n.status ?? 1e3),
                              f({ error: !0 }),
                              r.h.dispatch({ type: "APPLICATION_COMMAND_INDEX_FETCH_FAILURE", target: e }));
                    },
                );
            function f(i) {
                let { error: r } = i,
                    s = performance.now() - d;
                a.default.track(o.HAw.APPLICATION_COMMAND_PERFORMANCE, {
                    duration_ms: s,
                    error: r,
                    aborted: t.signal.aborted,
                    include_applications: !0,
                    retries: Math.max(u - 1, 0),
                    kind: null,
                    command_type: null,
                    url: n,
                    target_type: e.type,
                    target_id: (function (e) {
                        switch (e.type) {
                            case "channel":
                                return e.channelId;
                            case "guild":
                                return e.guildId;
                            case "user":
                                return null;
                            case "application":
                                return e.applicationId;
                            default:
                                (0, l.xb)(e);
                        }
                    })(e),
                    failure_statuses: c,
                });
            }
            await E();
        },
    },
);
