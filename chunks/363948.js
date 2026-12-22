var n = r(18787),
    i = r(518206),
    a = r(809297),
    o = r(829904),
    s = r(867085),
    l = r(582128);
r.d(
    t,
    {},
    {
        f: function (e) {
            let { onMoveStart: t, onMove: r, onMoveEnd: u } = e,
                c = (0, l.useRef)({ didMove: !1, lastPosition: null, id: null }),
                { addGlobalListener: d, removeGlobalListener: f } = (0, s.A)(),
                p = (0, l.useCallback)(
                    (e, n, i, a) => {
                        (0 !== i || 0 !== a) &&
                            (c.current.didMove ||
                                ((c.current.didMove = !0),
                                t?.({
                                    type: "movestart",
                                    pointerType: n,
                                    shiftKey: e.shiftKey,
                                    metaKey: e.metaKey,
                                    ctrlKey: e.ctrlKey,
                                    altKey: e.altKey,
                                })),
                            r?.({
                                type: "move",
                                pointerType: n,
                                deltaX: i,
                                deltaY: a,
                                shiftKey: e.shiftKey,
                                metaKey: e.metaKey,
                                ctrlKey: e.ctrlKey,
                                altKey: e.altKey,
                            }));
                    },
                    [t, r, c],
                ),
                h = (0, o.J)(p),
                m = (0, l.useCallback)(
                    (e, t) => {
                        ((0, n.E)(),
                            c.current.didMove &&
                                u?.({
                                    type: "moveend",
                                    pointerType: t,
                                    shiftKey: e.shiftKey,
                                    metaKey: e.metaKey,
                                    ctrlKey: e.ctrlKey,
                                    altKey: e.altKey,
                                }));
                    },
                    [u, c],
                ),
                g = (0, o.J)(m);
            return {
                moveProps: (0, l.useMemo)(() => {
                    let e = {},
                        t = () => {
                            ((0, n.M)(), (c.current.didMove = !1));
                        };
                    {
                        let r = (e) => {
                                if (e.pointerId === c.current.id) {
                                    let t = e.pointerType || "mouse";
                                    (h(
                                        e,
                                        t,
                                        e.pageX - (c.current.lastPosition?.pageX ?? 0),
                                        e.pageY - (c.current.lastPosition?.pageY ?? 0),
                                    ),
                                        (c.current.lastPosition = { pageX: e.pageX, pageY: e.pageY }));
                                }
                            },
                            n = (e) => {
                                if (e.pointerId === c.current.id) {
                                    let t = e.pointerType || "mouse";
                                    (g(e, t), (c.current.id = null));
                                    let o = (0, a.mD)((0, i.wt)(e));
                                    (f(o, "pointermove", r, !1),
                                        f(o, "pointerup", n, !1),
                                        f(o, "pointercancel", n, !1));
                                }
                            };
                        e.onPointerDown = (e) => {
                            if (0 === e.button && null == c.current.id) {
                                (t(),
                                    e.stopPropagation(),
                                    e.preventDefault(),
                                    (c.current.lastPosition = { pageX: e.pageX, pageY: e.pageY }),
                                    (c.current.id = e.pointerId));
                                let o = (0, a.mD)((0, i.wt)(e));
                                (d(o, "pointermove", r, !1), d(o, "pointerup", n, !1), d(o, "pointercancel", n, !1));
                            }
                        };
                    }
                    let r = (e, r, n) => {
                        (t(), h(e, "keyboard", r, n), g(e, "keyboard"));
                    };
                    return (
                        (e.onKeyDown = (e) => {
                            switch (e.key) {
                                case "Left":
                                case "ArrowLeft":
                                    (e.preventDefault(), e.stopPropagation(), r(e, -1, 0));
                                    break;
                                case "Right":
                                case "ArrowRight":
                                    (e.preventDefault(), e.stopPropagation(), r(e, 1, 0));
                                    break;
                                case "Up":
                                case "ArrowUp":
                                    (e.preventDefault(), e.stopPropagation(), r(e, 0, -1));
                                    break;
                                case "Down":
                                case "ArrowDown":
                                    (e.preventDefault(), e.stopPropagation(), r(e, 0, 1));
                            }
                        }),
                        e
                    );
                }, [d, f, c]),
            };
        },
    },
);
