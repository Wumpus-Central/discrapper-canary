var r = n(975189),
    s = n(303345);
let i = new Map();
function o(e) {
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
                new Promise((t, s) => {
                    if (i.has(e)) return void s(Error("Publishing schedule request already pending"));
                    let l = setTimeout(() => o(e), 15e3);
                    i.set(e, { resolve: t, reject: s, timeout: l });
                    try {
                        let t = (0, r.KY)(e);
                        if (null == t) throw Error("Not connected");
                        t.sendPublishScheduleMessage(n);
                    } catch {
                        o(e);
                    }
                })
            );
        },
        Fc: o,
        Rd: {
            publish_schedule(e, t) {
                let { schedule: n, error: r } = e,
                    { projectId: o } = t,
                    l = i.get(o);
                null != l && (i.delete(o), clearTimeout(l.timeout), null != r ? l.reject(new s.A(r)) : l.resolve(n));
            },
        },
    },
);
