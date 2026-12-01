var i = n(626584),
    r = n(723702),
    a = n(264572).hp;
n.d(
    t,
    {},
    {
        b: function (e) {
            let t = new i.A(`RPCServer:${e.name.toUpperCase()}GSI`),
                s = null,
                l = null,
                o = 0,
                d = null;
            function c() {
                return `/${e.name}-gsi-${e.channel}`;
            }
            function u(e, t) {
                (e.setHeader("Connection", "close"), e.writeHead(t), e.end());
            }
            return {
                getGsiPath: c,
                ensureGsiConfigInstalled: async function (i) {
                    e.isEnabled() &&
                        (null != d && (await d),
                        (d = (async () => {
                            if (!(0, r.uF)()) return;
                            if (!i) {
                                s = null;
                                let n = await e.deleteConfig();
                                t.info(`GSI config removal ${n ? "succeeded" : "failed"}`);
                                return;
                            }
                            let { default: a } = await Promise.all([
                                    n.e(86729),
                                    n.e(896691),
                                    n.e(447505),
                                    n.e(971156),
                                    n.e(260009),
                                    n.e(779367),
                                    n.e(552653),
                                    n.e(85427),
                                    n.e(66149),
                                    n.e(996969),
                                    n.e(281342),
                                    n.e(967850),
                                    n.e(545666),
                                    n.e(291329),
                                    n.e(64769),
                                    n.e(506933),
                                    n.e(992956),
                                    n.e(880150),
                                    n.e(490743),
                                    n.e(44141),
                                    n.e(428643),
                                    n.e(398384),
                                    n.e(630290),
                                    n.e(668756),
                                    n.e(60002),
                                    n.e(189423),
                                    n.e(415695),
                                    n.e(188259),
                                    n.e(715867),
                                    n.e(249938),
                                    n.e(213922),
                                    n.e(476662),
                                    n.e(253044),
                                    n.e(311913),
                                    n.e(799075),
                                    n.e(501095),
                                    n.e(977306),
                                    n.e(589302),
                                    n.e(847980),
                                    n.e(957251),
                                    n.e(306637),
                                    n.e(678749),
                                    n.e(327545),
                                    n.e(163466),
                                    n.e(234017),
                                    n.e(933373),
                                    n.e(206303),
                                    n.e(201074),
                                    n.e(879641),
                                    n.e(390430),
                                    n.e(110425),
                                    n.e(990185),
                                    n.e(266201),
                                    n.e(752704),
                                    n.e(56606),
                                    n.e(520218),
                                    n.e(738015),
                                    n.e(629972),
                                    n.e(307318),
                                    n.e(40791),
                                    n.e(358404),
                                    n.e(996907),
                                    n.e(428197),
                                    n.e(232731),
                                    n.e(759699),
                                    n.e(474172),
                                    n.e(363269),
                                    n.e(645499),
                                    n.e(438811),
                                    n.e(454048),
                                    n.e(508702),
                                    n.e(188941),
                                    n.e(300699),
                                    n.e(490028),
                                    n.e(990189),
                                    n.e(543039),
                                    n.e(976759),
                                    n.e(620506),
                                    n.e(221825),
                                    n.e(143613),
                                    n.e(901555),
                                    n.e(44561),
                                    n.e(110116),
                                    n.e(930758),
                                    n.e(776195),
                                    n.e(253729),
                                    n.e(593600),
                                    n.e(879315),
                                    n.e(234236),
                                    n.e(827708),
                                    n.e(266900),
                                    n.e(707826),
                                    n.e(948804),
                                    n.e(37085),
                                    n.e(890027),
                                    n.e(638221),
                                    n.e(809915),
                                    n.e(314243),
                                    n.e(851130),
                                    n.e(672727),
                                    n.e(417286),
                                    n.e(463095),
                                    n.e(190889),
                                    n.e(710911),
                                    n.e(27773),
                                    n.e(588940),
                                    n.e(401827),
                                    n.e(511527),
                                    n.e(927211),
                                    n.e(82367),
                                    n.e(717907),
                                    n.e(757598),
                                    n.e(361626),
                                    n.e(646506),
                                    n.e(61129),
                                    n.e(445124),
                                    n.e(76428),
                                    n.e(445421),
                                    n.e(783988),
                                    n.e(599141),
                                    n.e(133179),
                                    n.e(832823),
                                    n.e(776750),
                                    n.e(302008),
                                    n.e(761935),
                                    n.e(763070),
                                    n.e(292734),
                                    n.e(276863),
                                    n.e(87306),
                                    n.e(502018),
                                    n.e(128796),
                                    n.e(530943),
                                    n.e(441432),
                                    n.e(728633),
                                    n.e(344695),
                                    n.e(173547),
                                    n.e(35403),
                                    n.e(628439),
                                    n.e(964320),
                                    n.e(913376),
                                    n.e(570506),
                                    n.e(539620),
                                    n.e(225990),
                                    n.e(466322),
                                    n.e(951811),
                                    n.e(151016),
                                    n.e(591591),
                                    n.e(787672),
                                    n.e(555586),
                                    n.e(401590),
                                    n.e(226475),
                                    n.e(466354),
                                    n.e(349460),
                                    n.e(991991),
                                    n.e(123353),
                                    n.e(55348),
                                    n.e(967288),
                                    n.e(593176),
                                    n.e(76705),
                                    n.e(489218),
                                    n.e(165595),
                                    n.e(494768),
                                    n.e(674783),
                                    n.e(489949),
                                    n.e(912875),
                                    n.e(695881),
                                    n.e(858514),
                                    n.e(344265),
                                    n.e(621624),
                                    n.e(637721),
                                    n.e(332470),
                                    n.e(177104),
                                    n.e(486309),
                                    n.e(603341),
                                    n.e(413875),
                                    n.e(456003),
                                    n.e(466944),
                                    n.e(288004),
                                    n.e(231578),
                                    n.e(288705),
                                    n.e(661008),
                                    n.e(584605),
                                    n.e(106787),
                                ]).then(n.bind(n, 33006)),
                                l = a.getPort();
                            if (null == l) return void t.info("RPC server not ready yet; deferring GSI config install");
                            s = (await e.readToken()) ?? window.crypto.randomUUID().replace(/-/g, "");
                            let o = `http://127.0.0.1:${l}${c()}`;
                            try {
                                let n = await e.writeConfig(o, s);
                                t.info(`GSI config install ${n ? "succeeded" : "skipped"}`);
                            } catch (e) {
                                t.warn("GSI config install failed", e);
                            }
                        })()),
                        await d);
                },
                registerGsiHandler: function (e) {
                    ((l = e), (o = 0));
                },
                unregisterGsiHandler: function () {
                    l = null;
                },
                handleGsiRequest: function (e, n) {
                    let i = l;
                    if (null == i) return void u(n, 403);
                    if (null == s) return void u(n, 503);
                    let r = e.headers();
                    if (!(r["user-agent"] ?? "").startsWith("Valve/Steam HTTP Client")) return void u(n, 403);
                    let d = Number(r["content-length"] ?? 0 / 0);
                    if (!Number.isFinite(d) || d > 524288) return void u(n, 413);
                    let c = "",
                        _ = 0,
                        E = !1;
                    (e.on("data", (e) => {
                        if (E) return;
                        let t = String(e);
                        if ((_ += a.byteLength(t)) > 524288) {
                            ((E = !0), u(n, 413));
                            return;
                        }
                        c += t;
                    }),
                        e.on("error", () => {}),
                        e.on("end", () => {
                            let e;
                            if (!E) {
                                try {
                                    e = JSON.parse(c);
                                } catch (e) {
                                    u(n, 400);
                                    return;
                                }
                                if ("string" != typeof e?.auth?.token || e.auth.token !== s) {
                                    (++o >= 5 &&
                                        (t.warn("Too many bad GSI requests; unregistering handler for this session"),
                                        (l = null)),
                                        u(n, 401));
                                    return;
                                }
                                (n.writeHead(200), n.end());
                                try {
                                    i(e);
                                } catch (e) {
                                    t.warn("GSI payload handler threw", e);
                                }
                            }
                        }));
                },
            };
        },
    },
);
