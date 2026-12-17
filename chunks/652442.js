var i = n(477900);
n(582128);
var r = n(858899),
    l = n(143133),
    a = n(403362),
    o = n(135598),
    d = n(390248),
    s = n(279547),
    u = n(788322),
    h = n(961997),
    c = n(146587),
    g = n(290782);
n.d(
    t,
    {},
    {
        default: function (e) {
            let { channelId: t, messageId: n, mediaItemUrl: m, embedId: p, transitionState: f, onClose: v } = e,
                A = (0, u.Lt)(t, n, m),
                P = (0, u.Fx)(t, n, p),
                b = (0, u.AG)(t, n, m),
                I = Array.from(new Set([...A.map((e) => e.id), ...b.map((e) => e.attachmentId).filter(a.Vq)])),
                { reportFalsePositive: S, isReportFalsePositiveLoading: w } = (0, s.d)({
                    onSuccess: () => (0, h.o)(v),
                    onError: () => {
                        (0, r.P0)({
                            text: c.intl.string((0, l.dU)(c.t.R0RpRX, g.default.cS8bw3)),
                            variant: "critical",
                        });
                    },
                    report: () =>
                        (0, o.XR)(
                            t,
                            n,
                            I,
                            P.map((e) => e.id),
                        ),
                });
            return (
                I.length > 0 || P.length > 0 || v(),
                (0, i.jsx)(h.k, {
                    messageId: n,
                    channelId: t,
                    isReportFalsePositiveLoading: w,
                    analyticsContext: d.SW.EXPLICIT_MEDIA_OBSCURED_FALSE_POSITIVE_FLOW,
                    onConfirmPress: S,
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
