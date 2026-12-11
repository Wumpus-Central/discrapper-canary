n.d(t, { default: () => v });
var i = n(477900);
n(582128);
var r = n(858899),
    a = n(143133),
    s = n(135598),
    l = n(390248),
    d = n(279547),
    o = n(164636),
    c = n(596344),
    u = n(930125),
    h = n(282108),
    p = n(33358),
    g = n(961997),
    m = n(146587),
    f = n(290782);
function v(e) {
    let { channelId: t, messageId: n, mediaItemUrl: v, embedId: P, transitionState: b, onClose: A } = e,
        C = (function (e, t, n) {
            let i = (0, o.bG)([c.A], () => c.A.getMessage(e, t)),
                r = (0, p.P)(i);
            if (null == i) return [];
            let a =
                void 0 !== n
                    ? (e) => e.url === n || e.id === n
                    : (e) => (0, h.qo)({ type: u.D.Attachment, media: e }, r);
            return i?.attachments?.filter(a) ?? [];
        })(t, n, v),
        E = (function (e, t, n) {
            let i = (0, o.bG)([c.A], () => c.A.getMessage(e, t)),
                r = (0, p.P)(i);
            if (null == i) return [];
            let a = void 0 !== n ? (e) => e.id === n : (e) => (0, h.qo)({ type: u.D.Embed, media: e }, r);
            return i?.embeds?.filter(a) ?? [];
        })(t, n, P),
        { reportFalsePositive: I, isReportFalsePositiveLoading: S } = (0, d.d)({
            onSuccess: () => (0, g.o)(A),
            onError: () => {
                (0, r.P0)({ text: m.intl.string((0, a.dU)(m.t.R0RpRX, f.default.cS8bw3)), variant: "critical" });
            },
            report: () =>
                (0, s.XR)(
                    t,
                    n,
                    C.map((e) => e.id),
                    E.map((e) => e.id),
                ),
        });
    return (
        C.length > 0 || E.length > 0 || A(),
        (0, i.jsx)(g.k, {
            messageId: n,
            channelId: t,
            isReportFalsePositiveLoading: S,
            analyticsContext: l.SW.EXPLICIT_MEDIA_OBSCURED_FALSE_POSITIVE_FLOW,
            onConfirmPress: I,
            attachmentPreview: 1 === C.length && 0 === E.length ? C[0] : void 0,
            embedPreview: 1 === E.length && 0 === C.length ? E[0] : void 0,
            transitionState: b,
            onClose: A,
        })
    );
}
