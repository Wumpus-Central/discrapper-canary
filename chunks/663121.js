var i = n(477900),
    r = n(582128),
    a = n(503698),
    s = n.n(a),
    l = n(435558),
    o = n(621466),
    d = n(821609),
    u = n(789645),
    c = n(456501),
    _ = n(707597),
    E = n(20619),
    f = n(693755),
    A = n(457864),
    h = n(774345),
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
                    anchorRef: P,
                } = e,
                M = {
                    position: C,
                    width: O,
                    aspectRatio: R,
                    fixedHeight: y,
                    sizeBounds: L,
                    maxX: window.innerWidth,
                    maxY: window.innerHeight,
                },
                [U, w] = r.useState(M);
            N || (0, l.isEqual)(U, M) || w(M);
            let G = null == U.fixedHeight,
                x = r.useRef(null);
            return (0, i.jsx)(A.S8, {
                ref: x,
                id: t,
                dragHandleSelector: "[data-media-pip-drag]",
                isMediaPip: !0,
                dragInsetTop: 40,
                position: U.position,
                hidden: !S,
                maxX: U.maxX,
                maxY: U.maxY,
                edgeOffsetTop: 80,
                edgeOffsetBottom: 132,
                edgeOffsetLeft: 80,
                edgeOffsetRight: 80,
                width: U.width,
                aspectRatio: U.aspectRatio,
                fixedHeight: U.fixedHeight,
                roundCorners: !0,
                resizeConfig: { minWidth: U.sizeBounds.minWidth, maxWidth: U.sizeBounds.maxWidth, allowOvershoot: !1 },
                onResizeEnd: (e) => (0, E.CS)((0, f.LI)(e, L)),
                onDragStart: v.handleDragStart,
                onDragRelease: v.handleDragRelease,
                onDragSettle: v.handleDragSettle,
                onMove: (e, t) => (0, E._h)(t),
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
                                (0, i.jsxs)(i.Fragment, {
                                    children: [
                                        (0, i.jsx)(I.A, {
                                            fitControls: !0,
                                            toolbarElementRef: D,
                                            className: s()(T.ne, e),
                                            shown: v.isToolbarShown(t),
                                            snapping: v.isSnapping(t),
                                            actions: (0, i.jsxs)(i.Fragment, {
                                                children: [
                                                    (0, i.jsx)(_.A, { channelId: n, messageId: a }),
                                                    G
                                                        ? null
                                                        : (0, i.jsx)(p.A, {
                                                              label: g.intl.string(g.t.cpT0Cq),
                                                              icon: u.XSmallIcon,
                                                              onClick: () => (0, E.ci)(t),
                                                          }),
                                                ],
                                            }),
                                            children: (0, i.jsx)(c.A, {
                                                onPointerDown: (e) => {
                                                    (v.handlePress(t, e.currentTarget, e.nativeEvent, !0),
                                                        x.current?.startHandleDrag(e.nativeEvent));
                                                },
                                                onKeyDown: (e) => {
                                                    if (
                                                        !["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(
                                                            e.key,
                                                        )
                                                    )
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
                                                    (0, E._h)(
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
                                        (0, i.jsx)("div", { ref: b, className: T.uC }),
                                        G
                                            ? (0, i.jsx)(h.A, {
                                                  label: g.intl.string(g.t.cpT0Cq),
                                                  icon: u.XSmallIcon,
                                                  onClick: () => (0, E.ci)(t),
                                                  className: s()(T.ou, { [T.SP]: v.isToolbarShown(t) }, e),
                                              })
                                            : null,
                                    ],
                                }),
                        }),
                        (0, i.jsx)("div", { ref: P, className: T.Y3 }),
                    ],
                }),
            });
        },
    },
);
