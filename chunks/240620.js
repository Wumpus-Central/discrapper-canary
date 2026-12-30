n.d(l, { K: () => _ });
var a = n(477900);
n(582128);
var t = n(192308),
    i = n(294454),
    o = n(118517),
    r = n(734057),
    d = n(596344);
(n(508300), n(775859));
var c = n(732276),
    s = n(48325),
    u = n(982024),
    h = n(274652),
    m = n(31717),
    f = n(522602),
    p = n(538724),
    g = n(415132),
    I = n(132319),
    C = n(589553),
    v = n(767637),
    A = n(696016);
function _(e, l) {
    let {
            channelId: _,
            analyticsLocations: w,
            messageReference: M,
            povTargetInformation: E,
            onShared: S,
            keepModalsOpen: T = !1,
        } = l,
        y = r.A.getChannel(_);
    if (null != y) {
        let l = e.map((e) =>
                (function (e, l) {
                    if (null == l || null == e.syncTimestamp) return e;
                    let { duration: n, syncTimestamp: a } = l,
                        t = e.syncTimestamp - e.length,
                        i = e.syncTimestamp,
                        o = Math.max(t, a - 1e3 * n),
                        r = Math.min(i, a);
                    return o < r
                        ? {
                              ...e,
                              editMetadata: {
                                  applicationAudio: !0,
                                  voiceAudio: !0,
                                  soundboardAudio: !0,
                                  ...e.editMetadata,
                                  start: (o - t) / 1e3,
                                  end: (r - t) / 1e3,
                              },
                          }
                        : e;
                })(e, E),
            ),
            n = new Set(l.filter((l, n) => l !== e[n]));
        if (
            !(function (e, l, n) {
                let a = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1,
                    t = m.C.ChannelMessage,
                    i = f.A.getUploads(l, t);
                if (i.length + e.length > 10) return ((0, u.UQ)(), !1);
                if (0 === e.length) return !1;
                let o = (0, p.D)(e.map((e) => e.id));
                if (null == o) return ((0, v.A)(), !1);
                let r = e.length,
                    d = e.map((e) => {
                        let i = a(e),
                            d = structuredClone(e),
                            m = d.type === A.nQ.SCREENSHOT ? "image/jpeg" : "video/mp4",
                            p = (0, C.A)(d, d.type === A.nQ.SCREENSHOT ? "jpeg" : "mp4"),
                            v = new s.bK(
                                {
                                    platform: h.x.WEB,
                                    file: new File([], p, { type: m }),
                                    clip: d.type === A.nQ.SCREENSHOT ? void 0 : (0, I.J)(d),
                                    origin: "unknown:clip_share",
                                },
                                l,
                            );
                        return (
                            (v.isPreparing = !0),
                            (v.preparation = {
                                claimed: !1,
                                ready: (async function () {
                                    try {
                                        let e = await (0, g.VO)(d, {
                                            analyticsLocations: n,
                                            watermark: !1,
                                            isTemporaryEdit: i,
                                        });
                                        if (v.isCancelled()) return !1;
                                        let a = f.A.getUpload(l, v.id, t) === v;
                                        if ((!a && v.preparation?.claimed !== !0) || v.item.platform !== h.x.WEB)
                                            return !1;
                                        return (
                                            (v.item.file = new File([e], p, { type: m })),
                                            (v.currentSize = e.size),
                                            (v.preCompressionSize = e.size),
                                            (v.isPreparing = !1),
                                            a && (c.A.update(l, v.id, t, {}), v.upload()),
                                            !0
                                        );
                                    } catch (e) {
                                        return (
                                            A.GU.error(`Clip export failed for ${d.id}`, e),
                                            v.isCancelled() ||
                                                f.A.getUpload(l, v.id, t) !== v ||
                                                (c.A.remove(l, v.id, t), (0, u.UQ)()),
                                            !1
                                        );
                                    } finally {
                                        0 == --r && o();
                                    }
                                })(),
                            }),
                            v
                        );
                    });
                return (c.A.setUploads({ uploads: [...i, ...d], channelId: l, draftType: t }), !0);
            })(l, y.id, w, (e) => n.has(e))
        )
            return Promise.resolve();
        if (null != M) {
            let e = d.A.getMessage(M.channel_id, M.message_id);
            null != e && (0, o.Yf)({ message: e, channel: y, shouldMention: !1, showMentionToggle: !1 });
        }
        (S?.(), T || t.s7());
    } else
        (0, t.mM)(
            async () => {
                let { default: l } = await Promise.all([
                    n.e(985768),
                    n.e(325522),
                    n.e(790340),
                    n.e(147119),
                    n.e(425292),
                    n.e(209994),
                    n.e(849455),
                    n.e(416946),
                    n.e(303350),
                    n.e(505187),
                    n.e(824780),
                    n.e(681801),
                    n.e(570385),
                    n.e(164483),
                    n.e(67909),
                    n.e(916885),
                    n.e(826139),
                    n.e(191931),
                    n.e(260373),
                    n.e(799357),
                    n.e(491899),
                    n.e(973462),
                    n.e(156032),
                    n.e(214584),
                    n.e(962953),
                    n.e(701406),
                    n.e(685611),
                    n.e(934720),
                    n.e(550929),
                    n.e(358931),
                    n.e(302268),
                    n.e(168248),
                    n.e(533240),
                    n.e(936090),
                    n.e(89100),
                    n.e(853564),
                    n.e(459086),
                    n.e(720210),
                    n.e(601152),
                    n.e(319714),
                    n.e(83342),
                    n.e(796662),
                    n.e(25343),
                    n.e(275363),
                    n.e(560570),
                    n.e(435903),
                    n.e(99965),
                    n.e(706073),
                    n.e(227512),
                    n.e(851677),
                    n.e(224155),
                    n.e(125729),
                    n.e(888326),
                    n.e(695765),
                    n.e(927719),
                    n.e(361079),
                    n.e(481647),
                    n.e(749248),
                    n.e(161379),
                    n.e(900361),
                    n.e(123216),
                    n.e(592028),
                    n.e(425906),
                    n.e(182408),
                    n.e(958428),
                    n.e(844780),
                    n.e(317225),
                    n.e(398793),
                    n.e(32661),
                    n.e(45072),
                    n.e(124060),
                    n.e(146566),
                    n.e(696123),
                    n.e(56021),
                    n.e(784103),
                    n.e(444376),
                    n.e(346102),
                    n.e(791154),
                    n.e(8563),
                    n.e(384498),
                    n.e(271244),
                    n.e(693832),
                    n.e(237834),
                    n.e(924862),
                    n.e(647177),
                    n.e(565617),
                    n.e(130674),
                    n.e(499865),
                    n.e(499941),
                    n.e(68904),
                    n.e(138048),
                    n.e(86721),
                    n.e(919307),
                    n.e(875842),
                    n.e(126780),
                    n.e(488934),
                    n.e(577084),
                    n.e(872648),
                    n.e(338282),
                    n.e(565065),
                    n.e(826240),
                    n.e(851243),
                    n.e(225622),
                    n.e(41991),
                    n.e(729012),
                    n.e(371482),
                    n.e(366931),
                    n.e(446693),
                    n.e(455924),
                    n.e(382661),
                    n.e(952577),
                    n.e(90373),
                    n.e(59413),
                    n.e(807771),
                    n.e(312610),
                    n.e(995950),
                    n.e(257197),
                    n.e(115754),
                    n.e(357462),
                    n.e(190790),
                    n.e(744385),
                    n.e(797618),
                    n.e(29664),
                    n.e(230834),
                    n.e(759449),
                    n.e(421658),
                    n.e(587244),
                    n.e(539319),
                    n.e(708692),
                    n.e(680986),
                    n.e(250478),
                    n.e(366651),
                    n.e(303730),
                    n.e(981237),
                    n.e(957506),
                    n.e(97210),
                    n.e(329004),
                    n.e(636652),
                    n.e(472786),
                    n.e(689389),
                    n.e(260218),
                    n.e(362422),
                    n.e(789573),
                    n.e(935948),
                    n.e(732272),
                    n.e(236946),
                    n.e(401518),
                    n.e(593020),
                    n.e(692639),
                    n.e(334119),
                    n.e(890480),
                    n.e(440963),
                    n.e(766031),
                    n.e(394317),
                    n.e(338720),
                    n.e(12762),
                    n.e(304329),
                    n.e(895008),
                    n.e(633428),
                ]).then(n.bind(n, 464319));
                return (n) => (0, a.jsx)(l, { ...n, clips: e, analyticsLocations: w, onShared: S });
            },
            { stackingBehavior: "stack", modalKey: i.aU },
        );
    return Promise.resolve();
}
n(652215);
