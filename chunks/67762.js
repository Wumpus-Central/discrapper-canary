(n(393431), n(532706), n(42231), n(232424), n(949626), n(767709), n(65162));
var i = n(620632),
    r = n(626584),
    a = n(253400),
    s = n(266665),
    l = n(652215);
let o = new r.A("PhoenixSwitch");
n.d(
    t,
    {},
    {
        $: async function () {
            if (!(0, s.I)({ location: "PhoenixSwitch" }, { autoTrackExposure: !1 })) return;
            let e = await a.Ay.beginDistributionSwitch("phoenix");
            if ((o.log("Phoenix switch:", e ?? "unsupported"), "started" !== e)) return e;
            try {
                await a.Ay.finishDistributionSwitch(
                    await (async function () {
                        let e,
                            t =
                                ((e = new Uint8Array(32)),
                                crypto.getRandomValues(e),
                                Array.from(e, (e) => e.toString(16).padStart(2, "0")).join(""));
                        try {
                            let e = await i.Bo.post({
                                    url: l.Rsh.HANDOFF,
                                    body: { key: t },
                                    oldFormErrors: !0,
                                    rejectWithError: !0,
                                }),
                                n = e.body?.handoff_token;
                            if ("string" == typeof n && n.length > 0) return { key: t, handoffToken: n };
                            o.warn("Phoenix switch: the handoff response had no token");
                        } catch (e) {
                            o.warn("Phoenix switch: could not create a sign-in handoff", e?.status);
                        }
                        return null;
                    })(),
                );
            } catch (e) {
                o.warn("Phoenix switch: could not hand over the sign-in", e);
                try {
                    await a.Ay.finishDistributionSwitch(null);
                } catch (e) {
                    o.warn("Phoenix switch: could not finish the switch", e);
                }
            }
            return e;
        },
    },
);
