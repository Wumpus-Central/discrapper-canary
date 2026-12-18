var E = O(598748),
    u = O(908804);
function I(_) {
    return (
        _ === u.U.WIDGET_BOTTOM_CONJURE_GRID ||
        _ === u.U.WIDGET_BOTTOM_CONJURE_DOUBLE_LINE_LIST ||
        _ === u.U.WIDGET_BOTTOM_CONJURE_SINGLE_LINE_LIST
    );
}
O.d(
    T,
    {},
    {
        k: I,
        n: function (_) {
            let T = _[E.m.WIDGET_TOP],
                O = _[E.m.WIDGET_BOTTOM];
            return (null != T && null != O) || T?.layout === u.U.WIDGET_TOP_CONJURE_HERO || I(O?.layout);
        },
    },
);
