var i = n(477900);
n(582128);
var r = n(858899),
    l = n(143133),
    a = n(403362),
    o = n(135598),
    s = n(390248),
    d = n(279547),
    g = n(788322),
    u = n(961997),
    h = n(146587),
    c = n(630448);
n.d(
    t,
    {},
    {
        default: function (e) {
            let { channelId: t, messageId: n, mediaItemUrl: m, embedId: p, transitionState: f, onClose: v } = e,
                A = (0, g.Lt)(t, n, m),
                P = (0, g.Fx)(t, n, p),
                b = (0, g.AG)(t, n, m),
                C = Array.from(new Set([...A.map((e) => e.id), ...b.map((e) => e.attachmentId).filter(a.Vq)])),
                { reportFalsePositive: I, isReportFalsePositiveLoading: M } = (0, d.d)({
                    onSuccess: () => (0, u.o)(v),
                    onError: () => {
                        (0, r.P0)({
                            text: h.intl.string((0, l.dU)(h.t.R0RpRX, c.default.cS8bw3)),
                            variant: "critical",
                        });
                    },
                    report: () =>
                        (0, o.XR)(
                            t,
                            n,
                            C,
                            P.map((e) => e.id),
                        ),
                });
            return (
                C.length > 0 || P.length > 0 || v(),
                (0, i.jsx)(u.k, {
                    messageId: n,
                    channelId: t,
                    isReportFalsePositiveLoading: M,
                    analyticsContext: s.SW.EXPLICIT_MEDIA_OBSCURED_FALSE_POSITIVE_FLOW,
                    onConfirmPress: I,
                    attachmentPreview: 1 === A.length && 0 === P.length && 0 === b.length ? A[0] : void 0,
                    embedPreview: 1 === P.length && 0 === A.length && 0 === b.length ? P[0] : void 0,
                    componentMediaPreview: 1 === b.length && 0 === A.length && 0 === P.length ? b[0] : void 0,
                    transitionState: f,
                    onClose: v,
                })
            );
        },
    },
);
