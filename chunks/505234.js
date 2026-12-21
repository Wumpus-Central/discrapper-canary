var t = n(477900);
n(582128);
var l = n(621466),
    a = n(442433);
n.d(
    s,
    {},
    {
        A: function (e) {
            let { facepileRef: s, goToThread: i, channel: r } = e;
            return {
                handleLeftClick: function (e) {
                    ((0, l.vq)(e.target) && s.current?.contains(e.target)) || i(r, e.shiftKey);
                },
                handleRightClick: function (e) {
                    return (0, a.L3)(e, async () => {
                        let { default: e } = await Promise.all([
                            n.e(926132),
                            n.e(393336),
                            n.e(391763),
                            n.e(491001),
                            n.e(375441),
                            n.e(603998),
                            n.e(947502),
                            n.e(691671),
                            n.e(343266),
                            n.e(319390),
                            n.e(965789),
                            n.e(412255),
                            n.e(63340),
                            n.e(493014),
                            n.e(896804),
                            n.e(421060),
                            n.e(275289),
                            n.e(697367),
                            n.e(536478),
                            n.e(231140),
                            n.e(771150),
                            n.e(703869),
                            n.e(426760),
                            n.e(420105),
                        ]).then(n.bind(n, 949488));
                        return (s) => (0, t.jsx)(e, { ...s, channel: r });
                    });
                },
            };
        },
    },
);
