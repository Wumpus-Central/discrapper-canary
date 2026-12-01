var i = n(793322),
    r = n(174768),
    a = n(114129),
    s = n(858760),
    l = n(487688),
    o = n(254838);
n.d(
    t,
    {},
    {
        k: function (e) {
            if (r.A.isTabPicker()) return ((0, i.jD)(), !0);
            if ((0, l.w)()) return !1;
            if (!(0, o.H)()) return !0;
            let { newTabExperience: t } = s.Ay.getConfig({ location: "NewTabSwitcher" });
            switch (t) {
                case "friends":
                    return ((0, a.l7)(e), !0);
                case "popout":
                    return ((0, i.WU)("NEW_TAB_POPOUT", "", { isTabPicker: !0 }), !0);
            }
        },
    },
);
