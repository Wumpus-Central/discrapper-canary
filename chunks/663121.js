var i = n(477900),
    r = n(582128),
    a = n(503698),
    s = n.n(a),
    l = n(435558),
    o = n(621466),
    d = n(821609),
    c = n(972213),
    u = n(127334),
    _ = n(456501),
    E = n(707597),
    f = n(20619),
    A = n(693755),
    h = n(457864),
    I = n(131872),
    p = n(231164),
    m = n(652215),
    g = n(146587),
    T = n(132977);
n.d(
    t,
    {},
    {
        A: function (e) {
            let {
                    id: t,
                    channelId: n,
                    messageId: a,
                    floating: S,
                    frozen: N,
                    position: C,
                    width: O,
                    aspectRatio: R,
                    fixedHeight: y,
                    sizeBounds: L,
                    mountRef: b,
                    toolbarElementRef: D,
                    toolbar: v,
                } = e,
                P = {
                    position: C,
                    width: O,
                    aspectRatio: R,
                    fixedHeight: y,
                    sizeBounds: L,
                    maxX: window.innerWidth,
                    maxY: window.innerHeight,
                },
                [M, U] = r.useState(P);
            N || (0, l.isEqual)(M, P) || U(P);
            let w = r.useRef(null);
            return (0, i.jsx)(h.S8, {
                ref: w,
                id: t,
                dragHandleSelector: "[data-media-pip-drag]",
                isMediaPip: !0,
                dragInsetTop: 40,
                position: M.position,
                hidden: !S,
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
                onResizeEnd: (e) => (0, f.CS)((0, A.LI)(e, L)),
                onDragStart: v.handleDragStart,
                onDragRelease: v.handleDragRelease,
                onDragSettle: v.handleDragSettle,
                onMove: (e, t) => (0, f._h)(t),
                children: (0, i.jsxs)("div", {
                    className: T.MT,
                    "data-media-pip-window": !0,
                    onMouseEnter: () => v.handleHoverChange(t, !0),
                    onMouseLeave: (e) => {
                        ((0, o.vq)(e.relatedTarget, Element) && e.currentTarget.contains(e.relatedTarget)) ||
                            v.handleHoverChange(t, !1);
                    },
                    children: [
                        (0, i.jsx)(d.N, {
                            theme: m.NJ8.DARK,
                            children: (e) =>
                                (0, i.jsx)(I.A, {
                                    fitControls: !0,
                                    toolbarElementRef: D,
                                    className: s()(T.ne, e),
                                    shown: v.isToolbarShown(t),
                                    snapping: v.isSnapping(t),
                                    actions: (0, i.jsxs)(i.Fragment, {
                                        children: [
                                            (0, i.jsx)(E.A, { channelId: n, messageId: a }),
                                            (0, i.jsx)(p.A, {
                                                label: g.intl.string(g.t.cpT0Cq),
                                                icon: c.XLargeIcon,
                                                onClick: () => (0, u.Ly)(t),
                                            }),
                                        ],
                                    }),
                                    children: (0, i.jsx)(_.A, {
                                        onPointerDown: (e) => {
                                            (v.handlePress(t, e.currentTarget, e.nativeEvent, !0),
                                                w.current?.startHandleDrag(e.nativeEvent));
                                        },
                                        onKeyDown: (e) => {
                                            if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key))
                                                return;
                                            (e.preventDefault(), e.stopPropagation());
                                            let t =
                                                    "ArrowRight" === e.key ||
                                                    ("ArrowLeft" !== e.key &&
                                                        [m.CUs.TOP_RIGHT, m.CUs.BOTTOM_RIGHT].includes(C)),
                                                n =
                                                    "ArrowDown" === e.key ||
                                                    ("ArrowUp" !== e.key &&
                                                        [m.CUs.BOTTOM_LEFT, m.CUs.BOTTOM_RIGHT].includes(C));
                                            (0, f._h)(
                                                n
                                                    ? t
                                                        ? m.CUs.BOTTOM_RIGHT
                                                        : m.CUs.BOTTOM_LEFT
                                                    : t
                                                      ? m.CUs.TOP_RIGHT
                                                      : m.CUs.TOP_LEFT,
                                            );
                                        },
                                    }),
                                }),
                        }),
                        (0, i.jsx)("div", { ref: b, className: T.uC }),
                    ],
                }),
            });
        },
    },
);
