var i = n(626584),
    r = n(253400),
    a = n(266665);
let s = new i.A("PhoenixSwitch");
n.d(
    t,
    {},
    {
        $: async function () {
            if (!(0, a.I)({ location: "PhoenixSwitch" }, { autoTrackExposure: !1 })) return;
            try {
                await r.Ay.flushStorageData();
            } catch (e) {
                s.warn("Phoenix switch: could not flush storage", e);
            }
            let e = await r.Ay.beginDistributionSwitch("phoenix");
            if ((s.log("Phoenix switch:", e ?? "unsupported"), "started" !== e)) return e;
            try {
                await r.Ay.finishDistributionSwitch();
            } catch (e) {
                s.warn("Phoenix switch: could not finish the switch", e);
            }
            return e;
        },
    },
);
