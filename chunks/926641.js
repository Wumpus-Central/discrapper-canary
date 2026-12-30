n.d(t, { A: () => J });
var i = n(477900),
    l = n(582128),
    r = n(855986),
    s = n(761508),
    a = n(915089),
    u = n(495867),
    o = n(572487),
    d = n(798286),
    c = n(83942),
    h = n(259374),
    g = n(834730),
    f = n(43990),
    A = n(92446),
    I = n(628284),
    E = n(95635),
    m = n(993077),
    S = n(194261),
    _ = n(646514),
    p = n(233545),
    C = n(497029),
    N = n(229659),
    T = n(253932),
    v = n(24898),
    M = n(129230),
    y = n(975571),
    O = n(917592),
    D = n(652215),
    U = n(731854),
    R = n(146587),
    L = n(300303),
    x = n(479137);
let w = function (e) {
    let [t, n] = (0, l.useState)("idle");
    (0, l.useEffect)(() => {
        M.default.track(D.HAw.OPEN_POPOUT, { type: "RTC Connection" });
    }, []);
    let r = (0, l.useCallback)(() => {
            let { closePopout: t } = e;
            (null != t && t(), p.ho());
        }, [e]),
        s = (0, l.useCallback)(() => {
            "idle" === t &&
                (n("uploading"),
                (0, C.a)(D.Umv.RTC),
                M.default.track(D.HAw.DEBUG_LOG_UPLOADED, {
                    media_session_id: u.A.getMediaSessionId() ?? null,
                    rtc_connection_id: u.A.getRTCConnectionId() ?? null,
                }),
                setTimeout(() => {
                    (n("success"), setTimeout(() => n("idle"), 2e3));
                }, 2e3));
        }, [t]),
        a = y.A.getArticleURL(D.MVz.VOICE_VIDEO_TROUBLESHOOTING),
        o =
            null != e.outboundLossRate
                ? R.intl.format(R.t["3pFz1P"], { badPing: 250, badLossRate: 10, url: a })
                : R.intl.format(R.t.vggaMt, { badPing: 250, url: a }),
        d = (0, l.useCallback)(() => {
            let { hostname: t, averagePing: n, lastPing: r, outboundLossRate: s } = e,
                a = T.Q_.getSetting();
            return (0, i.jsxs)(l.Fragment, {
                children: [
                    a &&
                        (0, i.jsxs)("div", {
                            children: [
                                (0, i.jsx)("div", {
                                    className: L.o0,
                                    children: (0, i.jsx)(N.A, { dataPoints: e.pings, width: 258, height: 80 }),
                                }),
                                (0, i.jsx)(g.E, {
                                    variant: "body-sm/semibold",
                                    color: "text-default",
                                    className: L.VU,
                                    children: O.A.getShortHostname(t),
                                }),
                            ],
                        }),
                    (0, i.jsx)("div", {
                        className: L.ew,
                        children: (0, i.jsxs)("div", {
                            className: L.zS,
                            children: [
                                (0, i.jsx)(g.E, {
                                    variant: "body-xs/normal",
                                    color: "text-default",
                                    className: L.VU,
                                    children: R.intl.format(R.t["X58/lN"], { averagePing: n.toFixed(0) }),
                                }),
                                null != r
                                    ? (0, i.jsx)(g.E, {
                                          variant: "body-xs/normal",
                                          color: "text-default",
                                          className: L.VU,
                                          children: R.intl.format(R.t["6iv2TF"], { lastPing: r.toFixed(0) }),
                                      })
                                    : null,
                                null != s
                                    ? (0, i.jsx)(g.E, {
                                          variant: "body-xs/normal",
                                          color: "text-default",
                                          className: L.VU,
                                          children: R.intl.format(R.t["VIBJM+"], { outboundLossRate: s.toFixed(1) }),
                                      })
                                    : null,
                            ],
                        }),
                    }),
                    (0, i.jsx)(g.E, { variant: "body-xs/normal", color: "text-muted", children: o }),
                ],
            });
        }, [e, o]),
        { connectionState: c, connectionTypeText: h } = e,
        w = T.Q_.getSetting(),
        b = {
            [D.S7L.AWAITING_ENDPOINT]: R.intl.format(R.t.Eu2vUR, { url: D.qF7.STATUS }),
            [D.S7L.CONNECTING]: R.intl.string(R.t["y+E8aD"]),
            [D.S7L.AUTHENTICATING]: R.intl.string(R.t["5lGIZH"]),
            [D.S7L.DISCONNECTED]: R.intl.string(R.t.fOX25I),
            [D.S7L.RTC_CONNECTING]: R.intl.string(R.t.b5Ubd5),
            [D.S7L.ICE_CHECKING]: R.intl.format(R.t.SyoYUb, { url: y.A.getArticleURL(D.MVz.VOICE_CONNECTION_ERRORS) }),
            [D.S7L.DTLS_CONNECTING]: R.intl.format(R.t.SyoYUb, {
                url: y.A.getArticleURL(D.MVz.VOICE_CONNECTION_ERRORS),
            }),
            [D.S7L.RTC_CONNECTED]: d,
            [D.S7L.NO_ROUTE]: R.intl.format(R.t["2tgQnk"], { url: y.A.getArticleURL(D.MVz.VOICE_CONNECTION_ERRORS) }),
            [D.S7L.RTC_DISCONNECTED]: R.intl.string(R.t.fOX25I),
        }[c];
    return (0, i.jsxs)("div", {
        className: L.kL,
        children: [
            "function" == typeof b
                ? b()
                : (0, i.jsx)(g.E, { tag: "p", variant: "body-sm/normal", color: "text-muted", children: b }),
            !__OVERLAY__ &&
                (0, i.jsxs)(i.Fragment, {
                    children: [
                        (0, i.jsx)("hr", { className: x.me }),
                        (0, i.jsxs)("div", {
                            className: L.Uo,
                            children: [
                                w &&
                                    v.Ay.supports(U.O5.DIAGNOSTICS) &&
                                    (0, i.jsx)(f.$, {
                                        icon: A.BugIcon,
                                        text: R.intl.string(R.t.KBoWg9),
                                        variant: "secondary",
                                        size: "sm",
                                        fullWidth: !0,
                                        onClick: r,
                                    }),
                                (0, i.jsx)(f.$, {
                                    icon: "success" === t ? I.CircleCheckIcon : E.UploadIcon,
                                    text: "success" === t ? R.intl.string(R.t.i4jeWR) : R.intl.string(R.t.EbwFfR),
                                    variant: "secondary",
                                    size: "sm",
                                    fullWidth: !0,
                                    loading: "uploading" === t,
                                    disabled: "idle" !== t,
                                    onClick: s,
                                }),
                            ],
                        }),
                    ],
                }),
            (0, i.jsxs)(m.Z, {
                type: m.Z.Types.SUCCESS,
                className: x.g4,
                children: [
                    (0, i.jsx)(S.LockIcon, { size: "xxs", color: _.A.colors.TEXT_FEEDBACK_POSITIVE.css }),
                    (0, i.jsx)(g.E, { variant: "body-xs/medium", color: "text-feedback-positive", children: h }),
                ],
            }),
        ],
    });
};
var b = n(534514),
    G = n(939249),
    P = n(624479),
    F = n(957565),
    V = n(814278),
    j = n(998759),
    k = n(75811),
    H = n(603266),
    B = n(68375);
function W(e) {
    let { channelId: t } = e,
        n = (0, r.bG)([u.A], () => u.A.getSecureFramesState()?.epochAuthenticator),
        s = (0, j.z)({ fingerprintBase64: n, chunkSize: 5, desiredLength: 30 }),
        [a, o] = l.useState(!1),
        c = l.useMemo(() => s?.join(" "), [s]),
        h = l.useCallback(() => {
            null != c &&
                (0, F.C)(c, () => {
                    (o(!0), (0, d.k0)({ channelId: t }), setTimeout(() => o(!1), 2e3));
                });
        }, [t, c]);
    return (0, i.jsxs)("div", {
        className: B.kL,
        children: [
            (0, i.jsx)(b.D, { variant: "body-sm/semibold", color: "text-strong", children: R.intl.string(R.t.cTQI5t) }),
            (0, i.jsx)(g.E, {
                variant: "body-xs/normal",
                color: "text-muted",
                children: R.intl.format(R.t.wKxADe, { helpArticle: (0, V.aW)() }),
            }),
            (0, i.jsx)("div", {
                className: B.on,
                children: (0, i.jsx)(k.j, { chunks: s, columns: 3, className: B.lu }),
            }),
            null != s &&
                (0, i.jsxs)(G.D, {
                    className: x.n2,
                    onClick: h,
                    children: [
                        (0, i.jsx)("div", {
                            className: a ? x.Dx : x.t6,
                            children: (0, i.jsx)(f.$, {
                                icon: P.CopyIcon,
                                text: R.intl.string(R.t.OpuAlK),
                                variant: "secondary",
                                size: "sm",
                                fullWidth: !0,
                            }),
                        }),
                        (0, i.jsx)("div", {
                            className: a ? x.t6 : x.Dx,
                            children: (0, i.jsx)(f.$, {
                                icon: I.CircleCheckIcon,
                                text: R.intl.string(R.t.t5VZ88),
                                variant: "secondary",
                                size: "sm",
                                fullWidth: !0,
                            }),
                        }),
                    ],
                }),
            (0, i.jsx)("hr", { className: x.me }),
            (0, i.jsx)(g.E, { variant: "body-xs/normal", color: "text-subtle", children: R.intl.string(R.t.B9JNsl) }),
            (0, i.jsxs)(m.Z, {
                type: m.Z.Types.SUCCESS,
                className: x.g4,
                children: [
                    (0, i.jsx)(S.LockIcon, { size: "xxs", color: _.A.colors.TEXT_FEEDBACK_POSITIVE.css }),
                    (0, i.jsx)(g.E, {
                        variant: "body-xs/medium",
                        color: "text-feedback-positive",
                        children: R.intl.string(R.t["3BogKe"]),
                    }),
                ],
            }),
        ],
    });
}
var Y = n(203077);
function $(e) {
    let { lobbyId: t, connectionTypeText: n, closePopout: l } = e,
        s = (0, r.cf)([o.A], () => ({
            connectionState: o.A.getConnectionState(t),
            hostname: o.A.getHostname(t),
            averagePing: o.A.getAveragePing(t),
            lastPing: o.A.getLastPing(t),
            pings: o.A.getPings(),
            outboundLossRate: o.A.getOutboundLossRate(t),
        }));
    return (0, i.jsx)(w, { ...s, closePopout: l, connectionTypeText: n });
}
function z(e) {
    let { closePopout: t, connectionTypeText: n } = e,
        l = (0, r.cf)([u.A], () => ({
            connectionState: u.A.getState(),
            hostname: u.A.getHostname(),
            averagePing: u.A.getAveragePing(),
            lastPing: u.A.getLastPing(),
            outboundLossRate: u.A.getOutboundLossRate(),
            pings: u.A.getPings(),
        }));
    return (0, i.jsx)(w, { ...l, closePopout: t, connectionTypeText: n });
}
function K(e) {
    let { channelId: t, isOverlay: n, lobbyId: l, closePopout: r } = e,
        s = (0, h.k)({ channelId: t }) ? R.intl.string(R.t["3BogKe"]) : R.intl.string(R.t.ETIVvg);
    return n
        ? (0, i.jsx)($, { lobbyId: l, closePopout: r, connectionTypeText: s })
        : (0, i.jsx)(z, { closePopout: r, connectionTypeText: s });
}
function X(e) {
    let [t, n] = l.useState(H.Rj.RTC_DEBUG_PANEL),
        r = (0, a.GV)();
    l.useEffect(() => {
        (0, d.Hg)({ channelId: e.channelId, selectedTab: t });
    }, [e.channelId, t]);
    let u = (0, c.c)();
    return (
        l.useEffect(() => {
            u && n(H.Rj.RTC_DEBUG_PANEL);
        }, [u]),
        (0, i.jsxs)("div", {
            className: Y.kL,
            children: [
                (0, i.jsxs)(s.V, {
                    className: Y.vR,
                    selectedItem: t,
                    type: "top",
                    look: "brand",
                    onItemSelect: n,
                    children: [
                        (0, i.jsx)(s.V.Item, {
                            id: H.Rj.RTC_DEBUG_PANEL,
                            className: Y.YU,
                            children: R.intl.string(R.t.MBY1Pm),
                        }),
                        u
                            ? null
                            : (0, i.jsx)(s.V.Item, {
                                  id: H.Rj.RTC_SECURE_FRAMES,
                                  className: Y.YU,
                                  children: R.intl.string(R.t.zC6o3s),
                              }),
                    ],
                }),
                (0, i.jsxs)("div", {
                    className: Y.SZ,
                    children: [
                        (0, i.jsx)(s.V.Panel, {
                            id: H.Rj.RTC_DEBUG_PANEL,
                            "aria-labelledby": r,
                            className: t !== H.Rj.RTC_DEBUG_PANEL ? Y._t : void 0,
                            children: (0, i.jsx)(K, { ...e }),
                        }),
                        (0, i.jsx)(s.V.Panel, {
                            id: H.Rj.RTC_SECURE_FRAMES,
                            "aria-labelledby": r,
                            className: t !== H.Rj.RTC_SECURE_FRAMES ? Y._t : void 0,
                            children: (0, i.jsx)(W, { channelId: e.channelId }),
                        }),
                    ],
                }),
            ],
        })
    );
}
function J(e) {
    return (0, h.k)({ channelId: e.channelId })
        ? (0, i.jsx)(X, { ...e })
        : (0, i.jsx)("div", { className: Y.L3, children: (0, i.jsx)(K, { ...e }) });
}
