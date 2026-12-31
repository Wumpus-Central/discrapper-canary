n.d(t, {
    Ay: () => nv,
    v7: () => nE,
    uW: () => nN,
    Wh: () => nA,
    ck: () => nC,
    ml: () => nS,
    MD: () => nb,
    Sk: () => nI,
    NO: () => np,
    Vu: () => nm,
    C: () => ng,
    Zx: () => nf,
    L0: () => ny,
    N_: () => nx,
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
                n.e(856943),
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
                n.e(88342),
                n.e(132191),
                n.e(870663),
                n.e(936320),
                n.e(311802),
                n.e(437065),
                n.e(698965),
                n.e(636373),
                n.e(89190),
                n.e(538887),
                n.e(335395),
                n.e(943780),
                n.e(408362),
                n.e(235313),
                n.e(454625),
                n.e(371133),
                n.e(715038),
                n.e(752516),
                n.e(27773),
                n.e(26617),
                n.e(895855),
                n.e(834552),
                n.e(993103),
                n.e(468783),
                n.e(509468),
                n.e(583518),
                n.e(90085),
                n.e(678195),
                n.e(522261),
                n.e(774021),
                n.e(918024),
                n.e(341701),
                n.e(639163),
                n.e(117806),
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
var L = n(861382),
    w = n(435558),
    D = n.n(w),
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
        L = (0, G.GV)();
    return (
        (0, W.gf)(L, !0, (0, F.aI)(u)),
        i.useEffect(
            () => () => {
                (0, W.nQ)();
            },
            [],
        ),
        (0, l.jsxs)(F.Ay, {
            id: L,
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
let eL = /(!|\.|;|,|-|\u2014|\u2013|\?|"|')/g,
    ew = /(\n|\t|\s)/g;
var eD = n(832628),
    eM = n(406704),
    eU = n(253932),
    eV = n(951260),
    eF = n(29080),
    eW = n(834730),
    eB = n(241326),
    eG = n(559647),
    eK = n(243185),
    eH = n(437507),
    ez = n(434899),
    eq = n(113494),
    eQ = n(782134),
    e$ = n(527388),
    eZ = n(203982),
    eX = n(587481),
    eY = n(408822),
    eJ = n(698279),
    e0 = n(252433),
    e1 = n(495088);
function e2(e) {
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
                    eZ._.dispatch(ea.jej.VOICE_MESSAGE_PLAYBACK_STARTED, { src: t }),
                    eZ._.subscribe(ea.jej.VOICE_MESSAGE_PLAYBACK_STARTED, e),
                    () => {
                        eZ._.unsubscribe(ea.jej.VOICE_MESSAGE_PLAYBACK_STARTED, e);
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
        N = u ? eq.PauseIcon : eQ.PlayIcon,
        v = u ? k.intl.string(k.t["3XohGn"]) : k.intl.string(k.t.AlHqHT),
        T = u ? k.intl.string(k.t.ZcgDJX) : k.intl.string(k.t.RscU7I);
    return (0, l.jsxs)("div", {
        className: e0._W,
        children: [
            (0, l.jsx)(Y.m, {
                text: T,
                children: (0, l.jsx)("div", {
                    className: s()(eJ.VQ, e1.UD),
                    children: (0, l.jsx)(eK.A, { className: e1.x6, onClick: E, isActive: u, icon: N, "aria-label": v }),
                }),
            }),
            (0, l.jsx)(eY.A, {
                className: e0.ou,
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
                className: e0.RE,
                children: (0, l.jsx)(eW.E, {
                    variant: "body-sm/normal",
                    className: e0.O1,
                    tabularNumbers: !0,
                    children: (0, eH.rB)(b),
                }),
            }),
            (0, l.jsx)(e$.A, {
                ref: o,
                className: e0.Zn,
                controls: !1,
                preload: "metadata",
                onEnded: C,
                onLoadedMetadata: A,
                onError: () => c(!1),
                volume: (0, eX.v1)(),
                playing: u && !f,
                children: (0, l.jsx)("source", { src: n.src }),
            }),
        ],
    });
}
var e5 = n(709372),
    e8 = n(841817),
    e3 = n(518950),
    e6 = n(984680);
let e4 = i.memo(function (e) {
    var t;
    let { channelId: n } = e,
        r = i.useRef(null);
    i.useEffect(() => {
        r.current?.focus();
    }, []);
    let a = (0, e5.om)(n),
        o = i.useCallback(() => (0, e8.yM)(n), [n]),
        u = a?.phase === "recording",
        c = a?.phase === "recorded";
    i.useEffect(() => {
        if (!u) return;
        let e = document.activeElement;
        (null == e || e === document.body || e === r.current) && r.current?.focus();
    }, [u]);
    let d = (function (e) {
            let [t, n] = i.useState(() => Date.now());
            return (i.useEffect(() => {
                if (null == e) return;
                let t = window.setInterval(() => n(Date.now()), 250);
                return () => window.clearInterval(t);
            }, [e]),
            null == e)
                ? 0
                : Math.max(0, Math.floor((t - e) / 1e3));
        })(u ? a.startTimeMillis : void 0),
        h = (0, f.bG)([E.Ay], () => E.Ay.useReducedMotion),
        m = (function (e, t) {
            let [n, l] = i.useState(!1);
            return (
                i.useEffect(() => {
                    if ("none" === e) return;
                    let n = window.setInterval(() => l((e) => !e), t ? 1e3 : "approaching" === e ? 500 : 250);
                    return () => window.clearInterval(n);
                }, [e, t]),
                "none" !== e && n
            );
        })(u ? ((t = 1e3 * d) >= e3.Uu ? "imminent" : t >= e3.Y_ ? "approaching" : "none") : "none", h),
        p = c ? a?.recordedPlayback : void 0,
        [g, x] = i.useState(!1),
        [S, y] = i.useState(p),
        A = g && !h && null != p;
    i.useEffect(() => {
        c && g && (null == document.activeElement || document.activeElement === document.body) && r.current?.focus();
    }, [g, c]);
    let C = i.useCallback(() => {
            null != p && y(p);
        }, [p]),
        I = i.useCallback(() => {
            (0, e8.nM)(n) && x(!0);
        }, [n]),
        b = i.useCallback(() => {
            u ? (0, e8.$G)(n) : c && (0, e8.SC)(n);
        }, [n, c, u]),
        N = i.useCallback(
            (e) => {
                "Enter" !== e.key ||
                    e.repeat ||
                    e.shiftKey ||
                    e.altKey ||
                    e.ctrlKey ||
                    e.metaKey ||
                    e.nativeEvent.isComposing ||
                    (!u && !c) ||
                    (e.preventDefault(), e.stopPropagation(), b());
            },
            [b, c, u],
        );
    if (null == a) return null;
    let v = c ? Math.round(a.recordedDurationSecs ?? 0) : d,
        T = u || c,
        _ = A ? S : p,
        j = A && null == _;
    return (0, l.jsxs)("div", {
        className: e6.M0,
        role: "group",
        "aria-label": k.intl.string(k.t.lwy6aX),
        children: [
            null != _
                ? (0, l.jsx)(e2, { playback: _, durationSecs: a.recordedDurationSecs ?? 0, animateWaveformEntrance: A })
                : (0, l.jsxs)("div", {
                      className: e6.Fg,
                      children: [
                          u
                              ? (0, l.jsx)(Y.m, {
                                    text: k.intl.string(k.t.hHBkuG),
                                    children: (0, l.jsx)("div", {
                                        className: s()(eJ.VQ, e1.UD),
                                        children: (0, l.jsx)(eK.A, {
                                            className: e1.x6,
                                            onClick: I,
                                            isActive: !1,
                                            icon: eF.StopIcon,
                                            "aria-label": k.intl.string(k.t["cmFRF+"]),
                                        }),
                                    }),
                                })
                              : null,
                          (0, l.jsx)(ez.A, {
                              getSamples: o,
                              className: e6.ou,
                              recording: u,
                              reducedMotion: h,
                              collapsing: j,
                              onCollapseComplete: C,
                          }),
                          (0, l.jsxs)("div", {
                              className: e6.RE,
                              children: [
                                  (0, l.jsx)("div", { className: s()(e6.Zz, { [e6.Py]: !u }), "aria-hidden": !0 }),
                                  (0, l.jsx)(eW.E, {
                                      variant: "body-sm/normal",
                                      className: s()(e6.O1, { [e6.w2]: m }),
                                      tabularNumbers: !0,
                                      children: (0, eH.rB)(v),
                                  }),
                              ],
                          }),
                      ],
                  }),
            (0, l.jsx)("div", { className: e6.yF, "aria-hidden": !0 }),
            (0, l.jsx)(Y.m, {
                text: k.intl.string(k.t.oyYWHE),
                children: (0, l.jsx)("div", {
                    className: s()(eJ.VQ, e1.UD),
                    children: (0, l.jsx)(eK.A, {
                        className: e1.x6,
                        onClick: () => (0, e8.eT)(n),
                        isActive: !1,
                        icon: eB.TrashIcon,
                        "aria-label": k.intl.string(k.t.RdK9sV),
                    }),
                }),
            }),
            (0, l.jsx)(Y.m, {
                text: k.intl.string(k.t.TXNS7S),
                children: (0, l.jsx)("div", {
                    className: s()(eJ.VQ, e1.UD),
                    onKeyDown: N,
                    children: (0, l.jsx)(eK.A, {
                        ref: r,
                        className: e6.jo,
                        childClassName: s()(e6.Jp, { [e6.Tq]: !T }),
                        onClick: T ? b : void 0,
                        disabled: !T,
                        noHover: !T,
                        isActive: !1,
                        "aria-label": k.intl.string(k.t["+8GStU"]),
                        children: (0, l.jsx)(eG.SendMessageIcon, {
                            size: "xs",
                            color: "currentColor",
                            className: e6.AO,
                        }),
                    }),
                }),
            }),
        ],
    });
});
var e7 = n(696451),
    e9 = n(576705),
    te = n(309010),
    tt = n(638128),
    tn = n(287809),
    tl = n(821102),
    ti = n(129230),
    tr = n(234320),
    ts = n(488926),
    ta = n(723702),
    to = n(486319),
    tu = n(355622);
let tc = (0, n(945810).mj)({
    name: "2026-10-composer-character-limit-overflow",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
});
var td = n(15990),
    th = n(140735),
    tf = n(176781),
    tm = n(463930),
    tp = n(935063),
    tg = n(73392),
    tx = n(650019),
    tS = n(763754),
    tE = n(967144),
    ty = n(118517),
    tA = n(976860),
    tC = n(747926),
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
function t_(e) {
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
                ((0, ty.Jx)(t.id), (0, tC.Tv)(t, n, "Reply Chain Nudge"));
            },
            className: tT._r,
            focusProps: { offset: { right: -4, left: -4 } },
            children: [
                (0, l.jsx)(eW.E, {
                    color: "text-default",
                    className: tT.Qq,
                    variant: "body-sm/normal",
                    children: k.intl.format(k.t.B3V0FM, { count: Math.min(10, r + 1) }),
                }),
                (0, l.jsx)(eW.E, {
                    color: "text-link",
                    className: tT.NG,
                    variant: "body-sm/semibold",
                    children: k.intl.string(k.t.rBIGBL),
                }),
            ],
        })
    );
}
function tj(e) {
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
        } = (0, tS.Ay)(u),
        A = (0, tE.gn)(m, E, x),
        C = (0, tg.a)({ displayNameStyles: y }),
        I = (0, tx.A)(h, u.attachments),
        b =
            ((t = o.id),
            (n = u.id),
            (0, f.bG)(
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
                                return (0, tA.pX)(ea.BVt.CHANNEL(o.getGuildId(), o.id, u.id));
                            },
                            focusProps: { offset: { top: -8, right: -4, bottom: -8, left: -4 } },
                            children: (0, l.jsx)(eW.E, {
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
                                                                      (0, l.jsx)(tf.ClipsIcon, {
                                                                          size: "xs",
                                                                          color: "currentColor",
                                                                          className: tT.gS,
                                                                      }),
                                                                  (0, l.jsx)(eW.E, {
                                                                      variant: "body-sm/semibold",
                                                                      color: "text-default",
                                                                      className: tT.NV,
                                                                      children: I.title,
                                                                  }),
                                                                  (0, l.jsxs)(eW.E, {
                                                                      variant: "body-sm/normal",
                                                                      color: "text-link",
                                                                      children: ["@", I.timestamp],
                                                                  }),
                                                              ],
                                                          })
                                                        : (0, l.jsx)(tm.g, {
                                                              className: tT.UU,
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
                                                        (e.stopPropagation(), (0, ty.vz)(o.id, !c));
                                                    },
                                                    onMouseDown: function (e) {
                                                        e.preventDefault();
                                                    },
                                                    children: (0, l.jsxs)(eW.E, {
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
                                        (e.stopPropagation(), (0, ty.Jx)(o.id));
                                    },
                                    "aria-label": k.intl.string(k.t.jSnJGT),
                                }),
                            ],
                        }),
                    ],
                }),
                v && (0, l.jsx)(t_, { channel: o, message: u, replyChainLength: b }),
            ],
        }),
    });
}
var tR = n(202501),
    tO = n(148355),
    tP = n(218782);
let tL = i.memo(function (e) {
    let { channelId: t, chatInputType: n } = e,
        [r, s] = i.useState(null),
        a = (0, f.bG)([eR.A], () => eR.A.getStickerPreview(t, n.drafts.type));
    return n.stickers?.allowSending && null != a && 0 !== a.length
        ? (0, l.jsxs)(l.Fragment, {
              children: [
                  (0, l.jsx)("div", {
                      className: tP.Tz,
                      children: a.map((e) =>
                          (0, l.jsxs)(
                              "div",
                              {
                                  className: tP.dp,
                                  children: [
                                      (0, l.jsx)(J.D, {
                                          onFocus: () => s(e.id),
                                          onBlur: () => s(null),
                                          className: tP.b,
                                          "aria-label": k.intl.formatToPlainString(k.t.BGAQRd, { name: e.name }),
                                          onClick: () => (0, eO.x5)(t, n.drafts.type),
                                          children: (0, l.jsx)("div", {
                                              className: tP.Nk,
                                              children: (0, l.jsx)(tb.CircleXIcon, {
                                                  size: "md",
                                                  color: "currentColor",
                                                  className: tP.ut,
                                              }),
                                          }),
                                      }),
                                      (0, l.jsx)(tO.A, {
                                          isInteracting: r === e.id,
                                          className: tP.UV,
                                          size: 48,
                                          sticker: e,
                                      }),
                                  ],
                              },
                              e.id,
                          ),
                      ),
                  }),
                  (0, l.jsx)(tR.A, { className: tP.R }),
              ],
          })
        : null;
});
var tw = n(612394);
n(321073);
var tD = n(442433);
n(827669);
var tM = n(811559);
function tU(e) {
    let t,
        r,
        a,
        { className: o, activeCommand: u, activeOption: c, optionStates: d, channelId: h } = e,
        f = i.useCallback(
            (e) => {
                let t = u?.rootCommand?.id;
                null == t
                    ? e.preventDefault()
                    : (0, tD.L3)(e, async () => {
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
        className: s()(o, tM.M0),
        onContextMenu: f,
        children: [
            (0, l.jsxs)("div", {
                className: tM.iz,
                children: [
                    (0, l.jsx)(eW.E, {
                        variant: "body-md/semibold",
                        color: "interactive-text-active",
                        tag: "span",
                        children: t,
                    }),
                    null != a
                        ? (0, l.jsx)("span", { className: tM.z3, children: a })
                        : (0, l.jsx)("span", { className: tM.h_, children: r }),
                ],
            }),
            (0, l.jsx)("div", {
                className: tM.o1,
                children: (0, l.jsx)(tv, { onClick: m, "aria-label": k.intl.string(k.t.cpT0Cq) }),
            }),
        ],
    });
}
var tV = n(73153),
    tF = n(734057);
let tW = new Set();
class tB extends f.Ay.PersistedStore {
    static displayName = "PTOStore";
    static persistKey = "PTOStore";
    initialize(e) {
        (this.waitFor(tF.A, e7.Ay, te.Ay, tn.default), null != e && (tW = new Set(e)));
    }
    hasId(e) {
        return tW.has(e);
    }
    getState() {
        return [...tW];
    }
}
let tG = new tB(tV.h, {});
function tK() {
    let e = te.Ay.getChannelId();
    if (null == e) return;
    let t = tF.A.getChannel(e);
    null != t && t.isPrivate() && (tW.has(t.getRecipientId()) || (tW.add(t.getRecipientId()), tG.emitChange()));
}
function tH() {
    return (0, l.jsxs)("div", {
        className: tT.eU,
        children: [
            (0, l.jsx)(eW.E, {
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
            (0, l.jsx)(eW.E, {
                variant: "body-xs/semibold",
                color: "text-strong",
                children: k.intl.string(k.t["4VDCG0"]),
            }),
            t
                ? (0, l.jsx)(eW.E, { variant: "body-xs/medium", className: tz.z, children: k.intl.string(k.t.qNorwt) })
                : (0, l.jsx)(eW.E, {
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
                (0, l.jsx)(eW.E, { color: "text-default", variant: "body-sm/normal", children: o }),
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
                        children: (0, l.jsx)(eW.E, {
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
                  r.length > 0 && (0, l.jsx)("div", { className: e1.Vq, children: r }),
                  n.length > 0 && (0, l.jsx)("div", { className: e1.MD, children: n }),
              ],
          });
}
var t4 = n(610483),
    t7 = n(102077),
    t9 = n(305890),
    ne = n(194640),
    nt = n(135261),
    nn = n(35277),
    nl = n(954040),
    ni = n(375499),
    nr = n(298737),
    ns = n(307731),
    na = n(9287);
function no(e) {
    let { getSlateEditor: t, onInsertEmoji: n, type: r, channel: s } = e,
        a = t(),
        o = i.useRef(null);
    return null == a
        ? null
        : (0, l.jsxs)("div", {
              id: "slate-toolbar",
              className: na.aL,
              children: [
                  (0, l.jsx)("div", {
                      className: na.Wy,
                      children: (0, l.jsx)(nt.P, {
                          slateEditor: a,
                          options: r.markdown,
                          iconClassName: na.C7,
                          dividerClassName: na.us,
                      }),
                  }),
                  (0, l.jsx)(nl.Y, {
                      targetElementRef: o,
                      renderPopout: function (e) {
                          let { closePopout: t } = e;
                          return (0, l.jsx)(nr.A, {
                              location: `static_slate_toolbar_${r.analyticsName}`,
                              persistSearch: !0,
                              channel: s,
                              closePopout: t,
                              onSelectEmoji: (e) => {
                                  let { emoji: l, willClose: i } = e;
                                  (n({ emoji: l, willClose: i }), i && t());
                              },
                              pickerIntention:
                                  r.expressionPicker?.emojiIntention ?? ns.EmojiIntention.COMMUNITY_CONTENT,
                          });
                      },
                      position: "bottom",
                      animation: nl.Y.Animation.NONE,
                      align: "left",
                      children: (e, t) => {
                          let { isShown: n } = t;
                          return (0, l.jsx)(ni.A, { ...e, ref: o, active: n, className: na.Z8, tabIndex: 0 });
                      },
                  }),
              ],
          });
}
var nu = n(263582),
    nc = n(31498),
    nd = n(505668),
    nh = n(339200);
function nf(e, t, r, s, a) {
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
                                n.e(159127),
                                n.e(708692),
                                n.e(858337),
                                n.e(250478),
                                n.e(957506),
                                n.e(97210),
                                n.e(329004),
                                n.e(636652),
                                n.e(935948),
                                n.e(472786),
                                n.e(689389),
                                n.e(260218),
                                n.e(362422),
                                n.e(789573),
                                n.e(28852),
                                n.e(603808),
                                n.e(356296),
                                n.e(732272),
                                n.e(24922),
                                n.e(581292),
                                n.e(923934),
                                n.e(562168),
                                n.e(968763),
                                n.e(698547),
                                n.e(427527),
                                n.e(24889),
                                n.e(144989),
                                n.e(802496),
                                n.e(472789),
                                n.e(803191),
                                n.e(702813),
                                n.e(699011),
                                n.e(179745),
                                n.e(836150),
                                n.e(627069),
                                n.e(484974),
                                n.e(761525),
                                n.e(710014),
                                n.e(662829),
                                n.e(482511),
                                n.e(639163),
                                n.e(150200),
                                n.e(138042),
                                n.e(561622),
                                n.e(175644),
                                n.e(143302),
                                n.e(187086),
                                n.e(903859),
                                n.e(777848),
                                n.e(770961),
                                n.e(386861),
                                n.e(623685),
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
                        (a !== te.Ay.getChannelId()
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
function nm(e, t, n) {
    return i.useCallback(
        (l, i) => {
            if (i?.shiftKey === !0 || t === tu.oU.CREATE_FORUM_POST || t === tu.oU.CREATE_ANNOUNCEMENT_POST)
                n.current?.insertGIF(l);
            else {
                let t = {
                    gif_provider: l.provider ?? "klipy",
                    load_id: tl.A.getAnalyticsID(),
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
function np(e) {
    return i.useCallback(
        (t) => {
            let { emoji: n, willClose: l } = t,
                i = e.current;
            (null != n && null != i && i.insertEmoji({ emoji: n, willClose: l }), l && (0, ex.v8)());
        },
        [e],
    );
}
function ng(e) {
    let { editorRef: t, disabled: n, textValue: l, channelId: r, chatInputType: s, submit: a } = e,
        { analyticsLocations: o } = (0, A.Ay)();
    return i.useCallback(
        (e, i) => {
            n ||
                (s === tu.oU.CREATE_ANNOUNCEMENT_POST ||
                s === tu.oU.CREATE_FORUM_POST ||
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
                                (null == (r = t) ? [] : r.replace(eL, "").replace(ew, " ").trim().split(" ")).length > 1
                            );
                        case eD.D6.BUILT_IN_INTEGRATION:
                        default:
                            return !1;
                    }
                })(i, l, r, s.drafts.type)
                    ? ((0, tw.fh)({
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
function nx(e, t, n) {
    let l = i.useCallback(() => {
            t || (0, ex.r$)(eJ.kx.EMOJI, e, n);
        }, [t, e, n]),
        r = i.useCallback(() => {
            !t && e.gifs?.allowSending && (0, ex.r$)(eJ.kx.GIF, e, n);
        }, [t, e, n]),
        s = i.useCallback(() => {
            !t && e.stickers?.allowSending && (0, ex.r$)(eJ.kx.STICKER, e, n);
        }, [t, e, n]);
    ((0, tr.Vo)({ event: ea.jej.TOGGLE_EMOJI_POPOUT, handler: l }),
        (0, tr.Vo)({ event: ea.jej.TOGGLE_GIF_PICKER, handler: r }),
        (0, tr.Vo)({ event: ea.jej.TOGGLE_STICKER_PICKER, handler: s }));
}
function nS(e, t, n) {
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
function nE() {
    let e = i.useRef(null),
        t = i.useCallback(() => {
            e.current?.onMaybeShowAutocomplete();
        }, []),
        n = i.useCallback(() => {
            e.current?.onHideAutocomplete();
        }, []);
    return { autocompleteRef: e, handleMaybeShowAutocomplete: t, handleHideAutocomplete: n };
}
function ny(e) {
    let t = i.useRef(null);
    if (null != e && "function" == typeof e) throw Error("Only Ref objects are supported");
    return null == e ? t : e;
}
function nA(e, t) {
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
function nC(e) {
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
function nI(e, t, n, l) {
    let i = e.getGuildId(),
        r = (0, f.bG)([ey.A], () => null != i && ey.A.isLurking(i), [i]),
        s = (0, f.bG)([e7.Ay, tn.default], () => {
            let e = tn.default.getCurrentUser();
            return (null != i && null != e ? e7.Ay.getMember(i, e.id)?.isPending : null) ?? !1;
        }),
        a = (0, f.cf)(
            [e9.A],
            () => {
                let i = e.isPrivate(),
                    r = e9.A.computePermissions(e),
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
                    canEveryoneSendMessages: ts.MJ(ea.xBc.SEND_MESSAGES, e),
                };
            },
            [e, t.permissions.requireCreateTherads, t.permissions.requireSendMessages, t.attachments, n, l, s],
        );
    return { isLurking: r, isPendingMember: s, ...a };
}
function nb(e, t, n) {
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
function nN(e, t) {
    return {
        handleAutocompleteVisibilityChange: i.useCallback(
            (n) => {
                n && (0, ex.v8)(e, t);
            },
            [e, t],
        ),
    };
}
let nv = i.memo(function (e) {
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
            renderButtons: w,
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
        ec = ny(eo),
        eh = i.useRef(null),
        eE = i.useRef(null),
        ey = i.useRef(null),
        eC = nA(ec, ey),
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
    let eL = e_ === E.IG.HIDDEN,
        ew = e_ === E.IG.CONDENSED || (e_ === E.IG.FLEXIBLE && eR && !eO),
        { activeCommand: eD, activeCommandSection: eM } = (0, f.cf)([L.A], () => ({
            activeCommand: k.commands?.enabled ? L.A.getActiveCommand(T.id) : null,
            activeCommandSection: k.commands?.enabled ? L.A.getActiveCommandSection(T.id) : null,
        })),
        {
            isLurking: eF,
            isPendingMember: eW,
            disabled: eB,
            canAttachFiles: eG,
            canCreateThreads: eK,
            canEveryoneSendMessages: eH,
        } = nI(T, k, eD, b),
        ez = k.toolbarType === tu.O1.STATIC,
        eq = !eU.D_.useSetting() && !(0, ta.Ct)() && null != window.ResizeObserver,
        eQ = !eq || !k.commands?.enabled || !_ || "/" !== r,
        e$ = (0, eA.A)(),
        { fontSize: eX } = (0, f.cf)([E.Ay], () => ({ fontSize: E.Ay.fontSize })),
        eY = (0, f.bG)([tt.A], () => tt.A.isEnabled());
    nx(k, eB, T.id);
    let { eventEmitter: eJ, handleEditorSelectionChanged: e0 } = nS(ey, r, a),
        e2 = i.useRef(r);
    e2.current = r;
    let e3 = i.useCallback(
            (e, t, n) => {
                ("/" === t && "" === e2.current && k.commands?.enabled && eJ.emit("command-sentinel-typed"),
                    M?.(e, t, n));
            },
            [M, k.commands?.enabled, eJ],
        ),
        { submitting: e6, submit: e9, handleSubmit: te } = nf(B, k, ey, eb, T.id),
        { autocompleteRef: tl, handleMaybeShowAutocomplete: tr, handleHideAutocomplete: ts } = nE(),
        th = nm(e9, k, ey),
        tf = np(ey),
        tm = ng({ editorRef: ey, disabled: eB, textValue: r, channelId: T.id, chatInputType: k, submit: B }),
        tp = i.useCallback(
            (e, t, n) => {
                let l = ey.current;
                (null != e &&
                    null != l &&
                    (ti.default.track(ea.HAw.SOUNDMOJI_SELECT, {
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
        { editorHeight: tx, handleResize: tS } = nC(U),
        {
            handleTab: tE,
            handleEnter: ty,
            handleSpace: tA,
            handleMoveSelection: tC,
        } = ((t = i.useCallback(
            () => !!(!eQ && eh.current?.onTabOrEnter(!1)) || tl.current?.onTabOrEnter(!1) || !1,
            [eQ, eh, tl],
        )),
        (n = i.useCallback(
            () => !!(!eQ && eh.current?.onTabOrEnter(!0)) || tl.current?.onTabOrEnter(!0) || !1,
            [eQ, eh, tl],
        )),
        {
            handleTab: t,
            handleEnter: n,
            handleSpace: i.useCallback(() => tl.current?.onSpace() || !1, [tl]),
            handleMoveSelection: i.useCallback(
                (e) => !!(!eQ && eh.current?.onMoveSelection(e)) || tl.current?.onMoveSelection(e) || !1,
                [eQ, eh, tl],
            ),
        }),
        { expressionPickerView: tI, shouldHideExpressionPicker: tb, handleOuterClick: tN } = nb(k, ey, T.id),
        { selectedAutocompleteInputType: tv, selectedAutocompleteInputError: tT } = (function (e, t) {
            let n = nd.A.useConfig({ location: "ChannelTextAreaContainer" }).enabled,
                [l, r] = i.useState({ selectedAutocompleteInputType: null, selectedAutocompleteInputError: !1 }),
                s = i.useCallback(() => {
                    let e,
                        n = t.current?.getSlateEditor();
                    (null != n && (e = nh.VW.getSelectedParentOfType(n, nc.mk)?.[0]),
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
        { handleAutocompleteVisibilityChange: t_ } = nN(k, T.id),
        tR = (function (e) {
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
        tO = i.useCallback(() => {
            eJ.emit("submit-failure");
        }, [eJ]);
    (0, to.R)(eJ, T.guild_id, T.id);
    let tP = null != D,
        tw = (eB && !((eF || eW) && eH)) || (e6 && k.submit?.useDisabledStylesOnSubmit),
        tD = null;
    null != eD ? (tD = O?.(eD, eM, e1.g$)) : (!eB || eK) && (tD = R?.(tP, e1.g$));
    let { isVisible: tM, showsUpsell: tV } = (0, nu.A)({
            type: k,
            textValue: r,
            maxCharacterCount: q,
            showRemainingCharsAfterCount: Q,
        }),
        tF = eq && null != a && !eB && k.showCharacterCount && null == eD,
        tB = q ?? e$,
        tK = (function (e) {
            let { enabled: t } = tc.useConfig({ location: "ChannelTextAreaContainer" }, { autoTrackExposure: e });
            return e && t;
        })(!0 === tF && r.length > tB),
        tz = i.useCallback(() => {
            let e = ey.current;
            e?.focus(() => {
                if (ey.current !== e) return;
                let t = e.getSlateEditor();
                if (null == t) return;
                let n = (0, t9.V)(t, tB);
                null != n && nn.b.select(t, n);
            });
        }, [tB]),
        t$ = eq && !__OVERLAY__ && null != a && null == eD && k.toolbarType !== tu.O1.NONE && !eB,
        tZ = (function (e) {
            let {
                    channel: t,
                    type: n,
                    activeCommand: r,
                    pendingReply: s,
                    scheduledMessageDraft: a,
                    selectedAutocompleteInputType: o,
                    selectedAutocompleteInputError: u,
                } = e,
                { activeCommandOption: c, activeCommandOptionStates: d } = (0, f.cf)([L.A], () => ({
                    activeCommandOption: L.A.getActiveOption(t.id),
                    activeCommandOptionStates: L.A.getOptionStates(t.id),
                })),
                h = (0, f.bG)([e7.Ay, tn.default, tG], () => {
                    let e = tn.default.getCurrentUser();
                    if (null == e || !e.isStaff() || !t.isDM()) return !1;
                    let n = tn.default.getUser(t.getRecipientId());
                    if (!n?.isStaff()) return !1;
                    let l = e7.Ay.getNicknames(n.id).some((e) => e.endsWith("[PTO]") || e.endsWith("[OOO]"));
                    return l ? !tG.hasId(n.id) && l : (tW.delete(n.id) && tG.emitChange(), !1);
                }),
                m = (0, tQ.Ay)((e) => e.channelId === t.id);
            return i.useMemo(() => {
                let e = [],
                    i = [];
                return (
                    null != t.guild_id &&
                        n === tu.oU.NORMAL &&
                        i.push((0, l.jsx)(tY.A, { guildId: t.guild_id, channel: t, className: e1.UW })),
                    null != r &&
                        e.push(
                            (0, l.jsx)(tU, {
                                activeCommand: r,
                                activeOption: c ?? null,
                                optionStates: d,
                                channelId: t.id,
                            }),
                        ),
                    null != s && e.push((0, l.jsx)(tj, { reply: s, chatInputType: n })),
                    h && e.push((0, l.jsx)(tH, {})),
                    null != a && e.push((0, l.jsx)(t3, { channel: t, scheduledMessageDraft: a })),
                    "timestampMentionInput" === o && i.push((0, l.jsx)(tq, { error: u ?? !1 })),
                    m && e.push((0, l.jsx)(tX, { channelId: t.id })),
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
        tJ = 0 === r.trim().length,
        t0 = null != (0, e5.om)(T.id);
    i.useEffect(
        () => () => {
            let e = (0, e5.Mk)(T.id);
            e?.phase === "recording" ? (0, e8.yx)(T.id) : e?.phase === "requesting" && (0, e8.eT)(T.id);
        },
        [T.id],
    );
    let t1 = i.useRef(t0);
    i.useEffect(() => {
        (t1.current && !t0 && ey.current?.focus(), (t1.current = t0));
    }, [t0]);
    let t2 = null != D ? [X, tk].filter(Boolean).join(" ") : X,
        t5 = k.layout === tu.wt.INLINE,
        t8 = k.layout === tu.wt.FLUSH,
        nl = (0, l.jsx)("div", { ref: eE, className: e1.BW }),
        ni = tR ? (0, l.jsx)(P, { align: "right", positionTargetRef: eE, channel: T }) : null,
        nr =
            null != w
                ? w()
                : (0, l.jsx)(t4.A, {
                      type: k,
                      disabled: eB,
                      channel: T,
                      handleSubmit: te,
                      isEmpty: tJ,
                      showAllButtons: !ew && !eL,
                      expressionButtonsHidden: eL,
                  }),
        ns = tF
            ? (0, l.jsx)(ne.A, {
                  type: k,
                  textValue: r,
                  className: Z,
                  maxCharacterCount: q,
                  showRemainingCharsAfterCount: Q,
                  onSelectOverflow: tK ? tz : void 0,
              })
            : null;
    return (
        i.useEffect(() => {
            _ && eZ._.dispatch(ea.jej.CHANNEL_TEXT_AREA_FOCUSED, { channelId: T.id });
        }, [_, T.id]),
        (0, l.jsx)(eg.Sv, {
            value: eJ,
            children: (0, l.jsxs)(A.f5, {
                value: eu,
                children: [
                    t$ && ez
                        ? (0, l.jsx)(no, { getSlateEditor: eN, onInsertEmoji: tf, type: k, channel: T })
                        : t$
                          ? (0, l.jsx)(nt.A, { ref: eb, getSlateEditor: eN, containerRef: eI, options: k.markdown })
                          : null,
                    (0, l.jsxs)("div", {
                        ref: ec,
                        "data-cap-capture-composer": (0, ef.Tk)(T.id, k, eB),
                        className: s()(o, {
                            [e1.gM]: !0,
                            [e1.Bz]: tM && tF,
                            [e1.Qv]: tV && tF,
                            [e1.h9]: tw,
                            [e1.mr]: K,
                            [e1.Wn]: d.Fr,
                            [e1.Ls]: t5,
                            [e1.AH]: t8,
                            [e1.z3]: null != j,
                        }),
                        children: [
                            t5 || t8 ? null : (0, l.jsx)(t6, { bars: tZ }),
                            (0, l.jsxs)("div", {
                                ref: eI,
                                onScroll: tg,
                                className: s()(c, { [e1.xx]: !0, [e1.k6]: !en, [e1.Ri]: tZ.stacked.length > 0 }),
                                children: [
                                    (0, l.jsx)(tL, { channelId: T.id, chatInputType: k }),
                                    k.hideAttachmentArea
                                        ? null
                                        : (0, l.jsx)(t7.A, { channelId: T.id, type: k, canAttachFiles: eG }),
                                    (0, l.jsxs)("div", {
                                        className: s()(e1.vW, {
                                            [e1.mb]: t0,
                                            [e1.BF]: tw,
                                            [e1.RL]: k !== tu.oU.EDIT && (null != tD || (tw && null == tD) || eF),
                                            [e1.fk]: k === tu.oU.THREAD_CREATION,
                                            [e1.TZ]: k === tu.oU.CREATE_FORUM_POST || k === tu.oU.FORWARD_MESSAGE_INPUT,
                                            [e1.$i]: k === tu.oU.USER_PROFILE_REPLY,
                                        }),
                                        onMouseDown: tN,
                                        children: [
                                            ni,
                                            t0
                                                ? (0, l.jsx)(e4, { channelId: T.id })
                                                : (0, l.jsxs)(l.Fragment, {
                                                      children: [
                                                          tD,
                                                          (0, l.jsx)(p.vN, {
                                                              ringTarget: ec,
                                                              ringClassName: e1.Rg,
                                                              children: (0, l.jsx)(td.A, {
                                                                  ref: ey,
                                                                  id: m,
                                                                  focused: _,
                                                                  useSlate: eq,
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
                                                                  maxCharacterCount: tB,
                                                                  highlightOverflowAfter: tK ? tB : null,
                                                                  allowNewLines: $,
                                                                  "aria-describedby": t2,
                                                                  onChange: e3,
                                                                  onResize: tS,
                                                                  onBlur: V,
                                                                  onFocus: F,
                                                                  onKeyDown: W,
                                                                  onSubmit: e9,
                                                                  onSubmitFailure: tO,
                                                                  onTab: tE,
                                                                  onEnter: ty,
                                                                  onSpace: tA,
                                                                  onMoveSelection: tC,
                                                                  onSelectionChanged: e0,
                                                                  onMaybeShowAutocomplete: tr,
                                                                  onHideAutocomplete: ts,
                                                                  promptToUpload: G,
                                                                  fontSize: eX,
                                                                  spellcheckEnabled: eY,
                                                                  canOnlyUseTextCommands: tP,
                                                                  className: s()(
                                                                      {
                                                                          [e1.QI]: k === tu.oU.THREAD_CREATION,
                                                                          [e1.AV]: k === tu.oU.PROFILE_BIO_INPUT,
                                                                          [e1.GR]: k === tu.oU.OVERLAY_INLINE_REPLY,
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
                                            nl,
                                        ],
                                    }),
                                ],
                            }),
                            eQ ? null : (0, l.jsx)(ed, { ref: eh, channel: T, canOnlyUseTextCommands: tP }),
                            (0, l.jsx)(ep.A, {
                                ref: tl,
                                channel: T,
                                canMentionRoles: H,
                                canMentionChannels: z,
                                useNewSlashCommands: eq,
                                canOnlyUseTextCommands: tP,
                                canSendStickers: k.stickers?.allowSending,
                                canSendSoundmoji: k.soundmoji?.allowSending,
                                textValue: r,
                                focused: _,
                                expressionPickerView: tI,
                                type: k,
                                targetRef: ec,
                                editorRef: ey,
                                onSendMessage: e9,
                                onSendSticker: tm,
                                onVisibilityChange: t_,
                                editorScrollerRef: eI,
                                editorHeight: tx,
                                barsHeight: 40 * tZ.floating.length,
                                setValue: (e, t) => e3?.(null, e, t),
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
                              onSelectGIF: th,
                              onSelectEmoji: tf,
                              onSelectSticker: tm,
                              onSelectSound: tp,
                              channel: T,
                              closeOnModalOuterClick: el,
                              parentModalKey: ei,
                              position: "top",
                              align: "right",
                              positionLayerClassName: e1.BD,
                          }),
                ],
            }),
        })
    );
});
