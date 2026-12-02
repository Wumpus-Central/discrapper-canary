var i = n(621466);
function s(e) {
    let { inspectedExpressionPosition: t } = e.getState();
    null != t.source && (e.setInspectedExpressionPosition(t.columnIndex, t.rowIndex), e.setSearchPlaceholder(null));
}
function l(e) {
    return (0, i.vq)(e.target, Element) && null == e.target.closest('[role="row"]');
}
n.d(
    t,
    {},
    {
        Hn: function (e, t) {
            l(t) && s(e);
        },
        J2: l,
        Uf: s,
    },
);
