n.d(t, { A: () => O });
var i = n(477900),
    r = n(582128),
    l = n(503698),
    s = n.n(l),
    a = n(200192),
    o = n(526701),
    u = n(522937),
    d = n(653766),
    c = n(265872),
    h = n(866665),
    f = n(939249),
    g = n(793574),
    A = n(384059),
    p = n(917592),
    I = n(926641),
    m = n(834730),
    E = n(29160),
    S = n(792996),
    C = n(177129);
let _ = function (e) {
    let { className: t, hasVideo: n, text: r, hasConnectedChannel: l, textVariant: a = "body-md/medium" } = e,
        o = n ? S.intl.string(S.t.IlHdW8) : S.intl.string(S.t.WsOisp);
    return (0, i.jsx)(E.A, {
        className: s()(t, C.H),
        hoverText: l ? (0, i.jsx)(m.E, { variant: a, color: "currentColor", className: C.Q, children: o }) : null,
        children: (0, i.jsx)(m.E, { variant: a, color: "currentColor", className: C.Q, children: r }),
    });
};
var N = n(652215),
    T = n(473718);
let y = { [N.vkP.CONNECTED]: T.nf, [N.vkP.CONNECTING]: T._6, [N.vkP.ERROR]: T.Il },
    v = { [N.bFR.FINE]: T.LP, [N.bFR.AVERAGE]: T.mq, [N.bFR.BAD]: T.yA, [N.bFR.UNKNOWN]: null },
    M = {
        [N.bFR.FINE]: a.ConnectionFineIcon,
        [N.bFR.AVERAGE]: o.ConnectionAverageIcon,
        [N.bFR.BAD]: u.ConnectionBadIcon,
        [N.bFR.UNKNOWN]: d.ConnectionUnknownIcon,
    };
function D(e) {
    let { quality: t, largePing: n, ...r } = e,
        l = M[t];
    return (0, i.jsx)(l, { className: s()(T.hU, { [T.kV]: n }), ...r });
}
function R(e) {
    let { accessory: t, children: n } = e;
    return null == t ? n : (0, i.jsxs)("div", { className: T.Bs, children: [n, t] });
}
function O(e) {
    let {
            quality: t,
            lastPing: n,
            state: l,
            className: a,
            children: o,
            channelId: u,
            childrenAsSubtitle: d,
            connectionStatusTextVariant: m,
            hasVideo: E,
            statusAccessory: S,
        } = e,
        C = r.useRef(null),
        M = l === N.S7L.RTC_CONNECTED,
        O = r.useCallback((e) => (0, i.jsx)(I.A, { ...e, channelId: u }), [u]),
        { connectionStatus: x, connectionStatusText: L } = p.A.getStatus(l, E);
    return (0, i.jsxs)("div", {
        className: T.pe,
        children: [
            (0, i.jsx)("div", {
                className: s()(T.yH, v[t], a),
                ref: C,
                children: (0, i.jsx)(c.Y, {
                    targetElementRef: C,
                    renderPopout: O,
                    position: "top",
                    children: (e) => {
                        let { onClick: r } = e;
                        return (0, i.jsxs)(i.Fragment, {
                            children: [
                                M &&
                                    (0, i.jsx)(h.m, {
                                        text: t !== N.bFR.UNKNOWN && null != n ? `${n.toFixed(0)} ms` : null,
                                        children: (0, i.jsx)(f.D, {
                                            className: s()(T.xr, { [T.YJ]: d }),
                                            onClick: (e) => {
                                                ((0, A.XJ)(g.A.RTC_PANEL, A.OP.CONNECTION_STATUS), r(e));
                                            },
                                            children: (0, i.jsx)(D, { quality: t, largePing: d }),
                                        }),
                                    }),
                                (0, i.jsxs)("div", {
                                    className: T.ei,
                                    children: [
                                        (0, i.jsx)(R, {
                                            accessory: S,
                                            children: (0, i.jsx)(f.D, {
                                                onClick: (e) => {
                                                    ((0, A.XJ)(g.A.RTC_PANEL, A.OP.CONNECTION_STATUS), r(e));
                                                },
                                                children: (0, i.jsx)(_, {
                                                    text: L,
                                                    textVariant: m,
                                                    hasVideo: E,
                                                    className: y[x],
                                                    hasConnectedChannel: null != u,
                                                }),
                                            }),
                                        }),
                                        d ? o : null,
                                    ],
                                }),
                            ],
                        });
                    },
                }),
            }),
            d ? null : o,
        ],
    });
}
