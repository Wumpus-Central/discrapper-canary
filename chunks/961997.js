var i = e(477900),
    l = e(582128),
    a = e(503698),
    s = e.n(a),
    r = e(508602),
    o = e(404938),
    c = e(136969),
    u = e(607470),
    d = e(273185),
    I = e(110168),
    E = e(390248),
    _ = e(961440),
    C = e(146587),
    p = e(383999);
function S(t) {
    let { attachment: n } = t,
        { url: e, description: l } = n;
    return null == e ? null : (0, i.jsx)(f, { url: e, description: l });
}
function h(t) {
    let { embed: n } = t;
    if (!_.Tj.has(n.type)) return null;
    let e = void 0 !== n.video && n.type !== r.A.GIFV ? n.video.url : (n.thumbnail?.url ?? n.image?.url);
    return null == e ? null : (0, i.jsx)(f, { url: e });
}
function f(t) {
    let { url: n, description: e } = t,
        l = (0, d.r1)(n);
    return (0, i.jsx)("div", {
        className: p.il,
        children: l
            ? (0, i.jsx)(u.A, { className: s()(p.Ki, p.$_), controls: !0, src: n })
            : (0, i.jsx)("img", { className: s()(p.Sl, p.$_), src: n, alt: e }),
    });
}
e.d(
    n,
    {},
    {
        k: function (t) {
            let {
                    channelId: n,
                    messageId: e,
                    isReportFalsePositiveLoading: a,
                    analyticsContext: s,
                    attachmentPreview: r,
                    embedPreview: c,
                    componentMediaPreview: u,
                    onConfirmPress: d,
                    transitionState: I,
                    onClose: _,
                } = t,
                p = l.useCallback(() => {
                    ((0, E.hv)({
                        action: E.rY.EXPLICIT_MEDIA_FALSE_POSITIVE_CLICK_CANCEL,
                        channelId: n,
                        messageId: e,
                        context: s,
                    }),
                        _());
                }, [n, e, s, _]),
                v = l.useCallback(() => {
                    (d?.(),
                        (0, E.hv)({
                            action: E.rY.EXPLICIT_MEDIA_FALSE_POSITIVE_CLICK_CONFIRM,
                            channelId: n,
                            messageId: e,
                            context: s,
                        }));
                }, [n, e, s, d]);
            return (
                l.useEffect(() => {
                    (0, E.hv)({
                        action: E.rY.EXPLICIT_MEDIA_FALSE_POSITIVE_VIEWED,
                        channelId: n,
                        messageId: e,
                        context: s,
                    });
                }, [n, e, s]),
                (0, i.jsxs)(o.a, {
                    transitionState: I,
                    onClose: _,
                    title: C.intl.string(C.t.TPpVkI),
                    subtitle: C.intl.string(C.t["z4du/I"]),
                    actions: [
                        { text: C.intl.string(C.t["ETE/oC"]), onClick: p, variant: "secondary", disabled: a },
                        { text: C.intl.string(C.t["cY+Oob"]), onClick: v, loading: a, disabled: a },
                    ],
                    children: [
                        null != r && (0, i.jsx)(S, { attachment: r }),
                        null != c && (0, i.jsx)(h, { embed: c }),
                        null != u && (0, i.jsx)(f, { url: u.url }),
                    ],
                })
            );
        },
        o: function (t) {
            (c.A.pop(), (0, I.r)({ id: "explicit-media-false-positive-modal", text: C.intl.string(C.t.gFsTKu) }), t());
        },
    },
);
