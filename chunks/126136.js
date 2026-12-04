var i = n(621466);
let s = "data-expression-picker-floating-upsell";
function l(e) {
    let { inspectedExpressionPosition: t } = e.getState();
    null != t.source && (e.setInspectedExpressionPosition(t.columnIndex, t.rowIndex), e.setSearchPlaceholder(null));
}
function r(e) {
    return (
        (0, i.vq)(e.target, Element) && null == e.target.closest('[role="row"]') && null == e.target.closest(`[${s}]`)
    );
}
n.d(
    t,
    {},
    {
        Hn: function (e, t) {
            r(t) && l(e);
        },
        J2: r,
        Uf: l,
        se: s,
    },
);
