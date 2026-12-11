var i = n(162199),
    r = n(723702),
    a = n(114129),
    s = n(858760),
    l = n(254838);
n.d(
    t,
    {},
    {
        A: function (e, t, n) {
            let o = 0 === e.button && ((0, r.cX)() ? e.metaKey : e.ctrlKey);
            return (
                (1 === e.button || !!o) &&
                !!(0, s.Z6)("maybeOpenChannelTabFromClick") &&
                (e.preventDefault(),
                e.stopPropagation(),
                !(0, l.H)() || ((0, a.Bd)(t.id, n ?? (0, i.j)(t), o ? "modifier_click" : "middle_click"), !0))
            );
        },
        q: function (e) {
            1 === e.button && (0, s.Z6)("preventAutoscrollForTabMiddleClick") && e.preventDefault();
        },
    },
);
