var r = n(477900);
n(582128);
var i = n(855986),
    l = n(192308),
    a = n(477782),
    o = n(695366),
    s = n(652896),
    u = n(834757),
    c = n(46653),
    d = n(86596),
    h = n(146587);
n.d(
    t,
    {},
    {
        A: function (e, t, m) {
            let f = (0, u.AO)(e),
                p = (0, i.bG)([c.default], () => c.default.getId());
            if (null == e) return null;
            let g = (0, s._z)(e),
                A = d.A.getVideoStats(g) ?? {},
                v = {
                    media_session_id: d.A.getMediaSessionId(g),
                    rtc_connection_id: d.A.getRtcConnectionId(g),
                    stream_region: d.A.getRegion(g),
                    max_viewers: d.A.getMaxViewers(g),
                    ...A,
                };
            return (0, r.jsx)(a.Dr, {
                id: "report-stream-problem",
                color: "danger",
                label: h.intl.string(h.t.sdnCxV),
                action: function () {
                    (m?.(),
                        null != e &&
                            (0, l.mM)(async () => {
                                let { default: t } = await Promise.all([n.e(617171), n.e(336828)]).then(
                                    n.bind(n, 956215),
                                );
                                return (n) =>
                                    (0, r.jsx)(t, {
                                        stream: e,
                                        streamApplication: f,
                                        isStreamer: p === e?.ownerId,
                                        analyticsData: v,
                                        ...n,
                                    });
                            }));
                },
                icon: o.CircleErrorIcon,
                leadingAccessory: { type: "icon", icon: o.CircleErrorIcon },
            });
        },
    },
);
