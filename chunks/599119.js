var l = n(582128),
    i = n(126600),
    r = n(840508);
n.d(
    t,
    {},
    {
        A: function (e) {
            let { type: t, index: n, optionId: u, onDragStart: o, onDragComplete: a, onDragReset: c } = e,
                [s, d] = l.useState(!1),
                [, p] = (0, i.i)({
                    type: t,
                    item: () => (o(u), { id: u, position: n }),
                    canDrag: () => s,
                    collect: (e) => ({ isDragging: e.isDragging() }),
                    end: (e, t) => {
                        let n = t.getDropResult();
                        null == n ? c() : a(n.optionId);
                    },
                }),
                [{ dragSourcePosition: g }, f] = (0, r.H)({
                    accept: t,
                    canDrop: () => !0,
                    collect: (e) => {
                        let t = e.getItem();
                        return null != t && e.isOver() && e.canDrop()
                            ? { dragSourcePosition: t.position }
                            : { dragSourcePosition: null };
                    },
                    drop: () => ({ optionId: u }),
                });
            return { drag: p, dragSourcePosition: g, drop: f, setIsDraggable: d };
        },
    },
);
