var l = n(621466);
let i = "data-expression-picker-floating-upsell";
function s(e) {
    let { inspectedExpressionPosition: t } = e.getState();
    null != t.source && (e.setInspectedExpressionPosition(t.columnIndex, t.rowIndex), e.setSearchPlaceholder(null));
}
function r(e) {
    return (
        (0, l.vq)(e.target, Element) && null == e.target.closest('[role="row"]') && null == e.target.closest(`[${i}]`)
    );
}
n.d(
    t,
    {},
    {
        Hn: function (e, t) {
            r(t) && s(e);
        },
        J2: r,
        Uf: s,
        se: i,
    },
);
