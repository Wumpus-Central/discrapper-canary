(r(323874), r(14289), r(35956));
var s = r(952604),
    n = r(637065);
function a(e) {
    let t = (0, s.l3)()?.links;
    function r(t) {
        if (null == t) return !1;
        try {
            let r = new URL(e);
            return (
                null != (0, n.mZ)(r, t) ||
                (r.origin === t.origin && r.pathname.replace(/\/$/, "") === t.pathPrefix.replace(/\/$/, ""))
            );
        } catch {
            return !1;
        }
    }
    return r(t?.threadSettings) ? "settings" : r(t?.threadTranscript) ? "transcript" : void 0;
}
r.d(
    t,
    {},
    {
        Ad: function () {
            let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
                r = {};
            for (let s of [...Object.values(e), ...t]) {
                if (null == s) continue;
                let e = a(s.url);
                if (null == e) continue;
                let t = r[e];
                (null == t || (s.context?.updatedAt ?? s.createdAt) >= (t.context?.updatedAt ?? t.createdAt)) &&
                    (r[e] = s);
            }
            return r;
        },
        Tc: a,
        xr: function (e, t) {
            let r = (0, s.l3)()?.botUserId;
            if (null == r) return [];
            let n = new Set(
                t
                    .filter((e) => null != a(e.url))
                    .map((e) => {
                        let { messageId: t } = e;
                        return t;
                    }),
            );
            return e
                .filter((e) => e.author?.id === r && n.has(e.id))
                .map((e) => {
                    let { id: t } = e;
                    return t;
                });
        },
    },
);
