var i = n(477900),
    a = n(582128),
    l = n(503698),
    s = n.n(l),
    r = n(508602),
    o = n(404938),
    c = n(136969),
    d = n(607470),
    u = n(273185),
    I = n(110168),
    h = n(390248),
    E = n(961440),
    f = n(146587),
    m = n(383999);
function C(t) {
    let { attachment: e } = t,
        { url: n, description: a } = e;
    return null == n ? null : (0, i.jsx)(p, { url: n, description: a });
}
function _(t) {
    let { embed: e } = t;
    if (!E.Tj.has(e.type)) return null;
    let n = void 0 !== e.video && e.type !== r.A.GIFV ? e.video.url : (e.thumbnail?.url ?? e.image?.url);
    return null == n ? null : (0, i.jsx)(p, { url: n });
}
function p(t) {
    let { url: e, description: n } = t,
        a = (0, u.r1)(e);
    return (0, i.jsx)("div", {
        className: m.il,
        children: a
            ? (0, i.jsx)(d.A, { className: s()(m.Ki, m.$_), controls: !0, src: e })
            : (0, i.jsx)("img", { className: s()(m.Sl, m.$_), src: e, alt: n }),
    });
}
n.d(
    e,
    {},
    {
        k: function (t) {
            let {
                    channelId: e,
                    messageId: n,
                    isReportFalsePositiveLoading: l,
                    analyticsContext: s,
                    attachmentPreview: r,
                    embedPreview: c,
                    componentMediaPreview: d,
                    isConfirmDisabled: u = !1,
                    children: I,
                    onConfirmPress: E,
                    transitionState: m,
                    onClose: g,
                } = t,
                S = a.useCallback(() => {
                    ((0, h.hv)({
                        action: h.rY.EXPLICIT_MEDIA_FALSE_POSITIVE_CLICK_CANCEL,
                        channelId: e,
                        messageId: n,
                        context: s,
                    }),
                        g());
                }, [e, n, s, g]),
                v = a.useCallback(() => {
                    (E?.(),
                        (0, h.hv)({
                            action: h.rY.EXPLICIT_MEDIA_FALSE_POSITIVE_CLICK_CONFIRM,
                            channelId: e,
                            messageId: n,
                            context: s,
                        }));
                }, [e, n, s, E]);
            return (
                a.useEffect(() => {
                    (0, h.hv)({
                        action: h.rY.EXPLICIT_MEDIA_FALSE_POSITIVE_VIEWED,
                        channelId: e,
                        messageId: n,
                        context: s,
                    });
                }, [e, n, s]),
                (0, i.jsxs)(o.a, {
                    transitionState: m,
                    onClose: g,
                    title: f.intl.string(f.t.TPpVkI),
                    subtitle: f.intl.string(f.t["z4du/I"]),
                    actions: [
                        { text: f.intl.string(f.t["ETE/oC"]), onClick: S, variant: "secondary", disabled: l },
                        { text: f.intl.string(f.t["cY+Oob"]), onClick: v, loading: l, disabled: l || u },
                    ],
                    children: [
                        null != r && (0, i.jsx)(C, { attachment: r }),
                        null != c && (0, i.jsx)(_, { embed: c }),
                        null != d && (0, i.jsx)(p, { url: d.url }),
                        I,
                    ],
                })
            );
        },
        o: function (t) {
            (c.A.pop(), (0, I.r)({ id: "explicit-media-false-positive-modal", text: f.intl.string(f.t.gFsTKu) }), t());
        },
    },
);
