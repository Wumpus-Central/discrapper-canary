var i = n(477900);
n(582128);
var r = n(646865),
    a = n(277344),
    s = n(47294),
    l = n(688810),
    o = n(429913),
    d = n(384059),
    u = n(235986),
    c = n(267102),
    _ = n(447404),
    E = n(271195),
    f = n(128286),
    A = n(625180),
    h = n(262579),
    I = n(241696),
    p = n(746726),
    m = n(165610),
    g = n(652215),
    T = n(977747),
    S = n(967481);
n.d(
    t,
    {},
    {
        v: function (e) {
            let { frame: t, idle: N, onMouseDown: C, onMouseMove: O, onMouseLeave: R } = e,
                y = (0, o.h)(t.applicationId),
                L = (0, p.A)(t),
                b = (0, c.Us)() === g.BRT.POPOUT,
                { parentAnalyticsLocation: D } = (0, l.Ay)();
            function v() {
                (L.isShownInCall &&
                    null != L.channelId &&
                    null != L.participantId &&
                    (0, a.A)(L.channelId, L.participantId),
                    A.A.updateFrameLayoutMode({ frameId: t.id, layoutMode: m.y0.FOCUSED }));
            }
            return (0, i.jsxs)("div", {
                className: S._v,
                onMouseMove: O,
                onMouseDown: C,
                onMouseLeave: R,
                children: [
                    (0, i.jsx)("div", {
                        className: S.K1,
                        children: (0, i.jsx)(E.X, {
                            idle: N,
                            title: y?.name ?? "",
                            onJumpToChannel: async function () {
                                if (t.intent !== m.sV.INLINE) return void v();
                                let { returnToConjureFrameSurface: e } = await Promise.all([
                                    n.e(866568),
                                    n.e(891559),
                                ]).then(n.bind(n, 240666));
                                e(t) || v();
                            },
                            preventIdleComponent: _.A,
                        }),
                    }),
                    (0, i.jsx)("div", {
                        className: S.q6,
                        children: (0, i.jsxs)(u.A, {
                            grow: 1,
                            shrink: 1,
                            justify: u.A.Justify.END,
                            align: u.A.Align.CENTER,
                            children: [
                                b || (0, r.f)()
                                    ? null
                                    : (0, i.jsx)(f.A, {
                                          className: T.BD,
                                          popoutOpen: !1,
                                          onOpenPopout: function () {
                                              ((0, d.XJ)(D, d.OP.POPOUT, !0),
                                                  (0, s.A)({ onConfirm: () => (0, I.A)(t.id) }));
                                          },
                                          onClosePopout: g.FXj,
                                      }),
                                (0, i.jsx)(h.A, { frameId: t.id, className: T.BD }),
                            ],
                        }),
                    }),
                ],
            });
        },
    },
);
