n.d(t, {
    Ay: () => nk,
    v7: () => nA,
    uW: () => nT,
    Wh: () => nI,
    ck: () => nb,
    ml: () => ny,
    MD: () => nv,
    Sk: () => nN,
    NO: () => nx,
    Vu: () => ng,
    C: () => nS,
    Zx: () => np,
    L0: () => nC,
    N_: () => nE,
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
    f = n(855986),
    m = n(192308),
    p = n(559106),
    g = n(281595),
    x = n(465532),
    S = n(765671),
    E = n(775602),
    y = n(793574),
    A = n(688810),
    C = n(177640),
    I = n(989837),
    b = n(289873),
    N = n(268218),
    v = n(750506),
    T = n(60809),
    k = n(146587),
    _ = n(836555);
let j = { width: 500, height: T.$V },
    R = (0, N.Fe)({
        createPromise: () =>
            Promise.all([
                n.e(609019),
                n.e(144280),
                n.e(747067),
                n.e(876400),
                n.e(24312),
                n.e(622936),
                n.e(216947),
                n.e(172727),
                n.e(543876),
                n.e(458098),
                n.e(826744),
                n.e(507528),
                n.e(397270),
                n.e(571210),
                n.e(37977),
                n.e(655708),
                n.e(132191),
                n.e(870663),
                n.e(88342),
                n.e(936320),
                n.e(437065),
                n.e(636373),
                n.e(89190),
                n.e(311802),
                n.e(538887),
                n.e(335395),
                n.e(698965),
                n.e(943780),
                n.e(408362),
                n.e(235313),
                n.e(454625),
                n.e(371133),
                n.e(715038),
                n.e(27773),
                n.e(26617),
                n.e(387530),
                n.e(834552),
                n.e(119137),
                n.e(993103),
                n.e(468783),
                n.e(522261),
                n.e(678195),
                n.e(583518),
                n.e(918024),
                n.e(341701),
                n.e(752516),
                n.e(774021),
                n.e(639163),
                n.e(499118),
                n.e(336611),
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
        renderLoader: () => (0, l.jsx)("div", { className: _.R4, style: j, children: (0, l.jsx)(b.y, {}) }),
    }),
    O = { height: T.$V },
    P = i.memo(function (e) {
        let { positionTargetRef: t, align: n, ...i } = e;
        return (0, l.jsx)("span", {
            style: T.sK,
            children: (0, l.jsx)(v.nE, {
                className: _.T8,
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
                        className: _.V6,
                        role: "dialog",
                        style: O,
                        "aria-label": k.intl.string(k.t["3CNGLK"]),
                        children: t && (0, l.jsx)(R, { ...i }),
                    });
                },
            }),
        });
    });
var w = n(861382),
    L = n(435558),
    D = n.n(L),
    M = n(537652),
    U = n(155718),
    V = n(149468),
    F = n(927659),
    W = n(579940),
    B = n(962125),
    G = n(915089),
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
        f = i.useCallback((e, t) => (t ? 8 * (r[e + 1]?.type !== Z.Hf.BUILT_IN) : 8 * (0 !== e)), [r]),
        m = i.useCallback(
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
                    f = i.type !== Z.Hf.BUILT_IN && t < r.length - 1 && r[t + 1].type === Z.Hf.BUILT_IN;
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
                            f ? (0, l.jsx)("hr", { className: en.zQ }) : null,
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
                  renderCategoryListItem: m,
                  rowCount: r.length,
                  categoryHeight: h,
                  listPadding: el,
                  getScrollOffsetForIndex: f,
              }),
          });
}
var er = n(524007),
    es = n(73510),
    ea = n(652215),
    eo = n(643904);
let eu = [8, 8, 0, 8],
    ec = D().debounce(() => {
        (0, V.zV)(ea.HAw.APPLICATION_COMMAND_BROWSER_SCROLLED);
    }, 300);
function ed(e) {
    let { channel: t, canOnlyUseTextCommands: n, ref: r } = e,
        a = i.useRef(!1),
        o = i.useRef(0),
        [u, c] = i.useState(0),
        d = i.useRef(null),
        [h, f] = i.useState(!1),
        m = K.LS.useStore((e) => e.activeCategoryIndex);
    i.useEffect(() => {
        (0, V.zV)(ea.HAw.APPLICATION_COMMAND_BROWSER_OPENED);
    }, []);
    let {
            sectionDescriptors: p,
            activeSections: g,
            commandsByActiveSection: x,
            hasMoreAfter: S,
            commands: E,
            filteredSectionId: y,
            scrollDown: A,
            filterSection: C,
        } = Q.cu({
            context: { channel: t, type: "channel" },
            filters: { commandTypes: [U.kc.CHAT], builtIns: n ? $.n.ONLY_TEXT : $.n.ALLOW, applicationCommands: !n },
            options: { placeholderCount: 7, limit: 10, includeFrecency: !0 },
            allowFetch: !0,
        }),
        I = (0, H.Fk)({
            activeCategoryIndex: m,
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
        (S && e + 420 > 48 * t + 56 * n - 512 && A(), I(e), ec(), (o.current = e));
    }
    let N = i.useRef(b);
    (i.useEffect(() => {
        N.current = b;
    }),
        i.useEffect(() => {
            N.current(o.current);
        }, [E]));
    let v = i.useCallback((e) => (e !== g.length - 1 || S ? 16 : 0), [g.length, S]),
        T = x.map((e) => e.data.length);
    (i.useEffect(() => {
        null != d.current && h && null != u && d.current.scrollRowIntoView(u);
    }, [h, u]),
        i.useLayoutEffect(() => {
            null != y && d.current?.scrollToSectionTop(0);
        }, [E, y]));
    let _ = i.useCallback(
            (e) => {
                e.id === y || e.id === es.Ik.FRECENCY ? (C(null), d.current?.scrollToSectionTop(0)) : C(e.id);
            },
            [C, y],
        ),
        j = i.useCallback(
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
                        j(n, l, (0, X.$S)(e.section));
                        break;
                    }
                return !0;
            },
            onMoveSelection: (e) => {
                if (0 === E.length) return !0;
                let t = 7 * !!S,
                    n = E.length + t,
                    l = null == u ? 0 : u + e;
                return (l >= n ? (l = n - 1) : l < 0 && (l = 0), c(l), f(!0), !0);
            },
        }),
        [E.length, x, S, p, j, u],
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
                                (0, l.jsx)(M.A, {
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
        P = i.useCallback(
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
                        onClick: () => j(r, a, (0, X.$S)(i.section)),
                        onHover: () => {
                            (c(null), f(!1));
                        },
                    },
                    s,
                );
            },
            [t, x, j, p, u],
        ),
        w = (0, G.GV)();
    return (
        (0, W.gf)(w, !0, (0, F.aI)(u)),
        i.useEffect(
            () => () => {
                (0, W.nQ)();
            },
            [],
        ),
        (0, l.jsxs)(F.Ay, {
            id: w,
            className: eo.x9,
            innerClassName: eo.iE,
            onMouseDown: eh,
            children: [
                (0, l.jsx)(ei, {
                    className: eo.H$,
                    channel: t,
                    sections: p,
                    filteredSectionId: y,
                    activeCategoryIndex: m,
                    onSectionClick: _,
                    applicationCommandListRef: d,
                }),
                (0, l.jsx)(B.A, {
                    role: "listbox",
                    className: eo.p_,
                    listPadding: eu,
                    onScroll: b,
                    renderRow: P,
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
var ef = n(859708),
    em = n(164636),
    ep = n(313050),
    eg = n(598071),
    ex = n(151271),
    eS = n(239601),
    eE = n(256265);
n(336807);
var ey = n(857071),
    eA = n(135621),
    eC = n(105330),
    eI = n(46653),
    eb = n(559908),
    eN = n(620141),
    ev = n(224964),
    eT = n(31408),
    ek = n(77183);
function e_(e) {
    let { editorHeight: t, textValue: n, channelId: l } = e,
        r = i.useRef(n),
        s = (0, eC.l)({ editorHeight: t }),
        a = (0, ev.A)(),
        o = (0, f.bG)([eb.Ay, eI.default], () => eb.Ay.isComboing(eI.default.getId(), l)),
        u = s?.left ?? 0,
        c = (s?.top ?? 0) - 16,
        d = 0 === n.length,
        h = i.useMemo(() => 0.05 > Math.random(), [d]);
    return (
        i.useEffect(() => {
            0 !== n.length && n !== r.current && o && (a.fire(u, c, h ? { sprite: ek.dR } : null), (r.current = n));
        }, [n, o, u, c, h, a]),
        null
    );
}
function ej(e) {
    return (0, l.jsx)(eN.A, { confettiLocation: eT.k.CHAT_INPUT, children: (0, l.jsx)(e_, { ...e }) });
}
var eR = n(931664),
    eO = n(631576),
    eP = n(522602);
let ew = /(!|\.|;|,|-|\u2014|\u2013|\?|"|')/g,
    eL = /(\n|\t|\s)/g;
var eD = n(832628),
    eM = n(406704),
    eU = n(253932),
    eV = n(951260),
    eF = n(29080),
    eW = n(834730),
    eB = n(241326),
    eG = n(559647),
    eK = n(243185),
    eH = n(437507);
n(321073);
var ez = n(539451),
    eq = n(841817),
    eQ = n(518950),
    e$ = n(115921);
function eZ(e) {
    let { channelId: t, className: n, recording: r, reducedMotion: a, collapsing: o, onCollapseComplete: u } = e,
        c = i.useRef(null),
        d = i.useRef(r),
        h = i.useRef(a),
        f = i.useRef(o),
        m = i.useRef(u);
    return (
        i.useEffect(() => {
            ((d.current = r), (h.current = a), (f.current = o), (m.current = u));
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
            function E(e) {
                return Math.max(0, Math.min(1, e / 255));
            }
            function y(e, t) {
                let n = new ez.A(t ? 0 : e);
                return (t && n.animateTo(e), { target: e, animator: n });
            }
            return (
                (l = requestAnimationFrame(function c(A) {
                    if (i) return;
                    let C = null == g ? 0 : Math.min(A - g, 100);
                    g = A;
                    let { clientWidth: I, clientHeight: b } = e;
                    ((e.width !== I * r || e.height !== b * r) && ((e.width = I * r), (e.height = b * r)),
                        n.clearRect(0, 0, e.width, e.height),
                        (n.fillStyle = window.getComputedStyle(e).color));
                    let N = (0, eq.yM)(t) ?? [];
                    (!(function (e, t) {
                        if (e === a) return;
                        let n = (s.length > 0 ? s : t.map((e) => y(E(e), !1))).slice(-e);
                        ((s = Array.from({ length: Math.max(0, e - n.length) }, () => y(0, !1)).concat(n)),
                            (a = e),
                            (u = s[s.length - 1]?.target ?? 0));
                    })(Math.max(1, Math.ceil(I / 6) + 2), N),
                        N.length < o && ((s = Array.from({ length: a }, () => y(0, !1))), (u = 0), (p = 48)),
                        (o = N.length));
                    let v = N.length > 0 ? E(N[N.length - 1]) : u;
                    if (d.current)
                        for (p += C; p >= 48;) {
                            var T;
                            ((u += (v - u) * 0.45),
                                (T = u),
                                s.push(y(T, !h.current)),
                                s.length > a && s.splice(0, s.length - a),
                                (p -= 48));
                        }
                    else p = Math.min(48, p + C);
                    let k = e.width,
                        _ = e.height,
                        j = 6 * r,
                        R = 2 * r,
                        O = +r,
                        P = 24 * r,
                        w = 2 * r,
                        L = d.current && !h.current ? j * (1 - p / 48) : 0,
                        D = k - s.length * j + L;
                    !f.current || h.current ? ((x = null), (S = !1)) : null == x && (x = A);
                    let M = null == x ? null : A - x;
                    (null != M && M >= 100 && !S && ((S = !0), m.current()), n.beginPath());
                    for (let e = 0; e < s.length; e++) {
                        let t = s[e],
                            l = h.current ? t.target : Math.max(0, t.animator.getCurrentValue()),
                            i = s.length > 1 ? (e / (s.length - 1)) * 40 : 0,
                            r = null == M ? 0 : Math.max(0, Math.min((M - i) / 60, 1)),
                            a = l * (1 - r * r) * (P - w) + w,
                            o = D + e * j,
                            u = (_ - a) / 2;
                        n.roundRect(o, u, R, a, O);
                    }
                    (n.fill(), (l = requestAnimationFrame(c)));
                })),
                () => {
                    ((i = !0), cancelAnimationFrame(l));
                }
            );
        }, [t]),
        (0, l.jsx)("canvas", { ref: c, className: s()(e$.J, n), "aria-hidden": !0 })
    );
}
var eX = n(113494),
    eY = n(782134),
    eJ = n(527388),
    e0 = n(203982),
    e1 = n(587481),
    e2 = n(408822),
    e5 = n(698279),
    e8 = n(252433),
    e3 = n(495088);
function e6(e) {
    var t;
    let { playback: n, durationSecs: r, animateWaveformEntrance: a = !1 } = e,
        o = i.useRef(null),
        [u, c] = i.useState(!1),
        [d, h] = i.useState(!1),
        [f, m] = i.useState(!1),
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
                    e0._.dispatch(ea.jej.VOICE_MESSAGE_PLAYBACK_STARTED, { src: t }),
                    e0._.subscribe(ea.jej.VOICE_MESSAGE_PLAYBACK_STARTED, e),
                    () => {
                        e0._.unsubscribe(ea.jej.VOICE_MESSAGE_PLAYBACK_STARTED, e);
                    }
                );
            function e(e) {
                let { src: n } = e;
                n !== t && c(!1);
            }
        }, [t, u, c]));
    let E = i.useCallback(() => {
            (h(!0), c((e) => !e));
        }, []),
        y = i.useCallback(
            (e) => {
                let t = o.current;
                if (null == t) return;
                let n = e * x;
                ((t.currentTime = n), g(n), h(!0));
            },
            [x],
        ),
        A = i.useCallback((e) => {
            let t = e.currentTarget.duration;
            Number.isFinite(t) && t > 0 && S(t);
        }, []),
        C = i.useCallback(() => {
            let e = o.current;
            (null != e && (e.currentTime = 0), g(0), c(!1), h(!1));
        }, []),
        I = i.useCallback(() => {
            (m(!1), p >= x && C());
        }, [p, x, C]),
        b = d ? Math.max(0, Math.ceil(x - p)) : Math.ceil(x),
        N = u ? eX.PauseIcon : eY.PlayIcon,
        v = u ? k.intl.string(k.t["3XohGn"]) : k.intl.string(k.t.AlHqHT),
        T = u ? k.intl.string(k.t.ZcgDJX) : k.intl.string(k.t.RscU7I);
    return (0, l.jsxs)("div", {
        className: e8._W,
        children: [
            (0, l.jsx)(Y.m, {
                text: T,
                children: (0, l.jsx)("div", {
                    className: s()(e5.VQ, e3.UD),
                    children: (0, l.jsx)(eK.A, { className: e3.x6, onClick: E, isActive: u, icon: N, "aria-label": v }),
                }),
            }),
            (0, l.jsx)(e2.A, {
                className: e8.ou,
                waveform: n.waveform,
                currentTime: p,
                duration: x,
                playing: u,
                played: d,
                fluid: !0,
                neutralPlaybackColors: !0,
                animateOnMount: a,
                onDrag: y,
                onDragStart: () => m(!0),
                onDragEnd: I,
            }),
            (0, l.jsx)("div", {
                className: e8.RE,
                children: (0, l.jsx)(eW.E, {
                    variant: "body-sm/normal",
                    className: e8.O1,
                    tabularNumbers: !0,
                    children: (0, eH.rB)(b),
                }),
            }),
            (0, l.jsx)(eJ.A, {
                ref: o,
                className: e8.Zn,
                controls: !1,
                preload: "metadata",
                onEnded: C,
                onLoadedMetadata: A,
                onError: () => c(!1),
                volume: (0, e1.v1)(),
                playing: u && !f,
                children: (0, l.jsx)("source", { src: n.src }),
            }),
        ],
    });
}
var e4 = n(709372),
    e7 = n(984680);
let e9 = i.memo(function (e) {
    var t;
    let { channelId: n } = e,
        r = i.useRef(null);
    i.useEffect(() => {
        r.current?.focus();
    }, []);
    let a = (0, e4.om)(n),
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
        d = (0, f.bG)([E.Ay], () => E.Ay.useReducedMotion),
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
        })(o ? ((t = 1e3 * c) >= eQ.Uu ? "imminent" : t >= eQ.Y_ ? "approaching" : "none") : "none", d),
        m = u ? a?.recordedPlayback : void 0,
        [p, g] = i.useState(!1),
        [x, S] = i.useState(m),
        y = p && !d && null != m;
    i.useEffect(() => {
        u && p && (null == document.activeElement || document.activeElement === document.body) && r.current?.focus();
    }, [p, u]);
    let A = i.useCallback(() => {
            null != m && S(m);
        }, [m]),
        C = i.useCallback(() => {
            (0, eq.nM)(n) && g(!0);
        }, [n]),
        I = i.useCallback(() => {
            o ? (0, eq.$G)(n) : u && (0, eq.SC)(n);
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
        T = y ? x : m,
        _ = y && null == T;
    return (0, l.jsxs)("div", {
        className: e7.M0,
        role: "group",
        "aria-label": k.intl.string(k.t.lwy6aX),
        children: [
            null != T
                ? (0, l.jsx)(e6, { playback: T, durationSecs: a.recordedDurationSecs ?? 0, animateWaveformEntrance: y })
                : (0, l.jsxs)("div", {
                      className: e7.Fg,
                      children: [
                          o
                              ? (0, l.jsx)(Y.m, {
                                    text: k.intl.string(k.t.hHBkuG),
                                    children: (0, l.jsx)("div", {
                                        className: s()(e5.VQ, e3.UD),
                                        children: (0, l.jsx)(eK.A, {
                                            className: e3.x6,
                                            onClick: C,
                                            isActive: !1,
                                            icon: eF.StopIcon,
                                            "aria-label": k.intl.string(k.t["cmFRF+"]),
                                        }),
                                    }),
                                })
                              : null,
                          (0, l.jsx)(eZ, {
                              channelId: n,
                              className: e7.ou,
                              recording: o,
                              reducedMotion: d,
                              collapsing: _,
                              onCollapseComplete: A,
                          }),
                          (0, l.jsxs)("div", {
                              className: e7.RE,
                              children: [
                                  (0, l.jsx)("div", { className: s()(e7.Zz, { [e7.Py]: !o }), "aria-hidden": !0 }),
                                  (0, l.jsx)(eW.E, {
                                      variant: "body-sm/normal",
                                      className: s()(e7.O1, { [e7.w2]: h }),
                                      tabularNumbers: !0,
                                      children: (0, eH.rB)(N),
                                  }),
                              ],
                          }),
                      ],
                  }),
            (0, l.jsx)("div", { className: e7.yF, "aria-hidden": !0 }),
            (0, l.jsx)(Y.m, {
                text: k.intl.string(k.t.oyYWHE),
                children: (0, l.jsx)("div", {
                    className: s()(e5.VQ, e3.UD),
                    children: (0, l.jsx)(eK.A, {
                        className: e3.x6,
                        onClick: () => (0, eq.eT)(n),
                        isActive: !1,
                        icon: eB.TrashIcon,
                        "aria-label": k.intl.string(k.t.RdK9sV),
                    }),
                }),
            }),
            (0, l.jsx)(Y.m, {
                text: k.intl.string(k.t.TXNS7S),
                children: (0, l.jsx)("div", {
                    className: s()(e5.VQ, e3.UD),
                    onKeyDown: b,
                    children: (0, l.jsx)(eK.A, {
                        ref: r,
                        className: e7.jo,
                        childClassName: s()(e7.Jp, { [e7.Tq]: !v }),
                        onClick: v ? I : void 0,
                        disabled: !v,
                        noHover: !v,
                        isActive: !1,
                        "aria-label": k.intl.string(k.t["+8GStU"]),
                        children: (0, l.jsx)(eG.SendMessageIcon, {
                            size: "xs",
                            color: "currentColor",
                            className: e7.AO,
                        }),
                    }),
                }),
            }),
        ],
    });
});
var te = n(696451),
    tt = n(576705),
    tn = n(309010),
    tl = n(638128),
    ti = n(287809),
    tr = n(821102),
    ts = n(129230),
    ta = n(234320),
    to = n(488926),
    tu = n(723702),
    tc = n(486319),
    td = n(355622);
let th = (0, n(945810).mj)({
    name: "2026-10-composer-character-limit-overflow",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
});
var tf = n(15990),
    tm = n(140735),
    tp = n(176781),
    tg = n(463930),
    tx = n(935063),
    tS = n(73392),
    tE = n(650019),
    ty = n(763754),
    tA = n(967144),
    tC = n(118517),
    tI = n(976860),
    tb = n(747926),
    tN = n(596344),
    tv = n(285796),
    tT = n(595347);
function tk(e) {
    let { onClick: t, "aria-label": n } = e;
    return (0, l.jsx)(J.D, {
        className: tT.b,
        onClick: t,
        "aria-label": n,
        children: (0, l.jsx)(tv.CircleXIcon, { size: "md", color: "currentColor", className: tT.u }),
    });
}
var t_ = n(558497);
let tj = "channel-reply-bar-a11y-description";
function tR(e) {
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
                ((0, tC.Jx)(t.id), (0, tb.Tv)(t, n, "Reply Chain Nudge"));
            },
            className: t_._r,
            focusProps: { offset: { right: -4, left: -4 } },
            children: [
                (0, l.jsx)(eW.E, {
                    color: "text-default",
                    className: t_.Qq,
                    variant: "body-sm/normal",
                    children: k.intl.format(k.t.B3V0FM, { count: Math.min(10, r + 1) }),
                }),
                (0, l.jsx)(eW.E, {
                    color: "text-link",
                    className: t_.NG,
                    variant: "body-sm/semibold",
                    children: k.intl.string(k.t.rBIGBL),
                }),
            ],
        })
    );
}
function tO(e) {
    let t,
        n,
        { reply: r, chatInputType: a } = e,
        { channel: o, message: u, shouldMention: c, showMentionToggle: d, mediaMention: h } = r,
        {
            guildId: m,
            nick: p,
            colorString: g,
            colorStrings: x,
            colorRoleName: S,
            authorId: E,
            displayNameStyles: y,
        } = (0, ty.Ay)(u),
        A = (0, tA.gn)(m, E, x),
        C = (0, tS.a)({ displayNameStyles: y }),
        I = (0, tE.A)(h, u.attachments),
        b =
            ((t = o.id),
            (n = u.id),
            (0, f.bG)(
                [tN.A],
                () => {
                    let e = n;
                    for (let n = 0; n < 10; n++) {
                        let l = tN.A.getMessage(t, e);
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
        className: t_.e1,
        children: (0, l.jsxs)("div", {
            className: t_.kL,
            children: [
                (0, l.jsxs)("div", {
                    className: t_.eU,
                    children: [
                        (0, l.jsx)(tm.A, { id: tj, children: k.intl.formatToPlainString(k.t.EpJL4E, { username: p }) }),
                        (0, l.jsx)(J.D, {
                            onClick: function () {
                                return (0, tI.pX)(ea.BVt.CHANNEL(o.getGuildId(), o.id, u.id));
                            },
                            focusProps: { offset: { top: -8, right: -4, bottom: -8, left: -4 } },
                            children: (0, l.jsx)(eW.E, {
                                color: "text-default",
                                className: s()(t_.Qq, t_.Fn),
                                variant: "body-sm/normal",
                                children: k.intl.format(k.t["8E4GxS"], {
                                    userHook: (e, t) =>
                                        (0, l.jsx)(
                                            i.Fragment,
                                            {
                                                children:
                                                    I?.title != null
                                                        ? (0, l.jsxs)("span", {
                                                              className: t_.H8,
                                                              children: [
                                                                  I.isClip &&
                                                                      (0, l.jsx)(tp.ClipsIcon, {
                                                                          size: "xs",
                                                                          color: "currentColor",
                                                                          className: t_.gS,
                                                                      }),
                                                                  (0, l.jsx)(eW.E, {
                                                                      variant: "body-sm/semibold",
                                                                      color: "text-default",
                                                                      className: t_.NV,
                                                                      children: I.title,
                                                                  }),
                                                                  (0, l.jsxs)(eW.E, {
                                                                      variant: "body-sm/normal",
                                                                      color: "text-link",
                                                                      children: ["@", I.timestamp],
                                                                  }),
                                                              ],
                                                          })
                                                        : (0, l.jsx)(tg.g, {
                                                              className: t_.UU,
                                                              name: p,
                                                              colorString: g,
                                                              colorStrings: A,
                                                              roleName: S,
                                                              displayNameStylesFont: C,
                                                          }),
                                            },
                                            t,
                                        ),
                                }),
                            }),
                        }),
                        (0, l.jsxs)("div", {
                            className: t_.o1,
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
                                                        (e.stopPropagation(), (0, tC.vz)(o.id, !c));
                                                    },
                                                    onMouseDown: function (e) {
                                                        e.preventDefault();
                                                    },
                                                    children: (0, l.jsxs)(eW.E, {
                                                        variant: "body-sm/semibold",
                                                        color: c ? "text-link" : "text-muted",
                                                        className: t_.Z4,
                                                        children: [
                                                            (0, l.jsx)(tx.AtIcon, {
                                                                size: "md",
                                                                color: "currentColor",
                                                                "aria-label": k.intl.string(k.t.P8tvKG),
                                                                className: t_.mM,
                                                            }),
                                                            c ? k.intl.string(k.t.p9jC2r) : k.intl.string(k.t.U7f3bK),
                                                        ],
                                                    }),
                                                }),
                                            }),
                                            (0, l.jsx)("div", { className: t_.me, "aria-hidden": !0 }),
                                        ],
                                    }),
                                (0, l.jsx)(tk, {
                                    onClick: function (e) {
                                        (e.stopPropagation(), (0, tC.Jx)(o.id));
                                    },
                                    "aria-label": k.intl.string(k.t.jSnJGT),
                                }),
                            ],
                        }),
                    ],
                }),
                v && (0, l.jsx)(tR, { channel: o, message: u, replyChainLength: b }),
            ],
        }),
    });
}
var tP = n(202501),
    tw = n(148355),
    tL = n(218782);
let tD = i.memo(function (e) {
    let { channelId: t, chatInputType: n } = e,
        [r, s] = i.useState(null),
        a = (0, f.bG)([eR.A], () => eR.A.getStickerPreview(t, n.drafts.type));
    return n.stickers?.allowSending && null != a && 0 !== a.length
        ? (0, l.jsxs)(l.Fragment, {
              children: [
                  (0, l.jsx)("div", {
                      className: tL.Tz,
                      children: a.map((e) =>
                          (0, l.jsxs)(
                              "div",
                              {
                                  className: tL.dp,
                                  children: [
                                      (0, l.jsx)(J.D, {
                                          onFocus: () => s(e.id),
                                          onBlur: () => s(null),
                                          className: tL.b,
                                          "aria-label": k.intl.formatToPlainString(k.t.BGAQRd, { name: e.name }),
                                          onClick: () => (0, eO.x5)(t, n.drafts.type),
                                          children: (0, l.jsx)("div", {
                                              className: tL.Nk,
                                              children: (0, l.jsx)(tv.CircleXIcon, {
                                                  size: "md",
                                                  color: "currentColor",
                                                  className: tL.ut,
                                              }),
                                          }),
                                      }),
                                      (0, l.jsx)(tw.A, {
                                          isInteracting: r === e.id,
                                          className: tL.UV,
                                          size: 48,
                                          sticker: e,
                                      }),
                                  ],
                              },
                              e.id,
                          ),
                      ),
                  }),
                  (0, l.jsx)(tP.A, { className: tL.R }),
              ],
          })
        : null;
});
var tM = n(612394),
    tU = n(442433);
n(827669);
var tV = n(811559);
function tF(e) {
    let t,
        r,
        a,
        { className: o, activeCommand: u, activeOption: c, optionStates: d, channelId: h } = e,
        f = i.useCallback(
            (e) => {
                let t = u?.rootCommand?.id;
                null == t
                    ? e.preventDefault()
                    : (0, tU.L3)(e, async () => {
                          let { default: e } = await n.e(715687).then(n.bind(n, 646938));
                          return (n) => (0, l.jsx)(e, { ...n, id: t, label: k.intl.string(k.t.oJ1Muw) });
                      });
            },
            [u?.rootCommand?.id],
        ),
        m = i.useCallback(() => {
            q.Gf({ channelId: h, command: null, section: null });
        }, [h]);
    if (null == u) return null;
    if (null != c) {
        let e = d[c.name].lastValidationResult;
        ((t = c.displayName), (r = c.displayDescription), (a = e?.success ? null : e?.error));
    } else ((t = `/${u.displayName}`), (r = u.displayDescription), (a = null));
    return (0, l.jsxs)("div", {
        className: s()(o, tV.M0),
        onContextMenu: f,
        children: [
            (0, l.jsxs)("div", {
                className: tV.iz,
                children: [
                    (0, l.jsx)(eW.E, {
                        variant: "body-md/semibold",
                        color: "interactive-text-active",
                        tag: "span",
                        children: t,
                    }),
                    null != a
                        ? (0, l.jsx)("span", { className: tV.z3, children: a })
                        : (0, l.jsx)("span", { className: tV.h_, children: r }),
                ],
            }),
            (0, l.jsx)("div", {
                className: tV.o1,
                children: (0, l.jsx)(tk, { onClick: m, "aria-label": k.intl.string(k.t.cpT0Cq) }),
            }),
        ],
    });
}
var tW = n(73153),
    tB = n(734057);
let tG = new Set();
class tK extends f.Ay.PersistedStore {
    static displayName = "PTOStore";
    static persistKey = "PTOStore";
    initialize(e) {
        (this.waitFor(tB.A, te.Ay, tn.Ay, ti.default), null != e && (tG = new Set(e)));
    }
    hasId(e) {
        return tG.has(e);
    }
    getState() {
        return [...tG];
    }
}
let tH = new tK(tW.h, {});
function tz() {
    let e = tn.Ay.getChannelId();
    if (null == e) return;
    let t = tB.A.getChannel(e);
    null != t && t.isPrivate() && (tG.has(t.getRecipientId()) || (tG.add(t.getRecipientId()), tH.emitChange()));
}
function tq() {
    return (0, l.jsxs)("div", {
        className: t_.eU,
        children: [
            (0, l.jsx)(eW.E, {
                variant: "body-sm/medium",
                className: s()(t_.Qq, t_.Fn),
                children: k.intl.string(k.t["2UvR1E"]),
            }),
            (0, l.jsx)("div", {
                className: t_.o1,
                children: (0, l.jsx)(tk, { onClick: tz, "aria-label": k.intl.string(k.t.cpT0Cq) }),
            }),
        ],
    });
}
var tQ = n(541188);
function t$(e) {
    let { error: t } = e;
    return (0, l.jsxs)("div", {
        className: tQ.M,
        children: [
            (0, l.jsx)(eW.E, {
                variant: "body-xs/semibold",
                color: "text-strong",
                children: k.intl.string(k.t["4VDCG0"]),
            }),
            t
                ? (0, l.jsx)(eW.E, { variant: "body-xs/medium", className: tQ.z, children: k.intl.string(k.t.qNorwt) })
                : (0, l.jsx)(eW.E, {
                      variant: "body-xs/medium",
                      color: "text-muted",
                      children: k.intl.string(k.t["260qZS"]),
                  }),
        ],
    });
}
var tZ = n(25201),
    tX = n(926321),
    tY = n(399482);
function tJ(e) {
    var t, n;
    let { channelId: i } = e,
        r = (0, tZ.vR)(i);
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
        className: s()(tY.kL, { [tY.Kd]: !r.dismissing }),
        children: (0, l.jsxs)("div", {
            className: tY.Qs,
            children: [
                (0, l.jsx)(tX.DiceIcon, { size: "md", className: s()({ [tY.su]: a }) }),
                (0, l.jsx)(eW.E, { color: "text-default", variant: "body-sm/normal", children: o }),
            ],
        }),
    });
}
var t0 = n(575293),
    t1 = n(536637),
    t2 = n.n(t1),
    t5 = n(31717),
    t8 = n(551640),
    t3 = n(970244),
    t6 = n(29621);
function t4(e) {
    let { channel: t, scheduledMessageDraft: n } = e,
        { scheduledTimestamp: r } = n,
        s = i.useId();
    return (0, l.jsx)("div", {
        className: t6.e1,
        children: (0, l.jsx)("div", {
            className: t6.kL,
            children: (0, l.jsxs)("div", {
                className: t6.g3,
                children: [
                    (0, l.jsx)(J.D, {
                        className: t6.a3,
                        "aria-describedby": s,
                        onClick: function () {
                            (0, t3.e0)({
                                channel: t,
                                defaultValue: t2()(r),
                                entryPoint: t8.t.COMPOSER_BAR,
                                isEditing: !0,
                            });
                        },
                        children: (0, l.jsx)(eW.E, {
                            color: "text-default",
                            className: t6.Qq,
                            variant: "body-sm/normal",
                            children: k.intl.formatToPlainString(k.t["MQcRX/"], { timestamp: new Date(r).valueOf() }),
                        }),
                    }),
                    (0, l.jsx)(tm.A, { id: s, children: k.intl.string(k.t.SBcdAN) }),
                    (0, l.jsx)("div", {
                        className: t6.o1,
                        children: (0, l.jsx)(tk, {
                            onClick: function (e) {
                                (e.stopPropagation(), x.A.clearDraft(t.id, t5.C.ScheduledMessage));
                            },
                            "aria-label": k.intl.string(k.t.cpT0Cq),
                        }),
                    }),
                ],
            }),
        }),
    });
}
function t7(e) {
    let { bars: t } = e,
        n = t.stacked.map((e, t) => (0, l.jsx)("div", { children: e }, t)),
        r = t.floating.map((e, t) => (0, l.jsx)(i.Fragment, { children: e }, t));
    return 0 === n.length && 0 === r.length
        ? null
        : (0, l.jsxs)(i.Fragment, {
              children: [
                  r.length > 0 && (0, l.jsx)("div", { className: e3.Vq, children: r }),
                  n.length > 0 && (0, l.jsx)("div", { className: e3.MD, children: n }),
              ],
          });
}
var t9 = n(610483),
    ne = n(102077),
    nt = n(305890),
    nn = n(194640),
    nl = n(135261),
    ni = n(35277),
    nr = n(954040),
    ns = n(375499),
    na = n(298737),
    no = n(307731),
    nu = n(9287);
function nc(e) {
    let { getSlateEditor: t, onInsertEmoji: n, type: r, channel: s } = e,
        a = t(),
        o = i.useRef(null);
    return null == a
        ? null
        : (0, l.jsxs)("div", {
              id: "slate-toolbar",
              className: nu.aL,
              children: [
                  (0, l.jsx)("div", {
                      className: nu.Wy,
                      children: (0, l.jsx)(nl.P, {
                          slateEditor: a,
                          options: r.markdown,
                          iconClassName: nu.C7,
                          dividerClassName: nu.us,
                      }),
                  }),
                  (0, l.jsx)(nr.Y, {
                      targetElementRef: o,
                      renderPopout: function (e) {
                          let { closePopout: t } = e;
                          return (0, l.jsx)(na.A, {
                              location: `static_slate_toolbar_${r.analyticsName}`,
                              persistSearch: !0,
                              channel: s,
                              closePopout: t,
                              onSelectEmoji: (e) => {
                                  let { emoji: l, willClose: i } = e;
                                  (n({ emoji: l, willClose: i }), i && t());
                              },
                              pickerIntention:
                                  r.expressionPicker?.emojiIntention ?? no.EmojiIntention.COMMUNITY_CONTENT,
                          });
                      },
                      position: "bottom",
                      animation: nr.Y.Animation.NONE,
                      align: "left",
                      children: (e, t) => {
                          let { isShown: n } = t;
                          return (0, l.jsx)(ns.A, { ...e, ref: o, active: n, className: nu.Z8, tabIndex: 0 });
                      },
                  }),
              ],
          });
}
var nd = n(263582),
    nh = n(31498),
    nf = n(505668),
    nm = n(339200);
function np(e, t, r, s, a) {
    let [o, u] = i.useState(!1),
        c = i.useCallback(
            (i, d, h, f, p, g) => {
                if (o) return;
                u(!0);
                let S = eR.A.getStickerPreview(a, t.drafts.type)?.map((e) => e.id) ?? [],
                    E = eP.A.getUploads(a, t.drafts.type) ?? [];
                if (null == d && !f && !p && (0, eE.xz)(E, a)) {
                    (u(!1),
                        (0, m.mM)(async () => {
                            let { default: e } = await Promise.all([
                                n.e(275363),
                                n.e(509292),
                                n.e(84961),
                                n.e(599660),
                                n.e(99965),
                                n.e(706073),
                                n.e(227512),
                                n.e(560570),
                                n.e(461815),
                                n.e(524434),
                                n.e(426136),
                                n.e(71866),
                                n.e(302910),
                                n.e(923556),
                                n.e(221933),
                                n.e(759760),
                                n.e(174394),
                                n.e(267526),
                                n.e(669174),
                                n.e(967062),
                                n.e(619079),
                                n.e(849162),
                                n.e(229511),
                                n.e(849071),
                                n.e(17256),
                                n.e(487146),
                                n.e(470006),
                                n.e(922706),
                                n.e(927719),
                                n.e(361079),
                                n.e(126437),
                                n.e(481647),
                                n.e(749248),
                                n.e(704434),
                                n.e(900361),
                                n.e(21921),
                                n.e(139970),
                                n.e(430689),
                                n.e(508371),
                                n.e(179049),
                                n.e(37977),
                                n.e(655708),
                                n.e(647177),
                                n.e(870663),
                                n.e(412743),
                                n.e(631358),
                                n.e(636373),
                                n.e(294857),
                                n.e(89190),
                                n.e(432209),
                                n.e(693832),
                                n.e(244450),
                                n.e(803332),
                                n.e(305474),
                                n.e(826240),
                                n.e(455924),
                                n.e(454625),
                                n.e(294067),
                                n.e(159127),
                                n.e(708692),
                                n.e(858337),
                                n.e(250478),
                                n.e(957506),
                                n.e(97210),
                                n.e(329004),
                                n.e(636652),
                                n.e(472786),
                                n.e(689389),
                                n.e(260218),
                                n.e(362422),
                                n.e(789573),
                                n.e(28852),
                                n.e(581292),
                                n.e(603808),
                                n.e(935948),
                                n.e(968763),
                                n.e(356296),
                                n.e(732272),
                                n.e(698547),
                                n.e(427527),
                                n.e(562168),
                                n.e(24922),
                                n.e(24889),
                                n.e(213924),
                                n.e(923934),
                                n.e(702813),
                                n.e(144989),
                                n.e(627069),
                                n.e(179745),
                                n.e(836150),
                                n.e(472789),
                                n.e(761525),
                                n.e(484974),
                                n.e(803191),
                                n.e(699011),
                                n.e(662829),
                                n.e(482511),
                                n.e(639163),
                                n.e(150200),
                                n.e(138042),
                                n.e(710014),
                                n.e(561622),
                                n.e(175644),
                                n.e(143302),
                                n.e(187086),
                                n.e(777848),
                                n.e(770961),
                                n.e(386861),
                                n.e(623685),
                                n.e(903859),
                                n.e(722652),
                                n.e(684688),
                            ]).then(n.bind(n, 538899));
                            return (t) =>
                                (0, l.jsx)(e, {
                                    ...t,
                                    threadId: a,
                                    attachments: E,
                                    sendMessage: () => c(i, void 0, void 0, void 0, !0),
                                });
                        }));
                    return;
                }
                e({
                    value: i,
                    uploads: E,
                    stickers: S,
                    command: d,
                    commandOptionValues: h,
                    isGif: f,
                    gifMetadata: g,
                }).then((e) => {
                    let { shouldClear: n, shouldRefocus: l } = e,
                        i = (n && t.submit?.clearOnSubmit) ?? !1,
                        o = null != r.current;
                    (i &&
                        (a !== tn.Ay.getChannelId()
                            ? x.A.saveDraft(a, "", t.drafts.type)
                            : o && (r.current?.clearValue(), s.current?.hide())),
                        o && (u(!1), (0, ex.v8)(), l && r.current?.focus()));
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
function ng(e, t, n) {
    return i.useCallback(
        (l, i) => {
            if (i?.shiftKey === !0 || t === td.oU.CREATE_FORUM_POST || t === td.oU.CREATE_ANNOUNCEMENT_POST)
                n.current?.insertGIF(l);
            else {
                let t = {
                    gif_provider: l.provider ?? "klipy",
                    load_id: tr.A.getAnalyticsID(),
                    source_object: "GIF Picker",
                    gif_url: l.url,
                    gif_id: l.id,
                };
                e(l.url, void 0, void 0, !0, void 0, t);
            }
            ((0, ex.v8)(), n.current?.focus());
        },
        [n, e, t],
    );
}
function nx(e) {
    return i.useCallback(
        (t) => {
            let { emoji: n, willClose: l } = t,
                i = e.current;
            (null != n && null != i && i.insertEmoji({ emoji: n, willClose: l }), l && (0, ex.v8)());
        },
        [e],
    );
}
function nS(e) {
    let { editorRef: t, disabled: n, textValue: l, channelId: r, chatInputType: s, submit: a } = e,
        { analyticsLocations: o } = (0, A.Ay)();
    return i.useCallback(
        (e, i) => {
            n ||
                (s === td.oU.CREATE_ANNOUNCEMENT_POST ||
                s === td.oU.CREATE_FORUM_POST ||
                (function (e, t, n, l) {
                    if (eP.A.getUploadCount(n, l) > 0) return !0;
                    let i = eR.A.getStickerPreview(n, l);
                    if (null != i && i.length > 0) return !0;
                    switch (e) {
                        case eD.D6.STICKER_PICKER:
                            return "" !== t.trim();
                        case eD.D6.AUTOCOMPLETE:
                            var r;
                            return (
                                (null == (r = t) ? [] : r.replace(ew, "").replace(eL, " ").trim().split(" ")).length > 1
                            );
                        case eD.D6.BUILT_IN_INTEGRATION:
                        default:
                            return !1;
                    }
                })(i, l, r, s.drafts.type)
                    ? ((0, tM.fh)({
                          sticker: e,
                          stickerSelectLocation: i,
                          isReplacement: null != eR.A.getStickerPreview(r, s.drafts.type),
                          analyticsLocations: o,
                      }),
                      (0, eO.$x)(r, e, s.drafts.type))
                    : (a({ value: "", uploads: void 0, stickers: [e.id] }), t.current?.clearValue()),
                (0, ex.v8)(),
                t.current?.focus());
        },
        [n, l, r, t, o, a, s],
    );
}
function nE(e, t, n) {
    let l = i.useCallback(() => {
            t || (0, ex.r$)(e5.kx.EMOJI, e, n);
        }, [t, e, n]),
        r = i.useCallback(() => {
            !t && e.gifs?.allowSending && (0, ex.r$)(e5.kx.GIF, e, n);
        }, [t, e, n]),
        s = i.useCallback(() => {
            !t && e.stickers?.allowSending && (0, ex.r$)(e5.kx.STICKER, e, n);
        }, [t, e, n]);
    ((0, ta.Vo)({ event: ea.jej.TOGGLE_EMOJI_POPOUT, handler: l }),
        (0, ta.Vo)({ event: ea.jej.TOGGLE_GIF_PICKER, handler: r }),
        (0, ta.Vo)({ event: ea.jej.TOGGLE_STICKER_PICKER, handler: s }));
}
function ny(e, t, n) {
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
function nA() {
    let e = i.useRef(null),
        t = i.useCallback(() => {
            e.current?.onMaybeShowAutocomplete();
        }, []),
        n = i.useCallback(() => {
            e.current?.onHideAutocomplete();
        }, []);
    return { autocompleteRef: e, handleMaybeShowAutocomplete: t, handleHideAutocomplete: n };
}
function nC(e) {
    let t = i.useRef(null);
    if (null != e && "function" == typeof e) throw Error("Only Ref objects are supported");
    return null == e ? t : e;
}
function nI(e, t) {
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
function nb(e) {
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
function nN(e, t, n, l) {
    let i = e.getGuildId(),
        r = (0, f.bG)([ey.A], () => null != i && ey.A.isLurking(i), [i]),
        s = (0, f.bG)([te.Ay, ti.default], () => {
            let e = ti.default.getCurrentUser();
            return (null != i && null != e ? te.Ay.getMember(i, e.id)?.isPending : null) ?? !1;
        }),
        a = (0, f.cf)(
            [tt.A],
            () => {
                let i = e.isPrivate(),
                    r = tt.A.computePermissions(e),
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
                    canEveryoneSendMessages: to.MJ(ea.xBc.SEND_MESSAGES, e),
                };
            },
            [e, t.permissions.requireCreateTherads, t.permissions.requireSendMessages, t.attachments, n, l, s],
        );
    return { isLurking: r, isPendingMember: s, ...a };
}
function nv(e, t, n) {
    let [l, r, s] = (0, ex.RQ)((e) => [e.activeView, e.activeViewType, e.activeChannelId], c.x),
        a = (0, f.bG)([I.A], () => I.A.shouldShowPopup() && I.A.activeViewType() === e && I.A.activeChannelId() === n);
    i.useEffect(
        () => () => {
            (0, ex.v8)(e, n);
        },
        [e, n],
    );
    let o = i.useCallback(() => {
            null != l || a || t.current?.handleOuterClick();
        }, [l, a, t]),
        u = null == l || null == r || r !== e || s !== n;
    return { expressionPickerView: l, shouldHideExpressionPicker: u, handleOuterClick: o };
}
function nT(e, t) {
    return {
        handleAutocompleteVisibilityChange: i.useCallback(
            (n) => {
                n && (0, ex.v8)(e, t);
            },
            [e, t],
        ),
    };
}
let nk = i.memo(function (e) {
    let t,
        n,
        {
            textValue: r,
            richValue: a,
            className: o,
            innerClassName: c,
            editorClassName: h,
            id: m,
            required: x,
            disabled: b,
            placeholder: N,
            accessibilityLabel: v,
            channel: T,
            type: k,
            focused: _,
            error: j,
            renderAttachButton: R,
            renderApplicationCommandIcon: O,
            renderButtons: L,
            pendingReply: D,
            onChange: M,
            onResize: U,
            onBlur: V,
            onFocus: F,
            onKeyDown: W,
            onSubmit: B,
            promptToUpload: G,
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
    let { analyticsLocations: eu } = (0, A.Ay)(y.A.CHANNEL_TEXT_AREA),
        ec = nC(eo),
        eh = i.useRef(null),
        eE = i.useRef(null),
        ey = i.useRef(null),
        eC = nI(ec, ey),
        eI = i.useRef(null),
        eb = i.useRef(null),
        eN = i.useCallback(() => ey.current?.getSlateEditor() ?? null, []);
    J?.(ey.current);
    let ev = (0, C.A)(T),
        eT = (0, eV.n)("ChannelTextAreaContainer"),
        ek = (0, f.cf)([E.Ay], () => ({
            expressionPickerFormat: E.Ay.expressionPickerFormat,
            condensePickerWhenNarrow: E.Ay.condensePickerWhenNarrow,
        })),
        e_ = eT ? ek.expressionPickerFormat : E.IG.FLEXIBLE,
        eR = !eT || ek.condensePickerWhenNarrow,
        [eO, eP] = i.useState(!ev);
    (0, S.i4)(ec, (e) => {
        let { width: t } = e;
        return eP(!ev && (null == t || t > 450));
    });
    let ew = e_ === E.IG.HIDDEN,
        eL = e_ === E.IG.CONDENSED || (e_ === E.IG.FLEXIBLE && eR && !eO),
        { activeCommand: eD, activeCommandSection: eM } = (0, f.cf)([w.A], () => ({
            activeCommand: k.commands?.enabled ? w.A.getActiveCommand(T.id) : null,
            activeCommandSection: k.commands?.enabled ? w.A.getActiveCommandSection(T.id) : null,
        })),
        {
            isLurking: eF,
            isPendingMember: eW,
            disabled: eB,
            canAttachFiles: eG,
            canCreateThreads: eK,
            canEveryoneSendMessages: eH,
        } = nN(T, k, eD, b),
        ez = k.toolbarType === td.O1.STATIC,
        eQ = !eU.D_.useSetting() && !(0, tu.Ct)() && null != window.ResizeObserver,
        e$ = !eQ || !k.commands?.enabled || !_ || "/" !== r,
        eZ = (0, eA.A)(),
        { fontSize: eX } = (0, f.cf)([E.Ay], () => ({ fontSize: E.Ay.fontSize })),
        eY = (0, f.bG)([tl.A], () => tl.A.isEnabled());
    nE(k, eB, T.id);
    let { eventEmitter: eJ, handleEditorSelectionChanged: e1 } = ny(ey, r, a),
        e2 = i.useRef(r);
    e2.current = r;
    let e5 = i.useCallback(
            (e, t, n) => {
                ("/" === t && "" === e2.current && k.commands?.enabled && eJ.emit("command-sentinel-typed"),
                    M?.(e, t, n));
            },
            [M, k.commands?.enabled, eJ],
        ),
        { submitting: e8, submit: e6, handleSubmit: e7 } = np(B, k, ey, eb, T.id),
        { autocompleteRef: tt, handleMaybeShowAutocomplete: tn, handleHideAutocomplete: tr } = nA(),
        ta = ng(e6, k, ey),
        to = nx(ey),
        tm = nS({ editorRef: ey, disabled: eB, textValue: r, channelId: T.id, chatInputType: k, submit: B }),
        tp = i.useCallback(
            (e, t, n) => {
                let l = ey.current;
                (null != e &&
                    null != l &&
                    (ts.default.track(ea.HAw.SOUNDMOJI_SELECT, {
                        channel_id: T.id,
                        guild_id: T.guild_id,
                        sound_guild_id: e.guildId,
                        sound_id: e.soundId,
                        source: t,
                    }),
                    l.insertSound(e)),
                    n && (0, ex.v8)(),
                    l?.focus());
            },
            [ey, T.id, T.guild_id],
        ),
        tg = i.useCallback(() => eb?.current?.hide(), []),
        { editorHeight: tx, handleResize: tS } = nb(U),
        {
            handleTab: tE,
            handleEnter: ty,
            handleSpace: tA,
            handleMoveSelection: tC,
        } = ((t = i.useCallback(
            () => !!(!e$ && eh.current?.onTabOrEnter(!1)) || tt.current?.onTabOrEnter(!1) || !1,
            [e$, eh, tt],
        )),
        (n = i.useCallback(
            () => !!(!e$ && eh.current?.onTabOrEnter(!0)) || tt.current?.onTabOrEnter(!0) || !1,
            [e$, eh, tt],
        )),
        {
            handleTab: t,
            handleEnter: n,
            handleSpace: i.useCallback(() => tt.current?.onSpace() || !1, [tt]),
            handleMoveSelection: i.useCallback(
                (e) => !!(!e$ && eh.current?.onMoveSelection(e)) || tt.current?.onMoveSelection(e) || !1,
                [e$, eh, tt],
            ),
        }),
        { expressionPickerView: tI, shouldHideExpressionPicker: tb, handleOuterClick: tN } = nv(k, ey, T.id),
        { selectedAutocompleteInputType: tv, selectedAutocompleteInputError: tT } = (function (e, t) {
            let n = nf.A.useConfig({ location: "ChannelTextAreaContainer" }).enabled,
                [l, r] = i.useState({ selectedAutocompleteInputType: null, selectedAutocompleteInputError: !1 }),
                s = i.useCallback(() => {
                    let e,
                        n = t.current?.getSlateEditor();
                    (null != n && (e = nm.VW.getSelectedParentOfType(n, nh.mk)?.[0]),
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
        })(eJ, ey),
        { handleAutocompleteVisibilityChange: tk } = nT(k, T.id),
        t_ = (function (e) {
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
        tR = i.useCallback(() => {
            eJ.emit("submit-failure");
        }, [eJ]);
    (0, tc.R)(eJ, T.guild_id, T.id);
    let tP = null != D,
        tw = (eB && !((eF || eW) && eH)) || (e8 && k.submit?.useDisabledStylesOnSubmit),
        tL = null;
    null != eD ? (tL = O?.(eD, eM, e3.g$)) : (!eB || eK) && (tL = R?.(tP, e3.g$));
    let { isVisible: tM, showsUpsell: tU } = (0, nd.A)({
            type: k,
            textValue: r,
            maxCharacterCount: q,
            showRemainingCharsAfterCount: Q,
        }),
        tV = eQ && null != a && !eB && k.showCharacterCount && null == eD,
        tW = q ?? eZ,
        tB = (function (e) {
            let { enabled: t } = th.useConfig({ location: "ChannelTextAreaContainer" }, { autoTrackExposure: e });
            return e && t;
        })(!0 === tV && r.length > tW),
        tK = i.useCallback(() => {
            let e = ey.current;
            e?.focus(() => {
                if (ey.current !== e) return;
                let t = e.getSlateEditor();
                if (null == t) return;
                let n = (0, nt.V)(t, tW);
                null != n && ni.b.select(t, n);
            });
        }, [tW]),
        tz = eQ && !__OVERLAY__ && null != a && null == eD && k.toolbarType !== td.O1.NONE && !eB,
        tQ = (function (e) {
            let {
                    channel: t,
                    type: n,
                    activeCommand: r,
                    pendingReply: s,
                    scheduledMessageDraft: a,
                    selectedAutocompleteInputType: o,
                    selectedAutocompleteInputError: u,
                } = e,
                { activeCommandOption: c, activeCommandOptionStates: d } = (0, f.cf)([w.A], () => ({
                    activeCommandOption: w.A.getActiveOption(t.id),
                    activeCommandOptionStates: w.A.getOptionStates(t.id),
                })),
                h = (0, f.bG)([te.Ay, ti.default, tH], () => {
                    let e = ti.default.getCurrentUser();
                    if (null == e || !e.isStaff() || !t.isDM()) return !1;
                    let n = ti.default.getUser(t.getRecipientId());
                    if (!n?.isStaff()) return !1;
                    let l = te.Ay.getNicknames(n.id).some((e) => e.endsWith("[PTO]") || e.endsWith("[OOO]"));
                    return l ? !tH.hasId(n.id) && l : (tG.delete(n.id) && tH.emitChange(), !1);
                }),
                m = (0, tZ.Ay)((e) => e.channelId === t.id);
            return i.useMemo(() => {
                let e = [],
                    i = [];
                return (
                    null != t.guild_id &&
                        n === td.oU.NORMAL &&
                        i.push((0, l.jsx)(t0.A, { guildId: t.guild_id, channel: t, className: e3.UW })),
                    null != r &&
                        e.push(
                            (0, l.jsx)(tF, {
                                activeCommand: r,
                                activeOption: c ?? null,
                                optionStates: d,
                                channelId: t.id,
                            }),
                        ),
                    null != s && e.push((0, l.jsx)(tO, { reply: s, chatInputType: n })),
                    h && e.push((0, l.jsx)(tq, {})),
                    null != a && e.push((0, l.jsx)(t4, { channel: t, scheduledMessageDraft: a })),
                    "timestampMentionInput" === o && i.push((0, l.jsx)(t$, { error: u ?? !1 })),
                    m && e.push((0, l.jsx)(tJ, { channelId: t.id })),
                    { stacked: e, floating: i }
                );
            }, [r, c, d, t, m, s, h, n, a, o, u]);
        })({
            channel: T,
            type: k,
            activeCommand: eD,
            pendingReply: D,
            scheduledMessageDraft: er,
            selectedAutocompleteInputType: tv,
            selectedAutocompleteInputError: tT,
        }),
        tX = 0 === r.trim().length,
        tY = null != (0, e4.om)(T.id);
    i.useEffect(
        () => () => {
            let e = (0, e4.Mk)(T.id);
            e?.phase === "recording" ? (0, eq.yx)(T.id) : e?.phase === "requesting" && (0, eq.eT)(T.id);
        },
        [T.id],
    );
    let t1 = i.useRef(tY);
    i.useEffect(() => {
        (t1.current && !tY && ey.current?.focus(), (t1.current = tY));
    }, [tY]);
    let t2 = null != D ? [X, tj].filter(Boolean).join(" ") : X,
        t5 = k.layout === td.wt.INLINE,
        t8 = k.layout === td.wt.FLUSH,
        t3 = (0, l.jsx)("div", { ref: eE, className: e3.BW }),
        t6 = t_ ? (0, l.jsx)(P, { align: "right", positionTargetRef: eE, channel: T }) : null,
        nr =
            null != L
                ? L()
                : (0, l.jsx)(t9.A, {
                      type: k,
                      disabled: eB,
                      channel: T,
                      handleSubmit: e7,
                      isEmpty: tX,
                      showAllButtons: !eL && !ew,
                      expressionButtonsHidden: ew,
                  }),
        ns = tV
            ? (0, l.jsx)(nn.A, {
                  type: k,
                  textValue: r,
                  className: Z,
                  maxCharacterCount: q,
                  showRemainingCharsAfterCount: Q,
                  onSelectOverflow: tB ? tK : void 0,
              })
            : null;
    return (
        i.useEffect(() => {
            _ && e0._.dispatch(ea.jej.CHANNEL_TEXT_AREA_FOCUSED, { channelId: T.id });
        }, [_, T.id]),
        (0, l.jsx)(eg.Sv, {
            value: eJ,
            children: (0, l.jsxs)(A.f5, {
                value: eu,
                children: [
                    tz && ez
                        ? (0, l.jsx)(nc, { getSlateEditor: eN, onInsertEmoji: to, type: k, channel: T })
                        : tz
                          ? (0, l.jsx)(nl.A, { ref: eb, getSlateEditor: eN, containerRef: eI, options: k.markdown })
                          : null,
                    (0, l.jsxs)("div", {
                        ref: ec,
                        "data-cap-capture-composer": (0, ef.Tk)(T.id, k, eB),
                        className: s()(o, {
                            [e3.gM]: !0,
                            [e3.Bz]: tM && tV,
                            [e3.Qv]: tU && tV,
                            [e3.h9]: tw,
                            [e3.mr]: K,
                            [e3.Wn]: d.Fr,
                            [e3.Ls]: t5,
                            [e3.AH]: t8,
                            [e3.z3]: null != j,
                        }),
                        children: [
                            t5 || t8 ? null : (0, l.jsx)(t7, { bars: tQ }),
                            (0, l.jsxs)("div", {
                                ref: eI,
                                onScroll: tg,
                                className: s()(c, { [e3.xx]: !0, [e3.k6]: !en, [e3.Ri]: tQ.stacked.length > 0 }),
                                children: [
                                    (0, l.jsx)(tD, { channelId: T.id, chatInputType: k }),
                                    k.hideAttachmentArea
                                        ? null
                                        : (0, l.jsx)(ne.A, { channelId: T.id, type: k, canAttachFiles: eG }),
                                    (0, l.jsxs)("div", {
                                        className: s()(e3.vW, {
                                            [e3.mb]: tY,
                                            [e3.BF]: tw,
                                            [e3.RL]: k !== td.oU.EDIT && (null != tL || (tw && null == tL) || eF),
                                            [e3.fk]: k === td.oU.THREAD_CREATION,
                                            [e3.TZ]: k === td.oU.CREATE_FORUM_POST || k === td.oU.FORWARD_MESSAGE_INPUT,
                                            [e3.$i]: k === td.oU.USER_PROFILE_REPLY,
                                        }),
                                        onMouseDown: tN,
                                        children: [
                                            t6,
                                            tY
                                                ? (0, l.jsx)(e9, { channelId: T.id })
                                                : (0, l.jsxs)(l.Fragment, {
                                                      children: [
                                                          tL,
                                                          (0, l.jsx)(p.vN, {
                                                              ringTarget: ec,
                                                              ringClassName: e3.Rg,
                                                              children: (0, l.jsx)(tf.A, {
                                                                  ref: ey,
                                                                  id: m,
                                                                  focused: _,
                                                                  useSlate: eQ,
                                                                  textValue: r,
                                                                  richValue: a,
                                                                  disabled: eB,
                                                                  placeholder: N,
                                                                  required: x,
                                                                  accessibilityLabel: v,
                                                                  isPreviewing: (eF || eW) && eH,
                                                                  channel: T,
                                                                  type: k,
                                                                  canPasteFiles: eG,
                                                                  uploadPromptCharacterCount: 4e3,
                                                                  maxCharacterCount: tW,
                                                                  highlightOverflowAfter: tB ? tW : null,
                                                                  allowNewLines: $,
                                                                  "aria-describedby": t2,
                                                                  onChange: e5,
                                                                  onResize: tS,
                                                                  onBlur: V,
                                                                  onFocus: F,
                                                                  onKeyDown: W,
                                                                  onSubmit: e6,
                                                                  onSubmitFailure: tR,
                                                                  onTab: tE,
                                                                  onEnter: ty,
                                                                  onSpace: tA,
                                                                  onMoveSelection: tC,
                                                                  onSelectionChanged: e1,
                                                                  onMaybeShowAutocomplete: tn,
                                                                  onHideAutocomplete: tr,
                                                                  promptToUpload: G,
                                                                  fontSize: eX,
                                                                  spellcheckEnabled: eY,
                                                                  canOnlyUseTextCommands: tP,
                                                                  className: s()(
                                                                      {
                                                                          [e3.QI]: k === td.oU.THREAD_CREATION,
                                                                          [e3.AV]: k === td.oU.PROFILE_BIO_INPUT,
                                                                          [e3.GR]: k === td.oU.OVERLAY_INLINE_REPLY,
                                                                      },
                                                                      h,
                                                                  ),
                                                                  "aria-labelledby": Y,
                                                                  showValueWhenDisabled: es,
                                                              }),
                                                          }),
                                                          nr,
                                                      ],
                                                  }),
                                            t3,
                                        ],
                                    }),
                                ],
                            }),
                            e$ ? null : (0, l.jsx)(ed, { ref: eh, channel: T, canOnlyUseTextCommands: tP }),
                            (0, l.jsx)(ep.A, {
                                ref: tt,
                                channel: T,
                                canMentionRoles: H,
                                canMentionChannels: z,
                                useNewSlashCommands: eQ,
                                canOnlyUseTextCommands: tP,
                                canSendStickers: k.stickers?.allowSending,
                                canSendSoundmoji: k.soundmoji?.allowSending,
                                textValue: r,
                                focused: _,
                                expressionPickerView: tI,
                                type: k,
                                targetRef: ec,
                                editorRef: ey,
                                onSendMessage: e6,
                                onSendSticker: tm,
                                onVisibilityChange: tk,
                                editorScrollerRef: eI,
                                editorHeight: tx,
                                barsHeight: 40 * tQ.floating.length,
                                setValue: (e, t) => e5?.(null, e, t),
                                position: ee,
                            }),
                            (0, l.jsx)(ej, { textValue: r, editorHeight: tx, channelId: T.id }),
                            ns,
                            et,
                        ],
                    }),
                    (0, l.jsx)(g.U, { error: j }),
                    tb
                        ? null
                        : (0, l.jsx)(eS.A, {
                              returnRef: eC,
                              positionTargetRef: ec,
                              type: k,
                              onSelectGIF: ta,
                              onSelectEmoji: to,
                              onSelectSticker: tm,
                              onSelectSound: tp,
                              channel: T,
                              closeOnModalOuterClick: el,
                              parentModalKey: ei,
                              position: "top",
                              align: "right",
                              positionLayerClassName: e3.BD,
                          }),
                ],
            }),
        })
    );
});
