var r = n(975189),
    l = n(303345);
let i = new Map();
function s(e) {
    let t = i.get(e);
    null != t && (i.delete(e), clearTimeout(t.timeout), t.reject(Error("Publishing schedule response unavailable")));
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
                    if (i.has(e)) return void l(Error("Publishing schedule request already pending"));
                    let a = setTimeout(() => s(e), 15e3);
                    i.set(e, { resolve: t, reject: l, timeout: a });
                    try {
                        let t = (0, r.KY)(e);
                        if (null == t) throw Error("Not connected");
                        t.sendPublishScheduleMessage(n);
                    } catch {
                        s(e);
                    }
                })
            );
        },
        Fc: s,
        Rd: {
            publish_schedule(e, t) {
                let { schedule: n, error: r } = e,
                    { projectId: s } = t,
                    a = i.get(s);
                null != a && (i.delete(s), clearTimeout(a.timeout), null != r ? a.reject(new l.A(r)) : a.resolve(n));
            },
        },
    },
);
