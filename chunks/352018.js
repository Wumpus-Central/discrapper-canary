var i = n(477900),
    r = n(582128),
    a = n(855986),
    s = n(625903),
    l = n(265872),
    o = n(688810),
    d = n(384059),
    u = n(258509),
    c = n(573435),
    _ = n(848362),
    E = n(471993),
    f = n(734057),
    A = n(287809),
    h = n(964989),
    I = n(927578),
    p = n(447404),
    m = n(693409),
    g = n(806931),
    T = n(682901),
    S = n(146587),
    N = n(138302);
function C(e) {
    let { className: t } = e;
    return (0, i.jsx)(s.SettingsIcon, { size: "md", color: "currentColor", className: t });
}
function O(e) {
    let { className: t } = e;
    return (0, i.jsxs)(r.Fragment, {
        children: [
            (0, i.jsx)(c.Ay, { className: t, mask: c.Ay.Masks.HEADER_BAR_BADGE_BOTTOM, children: (0, i.jsx)(C, {}) }),
            (0, i.jsx)(h.A, { className: N.s }),
        ],
    });
}
n.d(
    t,
    {},
    {
        A: function (e) {
            let { hideBadges: t = !1, stream: n, location: s, ...c } = e,
                h = r.useRef(null),
                { analyticsLocations: N, parentAnalyticsLocation: R } = (0, o.Ay)(),
                y = (0, a.bG)([A.default], () => I.Ay.isPremium(A.default.getCurrentUser(), T.PremiumTypes.TIER_1)),
                L = (0, a.bG)([f.A], () => f.A.getChannel(n?.channelId)),
                b = r.useMemo(() => (null != n ? [n] : []), [n]),
                D = r.useCallback(() => {
                    null != L && (0, E.A)(L.getGuildId(), L.id, N);
                }, [L, N]);
            if (null == n || null == L) return null;
            let v = C;
            return (
                t || y || (v = O),
                (0, i.jsx)(l.Y, {
                    targetElementRef: h,
                    position: "top",
                    renderPopout: (e) => {
                        let { closePopout: t } = e;
                        return (0, i.jsx)(p.A, {
                            children: (0, i.jsx)(_.A, {
                                channel: L,
                                currentUser: A.default.getCurrentUser(),
                                activeStreams: b,
                                onClose: t,
                                showReportOption: !0,
                                handleGoLive: D,
                                onInteraction: (0, u.s)("ManageStreamsButton", R ?? s, {
                                    entrypoint: g.GK.OTHER_BUTTON,
                                }),
                            }),
                        });
                    },
                    animation: l.Y.Animation.FADE,
                    children: (e) =>
                        (0, i.jsx)(m.A, {
                            ...e,
                            buttonRef: h,
                            label: S.intl.string(S.t.tmiYpF),
                            iconComponent: v,
                            onClick: (t) => {
                                ((null != R || null != s) && (0, d.XJ)(R ?? s, d.OP.STREAM_SETTINGS), e?.onClick(t));
                            },
                            ...c,
                        }),
                })
            );
        },
    },
);
