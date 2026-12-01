var n = r(500243),
    i = r(582128);
r.d(
    t,
    {},
    {
        H: function () {
            let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                { isReadOnly: t } = e,
                [r, a] = (0, n.P)(e.isSelected, e.defaultSelected || !1, e.onChange),
                [o] = (0, i.useState)(r);
            return {
                isSelected: r,
                defaultSelected: e.defaultSelected ?? o,
                setSelected: function (e) {
                    t || a(e);
                },
                toggle: function () {
                    t || a(!r);
                },
            };
        },
    },
);
