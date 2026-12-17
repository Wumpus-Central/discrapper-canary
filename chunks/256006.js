var i = n(607399),
    s = n(718718),
    l = n(652215);
let r = i.Fr ? s.Ay.Layouts.SETTINGS_US_MOBILE : s.Ay.Layouts.SETTINGS_US;
n.d(
    t,
    {},
    {
        K: r,
        g: function (e) {
            return [l.hes.CARD, l.hes.VENMO].includes(e.type) && "US" === e.country
                ? i.Fr
                    ? s.Ay.Layouts.SETTINGS_US_MOBILE
                    : s.Ay.Layouts.SETTINGS_US
                : e.type === l.hes.CARD && "US" !== e.country
                  ? i.Fr
                      ? s.Ay.Layouts.SETTINGS_INTL_MOBILE
                      : s.Ay.Layouts.SETTINGS_INTL
                  : i.Fr
                    ? s.Ay.Layouts.SETTINGS_INTL_NO_NAME_MOBILE
                    : s.Ay.Layouts.SETTINGS_INTL_NO_NAME;
        },
    },
);
