var i = e(477900);
e(582128);
var a = e(164636),
    l = e(858899),
    s = e(143133),
    r = e(104217),
    o = e(135598),
    c = e(390248),
    u = e(705833),
    d = e(279547),
    I = e(961997),
    E = e(146587),
    _ = e(290782);
e.d(
    n,
    {},
    {
        default: function (t) {
            let { channelId: n, messageId: e, transitionState: C, onClose: p } = t,
                S = (0, a.bG)([u.A], () => u.A.getFpMessageInfo(e)),
                h = S.attachments.map((t) => t.id),
                f = S.attachments.map((t) => t.filename),
                { reportFalsePositive: v, isReportFalsePositiveLoading: A } = (0, d.d)({
                    onSuccess: () => {
                        ((0, I.o)(p), r.A.disableFalsePositiveButton(n, e));
                    },
                    onError: () => {
                        (0, l.P0)({
                            text: E.intl.string((0, s.dU)(E.t.R0RpRX, _.default.cS8bw3)),
                            variant: "critical",
                        });
                    },
                    report: () => (0, o.wV)(n, e, h, f),
                });
            return (
                S.attachments.length > 0 || p(),
                (0, i.jsx)(I.k, {
                    messageId: e,
                    channelId: n,
                    isReportFalsePositiveLoading: A,
                    analyticsContext: c.SW.EXPLICIT_MEDIA_SENDER_FALSE_POSITIVE_FLOW,
                    onConfirmPress: v,
                    transitionState: C,
                    onClose: p,
                })
            );
        },
    },
);
