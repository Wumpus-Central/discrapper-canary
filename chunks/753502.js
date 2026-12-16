var i = n(431725),
    r = n(723702),
    a = n(20517),
    s = n(114129),
    l = n(858760),
    o = n(254838);
function d(e, t) {
    let n =
        1 === e.button
            ? "middle_click"
            : 0 === e.button && ((0, r.cX)() ? e.metaKey : e.ctrlKey)
              ? "modifier_click"
              : null;
    return (
        null != n &&
        !!(0, l.Z6)("maybeOpenChannelTabFromClick") &&
        (e.preventDefault(), e.stopPropagation(), (0, o.H)() && t(n), !0)
    );
}
n.d(
    t,
    {},
    {
        Ay: function (e, t, n) {
            return d(e, (e) => (0, s.Bd)(t.id, n ?? (0, i.j0)(t), e));
        },
        L5: function (e, t) {
            return d(e, (e) => {
                let n = (0, a.dR)(t);
                null != n && (0, s.jq)(n, e);
            });
        },
        qQ: function (e) {
            1 === e.button && (0, l.Z6)("preventAutoscrollForTabMiddleClick") && e.preventDefault();
        },
    },
);
