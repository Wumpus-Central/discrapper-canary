var r = n(975189),
    l = n(303345);
let s = new Map();
function i(e) {
    let t = s.get(e);
    null != t && (s.delete(e), clearTimeout(t.timeout), t.reject(Error("Publishing schedule response unavailable")));
}
n.d(
    t,
    {},
    {
        Du: function (e, t) {
            var n;
            return (
                (n = { type: "set_publish_schedule", trigger: t, supports_errors: !0 }),
                new Promise((t, l) => {
                    if (s.has(e)) return void l(Error("Publishing schedule request already pending"));
                    let a = setTimeout(() => i(e), 15e3);
                    s.set(e, { resolve: t, reject: l, timeout: a });
                    try {
                        let t = (0, r.KY)(e);
                        if (null == t) throw Error("Not connected");
                        t.sendPublishScheduleMessage(n);
                    } catch {
                        i(e);
                    }
                })
            );
        },
        Fc: i,
        Rd: {
            publish_schedule(e, t) {
                let { schedule: n, error: r } = e,
                    { projectId: i } = t,
                    a = s.get(i);
                null != a && (s.delete(i), clearTimeout(a.timeout), null != r ? a.reject(new l.A(r)) : a.resolve(n));
            },
        },
    },
);
