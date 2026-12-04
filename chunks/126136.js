var i = n(621466);
let l = "data-expression-picker-floating-upsell";
function s(e) {
    let { inspectedExpressionPosition: t } = e.getState();
    null != t.source && (e.setInspectedExpressionPosition(t.columnIndex, t.rowIndex), e.setSearchPlaceholder(null));
}
function r(e) {
    return (
        (0, i.vq)(e.target, Element) && null == e.target.closest('[role="row"]') && null == e.target.closest(`[${l}]`)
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
        se: l,
    },
);
