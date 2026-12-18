var i = n(477900),
    r = n(582128),
    a = n(503698),
    s = n.n(a),
    l = n(435558),
    o = n(621466),
    d = n(821609),
    u = n(972213),
    c = n(456501),
    _ = n(707597),
    E = n(20619),
    f = n(693755),
    A = n(457864),
    h = n(131872),
    I = n(231164),
    p = n(652215),
    m = n(146587),
    g = n(132977);
n.d(
    t,
    {},
    {
        A: function (e) {
            let {
                    id: t,
                    channelId: n,
                    messageId: a,
                    floating: T,
                    frozen: S,
                    position: N,
                    width: C,
                    aspectRatio: O,
                    fixedHeight: R,
                    sizeBounds: y,
                    mountRef: L,
                    toolbarElementRef: b,
                    toolbar: D,
                    anchorRef: v,
                } = e,
                P = {
                    position: N,
                    width: C,
                    aspectRatio: O,
                    fixedHeight: R,
                    sizeBounds: y,
                    maxX: window.innerWidth,
                    maxY: window.innerHeight,
                },
                [M, U] = r.useState(P);
            S || (0, l.isEqual)(M, P) || U(P);
            let w = r.useRef(null);
            return (0, i.jsx)(A.S8, {
                ref: w,
                id: t,
                dragHandleSelector: "[data-media-pip-drag]",
                isMediaPip: !0,
                dragInsetTop: 40,
                position: M.position,
                hidden: !T,
                maxX: M.maxX,
                maxY: M.maxY,
                edgeOffsetTop: 80,
                edgeOffsetBottom: 132,
                edgeOffsetLeft: 80,
                edgeOffsetRight: 80,
                width: M.width,
                aspectRatio: M.aspectRatio,
                fixedHeight: M.fixedHeight,
                roundCorners: !0,
                resizeConfig: { minWidth: M.sizeBounds.minWidth, maxWidth: M.sizeBounds.maxWidth, allowOvershoot: !1 },
                onResizeEnd: (e) => (0, E.CS)((0, f.LI)(e, y)),
                onDragStart: D.handleDragStart,
                onDragRelease: D.handleDragRelease,
                onDragSettle: D.handleDragSettle,
                onMove: (e, t) => (0, E._h)(t),
                children: (0, i.jsxs)("div", {
                    className: g.MT,
                    "data-media-pip-window": !0,
                    onMouseEnter: () => D.handleHoverChange(t, !0),
                    onMouseLeave: (e) => {
                        ((0, o.vq)(e.relatedTarget, Element) && e.currentTarget.contains(e.relatedTarget)) ||
                            D.handleHoverChange(t, !1);
                    },
                    children: [
                        (0, i.jsx)(d.N, {
                            theme: p.NJ8.DARK,
                            children: (e) =>
                                (0, i.jsx)(h.A, {
                                    fitControls: !0,
                                    toolbarElementRef: b,
                                    className: s()(g.ne, e),
                                    shown: D.isToolbarShown(t),
                                    snapping: D.isSnapping(t),
                                    actions: (0, i.jsxs)(i.Fragment, {
                                        children: [
                                            (0, i.jsx)(_.A, { channelId: n, messageId: a }),
                                            (0, i.jsx)(I.A, {
                                                label: m.intl.string(m.t.cpT0Cq),
                                                icon: u.XLargeIcon,
                                                onClick: () => (0, E.ci)(t),
                                            }),
                                        ],
                                    }),
                                    children: (0, i.jsx)(c.A, {
                                        onPointerDown: (e) => {
                                            (D.handlePress(t, e.currentTarget, e.nativeEvent, !0),
                                                w.current?.startHandleDrag(e.nativeEvent));
                                        },
                                        onKeyDown: (e) => {
                                            if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key))
                                                return;
                                            (e.preventDefault(), e.stopPropagation());
                                            let t =
                                                    "ArrowRight" === e.key ||
                                                    ("ArrowLeft" !== e.key &&
                                                        [p.CUs.TOP_RIGHT, p.CUs.BOTTOM_RIGHT].includes(N)),
                                                n =
                                                    "ArrowDown" === e.key ||
                                                    ("ArrowUp" !== e.key &&
                                                        [p.CUs.BOTTOM_LEFT, p.CUs.BOTTOM_RIGHT].includes(N));
                                            (0, E._h)(
                                                n
                                                    ? t
                                                        ? p.CUs.BOTTOM_RIGHT
                                                        : p.CUs.BOTTOM_LEFT
                                                    : t
                                                      ? p.CUs.TOP_RIGHT
                                                      : p.CUs.TOP_LEFT,
                                            );
                                        },
                                    }),
                                }),
                        }),
                        (0, i.jsx)("div", { ref: L, className: g.uC }),
                        (0, i.jsx)("div", { ref: v, className: g.Y3 }),
                    ],
                }),
            });
        },
    },
);
