var t = l(477900),
    i = l(582128),
    a = l(503698),
    r = l.n(a),
    s = l(516521),
    c = l(778858),
    o = l(478835),
    u = l(171576),
    d = l(323073),
    h = l(506164),
    g = l(146587),
    A = l(814316);
function m(e) {
    let { guild: n, channelId: l } = e,
        { modalType: a, emphasiseDisagree: r, ...s } = (0, d.k$)(n),
        A = i.useCallback(() => {
            null != n && c.A.nsfwReturnToSafety(n.id);
        }, [n]),
        m = i.useCallback(() => {
            null != n && c.A.nsfwAgree(n.id);
        }, [n]),
        p = i.useCallback(() => {
            o.A.showAgeVerificationGetStartedModal({ entryPoint: u.q1.NSFW_GUILD });
        }, []),
        x = {
            ...s,
            guildId: n?.id,
            channelId: l,
            disagreement: g.intl.string(g.t["/g10LC"]),
            "data-testid": `age-gate-${a}`,
        };
    switch (a) {
        case u.A5.NSFW_CHANNEL_AGE_VERIFY:
        case u.A5.GUILD_LARGE_SERVER:
            return (0, t.jsx)(h.A, {
                onAgree: p,
                onDisagree: A,
                modalType: a,
                agreementButtonVariant: !0 === r ? "secondary" : "primary",
                disagreementButtonVariant: !0 === r ? "primary" : "secondary",
                ...x,
            });
        default:
            return (0, t.jsx)(h.A, { onAgree: m, onDisagree: A, modalType: a, ...x });
    }
}
function p(e) {
    let { className: n, children: l } = e,
        a = i.useRef(null);
    return (
        i.useEffect(() => {
            let { current: e } = a;
            e?.scrollToBottom();
        }, []),
        (0, t.jsx)(s.Ch, {
            ref: a,
            className: A.X,
            children: (0, t.jsx)("div", { className: r()(n, A.i), children: l }),
        })
    );
}
l.d(
    n,
    {},
    {
        A: function (e) {
            let { guild: n, channelId: l, className: i } = e;
            return (0, t.jsx)(p, { className: i, children: (0, t.jsx)(m, { guild: n, channelId: l }) });
        },
        k: p,
    },
);
