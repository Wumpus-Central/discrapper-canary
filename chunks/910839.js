n.d(t, { A: () => eA });
var i = n(477900),
    r = n(582128),
    a = n(192308),
    s = n(73153),
    l = n(272355),
    o = n(499466),
    d = n(233470),
    u = n(260498),
    c = n(793322),
    _ = n(174768),
    E = n(503698),
    f = n.n(E),
    A = n(855986),
    h = n(646514),
    I = n(28863),
    p = n(834730),
    m = n(866665),
    g = n(559106),
    T = n(7689),
    S = n(475825),
    N = n(234103),
    C = n(442433),
    O = n(390435),
    R = n(775121),
    y = n(662090);
let L = (0, n(600975).C)({
    kind: "user",
    id: "2021-02_staff_qc_debugging",
    label: "Display QS scores in results. Not a real experiment",
    defaultConfig: { showScores: !1 },
    treatments: [{ id: 1, label: "Show scores in QS results", config: { showScores: !0 } }],
});
var b = n(12351),
    D = n(915089),
    v = n(719067),
    P = n(858760),
    M = n(734057),
    U = n(458294),
    w = n(71393),
    G = n(290863),
    x = n(217366),
    k = n(309010),
    F = n(607567),
    B = n(234320),
    V = n(203982),
    H = n(975571),
    j = n(320264),
    W = n(615300),
    Y = n(451988),
    K = n(844222),
    $ = n(652215),
    z = n(146587),
    X = n(188854);
let q = { friction: 15, tension: 100 };
class Q extends r.PureComponent {
    state = { shown: !1, translateY: new W.A.Value(0) };
    static contextType = K.C;
    rootRef = r.createRef();
    focusTimeout = new Y.Ep();
    componentDidMount() {
        (this.setState({ shown: !0 }), V._.subscribe($.jej.QUICKSWITCHER_RESULT_FOCUS, this.handleResultFocus));
    }
    componentWillUnmount() {
        (this.focusTimeout.stop(), V._.unsubscribe($.jej.QUICKSWITCHER_RESULT_FOCUS, this.handleResultFocus));
    }
    componentDidUpdate() {
        let { hasQuery: e } = this.props;
        e || this.springTo(0);
    }
    handleResultFocus = (e) => {
        let { node: t } = e;
        this.focusTimeout.start(1, () => {
            if (this.props.hasQuery && null != t && null != this.rootRef.current) {
                let { top: e } = this.rootRef.current.getBoundingClientRect(),
                    { top: n } = t.getBoundingClientRect(),
                    i = Math.abs(e - n);
                this.springTo(i - 118 + 9);
            } else this.springTo(0);
        });
    };
    springTo(e) {
        let { reducedMotion: t } = this.context;
        !0 !== t.enabled && W.A.spring(this.state.translateY, { toValue: Math.min(e, 250), ...q }).start();
    }
    renderArrowGroup(e) {
        return (0, i.jsxs)("div", {
            className: f()(X.XN, e),
            children: [
                (0, i.jsx)(W.A.div, {
                    className: f()(X.Hf, X.xM),
                    style: this.getStyle(),
                    children: (0, i.jsx)("img", { alt: "", src: n(824829), className: X.D6 }),
                }),
                (0, i.jsx)("div", {
                    className: f()(X.Hf, X.JM),
                    children: (0, i.jsx)("img", { alt: "", src: n(162206), className: X.D6 }),
                }),
                (0, i.jsx)("div", {
                    className: f()(X.Hf, X.QJ),
                    children: (0, i.jsx)("img", { alt: "", src: n(298607), className: X.D6 }),
                }),
            ],
        });
    }
    renderContent() {
        return (0, i.jsxs)("div", {
            className: X.fi,
            children: [
                (0, i.jsx)("div", { className: X.Iv, children: z.intl.string(z.t.Mp0IGK) }),
                (0, i.jsx)("div", { className: X.kp, children: z.intl.string(z.t["3CbpwH"]) }),
            ],
        });
    }
    render() {
        let { hasQuery: e } = this.props,
            { shown: t } = this.state;
        return (0, i.jsxs)("div", {
            ref: this.rootRef,
            className: f()(X.d$, { [X.SP]: t, [X.tG]: e }),
            children: [this.renderContent(), this.renderArrowGroup(X.__invalid_left), this.renderArrowGroup(X.pG)],
        });
    }
    getStyle() {
        let { reducedMotion: e } = this.context;
        return !0 === e.enabled
            ? {}
            : {
                  opacity: 1,
                  transform: [
                      {
                          translateY: this.state.translateY.interpolate({
                              inputRange: [0, 250],
                              outputRange: ["0px", "250px"],
                          }),
                      },
                      { translateZ: 0 },
                  ],
              };
    }
}
var J = n(873040),
    Z = n(319593),
    ee = n(678436),
    et = n(736541);
let en = parseFloat(h.A.space.PX_40);
function ei() {
    return (0, i.jsxs)("div", {
        className: ee.p$,
        children: [
            (0, i.jsx)("div", { className: ee.lv, children: z.intl.string(z.t.bpbATE) }),
            (0, i.jsx)("div", {
                className: ee.PA,
                children: (0, i.jsx)(I.Anchor, {
                    href: H.A.getArticleURL($.MVz.QUICK_SWITCHER_TUTORIAL),
                    children: z.intl.string(z.t["4iPfEO"]),
                }),
            }),
        ],
    });
}
class er extends r.Component {
    static defaultProps = { unread: !1 };
    render() {
        let e = w.A.getGuild(this.props.channel.guild_id);
        return (0, i.jsx)(j.c3, {
            ...this.props,
            children: (0, i.jsx)(p.E, {
                variant: "body-sm/medium",
                color: "none",
                className: ee.MD,
                children: null != e ? e.name : null,
            }),
        });
    }
}
let ea = A.Ay.connectStores([x.Ay, M.A], (e) => {
        let { channel: t } = e;
        return {
            unread: x.Ay.hasUnread(t.id),
            mentions: x.Ay.getMentionCount(t.id),
            isMentionLowImportance: x.Ay.getIsMentionLowImportance(t.id),
            category: M.A.getChannel(t.parent_id),
        };
    })(er),
    es = A.Ay.connectStores([F.Ay], (e) => {
        let { channel: t } = e;
        if (null == t.guild_id)
            throw Error("ConnectedVoiceChannel - somehow we got a voice channel with no guild_id...");
        return { voiceStates: F.Ay.getVoiceStates(t.guild_id)[t.id] };
    })(er),
    el = A.Ay.connectStores([U.default], (e) => {
        let { guild: t } = e;
        return { unread: U.default.hasUnread(t.id) };
    })(j.OS),
    eo = A.Ay.connectStores([x.Ay, G.A], (e) => {
        let { channel: t } = e,
            n = null,
            i = G.A.getState().statuses;
        return (
            t.recipients?.some((e) => i[e] === $.clD.ONLINE) && (n = $.clD.ONLINE),
            { mentions: x.Ay.getMentionCount(t.id), status: n }
        );
    })(j.nG),
    ed = A.Ay.connectStores([M.A, x.Ay, G.A], (e) => {
        let { user: t } = e,
            n = M.A.getDMFromUserId(t.id);
        return {
            mentions: null != n ? x.Ay.getMentionCount(n) : 0,
            status: G.A.getStatus(t.id),
            isMobile: G.A.isMobileOnline(t.id),
        };
    })(j.KJ);
function eu(e, t, n) {
    return (0, i.jsx)(
        m.m,
        { __unsupportedReactNodeAsText: n, children: (0, i.jsx)("span", { className: ee.ZT, children: t }) },
        e,
    );
}
class ec extends r.PureComponent {
    scrollerRef = r.createRef();
    inputRef = r.createRef();
    _listId = (0, D.Ld)();
    _tempKeybinds = null;
    state = { query: this.props.query, mouseFocusDisabled: !0 };
    componentDidMount() {
        let e = { ...O.w };
        ((this._tempKeybinds = e), R.A.disable(), R.A.enableTemp(e));
    }
    componentWillUnmount() {
        null != this._tempKeybinds && (R.A.disableTemp(this._tempKeybinds), (this._tempKeybinds = null));
    }
    componentDidUpdate(e, t) {
        let { mouseFocusDisabled: n, query: i } = this.state,
            { selectedIndex: r } = this.props,
            { current: a } = this.scrollerRef;
        if (null != a) {
            if (i !== t.query) a.scrollTo({ to: 0 });
            else if (n && r >= 0)
                if (this.props.twoLineRows) {
                    let [e, t] = a.getScrollPosition(0, r);
                    a.scrollIntoViewRect({ start: e - en, end: e + t + 14 });
                } else a.scrollToIndex({ section: 0, row: r, padding: parseFloat(h.A.space.PX_10) });
        }
    }
    close() {
        (0, c.jD)();
    }
    search(e) {
        (this.setState({ query: e }), (0, c.$P)(e));
    }
    handleInputChange = () => {
        let { current: e } = this.inputRef;
        null != e && this.search(e.value);
    };
    handleMouseMove = () => {
        let { mouseFocusDisabled: e } = this.state;
        !1 !== e && this.setState({ mouseFocusDisabled: !1 });
    };
    focusResult = (e) => {
        this.state.mouseFocusDisabled || (0, c.wf)(this.props.results.indexOf(e));
    };
    selectResult = (e) => {
        (0, c.F6)(e, this.props.queryMode === y.rD.TEXT_CHANNEL);
    };
    handleContextMenu = (e) => {
        let t = this.props.results[this.props.selectedIndex];
        switch (t.type) {
            case y.rD.GUILD:
                return (0, C.L3)(e, async () => {
                    let { default: e } = await Promise.all([
                        n.e(35316),
                        n.e(248994),
                        n.e(102717),
                        n.e(562772),
                        n.e(602096),
                        n.e(24312),
                        n.e(361922),
                        n.e(179028),
                        n.e(118556),
                        n.e(874899),
                        n.e(493888),
                        n.e(150615),
                        n.e(295570),
                        n.e(301850),
                        n.e(936875),
                        n.e(862179),
                        n.e(722784),
                        n.e(326794),
                        n.e(906470),
                        n.e(564787),
                        n.e(923981),
                        n.e(317446),
                        n.e(71866),
                        n.e(891473),
                        n.e(101105),
                        n.e(263406),
                        n.e(1955),
                        n.e(341161),
                        n.e(410526),
                        n.e(202985),
                        n.e(603619),
                        n.e(175927),
                        n.e(470126),
                        n.e(227853),
                        n.e(286615),
                        n.e(735042),
                        n.e(311541),
                        n.e(795854),
                        n.e(870088),
                        n.e(118995),
                        n.e(571163),
                        n.e(586662),
                        n.e(831377),
                        n.e(709976),
                        n.e(672224),
                        n.e(953343),
                        n.e(279774),
                        n.e(763945),
                        n.e(261204),
                        n.e(686731),
                        n.e(807432),
                        n.e(873532),
                        n.e(590088),
                        n.e(807003),
                        n.e(46083),
                        n.e(889957),
                        n.e(244289),
                        n.e(736663),
                        n.e(361243),
                        n.e(419121),
                        n.e(489020),
                        n.e(919789),
                        n.e(669130),
                        n.e(802890),
                        n.e(82937),
                        n.e(987221),
                        n.e(157064),
                        n.e(156957),
                        n.e(918786),
                        n.e(701335),
                        n.e(257935),
                        n.e(724086),
                        n.e(358937),
                        n.e(448738),
                        n.e(206189),
                        n.e(804439),
                        n.e(795345),
                        n.e(894292),
                        n.e(153302),
                        n.e(88683),
                        n.e(239204),
                        n.e(619747),
                        n.e(972281),
                        n.e(307107),
                        n.e(896622),
                        n.e(466592),
                        n.e(73946),
                        n.e(228271),
                        n.e(130708),
                        n.e(847445),
                        n.e(547510),
                        n.e(966366),
                        n.e(983513),
                        n.e(76928),
                        n.e(699250),
                        n.e(528311),
                        n.e(411938),
                        n.e(653383),
                        n.e(331918),
                        n.e(888075),
                        n.e(9796),
                        n.e(952068),
                        n.e(768289),
                        n.e(772565),
                        n.e(994542),
                        n.e(255439),
                        n.e(228263),
                        n.e(533781),
                        n.e(328276),
                        n.e(461815),
                        n.e(524434),
                        n.e(653294),
                        n.e(672402),
                        n.e(226229),
                        n.e(118994),
                        n.e(516497),
                        n.e(24774),
                        n.e(670870),
                        n.e(684231),
                        n.e(570690),
                        n.e(886631),
                        n.e(435860),
                        n.e(426782),
                        n.e(406322),
                        n.e(942571),
                        n.e(464759),
                        n.e(763343),
                        n.e(194704),
                        n.e(224529),
                        n.e(604865),
                        n.e(270520),
                        n.e(384054),
                        n.e(731841),
                        n.e(544242),
                        n.e(816348),
                        n.e(165291),
                        n.e(109383),
                        n.e(216804),
                        n.e(531996),
                        n.e(301815),
                        n.e(10985),
                        n.e(171206),
                        n.e(546547),
                        n.e(102075),
                        n.e(828178),
                        n.e(45036),
                        n.e(480889),
                        n.e(434683),
                        n.e(65078),
                        n.e(505928),
                        n.e(752657),
                        n.e(747973),
                        n.e(314001),
                        n.e(885251),
                        n.e(857871),
                        n.e(529366),
                        n.e(752924),
                        n.e(849162),
                        n.e(660201),
                        n.e(770925),
                        n.e(179301),
                        n.e(918347),
                        n.e(102247),
                        n.e(689521),
                        n.e(237403),
                        n.e(942305),
                        n.e(147637),
                        n.e(84993),
                        n.e(567843),
                        n.e(151911),
                        n.e(619079),
                        n.e(553627),
                        n.e(887141),
                        n.e(736919),
                        n.e(440636),
                        n.e(568960),
                        n.e(728431),
                        n.e(790484),
                        n.e(631323),
                        n.e(464452),
                        n.e(686398),
                        n.e(714144),
                        n.e(458855),
                        n.e(305161),
                        n.e(746470),
                        n.e(923556),
                        n.e(17256),
                        n.e(849071),
                        n.e(385504),
                        n.e(331696),
                        n.e(782963),
                        n.e(867138),
                        n.e(806391),
                        n.e(880472),
                        n.e(66462),
                        n.e(214566),
                        n.e(84961),
                        n.e(424216),
                        n.e(842429),
                        n.e(674),
                        n.e(657874),
                        n.e(185661),
                        n.e(57358),
                        n.e(150183),
                        n.e(401992),
                        n.e(542071),
                        n.e(172413),
                        n.e(145006),
                        n.e(954811),
                        n.e(156912),
                        n.e(249169),
                        n.e(754596),
                        n.e(191601),
                        n.e(232e3),
                        n.e(21486),
                        n.e(269473),
                        n.e(622936),
                        n.e(45268),
                        n.e(291532),
                        n.e(3069),
                        n.e(164716),
                        n.e(192243),
                        n.e(18420),
                        n.e(655327),
                        n.e(335532),
                        n.e(138545),
                        n.e(536490),
                        n.e(771137),
                        n.e(403655),
                        n.e(892912),
                        n.e(952817),
                        n.e(877730),
                        n.e(611899),
                        n.e(527552),
                        n.e(903758),
                        n.e(614866),
                        n.e(96922),
                        n.e(213704),
                        n.e(487873),
                        n.e(765626),
                        n.e(683302),
                        n.e(660608),
                        n.e(744554),
                        n.e(118203),
                        n.e(331212),
                        n.e(638259),
                        n.e(635958),
                        n.e(207998),
                        n.e(683621),
                        n.e(711162),
                        n.e(684119),
                        n.e(275179),
                        n.e(242517),
                        n.e(19385),
                        n.e(692811),
                        n.e(665509),
                        n.e(70379),
                        n.e(417333),
                        n.e(736058),
                        n.e(62052),
                        n.e(230305),
                        n.e(863232),
                        n.e(332447),
                        n.e(11301),
                        n.e(544571),
                        n.e(959880),
                        n.e(77333),
                        n.e(850947),
                        n.e(910471),
                        n.e(813451),
                        n.e(430858),
                        n.e(364827),
                        n.e(16034),
                        n.e(399082),
                        n.e(942374),
                        n.e(827789),
                        n.e(960235),
                        n.e(486137),
                        n.e(646284),
                        n.e(733115),
                        n.e(80421),
                        n.e(206027),
                        n.e(393336),
                        n.e(830228),
                        n.e(393471),
                        n.e(637492),
                        n.e(198329),
                        n.e(752278),
                        n.e(678157),
                        n.e(755936),
                        n.e(147662),
                        n.e(990067),
                        n.e(385154),
                        n.e(130795),
                        n.e(313537),
                        n.e(953665),
                        n.e(397270),
                        n.e(406222),
                        n.e(761597),
                        n.e(869316),
                        n.e(373122),
                        n.e(221856),
                        n.e(686367),
                        n.e(971508),
                        n.e(397451),
                        n.e(920913),
                        n.e(274501),
                        n.e(965152),
                        n.e(692990),
                        n.e(305834),
                        n.e(723625),
                        n.e(745959),
                        n.e(858529),
                        n.e(599411),
                        n.e(481987),
                        n.e(595653),
                        n.e(958038),
                        n.e(719466),
                        n.e(832728),
                        n.e(406174),
                        n.e(27355),
                        n.e(126437),
                        n.e(481647),
                        n.e(749248),
                        n.e(713708),
                        n.e(704434),
                        n.e(776273),
                        n.e(900361),
                        n.e(913823),
                        n.e(282833),
                        n.e(21921),
                        n.e(572963),
                        n.e(811310),
                        n.e(391763),
                        n.e(942724),
                        n.e(161275),
                        n.e(761253),
                        n.e(844780),
                        n.e(763096),
                        n.e(356675),
                        n.e(676418),
                        n.e(940258),
                        n.e(838090),
                        n.e(858164),
                        n.e(362274),
                        n.e(857467),
                        n.e(331549),
                        n.e(977547),
                        n.e(570849),
                        n.e(45072),
                        n.e(139970),
                        n.e(173764),
                        n.e(554241),
                        n.e(430689),
                        n.e(41250),
                        n.e(780262),
                        n.e(132737),
                        n.e(521930),
                        n.e(203930),
                        n.e(166495),
                        n.e(890440),
                        n.e(308555),
                        n.e(885434),
                        n.e(599201),
                        n.e(586127),
                        n.e(508371),
                        n.e(571210),
                        n.e(854622),
                        n.e(188379),
                        n.e(470068),
                        n.e(344502),
                        n.e(836863),
                        n.e(179049),
                        n.e(37977),
                        n.e(606949),
                        n.e(655708),
                        n.e(146070),
                        n.e(867767),
                        n.e(203589),
                        n.e(590365),
                        n.e(88342),
                        n.e(647177),
                        n.e(989088),
                        n.e(600607),
                        n.e(136149),
                        n.e(688047),
                        n.e(870663),
                        n.e(817989),
                        n.e(88599),
                        n.e(177102),
                        n.e(783276),
                        n.e(147626),
                        n.e(613867),
                        n.e(741678),
                        n.e(689393),
                        n.e(311802),
                        n.e(727779),
                        n.e(668802),
                        n.e(412743),
                        n.e(631358),
                        n.e(717602),
                        n.e(644193),
                        n.e(459414),
                        n.e(437065),
                        n.e(891585),
                        n.e(277016),
                        n.e(636373),
                        n.e(382465),
                        n.e(294857),
                        n.e(474488),
                        n.e(89190),
                        n.e(15481),
                        n.e(432209),
                        n.e(952548),
                        n.e(632756),
                        n.e(893917),
                        n.e(491793),
                        n.e(335395),
                        n.e(882777),
                        n.e(214285),
                        n.e(945413),
                        n.e(402026),
                        n.e(163235),
                        n.e(244450),
                        n.e(564850),
                        n.e(941040),
                        n.e(124791),
                        n.e(648344),
                        n.e(170104),
                        n.e(889638),
                        n.e(553984),
                        n.e(943780),
                        n.e(902564),
                        n.e(809489),
                        n.e(782969),
                        n.e(265914),
                        n.e(704727),
                        n.e(374916),
                        n.e(248330),
                        n.e(803332),
                        n.e(373004),
                        n.e(13974),
                        n.e(938149),
                        n.e(408362),
                        n.e(490188),
                        n.e(852617),
                        n.e(737021),
                        n.e(775951),
                        n.e(305474),
                        n.e(874342),
                        n.e(533015),
                        n.e(976516),
                        n.e(400501),
                        n.e(508469),
                        n.e(985794),
                        n.e(253220),
                        n.e(695358),
                        n.e(767837),
                        n.e(493344),
                        n.e(936614),
                        n.e(938813),
                        n.e(996868),
                        n.e(908834),
                        n.e(368062),
                        n.e(252552),
                        n.e(667092),
                        n.e(608032),
                        n.e(480436),
                        n.e(859991),
                        n.e(709371),
                        n.e(967874),
                        n.e(599719),
                        n.e(288738),
                        n.e(676156),
                        n.e(823300),
                        n.e(258398),
                        n.e(916758),
                        n.e(390213),
                        n.e(356664),
                        n.e(652212),
                        n.e(490010),
                        n.e(531741),
                        n.e(152377),
                        n.e(465157),
                        n.e(660249),
                        n.e(440142),
                        n.e(299854),
                        n.e(939171),
                        n.e(612287),
                        n.e(770182),
                        n.e(720064),
                        n.e(506620),
                        n.e(733416),
                        n.e(658216),
                        n.e(683464),
                        n.e(903714),
                        n.e(664981),
                        n.e(417048),
                        n.e(305557),
                        n.e(455039),
                        n.e(321640),
                        n.e(938579),
                        n.e(556868),
                        n.e(36227),
                        n.e(144141),
                        n.e(226863),
                        n.e(230129),
                        n.e(460773),
                        n.e(93907),
                        n.e(144472),
                        n.e(848625),
                        n.e(92295),
                        n.e(208018),
                        n.e(589916),
                        n.e(739840),
                        n.e(458273),
                        n.e(163069),
                        n.e(883952),
                        n.e(159957),
                        n.e(312466),
                        n.e(713567),
                        n.e(229666),
                        n.e(414591),
                        n.e(652111),
                        n.e(807476),
                        n.e(533518),
                        n.e(968763),
                        n.e(309004),
                        n.e(215920),
                        n.e(701553),
                        n.e(363430),
                        n.e(411353),
                        n.e(338601),
                        n.e(745267),
                        n.e(258709),
                        n.e(583518),
                        n.e(728136),
                        n.e(495861),
                        n.e(444567),
                        n.e(308674),
                        n.e(201243),
                        n.e(147540),
                        n.e(430997),
                        n.e(151820),
                        n.e(97009),
                        n.e(935072),
                        n.e(695170),
                        n.e(276297),
                        n.e(365011),
                        n.e(269786),
                        n.e(113945),
                        n.e(306441),
                        n.e(506045),
                        n.e(950535),
                        n.e(516988),
                        n.e(618706),
                        n.e(507775),
                        n.e(978046),
                        n.e(760989),
                        n.e(680029),
                        n.e(439089),
                        n.e(982730),
                        n.e(800872),
                        n.e(25572),
                        n.e(452531),
                        n.e(26001),
                        n.e(573330),
                        n.e(65393),
                        n.e(343116),
                        n.e(610943),
                        n.e(635864),
                        n.e(119454),
                        n.e(447864),
                        n.e(369501),
                        n.e(127659),
                        n.e(637038),
                        n.e(368530),
                        n.e(794704),
                        n.e(636002),
                        n.e(134504),
                        n.e(428235),
                        n.e(280098),
                        n.e(966016),
                        n.e(612449),
                        n.e(396854),
                        n.e(898358),
                        n.e(303710),
                        n.e(710727),
                        n.e(508263),
                        n.e(66580),
                        n.e(582486),
                        n.e(466147),
                        n.e(462984),
                        n.e(50342),
                        n.e(10622),
                        n.e(256373),
                        n.e(645830),
                        n.e(954310),
                        n.e(409391),
                        n.e(501888),
                        n.e(316494),
                        n.e(676821),
                        n.e(946051),
                        n.e(184621),
                        n.e(810262),
                        n.e(271203),
                        n.e(479971),
                        n.e(995602),
                        n.e(346313),
                        n.e(836681),
                        n.e(553203),
                        n.e(836483),
                        n.e(632607),
                        n.e(218489),
                        n.e(790516),
                        n.e(343233),
                        n.e(248985),
                        n.e(96200),
                        n.e(569468),
                        n.e(157513),
                        n.e(474940),
                        n.e(756684),
                        n.e(125964),
                        n.e(419690),
                        n.e(583827),
                        n.e(553683),
                        n.e(922297),
                        n.e(85053),
                        n.e(322274),
                        n.e(708364),
                        n.e(452823),
                        n.e(408268),
                        n.e(205896),
                        n.e(269178),
                        n.e(331203),
                        n.e(466913),
                        n.e(983947),
                        n.e(975076),
                        n.e(71719),
                        n.e(893767),
                        n.e(213848),
                        n.e(677602),
                        n.e(588307),
                        n.e(462500),
                        n.e(754456),
                        n.e(787478),
                        n.e(781998),
                        n.e(639855),
                        n.e(647011),
                        n.e(842935),
                        n.e(73091),
                        n.e(37786),
                        n.e(214530),
                        n.e(886692),
                        n.e(140019),
                        n.e(675933),
                        n.e(865191),
                        n.e(640753),
                        n.e(916373),
                        n.e(81398),
                        n.e(500399),
                        n.e(93685),
                        n.e(118504),
                        n.e(8458),
                        n.e(11810),
                        n.e(404332),
                        n.e(890152),
                        n.e(174337),
                        n.e(347871),
                        n.e(287973),
                        n.e(314863),
                        n.e(366154),
                        n.e(623386),
                        n.e(375428),
                        n.e(384951),
                        n.e(560165),
                        n.e(940661),
                        n.e(712390),
                        n.e(884063),
                        n.e(876401),
                        n.e(113446),
                        n.e(881349),
                        n.e(306410),
                        n.e(606053),
                        n.e(229030),
                        n.e(700201),
                        n.e(574534),
                        n.e(161309),
                        n.e(694529),
                        n.e(303807),
                        n.e(995210),
                        n.e(880718),
                        n.e(99809),
                        n.e(530995),
                        n.e(317699),
                        n.e(426690),
                        n.e(845322),
                        n.e(114748),
                        n.e(426386),
                        n.e(916434),
                        n.e(29360),
                        n.e(952831),
                        n.e(588860),
                    ]).then(n.bind(n, 587369));
                    return (n) => (0, i.jsx)(e, { ...n, guild: t.record, onSelect: c.jD, hideSettings: !0 });
                });
            case y.rD.TEXT_CHANNEL:
            case y.rD.VOICE_CHANNEL:
                let r = t.record,
                    a = w.A.getGuild(r.getGuildId());
                if (null == a) return;
                switch (r.type) {
                    case $.rbe.GUILD_TEXT:
                    case $.rbe.GUILD_ANNOUNCEMENT:
                    case $.rbe.GUILD_FORUM:
                    case $.rbe.GUILD_MEDIA:
                    case $.rbe.GUILD_APP:
                        return (0, C.L3)(e, async () => {
                            let { default: e } = await Promise.all([
                                n.e(926132),
                                n.e(399082),
                                n.e(393336),
                                n.e(893190),
                                n.e(146652),
                                n.e(391763),
                                n.e(763096),
                                n.e(356675),
                                n.e(491001),
                                n.e(375441),
                                n.e(967874),
                                n.e(288738),
                                n.e(676156),
                                n.e(603998),
                                n.e(916758),
                                n.e(356664),
                                n.e(947502),
                                n.e(343266),
                                n.e(550033),
                                n.e(417048),
                                n.e(965789),
                                n.e(412255),
                                n.e(935483),
                                n.e(63340),
                                n.e(309004),
                                n.e(363430),
                                n.e(443643),
                                n.e(741111),
                                n.e(150773),
                                n.e(241232),
                                n.e(626198),
                                n.e(430997),
                                n.e(151820),
                                n.e(97009),
                                n.e(127671),
                                n.e(379995),
                                n.e(381821),
                                n.e(697367),
                                n.e(544058),
                                n.e(591377),
                                n.e(35723),
                                n.e(566378),
                                n.e(536478),
                                n.e(332009),
                                n.e(231140),
                                n.e(256372),
                                n.e(29542),
                                n.e(676821),
                                n.e(771150),
                                n.e(418545),
                                n.e(588251),
                                n.e(350695),
                                n.e(248804),
                                n.e(638114),
                                n.e(122574),
                                n.e(611036),
                            ]).then(n.bind(n, 823255));
                            return (t) => (0, i.jsx)(e, { ...t, channel: r, guild: a, onSelect: c.jD });
                        });
                    case $.rbe.GUILD_VOICE:
                    case $.rbe.GUILD_STAGE_VOICE:
                        return (0, C.L3)(e, async () => {
                            let { default: e } = await Promise.all([
                                n.e(926132),
                                n.e(399082),
                                n.e(393336),
                                n.e(869316),
                                n.e(893190),
                                n.e(146652),
                                n.e(391763),
                                n.e(491001),
                                n.e(375441),
                                n.e(676156),
                                n.e(603998),
                                n.e(947502),
                                n.e(343266),
                                n.e(550033),
                                n.e(417048),
                                n.e(965789),
                                n.e(412255),
                                n.e(935483),
                                n.e(63340),
                                n.e(309004),
                                n.e(150773),
                                n.e(430997),
                                n.e(97009),
                                n.e(379995),
                                n.e(544058),
                                n.e(591377),
                                n.e(35723),
                                n.e(566378),
                                n.e(256372),
                                n.e(29542),
                                n.e(316494),
                                n.e(419690),
                                n.e(300619),
                                n.e(465694),
                                n.e(13107),
                                n.e(248804),
                                n.e(808540),
                                n.e(318663),
                                n.e(599990),
                                n.e(293340),
                            ]).then(n.bind(n, 428631));
                            return (t) => (0, i.jsx)(e, { ...t, channel: r, guild: a, onSelect: c.jD });
                        });
                    case $.rbe.ANNOUNCEMENT_THREAD:
                    case $.rbe.PUBLIC_THREAD:
                    case $.rbe.PRIVATE_THREAD:
                        return (0, C.L3)(e, async () => {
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
                                n.e(965789),
                                n.e(412255),
                                n.e(63340),
                                n.e(896804),
                                n.e(97009),
                                n.e(697367),
                                n.e(536478),
                                n.e(231140),
                                n.e(771150),
                                n.e(703869),
                                n.e(426760),
                                n.e(420105),
                            ]).then(n.bind(n, 949488));
                            return (t) => (0, i.jsx)(e, { ...t, channel: r, onSelect: c.jD });
                        });
                    case $.rbe.GUILD_STORE:
                        return (0, C.L3)(e, async () => {
                            let { default: e } = await Promise.all([
                                n.e(926132),
                                n.e(603998),
                                n.e(412255),
                                n.e(63340),
                                n.e(309004),
                                n.e(430997),
                                n.e(379995),
                                n.e(544058),
                                n.e(715669),
                            ]).then(n.bind(n, 313140));
                            return (t) => (0, i.jsx)(e, { ...t, channel: r, guild: a, onSelect: c.jD });
                        });
                    case $.rbe.GUILD_DIRECTORY:
                        return (0, C.L3)(e, async () => {
                            let { default: e } = await Promise.all([
                                n.e(926132),
                                n.e(430997),
                                n.e(379995),
                                n.e(729559),
                            ]).then(n.bind(n, 994058));
                            return (t) => (0, i.jsx)(e, { ...t, channel: r });
                        });
                }
                break;
            case y.rD.GROUP_DM:
                return (0, C.L3)(e, async () => {
                    let { default: e } = await Promise.all([
                        n.e(926132),
                        n.e(393336),
                        n.e(893190),
                        n.e(146652),
                        n.e(391763),
                        n.e(491001),
                        n.e(375441),
                        n.e(947502),
                        n.e(965789),
                        n.e(935483),
                        n.e(150773),
                        n.e(97009),
                        n.e(368530),
                        n.e(566378),
                        n.e(17244),
                        n.e(153416),
                        n.e(760200),
                    ]).then(n.bind(n, 4027));
                    return (n) =>
                        (0, i.jsx)(e, {
                            ...n,
                            channel: t.record,
                            selected: k.Ay.getChannelId() === t.record.id,
                            onSelect: c.jD,
                        });
                });
            case y.rD.USER:
                return (0, C.L3)(e, async () => {
                    let { default: e } = await Promise.all([
                        n.e(790484),
                        n.e(463317),
                        n.e(399082),
                        n.e(869316),
                        n.e(723625),
                        n.e(776273),
                        n.e(893190),
                        n.e(189673),
                        n.e(797558),
                        n.e(576432),
                        n.e(229787),
                        n.e(451162),
                        n.e(576665),
                        n.e(624198),
                        n.e(417048),
                        n.e(532418),
                    ]).then(n.bind(n, 668569));
                    return (n) => (0, i.jsx)(e, { ...n, user: t.record, onSelect: c.jD });
                });
        }
    };
    handleKeyDown = (e) => {
        (!1 === this.state.mouseFocusDisabled && this.setState({ mouseFocusDisabled: !0 }),
            (0, Z.W)(e, {
                query: this.state.query,
                results: this.props.results,
                selectedIndex: this.props.selectedIndex,
                onSearch: (e) => this.search(e),
                onDismiss: c.jD,
                onSelectIndex: c.wf,
                onAltEnter: this.handleContextMenu,
                onPick: (e, t) => {
                    (t.metaKey || t.ctrlKey) && (0, P.Z6)("QuickSwitcher") ? (0, c.$U)(e) : this.selectResult(e);
                },
            }));
    };
    handleGlobalPaste = (e) => {
        let { event: t } = e,
            n = t.clipboardData?.getData("text");
        null != n &&
            (t.preventDefault(),
            t.stopPropagation(),
            this.search(this.state.query + n),
            this.inputRef.current?.focus());
    };
    renderInput() {
        let { selectedIndex: e, results: t, twoLineRows: n } = this.props,
            { query: r } = this.state,
            a = t.length > 0 && "" !== r,
            s = (0, i.jsx)(g.vN, {
                children: (0, i.jsx)("input", {
                    className: f()(ee.hF, et["body-lg/normal"]),
                    "aria-label": z.intl.string(z.t.ZvKwYa),
                    ref: this.inputRef,
                    type: "text",
                    role: "combobox",
                    "aria-controls": this._listId,
                    "aria-expanded": a,
                    "aria-activedescendant": a ? this.getRowId(e) : void 0,
                    "aria-autocomplete": "list",
                    placeholder: z.intl.string(z.t.VtvewW),
                    onChange: this.handleInputChange,
                    onKeyDown: this.handleKeyDown,
                    value: this.state.query,
                    spellCheck: !1,
                    autoFocus: !0,
                }),
            });
        return (0, i.jsxs)(i.Fragment, {
            children: [
                (0, i.jsx)(B.EG, { event: $.jej.GLOBAL_CLIPBOARD_PASTE, handler: this.handleGlobalPaste }),
                n
                    ? (0, i.jsxs)("div", {
                          className: ee.Rt,
                          children: [
                              (0, i.jsx)(T.MagnifyingGlassIcon, {
                                  size: "refresh_sm",
                                  color: "currentColor",
                                  className: ee.qc,
                              }),
                              s,
                          ],
                      })
                    : s,
            ],
        });
    }
    renderSection() {
        return null;
    }
    renderResults() {
        let e = () => {
            let { query: e } = this.state,
                { results: t } = this.props;
            if (0 === t.length && e.length > 0) return (0, i.jsx)(ei, {});
            if (0 === t.length) return null;
            let n = this.props.twoLineRows ? S.OZ : S.Ei;
            return (0, i.jsx)(n, {
                innerId: this._listId,
                innerRole: "listbox",
                "aria-label": z.intl.string(z.t.Wef5Do),
                ref: this.scrollerRef,
                sectionHeight: 0,
                rowHeight: this.props.twoLineRows ? this.getTwoLineRowHeight : 34,
                paddingBottom: this.props.twoLineRows ? 14 : 10,
                sections: [t.length],
                className: ee.XG,
                renderRow: this.renderRow,
                renderSection: this.renderSection,
            });
        };
        return (0, i.jsx)("div", { className: ee.sN, children: e() });
    }
    focusNode(e) {
        V._.dispatch($.jej.QUICKSWITCHER_RESULT_FOCUS, { node: e });
    }
    getRowId(e) {
        return `quick-switcher-${this._listId}-item-${e}`;
    }
    getTwoLineRowHeight = (e, t) => (this.props.results[t]?.type !== y.rD.HEADER ? 50 : 0 === t ? 22 : 40);
    renderRow = (e) => {
        let { row: t } = e,
            n = this.props.results[t],
            { selectedIndex: r, twoLineRows: a } = this.props,
            { showScores: s } = L.getCurrentConfig({ location: "62f4be_1" }, { autoTrackExposure: !1 });
        if (a && n.type === y.rD.HEADER)
            return (0, i.jsx)(
                "div",
                {
                    role: "presentation",
                    className: 0 === t ? ee.Gh : ee.qz,
                    children: (0, i.jsx)(p.E, {
                        variant: "body-sm/medium",
                        color: "text-muted",
                        lineClamp: 1,
                        children: n.record.text,
                    }),
                },
                `${n.type}-${n.record.id}`,
            );
        if (a)
            return (0, i.jsx)(
                J.A,
                {
                    className: ee.DL,
                    id: this.getRowId(t),
                    focused: r >= 0 && t === r,
                    onClick: () => this.selectResult(n),
                    onMouseEnter: () => this.focusResult(n),
                    onFocus: this.focusNode,
                    onContextMenu: this.handleContextMenu,
                    result: n,
                    score: s ? n.score : void 0,
                },
                `${n.type}-${n.record.id}`,
            );
        switch (n.type) {
            case y.rD.HEADER:
                return (0, i.jsx)(j.Y9, { children: n.record.text }, `${n.type}-${n.record.id}`);
            case y.rD.TEXT_CHANNEL:
                return (0, i.jsx)(
                    ea,
                    {
                        id: this.getRowId(t),
                        focused: r >= 0 && t === r,
                        onClick: () => this.selectResult(n),
                        onMouseEnter: () => this.focusResult(n),
                        onFocus: this.focusNode,
                        onContextMenu: this.handleContextMenu,
                        channel: n.record,
                        score: s ? n.score : void 0,
                    },
                    `${n.type}-${n.record.id}`,
                );
            case y.rD.VOICE_CHANNEL:
                return (0, i.jsx)(
                    es,
                    {
                        id: this.getRowId(t),
                        focused: r >= 0 && t === r,
                        onClick: () => this.selectResult(n),
                        onMouseEnter: () => this.focusResult(n),
                        onFocus: this.focusNode,
                        onContextMenu: this.handleContextMenu,
                        channel: n.record,
                        score: s ? n.score : void 0,
                    },
                    `${n.type}-${n.record.id}`,
                );
            case y.rD.GUILD:
                return (0, i.jsx)(
                    el,
                    {
                        id: this.getRowId(t),
                        focused: r >= 0 && t === r,
                        onClick: () => this.selectResult(n),
                        onMouseEnter: () => this.focusResult(n),
                        onFocus: this.focusNode,
                        onContextMenu: this.handleContextMenu,
                        guild: n.record,
                        inlineLabel: z.intl.string(z.t["5qyruI"]),
                        score: s ? n.score : void 0,
                    },
                    `${n.type}-${n.record.id}`,
                );
            case y.rD.USER:
                return (0, i.jsx)(
                    ed,
                    {
                        id: this.getRowId(t),
                        focused: r >= 0 && t === r,
                        onClick: () => this.selectResult(n),
                        onMouseEnter: () => this.focusResult(n),
                        onFocus: this.focusNode,
                        onContextMenu: this.handleContextMenu,
                        user: n.record,
                        comparator: n.comparator,
                        score: s ? n.score : void 0,
                    },
                    `${n.type}-${n.record.id}`,
                );
            case y.rD.GROUP_DM:
                return (0, i.jsx)(
                    eo,
                    {
                        id: this.getRowId(t),
                        focused: r >= 0 && t === r,
                        onClick: () => this.selectResult(n),
                        onMouseEnter: () => this.focusResult(n),
                        onFocus: this.focusNode,
                        onContextMenu: this.handleContextMenu,
                        channel: n.record,
                        score: s ? n.score : void 0,
                    },
                    `${n.type}-${n.record.id}`,
                );
            case y.rD.APPLICATION:
                return (0, i.jsx)(
                    j.lg,
                    {
                        id: this.getRowId(t),
                        focused: r >= 0 && t === r,
                        onClick: () => this.selectResult(n),
                        onMouseEnter: () => this.focusResult(n),
                        onFocus: this.focusNode,
                        application: n.record,
                    },
                    `${n.type}-${n.record.id}`,
                );
            case y.rD.GAME_PROFILE:
                return (0, i.jsx)(
                    j.IH,
                    {
                        id: this.getRowId(t),
                        focused: r >= 0 && t === r,
                        onClick: () => this.selectResult(n),
                        onMouseEnter: () => this.focusResult(n),
                        onFocus: this.focusNode,
                        game: n.record,
                        inlineLabel: z.intl.string(z.t["9CHfCO"]),
                        children: (0, i.jsx)(v.A, { platforms: n.record.platformAvailability }),
                    },
                    `${n.type}-${n.record.id}`,
                );
            case y.rD.LINK:
                return (0, i.jsx)(
                    j.N_,
                    {
                        focused: r >= 0 && t === r,
                        onClick: () => this.selectResult(n),
                        onMouseEnter: () => this.focusResult(n),
                        onFocus: this.focusNode,
                        onContextMenu: this.handleContextMenu,
                        link: n.record,
                        score: s ? n.score : void 0,
                        id: this.getRowId(t),
                    },
                    `${n.type}-${n.record.id}`,
                );
            case y.rD.IN_APP_NAVIGATION:
                return (0, i.jsx)(
                    j.vw,
                    {
                        focused: r >= 0 && t === r,
                        onClick: () => this.selectResult(n),
                        onMouseEnter: () => this.focusResult(n),
                        onFocus: this.focusNode,
                        onContextMenu: this.handleContextMenu,
                        navigationRecord: n.record,
                        score: s ? n.score : void 0,
                        id: this.getRowId(t),
                    },
                    `${n.type}-${n.record.id}`,
                );
            default:
                return null;
        }
    };
    renderProtip() {
        let e = {
            userSymbolHook: (e, t) => eu(t, y.AT.USER, z.intl.string(z.t.GQRCGn)),
            textChannelSymbolHook: (e, t) => eu(t, y.AT.TEXT_CHANNEL, z.intl.string(z.t.wrwhuZ)),
            voiceChannelSymbolHook: (e, t) => eu(t, y.AT.VOICE_CHANNEL, z.intl.string(z.t["jz+hJp"])),
            guildSymbolHook: (e, t) => eu(t, y.AT.GUILD, z.intl.string(z.t.WuwCWi)),
            helpdeskArticle: H.A.getArticleURL($.MVz.QUICK_SWITCHER_TUTORIAL),
        };
        return (0, i.jsx)(b.A, {
            className: f()(ee.PP, { [ee.ov]: this.state.query.length > 0 }),
            type: b.A.Types.INLINE,
            children: z.intl.format(z.t.BGHbLb, {
                ...e,
                gameProfileSymbolHook: (e, t) => eu(t, y.AT.GAME_PROFILE, z.intl.string(z.t.MfbDzS)),
            }),
        });
    }
    renderTutorial() {
        let { query: e } = this.state,
            { seenTutorial: t, results: n } = this.props;
        return t ? null : (0, i.jsx)(Q, { hasQuery: e.length > 0 && n.length > 0 });
    }
    render() {
        return (0, i.jsx)(N.d, {
            "aria-label": z.intl.string(z.t.ZvKwYa),
            size: "lg",
            transitionState: this.props.transitionState,
            onClose: this.props.onClose,
            children: (0, i.jsxs)("div", {
                className: f()(ee.rs, { [ee.GV]: this.props.twoLineRows }),
                onMouseMove: this.handleMouseMove,
                children: [this.renderInput(), this.renderResults(), this.renderProtip(), this.renderTutorial()],
            }),
        });
    }
}
function e_(e) {
    let t = (0, A.cf)([_.A], () => _.A.getProps()),
        n = (0, P.SU)("QuickSwitcherRows");
    return (0, i.jsx)(ec, { ...t, ...e, twoLineRows: n });
}
let eE = "QUICK_SWITCHER_MODAL_KEY";
class ef extends l.A {
    _initialize() {
        (s.h.subscribe("QUICKSWITCHER_SHOW", this.handleShow), s.h.subscribe("QUICKSWITCHER_HIDE", this.handleHide));
    }
    _terminate() {
        (s.h.unsubscribe("QUICKSWITCHER_SHOW", this.handleShow),
            s.h.unsubscribe("QUICKSWITCHER_HIDE", this.handleHide));
    }
    handleShow() {
        ((0, o.zN)("QuickSwitcherManager") &&
            "unattempted" === u.Ay.getOwnedProjectsFetchState() &&
            queueMicrotask(() => {
                "unattempted" === u.Ay.getOwnedProjectsFetchState() && (0, d.listMyProjects)();
            }),
            !_.A.isOpen() ||
                _.A.isTabPicker() ||
                (0, a.kB)(eE) ||
                (0, a.qf)((e) => (0, i.jsx)(e_, { ...e }), { modalKey: eE, instant: !0, onCloseCallback: c.jD }));
    }
    handleHide() {
        (0, a.Oo)(eE);
    }
}
let eA = new ef();
