var n = r(477900),
    a = r(621466),
    i = r(192308),
    o = r(485389),
    l = r(162012);
r.d(
    t,
    {},
    {
        A: function () {
            let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            if (!(0, o.L)()) return;
            let t = document.activeElement,
                s = (0, a.vq)(t, HTMLElement) && t !== document.body && null == t.closest('[role="menu"]') ? t : null,
                c = {
                    get current() {
                        return s?.isConnected === !0 ? s : document.getElementById(l.W);
                    },
                };
            return (0, i.mM)(
                async () => {
                    let { default: t } = await Promise.all([
                        r.e(665509),
                        r.e(844780),
                        r.e(390213),
                        r.e(610943),
                        r.e(16954),
                        r.e(303710),
                        r.e(501962),
                        r.e(256769),
                        r.e(186799),
                        r.e(261770),
                        r.e(154791),
                        r.e(735395),
                        r.e(944602),
                        r.e(421778),
                        r.e(600827),
                        r.e(784170),
                        r.e(273084),
                        r.e(263587),
                        r.e(535874),
                        r.e(431692),
                        r.e(303425),
                        r.e(871364),
                        r.e(544901),
                        r.e(768260),
                        r.e(763618),
                        r.e(37821),
                        r.e(35316),
                        r.e(120239),
                        r.e(518264),
                        r.e(697555),
                        r.e(955410),
                        r.e(387671),
                        r.e(561896),
                        r.e(802304),
                        r.e(179028),
                        r.e(832596),
                    ]).then(r.bind(r, 366397));
                    return (r) => (0, n.jsx)(t, { ...r, options: e, returnRef: c });
                },
                { modalKey: "cap-project-settings", stackingBehavior: "replaceAll", stackNextByDefault: !0 },
            );
        },
    },
);
