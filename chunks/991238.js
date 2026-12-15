if (221552 == n.j) var r = n(115560);
var l = n(73153),
    s = n(975189);
let i = new Map();
function a(e) {
    let t = i.get(e);
    null != t && (i.delete(e), clearTimeout(t.timeout), t.reject(Error("Publish eval result unavailable")));
}
n.d(
    t,
    {},
    {
        OB: function (e, t) {
            let n = t?.status;
            (403 === n || 404 === n) && l.h.dispatch({ type: "CONJURE_PUBLISH_EVAL_PROJECT_GONE", projectId: e });
        },
        Wh: {
            publish_eval_result(e, t) {
                let { projectId: n } = t,
                    r = i.get(n);
                r?.requestId === e.request_id && (i.delete(n), clearTimeout(r.timeout), r.resolve(e));
            },
        },
        yD: function (e, t) {
            return new Promise((n, l) => {
                if (i.has(e)) return void l(Error("Publish eval already pending"));
                let o = (0, r.A)(),
                    d = setTimeout(() => a(e), 15e3);
                i.set(e, { requestId: o, resolve: n, reject: l, timeout: d });
                try {
                    let n = (0, s.KY)(e);
                    if (null == n) throw Error("Not connected");
                    n.sendPublishEval({ type: "submit_publish_eval", request_id: o, ...t });
                } catch {
                    a(e);
                }
            });
        },
        yv: a,
    },
);
