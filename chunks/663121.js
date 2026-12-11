var i = n(477900),
    r = n(582128),
    a = n(435558),
    s = n(866665),
    l = n(408278),
    o = n(789645),
    d = n(127334),
    c = n(456501),
    u = n(707597),
    _ = n(20619),
    E = n(693755),
    A = n(457864),
    f = n(652215),
    h = n(146587),
    I = n(132977);
n.d(
    t,
    {},
    {
        A: function (e) {
            let {
                    id: t,
                    channelId: n,
                    messageId: p,
                    floating: m,
                    frozen: g,
                    position: T,
                    width: S,
                    aspectRatio: N,
                    fixedHeight: C,
                    sizeBounds: O,
                    mountRef: R,
                } = e,
                y = {
                    position: T,
                    width: S,
                    aspectRatio: N,
                    fixedHeight: C,
                    sizeBounds: O,
                    maxX: window.innerWidth,
                    maxY: window.innerHeight,
                },
                [L, b] = r.useState(y);
            g || (0, a.isEqual)(L, y) || b(y);
            let D = r.useRef(null),
                [v, P] = r.useState(null);
            return (0, i.jsx)(A.S8, {
                ref: D,
                id: t,
                dragHandleSelector: "[data-media-pip-drag]",
                controlsInset: E.Di,
                position: L.position,
                hidden: !m,
                maxX: L.maxX,
                maxY: L.maxY,
                edgeOffsetTop: 80,
                edgeOffsetBottom: 132,
                edgeOffsetLeft: 80,
                edgeOffsetRight: 80,
                width: L.width,
                aspectRatio: L.aspectRatio,
                fixedHeight: L.fixedHeight,
                roundCorners: !0,
                resizeConfig: { minWidth: L.sizeBounds.minWidth, maxWidth: L.sizeBounds.maxWidth, allowOvershoot: !1 },
                onResizeEnd: (e) => (0, _.CS)((0, E.LI)(e, O)),
                onDragStart: () => P(T),
                onDragSettle: () => P(null),
                onMove: (e, t) => (0, _._h)(t),
                children: (0, i.jsxs)("div", {
                    className: I.MT,
                    "data-media-pip-window": !0,
                    "data-panel-left": (v ?? T) === f.CUs.TOP_RIGHT || (v ?? T) === f.CUs.BOTTOM_RIGHT,
                    children: [
                        (0, i.jsx)("div", { ref: R, className: I.uC }),
                        (0, i.jsxs)("div", {
                            className: I.ne,
                            children: [
                                (0, i.jsx)("div", {
                                    className: I.VN,
                                    children: (0, i.jsx)(s.m, {
                                        text: h.intl.string(h.t.cpT0Cq),
                                        children: (0, i.jsx)(l.K, {
                                            icon: o.XSmallIcon,
                                            size: "sm",
                                            variant: "overlay-secondary",
                                            "aria-label": h.intl.string(h.t.cpT0Cq),
                                            onClick: () => (0, d.Ly)(t),
                                        }),
                                    }),
                                }),
                                (0, i.jsx)(c.A, {
                                    onPointerDown: (e) => D.current?.startHandleDrag(e.nativeEvent),
                                    onKeyDown: (e) => {
                                        if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key))
                                            return;
                                        (e.preventDefault(), e.stopPropagation());
                                        let t =
                                                "ArrowRight" === e.key ||
                                                ("ArrowLeft" !== e.key &&
                                                    [f.CUs.TOP_RIGHT, f.CUs.BOTTOM_RIGHT].includes(T)),
                                            n =
                                                "ArrowDown" === e.key ||
                                                ("ArrowUp" !== e.key &&
                                                    [f.CUs.BOTTOM_LEFT, f.CUs.BOTTOM_RIGHT].includes(T));
                                        (0, _._h)(
                                            n
                                                ? t
                                                    ? f.CUs.BOTTOM_RIGHT
                                                    : f.CUs.BOTTOM_LEFT
                                                : t
                                                  ? f.CUs.TOP_RIGHT
                                                  : f.CUs.TOP_LEFT,
                                        );
                                    },
                                }),
                                (0, i.jsx)(u.A, { channelId: n, messageId: p }),
                            ],
                        }),
                    ],
                }),
            });
        },
    },
);
