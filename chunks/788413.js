var i,
    s = n(741918),
    l =
        (((i = {}).UPDATE_COLUMN_COUNTS = "UPDATE_COLUMN_COUNTS"),
        (i.SET_FOCUSED_POSITION = "SET_FOCUSED_POSITION"),
        i);
function r(e, t) {
    return Number.isNaN(e) ? t : Number.isNaN(t) ? e : Math.max(e, t);
}
function o(e, t) {
    return Number.isNaN(e) ? t : Number.isNaN(t) ? e : Math.min(e, t);
}
n.d(
    t,
    {},
    {
        A: function (e, t) {
            switch (t.type) {
                case s.X2.NAVIGATE_UP:
                    let n;
                    return (
                        (n = r(0, e.focusedY - 1)),
                        { ...e, focusedX: o(e.columnCounts[n] - 1, e.focusedX), focusedY: n }
                    );
                case s.X2.NAVIGATE_DOWN:
                    let i;
                    return (
                        (i = o(e.focusedY + 1, e.columnCounts.length - 1)),
                        { ...e, focusedX: o(e.columnCounts[i] - 1, e.focusedX), focusedY: i }
                    );
                case s.X2.NAVIGATE_RIGHT:
                    let l, a, c;
                    return (
                        (a = (l =
                            e.focusedY !== e.columnCounts.length - 1 && e.focusedX + 1 === e.columnCounts[e.focusedY])
                            ? 0
                            : o(e.focusedX + 1, e.columnCounts[e.focusedY] - 1)),
                        (c = l ? e.focusedY + 1 : e.focusedY),
                        { ...e, focusedX: a, focusedY: c }
                    );
                case s.X2.NAVIGATE_LEFT:
                    let u, d, m;
                    return (
                        (d = (u = 0 !== e.focusedY && 0 === e.focusedX) ? e.focusedY - 1 : e.focusedY),
                        (m = u ? e.columnCounts[d] - 1 : r(0, e.focusedX - 1)),
                        { ...e, focusedX: m, focusedY: d }
                    );
                case s.X2.NAVIGATE_INLINE_START:
                    return { ...e, focusedX: 0 };
                case s.X2.NAVIGATE_INLINE_END:
                    return { ...e, focusedX: e.columnCounts[e.focusedY] - 1 };
                case s.X2.NAVIGATE_START:
                    return { ...e, focusedX: 0, focusedY: 0 };
                case s.X2.NAVIGATE_END:
                    let E;
                    return ((E = e.columnCounts.length - 1), { ...e, focusedX: e.columnCounts[E] - 1, focusedY: E });
                case "UPDATE_COLUMN_COUNTS":
                    return (function (e, t) {
                        let { columnCounts: n } = t,
                            i = o(r(0, n.length - 1), e.focusedY);
                        return {
                            ...e,
                            columnCounts: n,
                            focusedX: o(null == n[i] ? 0 : n[i] - 1, e.focusedX),
                            focusedY: i,
                        };
                    })(e, t);
                case "SET_FOCUSED_POSITION":
                    return (function (e, t) {
                        let { x: n, y: i } = t,
                            s = r(0, o(i, e.columnCounts.length - 1));
                        return { ...e, focusedX: r(0, o(n, e.columnCounts[s] - 1)), focusedY: s };
                    })(e, t);
                case s.X2.SELECT_FOCUSED_ITEM:
                    break;
                default:
                    console.warn(`Grid navigator was given an unhandled action ${t.type}`);
            }
            return e;
        },
        n: l,
    },
);
