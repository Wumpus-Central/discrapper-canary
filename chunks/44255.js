t(321073);
var n = t(258576),
    a = t(792996);
function r(e) {
    if ("cron" === e.type) return a.intl.formatToPlainString(n.default.aewci7, { expression: e.expression });
    let l = e.everyMs / 6e4;
    return l % 1440 == 0
        ? a.intl.formatToPlainString(n.default["x/G8tD"], { count: l / 1440 })
        : l % 60 == 0
          ? a.intl.formatToPlainString(n.default["q4AgE/"], { count: l / 60 })
          : a.intl.formatToPlainString(n.default["+y7hwg"], { count: l });
}
function i(e) {
    return new Date(e).toLocaleString(void 0, { dateStyle: "medium", timeStyle: "short" });
}
t.d(
    l,
    {},
    {
        Dt: function (e) {
            let l = r(e.trigger);
            "interval" === e.trigger.type &&
                null != e.trigger.startsAt &&
                (l = a.intl.formatToPlainString(n.default["qCM+Fa"], { interval: l, time: i(e.trigger.startsAt) }));
            let t = [l];
            t.push(a.intl.formatToPlainString(n.default["T/dCkl"], { time: i(e.next_run_at) }));
            let s = e.last_run;
            if (null != s) {
                let e = i(s.scheduled_at);
                t.push(
                    "succeeded" === s.status
                        ? a.intl.formatToPlainString(n.default.yMA4zs, { time: e })
                        : "skipped" === s.status
                          ? a.intl.formatToPlainString(n.default["0ikIhz"], { time: e })
                          : a.intl.formatToPlainString(n.default.HMNRj4, {
                                time: e,
                                error: s.error ?? a.intl.string(n.default.dRxtva),
                            }),
                );
            }
            return t;
        },
        TP: i,
        lD: r,
    },
);
