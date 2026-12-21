n.d(e, { default: () => C });
var i = n(477900),
    a = n(582128),
    l = n(164636),
    s = n(858899),
    r = n(167417),
    o = n(143133),
    c = n(104217),
    d = n(135598),
    u = n(390248),
    I = n(705833),
    h = n(279547),
    E = n(961997),
    f = n(146587),
    m = n(664490);
function C(t) {
    let { channelId: e, messageId: n, requiresSelection: C, transitionState: _, onClose: p } = t,
        g = (0, l.bG)([I.A], () => I.A.getFpMessageInfo(n)),
        {
            selectedIds: S,
            setSelectedIds: v,
            reported: b,
            needsSelection: A,
            hasSelection: x,
        } = (function (t, e) {
            let [n, i] = a.useState(() => (1 === t.length ? [t[0].id] : [])),
                l = a.useMemo(() => {
                    var i;
                    let a;
                    return (
                        (i = e ? n : t.map((t) => t.id)),
                        {
                            attachmentIds: (a = t.filter((t) => i.includes(t.id))).map((t) => t.id),
                            filenames: a.map((t) => t.filename),
                        }
                    );
                }, [t, e, n]);
            return {
                selectedIds: n,
                setSelectedIds: i,
                reported: l,
                needsSelection: e,
                hasSelection: l.attachmentIds.length > 0,
            };
        })(g.attachments, C),
        { reportFalsePositive: P, isReportFalsePositiveLoading: T } = (0, h.d)({
            onSuccess: () => {
                ((0, E.o)(p), c.A.disableFalsePositiveButton(e, n));
            },
            onError: () => {
                (0, s.P0)({ text: f.intl.string((0, o.dU)(f.t.R0RpRX, m.default.cS8bw3)), variant: "critical" });
            },
            report: () => (0, d.wV)(e, n, b.attachmentIds, b.filenames),
        });
    return (
        g.attachments.length > 0 || p(),
        (0, i.jsx)(E.k, {
            messageId: n,
            channelId: e,
            isReportFalsePositiveLoading: T,
            analyticsContext: u.SW.EXPLICIT_MEDIA_SENDER_FALSE_POSITIVE_FLOW,
            isConfirmDisabled: !x,
            onConfirmPress: P,
            transitionState: _,
            onClose: p,
            children:
                A &&
                (0, i.jsx)(r.$, {
                    label: f.intl.string(f.t.hP4wbN),
                    options: g.attachments.map((t) => ({ value: t.id, label: t.filename })),
                    selectedValues: S,
                    onChange: v,
                    disabled: T,
                }),
        })
    );
}
