n.d(t, {
    Ay: () => nb,
    v7: () => nx,
    uW: () => nI,
    Wh: () => ny,
    ck: () => nE,
    ml: () => ng,
    MD: () => nA,
    Sk: () => nC,
    NO: () => nm,
    Vu: () => nh,
    C: () => nf,
    Zx: () => nd,
    L0: () => nS,
    N_: () => np,
});
var l = n(477900),
    i = n(582128),
    r = n(503698),
    s = n.n(r),
    a = n(143236),
    o = n(284009),
    u = n.n(o),
    c = n(462180),
    d = n(607399),
    h = n(136722),
    m = n(855986),
    f = n(192308),
    p = n(559106),
    g = n(281595),
    x = n(465532),
    S = n(765671),
    y = n(775602),
    E = n(793574),
    C = n(688810),
    A = n(177640),
    I = n(989837),
    b = n(289873),
    N = n(268218),
    v = n(750506),
    T = n(60809),
    k = n(792996),
    j = n(836555);
let _ = { width: 500, height: T.$V },
    R = (0, N.Fe)({
        createPromise: () =>
            Promise.all([
                n.e(609019),
                n.e(237427),
                n.e(521332),
                n.e(896691),
                n.e(779367),
                n.e(992956),
                n.e(428643),
                n.e(630290),
                n.e(189423),
                n.e(49742),
                n.e(876400),
                n.e(24312),
                n.e(622936),
                n.e(216947),
                n.e(172727),
                n.e(460582),
                n.e(458098),
                n.e(826744),
                n.e(507528),
                n.e(834552),
                n.e(993103),
                n.e(508702),
                n.e(397270),
                n.e(879315),
                n.e(37085),
                n.e(890027),
                n.e(27773),
                n.e(349460),
                n.e(571210),
                n.e(88342),
                n.e(936320),
                n.e(132191),
                n.e(311802),
                n.e(698965),
                n.e(37977),
                n.e(538887),
                n.e(870663),
                n.e(437065),
                n.e(335395),
                n.e(636373),
                n.e(235313),
                n.e(230664),
                n.e(655708),
                n.e(454625),
                n.e(408362),
                n.e(371133),
                n.e(715038),
                n.e(252229),
                n.e(26617),
                n.e(522261),
                n.e(678195),
                n.e(583518),
                n.e(918024),
                n.e(341701),
                n.e(774021),
                n.e(752516),
                n.e(639163),
                n.e(499118),
                n.e(336611),
                n.e(706443),
                n.e(761764),
                n.e(241411),
                n.e(373267),
                n.e(915086),
                n.e(68974),
                n.e(556385),
                n.e(291220),
                n.e(155304),
                n.e(135621),
            ]).then(n.bind(n, 854379)),
        webpackId: 854379,
        renderLoader: () => (0, l.jsx)("div", { className: j.R4, style: _, children: (0, l.jsx)(b.y, {}) }),
    }),
    O = { height: T.$V },
    w = i.memo(function (e) {
        let { positionTargetRef: t, align: n, ...i } = e;
        return (0, l.jsx)("span", {
            style: T.sK,
            children: (0, l.jsx)(v.nE, {
                className: j.T8,
                targetRef: t,
                position: "top",
                align: n ?? "right",
                spacing: 24,
                autoInvert: !0,
                nudgeAlignIntoViewport: !0,
                clickTrap: !0,
                children: (e) => {
                    let { isPositioned: t } = e;
                    return (0, l.jsx)("section", {
                        className: j.V6,
                        role: "dialog",
                        style: O,
                        "aria-label": k.intl.string(k.t["3CNGLK"]),
                        children: t && (0, l.jsx)(R, { ...i }),
                    });
                },
            }),
        });
    });
var P = n(861382),
    L = n(435558),
    M = n.n(L),
    D = n(537652),
    U = n(155718),
    V = n(149468),
    F = n(927659),
    W = n(579940),
    G = n(962125),
    B = n(915089),
    K = n(850992),
    H = n(887695),
    z = n(286509),
    q = n(721768),
    Q = n(842209),
    $ = n(210978),
    Z = n(392054),
    X = n(168186),
    Y = n(866665),
    J = n(939249),
    ee = n(318845),
    et = n(664929),
    en = n(934305);
let el = [16, 8, 8, 8];
function ei(e) {
    let {
            className: t,
            channel: n,
            sections: r,
            activeCategoryIndex: a,
            filteredSectionId: o,
            onSectionClick: u,
            applicationCommandListRef: c,
        } = e,
        d = i.useRef(null),
        h = i.useCallback(
            (e, t) => {
                let n = 8;
                return (r[t + 1]?.type === Z.Hf.BUILT_IN && (n += 8), 32 + n);
            },
            [r],
        ),
        m = i.useCallback((e, t) => (t ? 8 * (r[e + 1]?.type !== Z.Hf.BUILT_IN) : 8 * (0 !== e)), [r]),
        f = i.useCallback(
            (e, t) => {
                let i = r[t];
                if (null == i) return;
                let s = (0, et.Rg)(i),
                    c = 4 * (i.type === Z.Hf.BUILT_IN),
                    d = 32 - 2 * c,
                    h = (0, l.jsx)(s, {
                        channel: n,
                        section: i,
                        isSelected: null != o ? i.id === o : a === t,
                        padding: c,
                        width: d,
                        height: d,
                        selectable: !0,
                    }),
                    m = i.type !== Z.Hf.BUILT_IN && t < r.length - 1 && r[t + 1].type === Z.Hf.BUILT_IN;
                return (0, l.jsxs)(
                    "div",
                    {
                        className: en.uW,
                        children: [
                            (0, l.jsx)(Y.m, {
                                text: i.name,
                                position: "right",
                                asContainer: !0,
                                children: (0, l.jsx)(J.D, {
                                    "aria-label": i.name,
                                    onClick: () => {
                                        u(i);
                                    },
                                    children: h,
                                }),
                            }),
                            m ? (0, l.jsx)("hr", { className: en.zQ }) : null,
                        ],
                    },
                    i.id,
                );
            },
            [a, n, u, r, o],
        );
    return 0 === r.length
        ? null
        : (0, l.jsx)("div", {
              className: s()(t, en.iE),
              children: (0, l.jsx)(ee.A, {
                  categoryListRef: d,
                  expressionsListRef: c,
                  store: K.LS,
                  categories: r,
                  className: en.p_,
                  renderCategoryListItem: f,
                  rowCount: r.length,
                  categoryHeight: h,
                  listPadding: el,
                  getScrollOffsetForIndex: m,
              }),
          });
}
var er = n(524007),
    es = n(73510),
    ea = n(652215),
    eo = n(643904);
let eu = [8, 8, 0, 8],
    ec = M().debounce(() => {
        (0, V.zV)(ea.HAw.APPLICATION_COMMAND_BROWSER_SCROLLED);
    }, 300);
function ed(e) {
    let { channel: t, canOnlyUseTextCommands: n, ref: r } = e,
        a = i.useRef(!1),
        o = i.useRef(0),
        [u, c] = i.useState(0),
        d = i.useRef(null),
        [h, m] = i.useState(!1),
        f = K.LS.useStore((e) => e.activeCategoryIndex);
    i.useEffect(() => {
        (0, V.zV)(ea.HAw.APPLICATION_COMMAND_BROWSER_OPENED);
    }, []);
    let {
            sectionDescriptors: p,
            activeSections: g,
            commandsByActiveSection: x,
            hasMoreAfter: S,
            commands: y,
            filteredSectionId: E,
            scrollDown: C,
            filterSection: A,
        } = Q.cu({
            context: { channel: t, type: "channel" },
            filters: { commandTypes: [U.kc.CHAT], builtIns: n ? $.n.ONLY_TEXT : $.n.ALLOW, applicationCommands: !n },
            options: { placeholderCount: 7, limit: 10, includeFrecency: !0 },
            allowFetch: !0,
        }),
        I = (0, H.Fk)({
            activeCategoryIndex: f,
            isScrolling: a,
            listRef: d,
            onActiveCategoryIndexChange: (e) => {
                let t = g[e];
                if (null != t) {
                    let e = p.findIndex((e) => e.id === t.id);
                    K.LS.setActiveCategoryIndex(e);
                }
            },
            scrollOffset: 20,
            searchQuery: "",
        });
    function b(e) {
        let t = g.length,
            n = x.reduce((e, t) => e + t.data.length, 0) - 7 * !!S;
        (S && e + 420 > 48 * t + 56 * n - 512 && C(), I(e), ec(), (o.current = e));
    }
    let N = i.useRef(b);
    (i.useEffect(() => {
        N.current = b;
    }),
        i.useEffect(() => {
            N.current(o.current);
        }, [y]));
    let v = i.useCallback((e) => (e !== g.length - 1 || S ? 16 : 0), [g.length, S]),
        T = x.map((e) => e.data.length);
    (i.useEffect(() => {
        null != d.current && h && null != u && d.current.scrollRowIntoView(u);
    }, [h, u]),
        i.useLayoutEffect(() => {
            null != E && d.current?.scrollToSectionTop(0);
        }, [y, E]));
    let j = i.useCallback(
            (e) => {
                e.id === E || e.id === es.Ik.FRECENCY ? (A(null), d.current?.scrollToSectionTop(0)) : A(e.id);
            },
            [A, E],
        ),
        _ = i.useCallback(
            (e, n, l) => {
                q.Gf({ channelId: t.id, command: e, section: n, location: Z.Oh.DISCOVERY, triggerSection: l });
            },
            [t.id],
        );
    i.useImperativeHandle(
        r,
        () => ({
            onTabOrEnter: (e) => {
                if (null == u) return !e && (c(0), !0);
                if (null == u) return !1;
                let t = 0,
                    n = 0;
                for (let e of x)
                    if (((t = n), u < (n += e.data.length))) {
                        let n = e.data[u - t],
                            l = p.find((e) => e.id === n.applicationId);
                        _(n, l, (0, X.$S)(e.section));
                        break;
                    }
                return !0;
            },
            onMoveSelection: (e) => {
                if (0 === y.length) return !0;
                let t = 7 * !!S,
                    n = y.length + t,
                    l = null == u ? 0 : u + e;
                return (l >= n ? (l = n - 1) : l < 0 && (l = 0), c(l), m(!0), !0);
            },
        }),
        [y.length, x, S, p, _, u],
    );
    let R = i.useCallback(
            (e) => {
                let n = g[e];
                if (null == n) return null;
                let i = (0, et.Rg)(n),
                    r = (0, l.jsx)(i, { channel: t, section: n, width: 16, height: 16, padding: 0 });
                return (0, l.jsx)(z.A, { className: eo.Km, icon: r, children: n.name }, e);
            },
            [t, g],
        ),
        O = i.useCallback(
            (e, t) => {
                let n = e === g.length - 1,
                    i = g[e],
                    { data: r } = x[e];
                return (0, l.jsxs)(
                    "ul",
                    {
                        role: "group",
                        "aria-label": i.name,
                        className: s()(eo.Wy, { [eo.YD]: n }),
                        children: [
                            t,
                            0 === r.length &&
                                (0, l.jsx)(D.A, {
                                    message: k.intl.format(k.t.WoQXT6, { applicationName: i.name }),
                                    className: eo.qK,
                                }),
                        ],
                    },
                    e,
                );
            },
            [g, x],
        ),
        w = i.useCallback(
            (e, n) => {
                let i = x[n.sectionIndex],
                    r = i.data[n.sectionRowIndex],
                    s = `${i.section.id}:${r?.id ?? e}`;
                if (
                    null == r ||
                    (i.section.id !== r.applicationId && i.section.id !== es.Ik.FRECENCY) ||
                    r.inputType === Z.y$.PLACEHOLDER
                )
                    return (0, l.jsx)(er.A, {}, s);
                let a = p.find((e) => e.id === r.applicationId);
                return (0, l.jsx)(
                    F.Ay.NewCommand,
                    {
                        index: e,
                        command: r,
                        channel: t,
                        className: eo.D5,
                        selected: u === e,
                        showImage: i.section.id !== r.applicationId,
                        section: a,
                        onClick: () => _(r, a, (0, X.$S)(i.section)),
                        onHover: () => {
                            (c(null), m(!1));
                        },
                    },
                    s,
                );
            },
            [t, x, _, p, u],
        ),
        P = (0, B.GV)();
    return (
        (0, W.gf)(P, !0, (0, F.aI)(u)),
        i.useEffect(
            () => () => {
                (0, W.nQ)();
            },
            [],
        ),
        (0, l.jsxs)(F.Ay, {
            id: P,
            className: eo.x9,
            innerClassName: eo.iE,
            onMouseDown: eh,
            children: [
                (0, l.jsx)(ei, {
                    className: eo.H$,
                    channel: t,
                    sections: p,
                    filteredSectionId: E,
                    activeCategoryIndex: f,
                    onSectionClick: j,
                    applicationCommandListRef: d,
                }),
                (0, l.jsx)(G.A, {
                    role: "listbox",
                    className: eo.p_,
                    listPadding: eu,
                    onScroll: b,
                    renderRow: w,
                    renderSection: O,
                    renderSectionHeader: R,
                    rowCount: g.length,
                    rowCountBySection: T,
                    rowHeight: 56,
                    sectionHeaderHeight: 32,
                    sectionMarginBottom: v,
                    ref: d,
                    stickyHeaders: !0,
                }),
            ],
        })
    );
}
function eh(e) {
    e.preventDefault();
}
var em = n(164636),
    ef = n(152210),
    ep = n(598071),
    eg = n(151271),
    ex = n(694922),
    eS = n(256265);
n(336807);
var ey = n(857071),
    eE = n(135621),
    eC = n(105330),
    eA = n(46653),
    eI = n(559908),
    eb = n(620141),
    eN = n(224964),
    ev = n(31408),
    eT = n(77183);
function ek(e) {
    let { editorHeight: t, textValue: n, channelId: l } = e,
        r = i.useRef(n),
        s = (0, eC.l)({ editorHeight: t }),
        a = (0, eN.A)(),
        o = (0, m.bG)([eI.Ay, eA.default], () => eI.Ay.isComboing(eA.default.getId(), l)),
        u = s?.left ?? 0,
        c = (s?.top ?? 0) - 16,
        d = 0 === n.length,
        h = i.useMemo(() => 0.05 > Math.random(), [d]);
    return (
        i.useEffect(() => {
            0 !== n.length && n !== r.current && o && (a.fire(u, c, h ? { sprite: eT.dR } : null), (r.current = n));
        }, [n, o, u, c, h, a]),
        null
    );
}
function ej(e) {
    return (0, l.jsx)(eb.A, { confettiLocation: ev.k.CHAT_INPUT, children: (0, l.jsx)(ek, { ...e }) });
}
var e_ = n(931664),
    eR = n(631576),
    eO = n(522602);
let ew = /(!|\.|;|,|-|\u2014|\u2013|\?|"|')/g,
    eP = /(\n|\t|\s)/g;
var eL = n(832628),
    eM = n(406704),
    eD = n(253932),
    eU = n(951260),
    eV = n(29080),
    eF = n(834730),
    eW = n(241326),
    eG = n(559647),
    eB = n(243185),
    eK = n(153440);
n(321073);
var eH = n(539451),
    ez = n(841817),
    eq = n(518950),
    eQ = n(115921);
function e$(e) {
    let { channelId: t, className: n, recording: r, reducedMotion: a, collapsing: o, onCollapseComplete: u } = e,
        c = i.useRef(null),
        d = i.useRef(r),
        h = i.useRef(a),
        m = i.useRef(o),
        f = i.useRef(u);
    return (
        i.useEffect(() => {
            ((d.current = r), (h.current = a), (m.current = o), (f.current = u));
        }, [o, u, r, a]),
        i.useEffect(() => {
            let e = c.current;
            if (null == e) return;
            let n = e.getContext("2d");
            if (null == n) return;
            let l = 0,
                i = !1,
                r = window.devicePixelRatio > 0 ? window.devicePixelRatio : 1,
                s = [],
                a = 0,
                o = 0,
                u = 0,
                p = 48,
                g = null,
                x = null,
                S = !1;
            function y(e) {
                return Math.max(0, Math.min(1, e / 255));
            }
            function E(e, t) {
                let n = new eH.A(t ? 0 : e);
                return (t && n.animateTo(e), { target: e, animator: n });
            }
            return (
                (l = requestAnimationFrame(function c(C) {
                    if (i) return;
                    let A = null == g ? 0 : Math.min(C - g, 100);
                    g = C;
                    let { clientWidth: I, clientHeight: b } = e;
                    ((e.width !== I * r || e.height !== b * r) && ((e.width = I * r), (e.height = b * r)),
                        n.clearRect(0, 0, e.width, e.height),
                        (n.fillStyle = window.getComputedStyle(e).color));
                    let N = (0, ez.yM)(t) ?? [];
                    (!(function (e, t) {
                        if (e === a) return;
                        let n = (s.length > 0 ? s : t.map((e) => E(y(e), !1))).slice(-e);
                        ((s = Array.from({ length: Math.max(0, e - n.length) }, () => E(0, !1)).concat(n)),
                            (a = e),
                            (u = s[s.length - 1]?.target ?? 0));
                    })(Math.max(1, Math.ceil(I / 6) + 2), N),
                        N.length < o && ((s = Array.from({ length: a }, () => E(0, !1))), (u = 0), (p = 48)),
                        (o = N.length));
                    let v = N.length > 0 ? y(N[N.length - 1]) : u;
                    if (d.current)
                        for (p += A; p >= 48;) {
                            var T;
                            ((u += (v - u) * 0.45),
                                (T = u),
                                s.push(E(T, !h.current)),
                                s.length > a && s.splice(0, s.length - a),
                                (p -= 48));
                        }
                    else p = Math.min(48, p + A);
                    let k = e.width,
                        j = e.height,
                        _ = 6 * r,
                        R = 2 * r,
                        O = +r,
                        w = 24 * r,
                        P = 2 * r,
                        L = d.current && !h.current ? _ * (1 - p / 48) : 0,
                        M = k - s.length * _ + L;
                    !m.current || h.current ? ((x = null), (S = !1)) : null == x && (x = C);
                    let D = null == x ? null : C - x;
                    (null != D && D >= 100 && !S && ((S = !0), f.current()), n.beginPath());
                    for (let e = 0; e < s.length; e++) {
                        let t = s[e],
                            l = h.current ? t.target : Math.max(0, t.animator.getCurrentValue()),
                            i = s.length > 1 ? (e / (s.length - 1)) * 40 : 0,
                            r = null == D ? 0 : Math.max(0, Math.min((D - i) / 60, 1)),
                            a = l * (1 - r * r) * (w - P) + P,
                            o = M + e * _,
                            u = (j - a) / 2;
                        n.roundRect(o, u, R, a, O);
                    }
                    (n.fill(), (l = requestAnimationFrame(c)));
                })),
                () => {
                    ((i = !0), cancelAnimationFrame(l));
                }
            );
        }, [t]),
        (0, l.jsx)("canvas", { ref: c, className: s()(eQ.J, n), "aria-hidden": !0 })
    );
}
var eZ = n(113494),
    eX = n(782134),
    eY = n(527388),
    eJ = n(188567),
    e0 = n(587481),
    e1 = n(408822),
    e2 = n(698279),
    e5 = n(252433),
    e8 = n(495088);
function e3(e) {
    var t;
    let { playback: n, durationSecs: r, animateWaveformEntrance: a = !1 } = e,
        o = i.useRef(null),
        [u, c] = i.useState(!1),
        [d, h] = i.useState(!1),
        [m, f] = i.useState(!1),
        [p, g] = i.useState(0),
        [x, S] = i.useState(r);
    (i.useEffect(() => {
        if (!u) return;
        let e = 0;
        return (
            (e = requestAnimationFrame(function t() {
                let n = o.current;
                null != n && (g(n.currentTime), (e = requestAnimationFrame(t)));
            })),
            () => cancelAnimationFrame(e)
        );
    }, [o, u, g]),
        (t = n.src),
        i.useEffect(() => {
            if (u)
                return (
                    eJ._.dispatch(ea.jej.VOICE_MESSAGE_PLAYBACK_STARTED, { src: t }),
                    eJ._.subscribe(ea.jej.VOICE_MESSAGE_PLAYBACK_STARTED, e),
                    () => {
                        eJ._.unsubscribe(ea.jej.VOICE_MESSAGE_PLAYBACK_STARTED, e);
                    }
                );
            function e(e) {
                let { src: n } = e;
                n !== t && c(!1);
            }
        }, [t, u, c]));
    let y = i.useCallback(() => {
            (h(!0), c((e) => !e));
        }, []),
        E = i.useCallback(
            (e) => {
                let t = o.current;
                if (null == t) return;
                let n = e * x;
                ((t.currentTime = n), g(n), h(!0));
            },
            [x],
        ),
        C = i.useCallback((e) => {
            let t = e.currentTarget.duration;
            Number.isFinite(t) && t > 0 && S(t);
        }, []),
        A = i.useCallback(() => {
            let e = o.current;
            (null != e && (e.currentTime = 0), g(0), c(!1), h(!1));
        }, []),
        I = i.useCallback(() => {
            (f(!1), p >= x && A());
        }, [p, x, A]),
        b = d ? Math.max(0, Math.ceil(x - p)) : Math.ceil(x),
        N = u ? eZ.PauseIcon : eX.PlayIcon,
        v = u ? k.intl.string(k.t["3XohGn"]) : k.intl.string(k.t.AlHqHT),
        T = u ? k.intl.string(k.t.ZcgDJX) : k.intl.string(k.t.RscU7I);
    return (0, l.jsxs)("div", {
        className: e5._W,
        children: [
            (0, l.jsx)(Y.m, {
                text: T,
                children: (0, l.jsx)("div", {
                    className: s()(e2.VQ, e8.UD),
                    children: (0, l.jsx)(eB.A, { className: e8.x6, onClick: y, isActive: u, icon: N, "aria-label": v }),
                }),
            }),
            (0, l.jsx)(e1.A, {
                className: e5.ou,
                waveform: n.waveform,
                currentTime: p,
                duration: x,
                playing: u,
                played: d,
                fluid: !0,
                neutralPlaybackColors: !0,
                animateOnMount: a,
                onDrag: E,
                onDragStart: () => f(!0),
                onDragEnd: I,
            }),
            (0, l.jsx)("div", {
                className: e5.RE,
                children: (0, l.jsx)(eF.E, {
                    variant: "body-sm/normal",
                    className: e5.O1,
                    tabularNumbers: !0,
                    children: (0, eK.rB)(b),
                }),
            }),
            (0, l.jsx)(eY.A, {
                ref: o,
                className: e5.Zn,
                controls: !1,
                preload: "metadata",
                onEnded: A,
                onLoadedMetadata: C,
                onError: () => c(!1),
                volume: (0, e0.v1)(),
                playing: u && !m,
                children: (0, l.jsx)("source", { src: n.src }),
            }),
        ],
    });
}
var e6 = n(709372),
    e4 = n(984680);
let e9 = i.memo(function (e) {
    var t;
    let { channelId: n } = e,
        r = i.useRef(null);
    i.useEffect(() => {
        r.current?.focus();
    }, []);
    let a = (0, e6.om)(n),
        o = a?.phase === "recording",
        u = a?.phase === "recorded";
    i.useEffect(() => {
        if (!o) return;
        let e = document.activeElement;
        (null == e || e === document.body || e === r.current) && r.current?.focus();
    }, [o]);
    let c = (function (e) {
            let [t, n] = i.useState(() => Date.now());
            return (i.useEffect(() => {
                if (null == e) return;
                let t = window.setInterval(() => n(Date.now()), 250);
                return () => window.clearInterval(t);
            }, [e]),
            null == e)
                ? 0
                : Math.max(0, Math.floor((t - e) / 1e3));
        })(o ? a.startTimeMillis : void 0),
        d = (0, m.bG)([y.Ay], () => y.Ay.useReducedMotion),
        h = (function (e, t) {
            let [n, l] = i.useState(!1);
            return (
                i.useEffect(() => {
                    if ("none" === e) return;
                    let n = window.setInterval(() => l((e) => !e), t ? 1e3 : "approaching" === e ? 500 : 250);
                    return () => window.clearInterval(n);
                }, [e, t]),
                "none" !== e && n
            );
        })(o ? ((t = 1e3 * c) >= eq.Uu ? "imminent" : t >= eq.Y_ ? "approaching" : "none") : "none", d),
        f = u ? a?.recordedPlayback : void 0,
        [p, g] = i.useState(!1),
        [x, S] = i.useState(f),
        E = p && !d && null != f;
    i.useEffect(() => {
        u && p && (null == document.activeElement || document.activeElement === document.body) && r.current?.focus();
    }, [p, u]);
    let C = i.useCallback(() => {
            null != f && S(f);
        }, [f]),
        A = i.useCallback(() => {
            (0, ez.nM)(n) && g(!0);
        }, [n]),
        I = i.useCallback(() => {
            o ? (0, ez.$G)(n) : u && (0, ez.SC)(n);
        }, [n, u, o]),
        b = i.useCallback(
            (e) => {
                "Enter" !== e.key ||
                    e.repeat ||
                    e.shiftKey ||
                    e.altKey ||
                    e.ctrlKey ||
                    e.metaKey ||
                    e.nativeEvent.isComposing ||
                    (!o && !u) ||
                    (e.preventDefault(), e.stopPropagation(), I());
            },
            [I, u, o],
        );
    if (null == a) return null;
    let N = u ? Math.round(a.recordedDurationSecs ?? 0) : c,
        v = o || u,
        T = E ? x : f,
        j = E && null == T;
    return (0, l.jsxs)("div", {
        className: e4.M0,
        role: "group",
        "aria-label": k.intl.string(k.t.lwy6aX),
        children: [
            null != T
                ? (0, l.jsx)(e3, { playback: T, durationSecs: a.recordedDurationSecs ?? 0, animateWaveformEntrance: E })
                : (0, l.jsxs)("div", {
                      className: e4.Fg,
                      children: [
                          o
                              ? (0, l.jsx)(Y.m, {
                                    text: k.intl.string(k.t.hHBkuG),
                                    children: (0, l.jsx)("div", {
                                        className: s()(e2.VQ, e8.UD),
                                        children: (0, l.jsx)(eB.A, {
                                            className: e8.x6,
                                            onClick: A,
                                            isActive: !1,
                                            icon: eV.StopIcon,
                                            "aria-label": k.intl.string(k.t["cmFRF+"]),
                                        }),
                                    }),
                                })
                              : null,
                          (0, l.jsx)(e$, {
                              channelId: n,
                              className: e4.ou,
                              recording: o,
                              reducedMotion: d,
                              collapsing: j,
                              onCollapseComplete: C,
                          }),
                          (0, l.jsxs)("div", {
                              className: e4.RE,
                              children: [
                                  (0, l.jsx)("div", { className: s()(e4.Zz, { [e4.Py]: !o }), "aria-hidden": !0 }),
                                  (0, l.jsx)(eF.E, {
                                      variant: "body-sm/normal",
                                      className: s()(e4.O1, { [e4.w2]: h }),
                                      tabularNumbers: !0,
                                      children: (0, eK.rB)(N),
                                  }),
                              ],
                          }),
                      ],
                  }),
            (0, l.jsx)("div", { className: e4.yF, "aria-hidden": !0 }),
            (0, l.jsx)(Y.m, {
                text: k.intl.string(k.t.oyYWHE),
                children: (0, l.jsx)("div", {
                    className: s()(e2.VQ, e8.UD),
                    children: (0, l.jsx)(eB.A, {
                        className: e8.x6,
                        onClick: () => (0, ez.eT)(n),
                        isActive: !1,
                        icon: eW.TrashIcon,
                        "aria-label": k.intl.string(k.t.RdK9sV),
                    }),
                }),
            }),
            (0, l.jsx)(Y.m, {
                text: k.intl.string(k.t.TXNS7S),
                children: (0, l.jsx)("div", {
                    className: s()(e2.VQ, e8.UD),
                    onKeyDown: b,
                    children: (0, l.jsx)(eB.A, {
                        ref: r,
                        className: e4.jo,
                        childClassName: s()(e4.Jp, { [e4.Tq]: !v }),
                        onClick: v ? I : void 0,
                        disabled: !v,
                        noHover: !v,
                        isActive: !1,
                        "aria-label": k.intl.string(k.t["+8GStU"]),
                        children: (0, l.jsx)(eG.SendMessageIcon, {
                            size: "xs",
                            color: "currentColor",
                            className: e4.AO,
                        }),
                    }),
                }),
            }),
        ],
    });
});
var e7 = n(696451),
    te = n(576705),
    tt = n(309010),
    tn = n(638128),
    tl = n(287809),
    ti = n(821102),
    tr = n(129230),
    ts = n(234320),
    ta = n(488926),
    to = n(723702),
    tu = n(486319),
    tc = n(355622),
    td = n(822555),
    th = n(140735),
    tm = n(176781),
    tf = n(463930),
    tp = n(935063),
    tg = n(73392),
    tx = n(650019),
    tS = n(763754),
    ty = n(967144),
    tE = n(118517),
    tC = n(976860),
    tA = n(747926),
    tI = n(596344),
    tb = n(285796),
    tN = n(595347);
function tv(e) {
    let { onClick: t, "aria-label": n } = e;
    return (0, l.jsx)(J.D, {
        className: tN.b,
        onClick: t,
        "aria-label": n,
        children: (0, l.jsx)(tb.CircleXIcon, { size: "md", color: "currentColor", className: tN.u }),
    });
}
var tT = n(558497);
let tk = "channel-reply-bar-a11y-description";
function tj(e) {
    let { channel: t, message: n, replyChainLength: r } = e,
        s = i.useRef(r);
    return (
        i.useEffect(() => {
            s.current = r;
        }),
        i.useEffect(() => {
            (0, V.zV)(ea.HAw.THREAD_NUDGE_SHOWN, {
                type: "Reply Chain (3)",
                reply_chain_length: s.current + 1,
                channel_id: t.id,
                guild_id: t.guild_id,
            });
        }, [t]),
        (0, l.jsxs)(J.D, {
            onClick: function () {
                ((0, tE.Jx)(t.id), (0, tA.Tv)(t, n, "Reply Chain Nudge"));
            },
            className: tT._r,
            focusProps: { offset: { right: -4, left: -4 } },
            children: [
                (0, l.jsx)(eF.E, {
                    color: "text-default",
                    className: tT.Qq,
                    variant: "body-sm/normal",
                    children: k.intl.format(k.t.B3V0FM, { count: Math.min(10, r + 1) }),
                }),
                (0, l.jsx)(eF.E, {
                    color: "text-link",
                    className: tT.NG,
                    variant: "body-sm/semibold",
                    children: k.intl.string(k.t.rBIGBL),
                }),
            ],
        })
    );
}
function t_(e) {
    let t,
        n,
        { reply: r, chatInputType: a } = e,
        { channel: o, message: u, shouldMention: c, showMentionToggle: d, mediaMention: h } = r,
        {
            guildId: f,
            nick: p,
            colorString: g,
            colorStrings: x,
            colorRoleName: S,
            authorId: y,
            displayNameStyles: E,
        } = (0, tS.Ay)(u),
        C = (0, ty.gn)(f, y, x),
        A = (0, tg.a)({ displayNameStyles: E }),
        I = (0, tx.A)(h, u.attachments),
        b =
            ((t = o.id),
            (n = u.id),
            (0, m.bG)(
                [tI.A],
                () => {
                    let e = n;
                    for (let n = 0; n < 10; n++) {
                        let l = tI.A.getMessage(t, e);
                        if (l?.type !== ea.lAJ.REPLY || null == l.messageReference) return n;
                        e = l.messageReference.message_id;
                    }
                    return 10;
                },
                [t, n],
            )),
        N = (0, eM.n)(o, u),
        v = a.showThreadPromptOnReply && b >= 2 && N;
    return (0, l.jsx)("div", {
        className: tT.e1,
        children: (0, l.jsxs)("div", {
            className: tT.kL,
            children: [
                (0, l.jsxs)("div", {
                    className: tT.eU,
                    children: [
                        (0, l.jsx)(th.A, { id: tk, children: k.intl.formatToPlainString(k.t.EpJL4E, { username: p }) }),
                        (0, l.jsx)(J.D, {
                            onClick: function () {
                                return (0, tC.pX)(ea.BVt.CHANNEL(o.getGuildId(), o.id, u.id));
                            },
                            focusProps: { offset: { top: -8, right: -4, bottom: -8, left: -4 } },
                            children: (0, l.jsx)(eF.E, {
                                color: "text-default",
                                className: s()(tT.Qq, tT.Fn),
                                variant: "body-sm/normal",
                                children: k.intl.format(k.t["8E4GxS"], {
                                    userHook: (e, t) =>
                                        (0, l.jsx)(
                                            i.Fragment,
                                            {
                                                children:
                                                    I?.title != null
                                                        ? (0, l.jsxs)("span", {
                                                              className: tT.H8,
                                                              children: [
                                                                  I.isClip &&
                                                                      (0, l.jsx)(tm.ClipsIcon, {
                                                                          size: "xs",
                                                                          color: "currentColor",
                                                                          className: tT.gS,
                                                                      }),
                                                                  (0, l.jsx)(eF.E, {
                                                                      variant: "body-sm/semibold",
                                                                      color: "text-default",
                                                                      className: tT.NV,
                                                                      children: I.title,
                                                                  }),
                                                                  (0, l.jsxs)(eF.E, {
                                                                      variant: "body-sm/normal",
                                                                      color: "text-link",
                                                                      children: ["@", I.timestamp],
                                                                  }),
                                                              ],
                                                          })
                                                        : (0, l.jsx)(tf.g, {
                                                              className: tT.UU,
                                                              name: p,
                                                              colorString: g,
                                                              colorStrings: C,
                                                              roleName: S,
                                                              displayNameStylesFont: A,
                                                          }),
                                            },
                                            t,
                                        ),
                                }),
                            }),
                        }),
                        (0, l.jsxs)("div", {
                            className: tT.o1,
                            children: [
                                d &&
                                    (0, l.jsxs)(l.Fragment, {
                                        children: [
                                            (0, l.jsx)(Y.m, {
                                                asContainer: !0,
                                                text: c ? k.intl.string(k.t.DH2o6R) : k.intl.string(k.t.utGGIY),
                                                children: (0, l.jsx)(J.D, {
                                                    role: "switch",
                                                    "aria-checked": c,
                                                    onClick: function (e) {
                                                        (e.stopPropagation(), (0, tE.vz)(o.id, !c));
                                                    },
                                                    children: (0, l.jsxs)(eF.E, {
                                                        variant: "body-sm/semibold",
                                                        color: c ? "text-link" : "text-muted",
                                                        className: tT.Z4,
                                                        children: [
                                                            (0, l.jsx)(tp.AtIcon, {
                                                                size: "md",
                                                                color: "currentColor",
                                                                "aria-label": k.intl.string(k.t.P8tvKG),
                                                                className: tT.mM,
                                                            }),
                                                            c ? k.intl.string(k.t.p9jC2r) : k.intl.string(k.t.U7f3bK),
                                                        ],
                                                    }),
                                                }),
                                            }),
                                            (0, l.jsx)("div", { className: tT.me, "aria-hidden": !0 }),
                                        ],
                                    }),
                                (0, l.jsx)(tv, {
                                    onClick: function (e) {
                                        (e.stopPropagation(), (0, tE.Jx)(o.id));
                                    },
                                    "aria-label": k.intl.string(k.t.jSnJGT),
                                }),
                            ],
                        }),
                    ],
                }),
                v && (0, l.jsx)(tj, { channel: o, message: u, replyChainLength: b }),
            ],
        }),
    });
}
var tR = n(202501),
    tO = n(148355),
    tw = n(218782);
let tP = i.memo(function (e) {
    let { channelId: t, chatInputType: n } = e,
        [r, s] = i.useState(null),
        a = (0, m.bG)([e_.A], () => e_.A.getStickerPreview(t, n.drafts.type));
    return n.stickers?.allowSending && null != a && 0 !== a.length
        ? (0, l.jsxs)(l.Fragment, {
              children: [
                  (0, l.jsx)("div", {
                      className: tw.Tz,
                      children: a.map((e) =>
                          (0, l.jsxs)(
                              "div",
                              {
                                  className: tw.dp,
                                  children: [
                                      (0, l.jsx)(J.D, {
                                          onFocus: () => s(e.id),
                                          onBlur: () => s(null),
                                          className: tw.b,
                                          "aria-label": k.intl.formatToPlainString(k.t.BGAQRd, { name: e.name }),
                                          onClick: () => (0, eR.x5)(t, n.drafts.type),
                                          children: (0, l.jsx)("div", {
                                              className: tw.Nk,
                                              children: (0, l.jsx)(tb.CircleXIcon, {
                                                  size: "md",
                                                  color: "currentColor",
                                                  className: tw.ut,
                                              }),
                                          }),
                                      }),
                                      (0, l.jsx)(tO.A, {
                                          isInteracting: r === e.id,
                                          className: tw.UV,
                                          size: 48,
                                          sticker: e,
                                      }),
                                  ],
                              },
                              e.id,
                          ),
                      ),
                  }),
                  (0, l.jsx)(tR.A, { className: tw.R }),
              ],
          })
        : null;
});
var tL = n(612394),
    tM = n(442433);
n(827669);
var tD = n(811559);
function tU(e) {
    let t,
        r,
        a,
        { className: o, activeCommand: u, activeOption: c, optionStates: d, channelId: h } = e,
        m = i.useCallback(
            (e) => {
                let t = u?.rootCommand?.id;
                null == t
                    ? e.preventDefault()
                    : (0, tM.L3)(e, async () => {
                          let { default: e } = await n.e(715687).then(n.bind(n, 646938));
                          return (n) => (0, l.jsx)(e, { ...n, id: t, label: k.intl.string(k.t.oJ1Muw) });
                      });
            },
            [u?.rootCommand?.id],
        ),
        f = i.useCallback(() => {
            q.Gf({ channelId: h, command: null, section: null });
        }, [h]);
    if (null == u) return null;
    if (null != c) {
        let e = d[c.name].lastValidationResult;
        ((t = c.displayName), (r = c.displayDescription), (a = e?.success ? null : e?.error));
    } else ((t = `/${u.displayName}`), (r = u.displayDescription), (a = null));
    return (0, l.jsxs)("div", {
        className: s()(o, tD.M0),
        onContextMenu: m,
        children: [
            (0, l.jsxs)("div", {
                className: tD.iz,
                children: [
                    (0, l.jsx)(eF.E, {
                        variant: "body-md/semibold",
                        color: "interactive-text-active",
                        tag: "span",
                        children: t,
                    }),
                    null != a
                        ? (0, l.jsx)("span", { className: tD.z3, children: a })
                        : (0, l.jsx)("span", { className: tD.h_, children: r }),
                ],
            }),
            (0, l.jsx)("div", {
                className: tD.o1,
                children: (0, l.jsx)(tv, { onClick: f, "aria-label": k.intl.string(k.t.cpT0Cq) }),
            }),
        ],
    });
}
var tV = n(73153),
    tF = n(734057);
let tW = new Set();
class tG extends m.Ay.PersistedStore {
    static displayName = "PTOStore";
    static persistKey = "PTOStore";
    initialize(e) {
        (this.waitFor(tF.A, e7.Ay, tt.Ay, tl.default), null != e && (tW = new Set(e)));
    }
    hasId(e) {
        return tW.has(e);
    }
    getState() {
        return [...tW];
    }
}
let tB = new tG(tV.h, {});
function tK() {
    let e = tt.Ay.getChannelId();
    if (null == e) return;
    let t = tF.A.getChannel(e);
    null != t && t.isPrivate() && (tW.has(t.getRecipientId()) || (tW.add(t.getRecipientId()), tB.emitChange()));
}
function tH() {
    return (0, l.jsxs)("div", {
        className: tT.eU,
        children: [
            (0, l.jsx)(eF.E, {
                variant: "body-sm/medium",
                className: s()(tT.Qq, tT.Fn),
                children: k.intl.string(k.t["2UvR1E"]),
            }),
            (0, l.jsx)("div", {
                className: tT.o1,
                children: (0, l.jsx)(tv, { onClick: tK, "aria-label": k.intl.string(k.t.cpT0Cq) }),
            }),
        ],
    });
}
var tz = n(541188);
function tq(e) {
    let { error: t } = e;
    return (0, l.jsxs)("div", {
        className: tz.M,
        children: [
            (0, l.jsx)(eF.E, {
                variant: "body-xs/semibold",
                color: "text-strong",
                children: k.intl.string(k.t["4VDCG0"]),
            }),
            t
                ? (0, l.jsx)(eF.E, { variant: "body-xs/medium", className: tz.z, children: k.intl.string(k.t.qNorwt) })
                : (0, l.jsx)(eF.E, {
                      variant: "body-xs/medium",
                      color: "text-muted",
                      children: k.intl.string(k.t["260qZS"]),
                  }),
        ],
    });
}
var tQ = n(25201),
    t$ = n(926321),
    tZ = n(399482);
function tX(e) {
    var t, n;
    let { channelId: i } = e,
        r = (0, tQ.vR)(i);
    if (null == r) return null;
    let a = r.rolling,
        o =
            ((t = a),
            (n = r.results),
            t
                ? k.intl.string(k.t["x/FIRX"])
                : null == n
                  ? ""
                  : k.intl.formatToPlainString(k.t.xU4pF1, { total: n.reduce((e, t) => e + t, 0) }));
    return (0, l.jsx)("div", {
        className: s()(tZ.kL, { [tZ.Kd]: !r.dismissing }),
        children: (0, l.jsxs)("div", {
            className: tZ.Qs,
            children: [
                (0, l.jsx)(t$.DiceIcon, { size: "md", className: s()({ [tZ.su]: a }) }),
                (0, l.jsx)(eF.E, { color: "text-default", variant: "body-sm/normal", children: o }),
            ],
        }),
    });
}
var tY = n(575293),
    tJ = n(536637),
    t0 = n.n(tJ),
    t1 = n(31717),
    t2 = n(551640),
    t5 = n(970244),
    t8 = n(29621);
function t3(e) {
    let { channel: t, scheduledMessageDraft: n } = e,
        { scheduledTimestamp: r } = n,
        s = i.useId();
    return (0, l.jsx)("div", {
        className: t8.e1,
        children: (0, l.jsx)("div", {
            className: t8.kL,
            children: (0, l.jsxs)("div", {
                className: t8.g3,
                children: [
                    (0, l.jsx)(J.D, {
                        className: t8.a3,
                        "aria-describedby": s,
                        onClick: function () {
                            (0, t5.e0)({
                                channel: t,
                                defaultValue: t0()(r),
                                entryPoint: t2.t.COMPOSER_BAR,
                                isEditing: !0,
                            });
                        },
                        children: (0, l.jsx)(eF.E, {
                            color: "text-default",
                            className: t8.Qq,
                            variant: "body-sm/normal",
                            children: k.intl.formatToPlainString(k.t["MQcRX/"], { timestamp: new Date(r).valueOf() }),
                        }),
                    }),
                    (0, l.jsx)(th.A, { id: s, children: k.intl.string(k.t.SBcdAN) }),
                    (0, l.jsx)("div", {
                        className: t8.o1,
                        children: (0, l.jsx)(tv, {
                            onClick: function (e) {
                                (e.stopPropagation(), x.A.clearDraft(t.id, t1.C.ScheduledMessage));
                            },
                            "aria-label": k.intl.string(k.t.cpT0Cq),
                        }),
                    }),
                ],
            }),
        }),
    });
}
function t6(e) {
    let { bars: t } = e,
        n = t.stacked.map((e, t) => (0, l.jsx)("div", { children: e }, t)),
        r = t.floating.map((e, t) => (0, l.jsx)(i.Fragment, { children: e }, t));
    return 0 === n.length && 0 === r.length
        ? null
        : (0, l.jsxs)(i.Fragment, {
              children: [
                  r.length > 0 && (0, l.jsx)("div", { className: e8.Vq, children: r }),
                  n.length > 0 && (0, l.jsx)("div", { className: e8.MD, children: n }),
              ],
          });
}
var t4 = n(12764),
    t9 = n(102077),
    t7 = n(194640),
    ne = n(135261),
    nt = n(265872),
    nn = n(375499),
    nl = n(298737),
    ni = n(307731),
    nr = n(9287);
function ns(e) {
    let { getSlateEditor: t, onInsertEmoji: n, type: r, channel: s } = e,
        a = t(),
        o = i.useRef(null);
    return null == a
        ? null
        : (0, l.jsxs)("div", {
              id: "slate-toolbar",
              className: nr.aL,
              children: [
                  (0, l.jsx)("div", {
                      className: nr.Wy,
                      children: (0, l.jsx)(ne.P, {
                          slateEditor: a,
                          options: r.markdown,
                          iconClassName: nr.C7,
                          dividerClassName: nr.us,
                      }),
                  }),
                  (0, l.jsx)(nt.Y, {
                      targetElementRef: o,
                      renderPopout: function (e) {
                          let { closePopout: t } = e;
                          return (0, l.jsx)(nl.A, {
                              location: `static_slate_toolbar_${r.analyticsName}`,
                              persistSearch: !0,
                              channel: s,
                              closePopout: t,
                              onSelectEmoji: (e) => {
                                  let { emoji: l, willClose: i } = e;
                                  (n({ emoji: l, willClose: i }), i && t());
                              },
                              pickerIntention:
                                  r.expressionPicker?.emojiIntention ?? ni.EmojiIntention.COMMUNITY_CONTENT,
                          });
                      },
                      position: "bottom",
                      animation: nt.Y.Animation.NONE,
                      align: "left",
                      children: (e, t) => {
                          let { isShown: n } = t;
                          return (0, l.jsx)(nn.A, { ...e, ref: o, active: n, className: nr.Z8, tabIndex: 0 });
                      },
                  }),
              ],
          });
}
var na = n(263582),
    no = n(31498),
    nu = n(505668),
    nc = n(339200);
function nd(e, t, r, s, a) {
    let [o, u] = i.useState(!1),
        c = i.useCallback(
            (i, d, h, m, p, g) => {
                if (o) return;
                u(!0);
                let S = e_.A.getStickerPreview(a, t.drafts.type)?.map((e) => e.id) ?? [],
                    y = eO.A.getUploads(a, t.drafts.type) ?? [];
                if (null == d && !m && !p && (0, eS.xz)(y, a)) {
                    (u(!1),
                        (0, f.mM)(async () => {
                            let { default: e } = await Promise.all([
                                n.e(275363),
                                n.e(201486),
                                n.e(587882),
                                n.e(560570),
                                n.e(896691),
                                n.e(779367),
                                n.e(992956),
                                n.e(428643),
                                n.e(630290),
                                n.e(189423),
                                n.e(797845),
                                n.e(521332),
                                n.e(267526),
                                n.e(669174),
                                n.e(967062),
                                n.e(849071),
                                n.e(17256),
                                n.e(374962),
                                n.e(225307),
                                n.e(683426),
                                n.e(524434),
                                n.e(849162),
                                n.e(229511),
                                n.e(726399),
                                n.e(599660),
                                n.e(99965),
                                n.e(706073),
                                n.e(227512),
                                n.e(452880),
                                n.e(927719),
                                n.e(361079),
                                n.e(508702),
                                n.e(126437),
                                n.e(481647),
                                n.e(749248),
                                n.e(704434),
                                n.e(879315),
                                n.e(37085),
                                n.e(890027),
                                n.e(900361),
                                n.e(21921),
                                n.e(349460),
                                n.e(139970),
                                n.e(508371),
                                n.e(179049),
                                n.e(647177),
                                n.e(412743),
                                n.e(693832),
                                n.e(294857),
                                n.e(826240),
                                n.e(803332),
                                n.e(254506),
                                n.e(432209),
                                n.e(455924),
                                n.e(250478),
                                n.e(858337),
                                n.e(708692),
                                n.e(957506),
                                n.e(329004),
                                n.e(97210),
                                n.e(387933),
                                n.e(260218),
                                n.e(362422),
                                n.e(789573),
                                n.e(28852),
                                n.e(968763),
                                n.e(356296),
                                n.e(732272),
                                n.e(935948),
                                n.e(562168),
                                n.e(24922),
                                n.e(698547),
                                n.e(28456),
                                n.e(427527),
                                n.e(24889),
                                n.e(213924),
                                n.e(702813),
                                n.e(144989),
                                n.e(179745),
                                n.e(96274),
                                n.e(775934),
                                n.e(836150),
                                n.e(472789),
                                n.e(803191),
                                n.e(699011),
                                n.e(150200),
                                n.e(404686),
                                n.e(710014),
                                n.e(777848),
                                n.e(386861),
                                n.e(770961),
                                n.e(623685),
                                n.e(714573),
                                n.e(684688),
                            ]).then(n.bind(n, 538899));
                            return (t) =>
                                (0, l.jsx)(e, {
                                    ...t,
                                    threadId: a,
                                    attachments: y,
                                    sendMessage: () => c(i, void 0, void 0, void 0, !0),
                                });
                        }));
                    return;
                }
                e({
                    value: i,
                    uploads: y,
                    stickers: S,
                    command: d,
                    commandOptionValues: h,
                    isGif: m,
                    gifMetadata: g,
                }).then((e) => {
                    let { shouldClear: n, shouldRefocus: l } = e,
                        i = (n && t.submit?.clearOnSubmit) ?? !1,
                        o = null != r.current;
                    (i &&
                        (a !== tt.Ay.getChannelId()
                            ? x.A.saveDraft(a, "", t.drafts.type)
                            : o && (r.current?.clearValue(), s.current?.hide())),
                        o && (u(!1), (0, eg.v8)(), l && r.current?.focus()));
                });
            },
            [r, s, e, o, t, a],
        );
    return {
        submitting: o,
        submit: c,
        handleSubmit: i.useCallback(
            (e) => {
                r?.current?.submit(e);
            },
            [r],
        ),
    };
}
function nh(e, t, n) {
    return i.useCallback(
        (l, i) => {
            if (i?.shiftKey === !0 || t === tc.oU.CREATE_FORUM_POST || t === tc.oU.CREATE_ANNOUNCEMENT_POST)
                n.current?.insertGIF(l);
            else {
                let t = {
                    gif_provider: l.provider ?? "klipy",
                    load_id: ti.A.getAnalyticsID(),
                    source_object: "GIF Picker",
                    gif_url: l.url,
                    gif_id: l.id,
                };
                e(l.url, void 0, void 0, !0, void 0, t);
            }
            ((0, eg.v8)(), n.current?.focus());
        },
        [n, e, t],
    );
}
function nm(e) {
    return i.useCallback(
        (t) => {
            let { emoji: n, willClose: l } = t,
                i = e.current;
            (null != n && null != i && i.insertEmoji({ emoji: n, willClose: l }), l && (0, eg.v8)());
        },
        [e],
    );
}
function nf(e) {
    let { editorRef: t, disabled: n, textValue: l, channelId: r, chatInputType: s, submit: a } = e,
        { analyticsLocations: o } = (0, C.Ay)();
    return i.useCallback(
        (e, i) => {
            n ||
                (s === tc.oU.CREATE_ANNOUNCEMENT_POST ||
                s === tc.oU.CREATE_FORUM_POST ||
                (function (e, t, n, l) {
                    if (eO.A.getUploadCount(n, l) > 0) return !0;
                    let i = e_.A.getStickerPreview(n, l);
                    if (null != i && i.length > 0) return !0;
                    switch (e) {
                        case eL.D6.STICKER_PICKER:
                            return "" !== t.trim();
                        case eL.D6.AUTOCOMPLETE:
                            var r;
                            return (
                                (null == (r = t) ? [] : r.replace(ew, "").replace(eP, " ").trim().split(" ")).length > 1
                            );
                        case eL.D6.BUILT_IN_INTEGRATION:
                        default:
                            return !1;
                    }
                })(i, l, r, s.drafts.type)
                    ? ((0, tL.fh)({
                          sticker: e,
                          stickerSelectLocation: i,
                          isReplacement: null != e_.A.getStickerPreview(r, s.drafts.type),
                          analyticsLocations: o,
                      }),
                      (0, eR.$x)(r, e, s.drafts.type))
                    : (a({ value: "", uploads: void 0, stickers: [e.id] }), t.current?.clearValue()),
                (0, eg.v8)(),
                t.current?.focus());
        },
        [n, l, r, t, o, a, s],
    );
}
function np(e, t, n) {
    let l = i.useCallback(() => {
            t || (0, eg.r$)(e2.kx.EMOJI, e, n);
        }, [t, e, n]),
        r = i.useCallback(() => {
            !t && e.gifs?.allowSending && (0, eg.r$)(e2.kx.GIF, e, n);
        }, [t, e, n]),
        s = i.useCallback(() => {
            !t && e.stickers?.allowSending && (0, eg.r$)(e2.kx.STICKER, e, n);
        }, [t, e, n]);
    ((0, ts.Vo)({ event: ea.jej.TOGGLE_EMOJI_POPOUT, handler: l }),
        (0, ts.Vo)({ event: ea.jej.TOGGLE_GIF_PICKER, handler: r }),
        (0, ts.Vo)({ event: ea.jej.TOGGLE_STICKER_PICKER, handler: s }));
}
function ng(e, t, n) {
    let [l] = i.useState(() => new a.EventEmitter());
    return (
        i.useEffect(() => {
            l.emit("text-changed", t, n);
        }, [t, n, l]),
        {
            eventEmitter: l,
            handleEditorSelectionChanged: function (t) {
                null != e.current && l.emit("selection-changed", t);
            },
        }
    );
}
function nx() {
    let e = i.useRef(null),
        t = i.useCallback(() => {
            e.current?.onMaybeShowAutocomplete();
        }, []),
        n = i.useCallback(() => {
            e.current?.onHideAutocomplete();
        }, []);
    return { autocompleteRef: e, handleMaybeShowAutocomplete: t, handleHideAutocomplete: n };
}
function nS(e) {
    let t = i.useRef(null);
    if (null != e && "function" == typeof e) throw Error("Only Ref objects are supported");
    return null == e ? t : e;
}
function ny(e, t) {
    return i.useMemo(
        () => ({
            current: {
                get element() {
                    return e.current;
                },
                focus: () => t.current?.focus(),
            },
        }),
        [e, t],
    );
}
function nE(e) {
    let [t, n] = i.useState(0);
    return {
        editorHeight: t,
        handleResize: i.useCallback(
            (t) => {
                (n(t ?? 0), e?.(t));
            },
            [e],
        ),
    };
}
function nC(e, t, n, l) {
    let i = e.getGuildId(),
        r = (0, m.bG)([ey.A], () => null != i && ey.A.isLurking(i), [i]),
        s = (0, m.bG)([e7.Ay, tl.default], () => {
            let e = tl.default.getCurrentUser();
            return (null != i && null != e ? e7.Ay.getMember(i, e.id)?.isPending : null) ?? !1;
        }),
        a = (0, m.cf)(
            [te.A],
            () => {
                let i = e.isPrivate(),
                    r = te.A.computePermissions(e),
                    a = h.zy(r, ea.xBc.CREATE_PUBLIC_THREADS) || h.zy(r, ea.xBc.CREATE_PRIVATE_THREADS),
                    o =
                        (!t.permissions?.requireCreateTherads || a) &&
                        (!t.permissions?.requireSendMessages || h.zy(r, ea.xBc.SEND_MESSAGES)),
                    u = o && h.zy(r, ea.xBc.ATTACH_FILES),
                    c = null != n,
                    d = (0, eM.UJ)(e);
                return {
                    disabled: l || s || (!i && !o) || d,
                    canAttachFiles: !0 === t.attachments && (i || s || u || c),
                    canCreateThreads: a,
                    canEveryoneSendMessages: ta.MJ(ea.xBc.SEND_MESSAGES, e),
                };
            },
            [e, t.permissions.requireCreateTherads, t.permissions.requireSendMessages, t.attachments, n, l, s],
        );
    return { isLurking: r, isPendingMember: s, ...a };
}
function nA(e, t, n) {
    let [l, r, s] = (0, eg.RQ)((e) => [e.activeView, e.activeViewType, e.activeChannelId], c.x),
        a = (0, m.bG)([I.A], () => I.A.shouldShowPopup() && I.A.activeViewType() === e && I.A.activeChannelId() === n);
    i.useEffect(
        () => () => {
            (0, eg.v8)(e, n);
        },
        [e, n],
    );
    let o = i.useCallback(() => {
            null != l || a || t.current?.handleOuterClick();
        }, [l, a, t]),
        u = null == l || null == r || r !== e || s !== n;
    return { expressionPickerView: l, shouldHideExpressionPicker: u, handleOuterClick: o };
}
function nI(e, t) {
    return {
        handleAutocompleteVisibilityChange: i.useCallback(
            (n) => {
                n && (0, eg.v8)(e, t);
            },
            [e, t],
        ),
    };
}
let nb = i.memo(function (e) {
    let t,
        n,
        {
            textValue: r,
            richValue: a,
            className: o,
            innerClassName: c,
            editorClassName: h,
            id: f,
            required: x,
            disabled: b,
            placeholder: N,
            accessibilityLabel: v,
            channel: T,
            type: k,
            focused: j,
            error: _,
            renderAttachButton: R,
            renderApplicationCommandIcon: O,
            renderButtons: L,
            pendingReply: M,
            onChange: D,
            onResize: U,
            onBlur: V,
            onFocus: F,
            onKeyDown: W,
            onSubmit: G,
            promptToUpload: B,
            highlighted: K,
            canMentionRoles: H,
            canMentionChannels: z,
            maxCharacterCount: q,
            showRemainingCharsAfterCount: Q,
            allowNewLines: $ = !0,
            characterCountClassName: Z,
            "aria-describedby": X,
            "aria-labelledby": Y,
            setEditorRef: J,
            autoCompletePosition: ee,
            children: et,
            disableThemedBackground: en = !1,
            emojiPickerCloseOnModalOuterClick: el,
            parentModalKey: ei,
            scheduledMessageDraft: er,
            showValueWhenDisabled: es = !1,
            ref: eo,
        } = e;
    u()(null != k, "chat input type must be set");
    let { analyticsLocations: eu } = (0, C.Ay)(E.A.CHANNEL_TEXT_AREA),
        ec = nS(eo),
        eh = i.useRef(null),
        eS = i.useRef(null),
        ey = i.useRef(null),
        eC = ny(ec, ey),
        eA = i.useRef(null),
        eI = i.useRef(null),
        eb = i.useCallback(() => ey.current?.getSlateEditor() ?? null, []);
    J?.(ey.current);
    let eN = (0, A.A)(T),
        ev = (0, eU.n)("ChannelTextAreaContainer"),
        eT = (0, m.cf)([y.Ay], () => ({
            expressionPickerFormat: y.Ay.expressionPickerFormat,
            condensePickerWhenNarrow: y.Ay.condensePickerWhenNarrow,
        })),
        ek = ev ? eT.expressionPickerFormat : y.IG.FLEXIBLE,
        e_ = !ev || eT.condensePickerWhenNarrow,
        [eR, eO] = i.useState(!eN);
    (0, S.i4)(ec, (e) => {
        let { width: t } = e;
        return eO(!eN && (null == t || t > 450));
    });
    let ew = ek === y.IG.HIDDEN,
        eP = ek === y.IG.CONDENSED || (ek === y.IG.FLEXIBLE && e_ && !eR),
        { activeCommand: eL, activeCommandSection: eM } = (0, m.cf)([P.A], () => ({
            activeCommand: k.commands?.enabled ? P.A.getActiveCommand(T.id) : null,
            activeCommandSection: k.commands?.enabled ? P.A.getActiveCommandSection(T.id) : null,
        })),
        {
            isLurking: eV,
            isPendingMember: eF,
            disabled: eW,
            canAttachFiles: eG,
            canCreateThreads: eB,
            canEveryoneSendMessages: eK,
        } = nC(T, k, eL, b),
        eH = k.toolbarType === tc.O1.STATIC,
        eq = !eD.D_.useSetting() && !(0, to.Ct)() && null != window.ResizeObserver,
        eQ = !eq || !k.commands?.enabled || !j || "/" !== r,
        e$ = (0, eE.A)(),
        { fontSize: eZ } = (0, m.cf)([y.Ay], () => ({ fontSize: y.Ay.fontSize })),
        eX = (0, m.bG)([tn.A], () => tn.A.isEnabled());
    np(k, eW, T.id);
    let { eventEmitter: eY, handleEditorSelectionChanged: e0 } = ng(ey, r, a),
        e1 = i.useRef(r);
    e1.current = r;
    let e2 = i.useCallback(
            (e, t, n) => {
                ("/" === t && "" === e1.current && k.commands?.enabled && eY.emit("command-sentinel-typed"),
                    D?.(e, t, n));
            },
            [D, k.commands?.enabled, eY],
        ),
        { submitting: e5, submit: e3, handleSubmit: e4 } = nd(G, k, ey, eI, T.id),
        { autocompleteRef: te, handleMaybeShowAutocomplete: tt, handleHideAutocomplete: ti } = nx(),
        ts = nh(e3, k, ey),
        ta = nm(ey),
        th = nf({ editorRef: ey, disabled: eW, textValue: r, channelId: T.id, chatInputType: k, submit: G }),
        tm = i.useCallback(
            (e, t, n) => {
                let l = ey.current;
                (null != e &&
                    null != l &&
                    (tr.default.track(ea.HAw.SOUNDMOJI_SELECT, {
                        channel_id: T.id,
                        guild_id: T.guild_id,
                        sound_guild_id: e.guildId,
                        sound_id: e.soundId,
                        source: t,
                    }),
                    l.insertSound(e)),
                    n && (0, eg.v8)(),
                    l?.focus());
            },
            [ey, T.id, T.guild_id],
        ),
        tf = i.useCallback(() => eI?.current?.hide(), []),
        { editorHeight: tp, handleResize: tg } = nE(U),
        {
            handleTab: tx,
            handleEnter: tS,
            handleSpace: ty,
            handleMoveSelection: tE,
        } = ((t = i.useCallback(
            () => !!(!eQ && eh.current?.onTabOrEnter(!1)) || te.current?.onTabOrEnter(!1) || !1,
            [eQ, eh, te],
        )),
        (n = i.useCallback(
            () => !!(!eQ && eh.current?.onTabOrEnter(!0)) || te.current?.onTabOrEnter(!0) || !1,
            [eQ, eh, te],
        )),
        {
            handleTab: t,
            handleEnter: n,
            handleSpace: i.useCallback(() => te.current?.onSpace() || !1, [te]),
            handleMoveSelection: i.useCallback(
                (e) => !!(!eQ && eh.current?.onMoveSelection(e)) || te.current?.onMoveSelection(e) || !1,
                [eQ, eh, te],
            ),
        }),
        { expressionPickerView: tC, shouldHideExpressionPicker: tA, handleOuterClick: tI } = nA(k, ey, T.id),
        { selectedAutocompleteInputType: tb, selectedAutocompleteInputError: tN } = (function (e, t) {
            let n = nu.A.useConfig({ location: "ChannelTextAreaContainer" }).enabled,
                [l, r] = i.useState({ selectedAutocompleteInputType: null, selectedAutocompleteInputError: !1 }),
                s = i.useCallback(() => {
                    let e,
                        n = t.current?.getSlateEditor();
                    (null != n && (e = nc.VW.getSelectedParentOfType(n, no.mk)?.[0]),
                        r({
                            selectedAutocompleteInputType: e?.type ?? null,
                            selectedAutocompleteInputError: e?.error ?? !1,
                        }));
                }, [t]);
            return (
                i.useEffect(
                    () => (
                        e.on("selection-changed", s),
                        n && e.on("text-changed", s),
                        e.on("submit-failure", s),
                        s(),
                        () => {
                            (e.off("selection-changed", s), e.off("text-changed", s), e.off("submit-failure", s));
                        }
                    ),
                    [s, e, n],
                ),
                l
            );
        })(eY, ey),
        { handleAutocompleteVisibilityChange: tv } = nI(k, T.id),
        tT = (function (e) {
            let { type: t, channelId: n } = e;
            return (0, em.bG)(
                [I.A],
                () => {
                    let e = I.A.activeViewType();
                    return null != e && e === t && I.A.activeChannelId() === n && I.A.shouldShowPopup();
                },
                [t, n],
            );
        })({ type: k, channelId: T.id }),
        tj = i.useCallback(() => {
            eY.emit("submit-failure");
        }, [eY]);
    (0, tu.R)(eY, T.guild_id, T.id);
    let tR = null != M,
        tO = (eW && !((eV || eF) && eK)) || (e5 && k.submit?.useDisabledStylesOnSubmit),
        tw = null;
    null != eL ? (tw = O?.(eL, eM, e8.g$)) : (!eW || eB) && (tw = R?.(tR, e8.g$));
    let { isVisible: tL, showsUpsell: tM } = (0, na.A)({
            type: k,
            textValue: r,
            maxCharacterCount: q,
            showRemainingCharsAfterCount: Q,
        }),
        tD = eq && null != a && !eW && k.showCharacterCount && null == eL,
        tV = eq && !__OVERLAY__ && null != a && null == eL && k.toolbarType !== tc.O1.NONE && !eW,
        tF = (function (e) {
            let {
                    channel: t,
                    type: n,
                    activeCommand: r,
                    pendingReply: s,
                    scheduledMessageDraft: a,
                    selectedAutocompleteInputType: o,
                    selectedAutocompleteInputError: u,
                } = e,
                { activeCommandOption: c, activeCommandOptionStates: d } = (0, m.cf)([P.A], () => ({
                    activeCommandOption: P.A.getActiveOption(t.id),
                    activeCommandOptionStates: P.A.getOptionStates(t.id),
                })),
                h = (0, m.bG)([e7.Ay, tl.default, tB], () => {
                    let e = tl.default.getCurrentUser();
                    if (null == e || !e.isStaff() || !t.isDM()) return !1;
                    let n = tl.default.getUser(t.getRecipientId());
                    if (!n?.isStaff()) return !1;
                    let l = e7.Ay.getNicknames(n.id).some((e) => e.endsWith("[PTO]") || e.endsWith("[OOO]"));
                    return l ? !tB.hasId(n.id) && l : (tW.delete(n.id) && tB.emitChange(), !1);
                }),
                f = (0, tQ.Ay)((e) => e.channelId === t.id);
            return i.useMemo(() => {
                let e = [],
                    i = [];
                return (
                    null != t.guild_id &&
                        n === tc.oU.NORMAL &&
                        i.push((0, l.jsx)(tY.A, { guildId: t.guild_id, channel: t, className: e8.UW })),
                    null != r &&
                        e.push(
                            (0, l.jsx)(tU, {
                                activeCommand: r,
                                activeOption: c ?? null,
                                optionStates: d,
                                channelId: t.id,
                            }),
                        ),
                    null != s && e.push((0, l.jsx)(t_, { reply: s, chatInputType: n })),
                    h && e.push((0, l.jsx)(tH, {})),
                    null != a && e.push((0, l.jsx)(t3, { channel: t, scheduledMessageDraft: a })),
                    "timestampMentionInput" === o && i.push((0, l.jsx)(tq, { error: u ?? !1 })),
                    f && e.push((0, l.jsx)(tX, { channelId: t.id })),
                    { stacked: e, floating: i }
                );
            }, [r, c, d, t, f, s, h, n, a, o, u]);
        })({
            channel: T,
            type: k,
            activeCommand: eL,
            pendingReply: M,
            scheduledMessageDraft: er,
            selectedAutocompleteInputType: tb,
            selectedAutocompleteInputError: tN,
        }),
        tG = 0 === r.trim().length,
        tK = null != (0, e6.om)(T.id);
    i.useEffect(
        () => () => {
            let e = (0, e6.Mk)(T.id);
            e?.phase === "recording" ? (0, ez.yx)(T.id) : e?.phase === "requesting" && (0, ez.eT)(T.id);
        },
        [T.id],
    );
    let tz = i.useRef(tK);
    i.useEffect(() => {
        (tz.current && !tK && ey.current?.focus(), (tz.current = tK));
    }, [tK]);
    let t$ = null != M ? [X, tk].filter(Boolean).join(" ") : X,
        tZ = k.layout === tc.wt.INLINE,
        tJ = k.layout === tc.wt.FLUSH,
        t0 = (0, l.jsx)("div", { ref: eS, className: e8.BW }),
        t1 = tT ? (0, l.jsx)(w, { align: "right", positionTargetRef: eS, channel: T }) : null,
        t2 =
            null != L
                ? L()
                : (0, l.jsx)(t4.A, {
                      type: k,
                      disabled: eW,
                      channel: T,
                      handleSubmit: e4,
                      isEmpty: tG,
                      showAllButtons: !eP && !ew,
                      expressionButtonsHidden: ew,
                  }),
        t5 = tD
            ? (0, l.jsx)(t7.A, {
                  type: k,
                  textValue: r,
                  className: Z,
                  maxCharacterCount: q,
                  showRemainingCharsAfterCount: Q,
              })
            : null;
    return (
        i.useEffect(() => {
            j && eJ._.dispatch(ea.jej.CHANNEL_TEXT_AREA_FOCUSED, { channelId: T.id });
        }, [j, T.id]),
        (0, l.jsx)(ep.Sv, {
            value: eY,
            children: (0, l.jsxs)(C.f5, {
                value: eu,
                children: [
                    tV && eH
                        ? (0, l.jsx)(ns, { getSlateEditor: eb, onInsertEmoji: ta, type: k, channel: T })
                        : tV
                          ? (0, l.jsx)(ne.A, { ref: eI, getSlateEditor: eb, containerRef: eA, options: k.markdown })
                          : null,
                    (0, l.jsxs)("div", {
                        ref: ec,
                        className: s()(o, {
                            [e8.gM]: !0,
                            [e8.Bz]: tL && tD,
                            [e8.Qv]: tM && tD,
                            [e8.h9]: tO,
                            [e8.mr]: K,
                            [e8.Wn]: d.Fr,
                            [e8.Ls]: tZ,
                            [e8.AH]: tJ,
                            [e8.z3]: null != _,
                        }),
                        children: [
                            tZ || tJ ? null : (0, l.jsx)(t6, { bars: tF }),
                            (0, l.jsxs)("div", {
                                ref: eA,
                                onScroll: tf,
                                className: s()(c, { [e8.xx]: !0, [e8.k6]: !en, [e8.Ri]: tF.stacked.length > 0 }),
                                children: [
                                    (0, l.jsx)(tP, { channelId: T.id, chatInputType: k }),
                                    k.hideAttachmentArea
                                        ? null
                                        : (0, l.jsx)(t9.A, { channelId: T.id, type: k, canAttachFiles: eG }),
                                    (0, l.jsxs)("div", {
                                        className: s()(e8.vW, {
                                            [e8.mb]: tK,
                                            [e8.BF]: tO,
                                            [e8.RL]: k !== tc.oU.EDIT && (null != tw || (tO && null == tw) || eV),
                                            [e8.fk]: k === tc.oU.THREAD_CREATION,
                                            [e8.TZ]: k === tc.oU.CREATE_FORUM_POST || k === tc.oU.FORWARD_MESSAGE_INPUT,
                                            [e8.$i]: k === tc.oU.USER_PROFILE_REPLY,
                                        }),
                                        onMouseDown: tI,
                                        children: [
                                            t1,
                                            tK
                                                ? (0, l.jsx)(e9, { channelId: T.id })
                                                : (0, l.jsxs)(l.Fragment, {
                                                      children: [
                                                          tw,
                                                          (0, l.jsx)(p.vN, {
                                                              ringTarget: ec,
                                                              ringClassName: e8.Rg,
                                                              children: (0, l.jsx)(td.A, {
                                                                  ref: ey,
                                                                  id: f,
                                                                  focused: j,
                                                                  useSlate: eq,
                                                                  textValue: r,
                                                                  richValue: a,
                                                                  disabled: eW,
                                                                  placeholder: N,
                                                                  required: x,
                                                                  accessibilityLabel: v,
                                                                  isPreviewing: (eV || eF) && eK,
                                                                  channel: T,
                                                                  type: k,
                                                                  canPasteFiles: eG,
                                                                  uploadPromptCharacterCount: 4e3,
                                                                  maxCharacterCount: q ?? e$,
                                                                  allowNewLines: $,
                                                                  "aria-describedby": t$,
                                                                  onChange: e2,
                                                                  onResize: tg,
                                                                  onBlur: V,
                                                                  onFocus: F,
                                                                  onKeyDown: W,
                                                                  onSubmit: e3,
                                                                  onSubmitFailure: tj,
                                                                  onTab: tx,
                                                                  onEnter: tS,
                                                                  onSpace: ty,
                                                                  onMoveSelection: tE,
                                                                  onSelectionChanged: e0,
                                                                  onMaybeShowAutocomplete: tt,
                                                                  onHideAutocomplete: ti,
                                                                  promptToUpload: B,
                                                                  fontSize: eZ,
                                                                  spellcheckEnabled: eX,
                                                                  canOnlyUseTextCommands: tR,
                                                                  className: s()(
                                                                      {
                                                                          [e8.QI]: k === tc.oU.THREAD_CREATION,
                                                                          [e8.AV]: k === tc.oU.PROFILE_BIO_INPUT,
                                                                          [e8.GR]: k === tc.oU.OVERLAY_INLINE_REPLY,
                                                                      },
                                                                      h,
                                                                  ),
                                                                  "aria-labelledby": Y,
                                                                  showValueWhenDisabled: es,
                                                              }),
                                                          }),
                                                          t2,
                                                      ],
                                                  }),
                                            t0,
                                        ],
                                    }),
                                ],
                            }),
                            eQ ? null : (0, l.jsx)(ed, { ref: eh, channel: T, canOnlyUseTextCommands: tR }),
                            (0, l.jsx)(ef.A, {
                                ref: te,
                                channel: T,
                                canMentionRoles: H,
                                canMentionChannels: z,
                                useNewSlashCommands: eq,
                                canOnlyUseTextCommands: tR,
                                canSendStickers: k.stickers?.allowSending,
                                canSendSoundmoji: k.soundmoji?.allowSending,
                                textValue: r,
                                focused: j,
                                expressionPickerView: tC,
                                type: k,
                                targetRef: ec,
                                editorRef: ey,
                                onSendMessage: e3,
                                onSendSticker: th,
                                onVisibilityChange: tv,
                                editorScrollerRef: eA,
                                editorHeight: tp,
                                barsHeight: 40 * tF.floating.length,
                                setValue: (e, t) => e2?.(null, e, t),
                                position: ee,
                            }),
                            (0, l.jsx)(ej, { textValue: r, editorHeight: tp, channelId: T.id }),
                            t5,
                            et,
                        ],
                    }),
                    (0, l.jsx)(g.U, { error: _ }),
                    tA
                        ? null
                        : (0, l.jsx)(ex.A, {
                              returnRef: eC,
                              positionTargetRef: ec,
                              type: k,
                              onSelectGIF: ts,
                              onSelectEmoji: ta,
                              onSelectSticker: th,
                              onSelectSound: tm,
                              channel: T,
                              closeOnModalOuterClick: el,
                              parentModalKey: ei,
                              position: "top",
                              align: "right",
                              positionLayerClassName: e8.BD,
                          }),
                ],
            }),
        })
    );
});
