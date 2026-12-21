var i = n(477900);
n(582128);
var r = n(292036),
    a = n(265872);
let s = (0, n(268218).Fe)({
    createPromise: () =>
        Promise.all([
            n.e(770925),
            n.e(685611),
            n.e(179301),
            n.e(918347),
            n.e(102247),
            n.e(689521),
            n.e(196063),
            n.e(392028),
            n.e(124054),
            n.e(237403),
            n.e(942305),
            n.e(147637),
            n.e(424199),
            n.e(264236),
            n.e(721690),
            n.e(832817),
            n.e(149522),
            n.e(849616),
            n.e(893928),
            n.e(416143),
            n.e(100611),
            n.e(720646),
            n.e(902055),
            n.e(844695),
            n.e(988077),
            n.e(232551),
            n.e(385078),
            n.e(561216),
            n.e(50015),
            n.e(692835),
            n.e(161275),
            n.e(287383),
            n.e(761253),
            n.e(829177),
            n.e(106943),
            n.e(631644),
            n.e(11237),
            n.e(123216),
            n.e(858164),
            n.e(422891),
            n.e(977547),
            n.e(586127),
            n.e(894747),
            n.e(958428),
            n.e(470068),
            n.e(203589),
            n.e(444376),
            n.e(491793),
            n.e(214285),
            n.e(875842),
            n.e(695358),
            n.e(938813),
            n.e(86169),
            n.e(175938),
            n.e(649520),
            n.e(70008),
        ]).then(n.bind(n, 191565)),
    webpackId: 191565,
    renderLoader: () => (0, i.jsx)(r.s, {}),
});
n.d(
    t,
    {},
    {
        A: function (e) {
            let {
                guildId: t,
                name: n,
                position: r = "right",
                onClose: l,
                onCreateTag: o,
                returnRef: d,
                targetElementRef: c,
                ...u
            } = e;
            return (0, i.jsx)(a.Y, {
                targetElementRef: c,
                position: r,
                clickTrap: !0,
                renderPopout: (e) =>
                    (0, i.jsx)(s, {
                        ...e,
                        onClose: () => {
                            (e.closePopout(), l?.());
                        },
                        onCreateTag: o,
                        returnRef: d,
                        guildId: t,
                        name: n,
                    }),
                ...u,
            });
        },
    },
);
