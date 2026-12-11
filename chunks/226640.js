var i = t(696016),
    a = t(753070),
    o = t(636107),
    e = t(146587);
t.d(
    n,
    {},
    {
        Fz: function () {
            return [
                {
                    id: "30",
                    value: a.kn.FPS_30,
                    label: e.intl.formatToPlainString(o.default.eztvbI, { fps: a.kn.FPS_30 }),
                },
                {
                    id: "60",
                    value: a.kn.FPS_60,
                    label: e.intl.formatToPlainString(o.default.eztvbI, { fps: a.kn.FPS_60 }),
                },
            ];
        },
        Qu: function () {
            return [
                { id: "30s", value: i.LX.SECONDS_30, label: e.intl.formatToPlainString(e.t["bTFv/3"], { count: 30 }) },
                { id: "1m", value: i.LX.MINUTES_1, label: e.intl.formatToPlainString(e.t.ICo9Nk, { count: 1 }) },
                { id: "2m", value: i.LX.MINUTES_2, label: e.intl.formatToPlainString(e.t.ICo9Nk, { count: 2 }) },
            ];
        },
        gF: function () {
            return [
                {
                    id: "480p",
                    value: a.on.RESOLUTION_480,
                    label: e.intl.formatToPlainString(e.t.TEOC0I, { resolution: a.on.RESOLUTION_480 }),
                },
                {
                    id: "720p",
                    value: a.on.RESOLUTION_720,
                    label: e.intl.formatToPlainString(e.t.TEOC0I, { resolution: a.on.RESOLUTION_720 }),
                },
                {
                    id: "1080p",
                    value: a.on.RESOLUTION_1080,
                    label: e.intl.formatToPlainString(e.t.TEOC0I, { resolution: a.on.RESOLUTION_1080 }),
                },
                {
                    id: "1440p",
                    value: a.on.RESOLUTION_1440,
                    label: e.intl.formatToPlainString(e.t.TEOC0I, { resolution: a.on.RESOLUTION_1440 }),
                },
                { id: "source", value: a.on.RESOLUTION_SOURCE, label: e.intl.string(e.t.XjXqzh) },
            ];
        },
        mJ: function () {
            return [
                { id: "all", value: i.EF.ALL, label: e.intl.string(o.default.lscwjQ) },
                { id: "auto", value: i.EF.AUTO, label: e.intl.string(o.default.xrOIkz) },
                { id: "manual", value: i.EF.MANUAL, label: e.intl.string(o.default.D7HSLJ) },
            ];
        },
        wz: function () {
            return i.Yb.map((l) => ({
                id: `${l}d`,
                value: l,
                label: e.intl.formatToPlainString(o.default["9ol8D6"], { days: l }),
            }));
        },
    },
);
