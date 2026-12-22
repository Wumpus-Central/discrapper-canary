var i,
    r,
    l,
    s = n(129230),
    a = n(652215),
    o = 588245 != n.j ? (((i = {}).GEAR_CARD = "gear_card"), (i.TITLE_BAR_MENU = "title_bar_menu"), i) : null,
    c = (((r = {}).DISCUSSION = "discussion"), (r.LEARN_MORE = "learn_more"), r),
    u =
        (((l = {}).LABS_HOME = "labs_home"),
        (l.LAB_CARD = "lab_card"),
        (l.TITLE_BAR_MENU = "title_bar_menu"),
        (l.FEEDBACK_THANKS = "feedback_thanks"),
        l);
n.d(
    t,
    {},
    {
        E6: function (e, t) {
            s.default.track(a.HAw.LAB_DETAILS_OPENED, { lab_id: e, enabled: t });
        },
        U: function (e) {
            s.default.track(a.HAw.LABS_MENU_OPENED, { active_lab_count: e });
        },
        df: function (e, t) {
            s.default.track(a.HAw.LABS_ENTRY_POINT_CLICKED, { entry_point: e, lab_id: t });
        },
        fX: c,
        h_: function (e, t, n) {
            s.default.track(a.HAw.LABS_LINK_CLICKED, { link: e, surface: t, lab_id: n });
        },
        s1: u,
        x3: o,
    },
);
