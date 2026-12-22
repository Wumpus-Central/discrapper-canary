var i = n(477900);
n(582128);
var r = n(192308),
    a = n(129230),
    s = n(408213),
    l = n(890620),
    o = n(260197),
    d = n(652215);
function u() {
    a.default.track(d.HAw.MODAL_DISMISSED, { type: o.mk });
}
n.d(
    t,
    {},
    {
        A: {
            openMemberVerificationModal(e, t, c) {
                !__OVERLAY__ &&
                    (a.default.track(d.HAw.OPEN_MODAL, { type: o.mk, guild_id: e }),
                    (0, r.mM)(
                        async () => {
                            let { default: t } = await Promise.all([
                                n.e(807432),
                                n.e(685611),
                                n.e(918347),
                                n.e(102247),
                                n.e(689521),
                                n.e(179301),
                                n.e(196063),
                                n.e(392028),
                                n.e(124054),
                                n.e(237403),
                                n.e(942305),
                                n.e(242517),
                                n.e(251937),
                                n.e(646103),
                                n.e(424199),
                                n.e(960235),
                                n.e(264236),
                                n.e(268582),
                                n.e(721690),
                                n.e(832817),
                                n.e(149522),
                                n.e(849616),
                                n.e(893928),
                                n.e(416143),
                                n.e(100611),
                                n.e(720646),
                                n.e(161379),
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
                                n.e(592028),
                                n.e(858164),
                                n.e(425906),
                                n.e(422891),
                                n.e(977547),
                                n.e(586127),
                                n.e(894747),
                                n.e(958428),
                                n.e(470068),
                                n.e(146566),
                                n.e(203589),
                                n.e(444376),
                                n.e(8563),
                                n.e(491793),
                                n.e(214285),
                                n.e(875842),
                                n.e(86169),
                                n.e(175938),
                                n.e(649520),
                                n.e(489949),
                                n.e(70008),
                                n.e(708364),
                                n.e(886692),
                                n.e(8458),
                                n.e(637479),
                                n.e(484861),
                                n.e(750096),
                                n.e(287566),
                            ]).then(n.bind(n, 93895));
                            return (n) =>
                                (0, i.jsx)(t, {
                                    ...n,
                                    guildId: e,
                                    inviteKey: c,
                                    onComplete: _,
                                    onClose: async function () {
                                        let e = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                                        if (!e)
                                            if (l.YN.getState().hasUnsubmittedChanges) return void (0, l.C7)(!0);
                                            else u();
                                        await n.onClose();
                                    },
                                });
                        },
                        {
                            modalKey: o.LC,
                            onCloseRequest: () => {
                                (u(), l.YN.getState().hasUnsubmittedChanges ? (0, l.C7)(!0) : (0, r.Oo)(o.LC));
                            },
                            onCloseCallback: t,
                        },
                    ));
                async function _(t) {
                    await s.Ay.submitVerificationForm(e, t);
                }
            },
            closeMemberVerificationModal() {
                let e = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                (e || u(), (0, r.Oo)(o.LC));
            },
            openMemberVerificationPreviewModal(e) {
                (0, r.mM)(async () => {
                    let { default: t } = await Promise.all([
                        n.e(807432),
                        n.e(685611),
                        n.e(918347),
                        n.e(102247),
                        n.e(689521),
                        n.e(179301),
                        n.e(196063),
                        n.e(392028),
                        n.e(124054),
                        n.e(237403),
                        n.e(942305),
                        n.e(242517),
                        n.e(251937),
                        n.e(646103),
                        n.e(424199),
                        n.e(960235),
                        n.e(264236),
                        n.e(268582),
                        n.e(721690),
                        n.e(832817),
                        n.e(149522),
                        n.e(849616),
                        n.e(893928),
                        n.e(416143),
                        n.e(100611),
                        n.e(720646),
                        n.e(161379),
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
                        n.e(592028),
                        n.e(858164),
                        n.e(425906),
                        n.e(422891),
                        n.e(977547),
                        n.e(586127),
                        n.e(894747),
                        n.e(958428),
                        n.e(470068),
                        n.e(146566),
                        n.e(203589),
                        n.e(444376),
                        n.e(8563),
                        n.e(491793),
                        n.e(214285),
                        n.e(875842),
                        n.e(86169),
                        n.e(175938),
                        n.e(649520),
                        n.e(489949),
                        n.e(70008),
                        n.e(708364),
                        n.e(886692),
                        n.e(8458),
                        n.e(637479),
                        n.e(484861),
                        n.e(750096),
                        n.e(287566),
                    ]).then(n.bind(n, 93895));
                    return (n) => (0, i.jsx)(t, { ...n, guildId: e, isPreview: !0 });
                });
            },
        },
    },
);
