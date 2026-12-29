var t = e(477900);
e(582128);
var n = e(134559),
    o = e(991690),
    u = e(833147),
    s = e(477754),
    c = e(625180),
    i = e(921575);
e.d(
    r,
    {},
    {
        A: function (a) {
            let { frame: r, application: e, className: l } = a,
                p = r.id,
                d = (0, i.v)(r, n.v.DESKTOP),
                m = (0, t.jsx)(u.A, {
                    application: e,
                    queryParams: d,
                    url: r.data.url,
                    transparent: r.surface.type === o.U.OVERLAY,
                    contextSource: { type: s.f.FRAME, frameId: p },
                    onIframeMount: (a) => c.A.attachFrameIframe(p, a),
                    onIframeUnmount: (a) => c.A.detachFrameIframe(p, a),
                });
            return null != l ? (0, t.jsx)("div", { className: l, children: m }) : m;
        },
    },
);
