var t = l(477900),
    i = l(582128),
    a = l(503698),
    s = l.n(a),
    r = l(516521),
    c = l(778858),
    o = l(478835),
    u = l(171576),
    d = l(323073),
    h = l(506164),
    g = l(146587),
    m = l(814316);
function A(e) {
    let { guild: n, channelId: l } = e,
        { modalType: a, emphasiseDisagree: s, ...r } = (0, d.k$)(n),
        m = i.useCallback(() => {
            null != n && c.A.nsfwReturnToSafety(n.id);
        }, [n]),
        A = i.useCallback(() => {
            null != n && c.A.nsfwAgree(n.id);
        }, [n]),
        p = i.useCallback(() => {
            o.A.showAgeVerificationGetStartedModal({ entryPoint: u.q1.NSFW_GUILD });
        }, []),
        j = {
            ...r,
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
                onDisagree: m,
                modalType: a,
                agreementButtonVariant: !0 === s ? "secondary" : "primary",
                disagreementButtonVariant: !0 === s ? "primary" : "secondary",
                ...j,
            });
        default:
            return (0, t.jsx)(h.A, { onAgree: A, onDisagree: m, modalType: a, ...j });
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
        (0, t.jsx)(r.Ch, {
            ref: a,
            className: m.X,
            children: (0, t.jsx)("div", { className: s()(n, m.i), children: l }),
        })
    );
}
l.d(
    n,
    {},
    {
        A: function (e) {
            let { guild: n, channelId: l, className: i } = e;
            return (0, t.jsx)(p, { className: i, children: (0, t.jsx)(A, { guild: n, channelId: l }) });
        },
        k: p,
    },
);
