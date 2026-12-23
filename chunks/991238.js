if (221552 == s.j) var u = s(115560);
var i = s(73153),
    l = s(975189);
let r = new Map();
function a(t) {
    let e = r.get(t);
    null != e && (r.delete(t), clearTimeout(e.timeout), e.reject(Error("Publish eval result unavailable")));
}
s.d(
    e,
    {},
    {
        OB: function (t, e) {
            let s = e?.status;
            (403 === s || 404 === s) && i.h.dispatch({ type: "CONJURE_PUBLISH_EVAL_PROJECT_GONE", projectId: t });
        },
        Wh: {
            publish_eval_result(t, e) {
                let { projectId: s } = e,
                    u = r.get(s);
                u?.requestId === t.request_id && (r.delete(s), clearTimeout(u.timeout), u.resolve(t));
            },
        },
        yD: function (t, e) {
            return new Promise((s, i) => {
                if (r.has(t)) return void i(Error("Publish eval already pending"));
                let n = (0, u.A)(),
                    o = setTimeout(() => a(t), 15e3);
                r.set(t, { requestId: n, resolve: s, reject: i, timeout: o });
                try {
                    let s = (0, l.KY)(t);
                    if (null == s) throw Error("Not connected");
                    s.sendPublishEval({ type: "submit_publish_eval", request_id: n, ...e });
                } catch {
                    a(t);
                }
            });
        },
        yv: a,
    },
);
