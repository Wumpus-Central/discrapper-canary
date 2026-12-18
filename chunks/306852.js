var i = n(477900),
    l = n(582128),
    a = n(503698),
    s = n.n(a),
    r = n(855986),
    o = n(506774),
    c = n(31728),
    d = n(164617),
    u = n(457864),
    p = n(334463),
    h = n(175203),
    A = n(652215),
    m = n(806931),
    g = n(366700),
    x = n(969426);
let C = "CameraPreviewPosition";
n.d(
    t,
    {},
    {
        A: function (e) {
            let {
                    width: t,
                    onContextMenuParticipant: n,
                    height: a,
                    channel: f,
                    participants: I,
                    onSelectParticipant: N,
                } = e,
                [E, y] = (function () {
                    let [e, t] = l.useState(() => o.w.get(C, A.CUs.BOTTOM_RIGHT));
                    return [
                        e,
                        l.useCallback((e) => {
                            (o.w.set(C, e), t(e));
                        }, []),
                    ];
                })(),
                j = l.useRef(null),
                T = null == f.getGuildId() ? 70 : 50,
                _ = (0, r.bG)([p.A], () => p.A.pipWidth(m.R8.CAMERA_PREVIEW)),
                v = I.length,
                S = _ * v + 8 * (v - 1),
                P = l.useMemo(
                    () => ({
                        minWidth: m.mn[m.R8.CAMERA_PREVIEW] * v + 8 * (v - 1),
                        maxWidth: m.cF[m.R8.CAMERA_PREVIEW] * v + 8 * (v - 1),
                    }),
                    [v],
                );
            l.useLayoutEffect(() => {
                j.current?.ensureIsInPosition();
            }, [I.length]);
            let O = l.useCallback(
                    (e) => {
                        let t = 0 === v ? e : (e - 8 * (v - 1)) / v;
                        c.EB(t, m.R8.CAMERA_PREVIEW);
                    },
                    [v],
                ),
                R = l.useCallback(
                    (e, t) => {
                        y(t);
                    },
                    [y],
                );
            return (0, i.jsx)("div", {
                className: g.kL,
                children: (0, i.jsx)(u.S8, {
                    position: E,
                    id: 0,
                    width: S,
                    ref: j,
                    onMove: R,
                    onResize: O,
                    maxX: t,
                    maxY: a,
                    edgeOffsetTop: T,
                    edgeOffsetBottom: 70,
                    edgeOffsetLeft: 16,
                    edgeOffsetRight: 16,
                    resizeConfig: P,
                    children: (0, i.jsx)("div", {
                        className: g.iA,
                        children: I.map((e) =>
                            (0, i.jsx)(
                                h.Ay,
                                {
                                    participant: e,
                                    channel: f,
                                    onContextMenu: n,
                                    className: s()(g.Vs, x.a8),
                                    fit: h.Yl.COVER,
                                    inCall: !0,
                                    popoutType: d.N.NO_POPOUT,
                                    width: 160,
                                    onClick: N,
                                },
                                e.id,
                            ),
                        ),
                    }),
                }),
            });
        },
    },
);
