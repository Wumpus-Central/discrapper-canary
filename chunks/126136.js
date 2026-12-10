var i = n(621466),
    l = n(803246);
let s = "data-expression-picker-floating-upsell";
function r(e) {
    let { inspectedExpressionPosition: t } = e.getState();
    (0, l.I)(t) && (e.setInspectedExpressionPosition(t.columnIndex, t.rowIndex), e.setSearchPlaceholder(null));
}
function o(e) {
    return (
        (0, i.vq)(e.target, Element) && null == e.target.closest('[role="row"]') && null == e.target.closest(`[${s}]`)
    );
}
n.d(
    t,
    {},
    {
        Hn: function (e, t) {
            o(t) && r(e);
        },
        J2: o,
        Uf: r,
        se: s,
    },
);
