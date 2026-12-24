let i = new Map();
n.d(
    t,
    {},
    {
        Yl: function (e) {
            let t = new AbortController();
            return (
                i.set(e, t),
                {
                    signal: t.signal,
                    isStopped: () => t.signal.aborted,
                    finish: () => {
                        i.get(e) === t && i.delete(e);
                    },
                }
            );
        },
        ev: {
            status: "completed",
            response: {
                ok: !1,
                results: [{ action: "cdp", ok: !1, code: "blocked", message: "stopped by the user", ms: 0 }],
            },
        },
        lS: function (e) {
            return (i.get(e)?.abort(), i.delete(e));
        },
    },
);
