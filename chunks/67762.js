var i = n(626584),
    r = n(253400),
    a = n(266665),
    s = n(125919);
let l = new i.A("PhoenixSwitch");
n.d(
    t,
    {},
    {
        $: async function () {
            let { retry: e = !1 } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            if (!(0, a.IJ)({ location: "PhoenixSwitch" }, { autoTrackExposure: !1 })) return;
            try {
                await r.Ay.flushStorageData();
            } catch (e) {
                l.warn("Phoenix switch: could not flush storage", e);
            }
            if ((0, a.ki)() && (!(await (0, s.Xs)()) || !(0, s.Oz)())) return "unavailable";
            let t = await r.Ay.beginDistributionSwitch("phoenix", { retry: e });
            if ((l.log("Phoenix switch:", t ?? "unsupported"), "started" !== t)) return t;
            try {
                await r.Ay.finishDistributionSwitch();
            } catch (e) {
                l.warn("Phoenix switch: could not finish the switch", e);
            }
            return t;
        },
    },
);
