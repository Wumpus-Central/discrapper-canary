var t = l(477900),
    i = l(582128),
    a = l(503698),
    s = l.n(a),
    r = l(516521),
    c = l(778858),
    d = l(478835),
    u = l(171576),
    o = l(323073),
    h = l(506164),
    m = l(146587),
    A = l(814316);
function g(e) {
    let { guild: n, channelId: l } = e,
        { modalType: a, emphasiseDisagree: s, ...r } = (0, o.k$)(n),
        A = i.useCallback(() => {
            null != n && c.A.nsfwReturnToSafety(n.id);
        }, [n]),
        g = i.useCallback(() => {
            null != n && c.A.nsfwAgree(n.id);
        }, [n]),
        x = i.useCallback(() => {
            d.A.showAgeVerificationGetStartedModal({ entryPoint: u.q1.NSFW_GUILD });
        }, []),
        p = {
            ...r,
            guildId: n?.id,
            channelId: l,
            disagreement: m.intl.string(m.t["/g10LC"]),
            "data-testid": `age-gate-${a}`,
        };
    switch (a) {
        case u.A5.NSFW_CHANNEL_AGE_VERIFY:
        case u.A5.GUILD_LARGE_SERVER:
            return (0, t.jsx)(h.A, {
                onAgree: x,
                onDisagree: A,
                modalType: a,
                agreementButtonVariant: !0 === s ? "secondary" : "primary",
                disagreementButtonVariant: !0 === s ? "primary" : "secondary",
                ...p,
            });
        default:
            return (0, t.jsx)(h.A, { onAgree: g, onDisagree: A, modalType: a, ...p });
    }
}
function x(e) {
    let { className: n, children: l } = e,
        a = i.useRef(null);
    return (
        i.useEffect(() => {
            let { current: e } = a;
            e?.scrollToBottom();
        }, []),
        (0, t.jsx)(r.Ch, {
            ref: a,
            className: A.X,
            children: (0, t.jsx)("div", { className: s()(n, A.i), children: l }),
        })
    );
}
l.d(
    n,
    {},
    {
        A: function (e) {
            let { guild: n, channelId: l, className: i } = e;
            return (0, t.jsx)(x, { className: i, children: (0, t.jsx)(g, { guild: n, channelId: l }) });
        },
        k: x,
    },
);
