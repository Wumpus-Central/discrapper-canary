n.d(t, { A: () => U });
var i = n(477900),
    l = n(582128),
    r = n(503698),
    s = n.n(r),
    a = n(200192),
    u = n(526701),
    o = n(522937),
    d = n(653766),
    c = n(954040),
    h = n(866665),
    g = n(939249),
    f = n(793574),
    A = n(384059),
    I = n(917592),
    E = n(926641),
    m = n(834730),
    S = n(29160),
    _ = n(146587),
    p = n(177129);
let C = function (e) {
    let { className: t, hasVideo: n, text: l, hasConnectedChannel: r, textVariant: a = "body-md/medium" } = e,
        u = n ? _.intl.string(_.t.IlHdW8) : _.intl.string(_.t.WsOisp);
    return (0, i.jsx)(S.A, {
        className: s()(t, p.H),
        hoverText: r ? (0, i.jsx)(m.E, { variant: a, color: "currentColor", className: p.Q, children: u }) : null,
        children: (0, i.jsx)(m.E, { variant: a, color: "currentColor", className: p.Q, children: l }),
    });
};
var N = n(652215),
    T = n(473718);
let v = { [N.vkP.CONNECTED]: T.nf, [N.vkP.CONNECTING]: T._6, [N.vkP.ERROR]: T.Il },
    M = { [N.bFR.FINE]: T.LP, [N.bFR.AVERAGE]: T.mq, [N.bFR.BAD]: T.yA, [N.bFR.UNKNOWN]: null },
    y = {
        [N.bFR.FINE]: a.ConnectionFineIcon,
        [N.bFR.AVERAGE]: u.ConnectionAverageIcon,
        [N.bFR.BAD]: o.ConnectionBadIcon,
        [N.bFR.UNKNOWN]: d.ConnectionUnknownIcon,
    };
function O(e) {
    let { quality: t, largePing: n, ...l } = e,
        r = y[t];
    return (0, i.jsx)(r, { className: s()(T.hU, { [T.kV]: n }), ...l });
}
function D(e) {
    let { accessory: t, children: n } = e;
    return null == t ? n : (0, i.jsxs)("div", { className: T.Bs, children: [n, t] });
}
function U(e) {
    let {
            quality: t,
            lastPing: n,
            state: r,
            className: a,
            children: u,
            channelId: o,
            childrenAsSubtitle: d,
            connectionStatusTextVariant: m,
            hasVideo: S,
            statusAccessory: _,
        } = e,
        p = l.useRef(null),
        y = r === N.S7L.RTC_CONNECTED,
        U = l.useCallback((e) => (0, i.jsx)(E.A, { ...e, channelId: o }), [o]),
        { connectionStatus: R, connectionStatusText: L } = I.A.getStatus(r, S);
    return (0, i.jsxs)("div", {
        className: T.pe,
        children: [
            (0, i.jsx)("div", {
                className: s()(T.yH, M[t], a),
                ref: p,
                children: (0, i.jsx)(c.Y, {
                    targetElementRef: p,
                    renderPopout: U,
                    position: "top",
                    children: (e) => {
                        let { onClick: l } = e;
                        return (0, i.jsxs)(i.Fragment, {
                            children: [
                                y &&
                                    (0, i.jsx)(h.m, {
                                        text: t !== N.bFR.UNKNOWN && null != n ? `${n.toFixed(0)} ms` : null,
                                        children: (0, i.jsx)(g.D, {
                                            className: s()(T.xr, { [T.YJ]: d }),
                                            onClick: (e) => {
                                                ((0, A.XJ)(f.A.RTC_PANEL, A.OP.CONNECTION_STATUS), l(e));
                                            },
                                            children: (0, i.jsx)(O, { quality: t, largePing: d }),
                                        }),
                                    }),
                                (0, i.jsxs)("div", {
                                    className: T.ei,
                                    children: [
                                        (0, i.jsx)(D, {
                                            accessory: _,
                                            children: (0, i.jsx)(g.D, {
                                                onClick: (e) => {
                                                    ((0, A.XJ)(f.A.RTC_PANEL, A.OP.CONNECTION_STATUS), l(e));
                                                },
                                                children: (0, i.jsx)(C, {
                                                    text: L,
                                                    textVariant: m,
                                                    hasVideo: S,
                                                    className: v[R],
                                                    hasConnectedChannel: null != o,
                                                }),
                                            }),
                                        }),
                                        d ? u : null,
                                    ],
                                }),
                            ],
                        });
                    },
                }),
            }),
            d ? null : u,
        ],
    });
}
