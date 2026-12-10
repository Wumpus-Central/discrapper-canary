let l;
var s = n(477900),
    a = n(582128),
    i = n(268218),
    r = n(472587),
    o = n(492428);
async function c() {
    let { CapCaptureCodeBlock: e } = await (0, i.sq)({
        createPromise: () => Promise.all([n.e(252344), n.e(357462), n.e(472786), n.e(228402)]).then(n.bind(n, 449879)),
        webpackId: 449879,
        name: "CapCaptureMention",
    });
    return ((l = e), e);
}
let u = a.lazy(async () => ({ default: await c() }));
function d(e) {
    let t = l ?? u;
    return (0, s.jsx)(t, { ...e });
}
n.d(
    t,
    {},
    {
        Dm: function (e, t) {
            let {
                key: n,
                channelId: l,
                messageId: i,
            } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            return (0, o.R)() && (0, r.qQ)(e)
                ? (0, s.jsx)(
                      a.Suspense,
                      { fallback: t, children: (0, s.jsx)(d, { content: e, channelId: l, messageId: i, children: t }) },
                      n,
                  )
                : t;
        },
        yJ: async function () {
            if (null == l)
                try {
                    await c();
                } catch {}
        },
        zw: d,
    },
);
