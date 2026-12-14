var r = n(975189),
    s = n(303345);
let l = new Map();
function i(e) {
    let t = l.get(e);
    null != t && (l.delete(e), clearTimeout(t.timeout), t.reject(Error("Publishing schedule response unavailable")));
}
n.d(
    t,
    {},
    {
        Du: function (e, t) {
            var n;
            return (
                (n = { type: "set_publish_schedule", trigger: t, supports_errors: !0 }),
                new Promise((t, s) => {
                    if (l.has(e)) return void s(Error("Publishing schedule request already pending"));
                    let a = setTimeout(() => i(e), 15e3);
                    l.set(e, { resolve: t, reject: s, timeout: a });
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
                    a = l.get(i);
                null != a && (l.delete(i), clearTimeout(a.timeout), null != r ? a.reject(new s.A(r)) : a.resolve(n));
            },
        },
    },
);
