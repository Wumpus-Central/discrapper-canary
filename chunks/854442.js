let i;
var r = n(477900),
    a = n(582128),
    s = n(268218),
    l = n(472587),
    o = n(492428);
async function d() {
    let { CapCaptureCodeBlock: e } = await (0, s.sq)({
        createPromise: () => Promise.all([n.e(252344), n.e(357462), n.e(472786), n.e(228402)]).then(n.bind(n, 449879)),
        webpackId: 449879,
        name: "CapCaptureMention",
    });
    return ((i = e), e);
}
let c = a.lazy(async () => ({ default: await d() }));
function u(e) {
    let t = i ?? c;
    return (0, r.jsx)(t, { ...e });
}
n.d(
    t,
    {},
    {
        Dm: function (e, t) {
            let {
                key: n,
                channelId: i,
                messageId: s,
            } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            return (0, o.R)() && (0, l.qQ)(e)
                ? (0, r.jsx)(
                      a.Suspense,
                      { fallback: t, children: (0, r.jsx)(u, { content: e, channelId: i, messageId: s, children: t }) },
                      n,
                  )
                : t;
        },
        yJ: async function () {
            if (null == i)
                try {
                    await d();
                } catch {}
        },
        zw: u,
    },
);
