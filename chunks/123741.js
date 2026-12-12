var i = n(945810);
let r = {
        OFF: "off",
        ACTION_BAR: "action_bar",
        PICKER_CAROUSEL: "picker_carousel",
        QUICK_ACCESS_TAKEOVER: "quick_access_takeover",
    },
    a = (0, i.mj)({
        name: "2026-11-nitro-default-sounds",
        kind: "user",
        defaultConfig: { placement: r.OFF },
        variations: {
            0: { placement: r.OFF },
            1: { placement: r.ACTION_BAR },
            2: { placement: r.PICKER_CAROUSEL },
            3: { placement: r.QUICK_ACCESS_TAKEOVER },
        },
    });
n.d(
    t,
    {},
    {
        XQ: r,
        fe: a,
        oI: function (e, t) {
            return Array.isArray(t) ? t.includes(e) : e === t;
        },
    },
);
