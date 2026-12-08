var l = n(945810);
let i = {
        OFF: "off",
        ACTION_BAR: "action_bar",
        PICKER_CAROUSEL: "picker_carousel",
        QUICK_ACCESS_TAKEOVER: "quick_access_takeover",
    },
    r = (0, l.mj)({
        name: "2026-11-nitro-default-sounds",
        kind: "user",
        defaultConfig: { placement: i.OFF },
        variations: {
            0: { placement: i.OFF },
            1: { placement: i.ACTION_BAR },
            2: { placement: i.PICKER_CAROUSEL },
            3: { placement: i.QUICK_ACCESS_TAKEOVER },
        },
    });
n.d(
    t,
    {},
    {
        XQ: i,
        fe: r,
        oI: function (e, t) {
            return Array.isArray(t) ? t.includes(e) : e === t;
        },
    },
);
