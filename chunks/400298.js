var r = n(477900),
    o = n(621466),
    a = n(192308),
    i = n(485389),
    l = n(162012),
    s = n(460221);
let _ = "cap-settings";
n.d(
    t,
    {},
    {
        Ay: async function (e) {
            if (!(0, i.L)()) return;
            let t = (0, s.$X)(e) ? e : void 0;
            if ((0, a.kB)(_)) {
                if (null == t) return;
                let { navigateCapSettings: e } = await Promise.all([
                    n.e(503376),
                    n.e(494822),
                    n.e(390213),
                    n.e(883952),
                    n.e(610943),
                    n.e(501962),
                    n.e(256769),
                    n.e(186799),
                    n.e(261770),
                    n.e(944602),
                    n.e(421778),
                    n.e(600827),
                    n.e(784170),
                    n.e(273084),
                    n.e(535874),
                    n.e(431692),
                    n.e(303425),
                    n.e(521001),
                    n.e(544901),
                    n.e(37821),
                    n.e(35316),
                    n.e(120239),
                    n.e(518264),
                    n.e(697555),
                    n.e(955410),
                    n.e(560250),
                    n.e(561896),
                    n.e(663763),
                    n.e(842463),
                ]).then(n.bind(n, 301079));
                e(t);
                return;
            }
            let c = document.activeElement,
                d = (0, o.vq)(c, HTMLElement) && c !== document.body && null == c.closest('[role="menu"]') ? c : null,
                p = {
                    get current() {
                        return d?.isConnected === !0 ? d : document.getElementById(l.W);
                    },
                };
            return (0, a.mM)(
                async () => {
                    let { default: e } = await Promise.all([
                        n.e(503376),
                        n.e(494822),
                        n.e(390213),
                        n.e(883952),
                        n.e(610943),
                        n.e(501962),
                        n.e(256769),
                        n.e(186799),
                        n.e(261770),
                        n.e(944602),
                        n.e(421778),
                        n.e(600827),
                        n.e(784170),
                        n.e(273084),
                        n.e(535874),
                        n.e(431692),
                        n.e(303425),
                        n.e(521001),
                        n.e(544901),
                        n.e(37821),
                        n.e(35316),
                        n.e(120239),
                        n.e(518264),
                        n.e(697555),
                        n.e(955410),
                        n.e(560250),
                        n.e(561896),
                        n.e(663763),
                        n.e(842463),
                    ]).then(n.bind(n, 565113));
                    return (n) => (0, r.jsx)(e, { ...n, initialSection: t, returnRef: p });
                },
                { modalKey: _, stackingBehavior: "replaceAll", stackNextByDefault: !0 },
            );
        },
        OU: function () {
            (0, a.Oo)(_);
        },
        gX: async function (e) {
            for (; !e?.aborted && null != document.querySelector("[data-cap-settings-modal]");)
                await new Promise((e) => requestAnimationFrame(() => e()));
        },
    },
);
