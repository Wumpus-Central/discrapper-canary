(n.d(t, { g: () => rY, A: () => r$ }), n(321073));
var i = n(477900),
    l = n(582128),
    r = n(503698),
    a = n.n(r),
    s = n(435558),
    o = n.n(s),
    u = n(350835),
    c = n(855986),
    d = n(554146),
    m = n(451988),
    f = n(97808),
    p = n(778712),
    g = n(954040),
    h = n(939249),
    A = n(140735),
    C = n(312138);
if (221552 == n.j) var v = n(192308);
var E = n(442433),
    x = n(820284),
    _ = n(717558),
    b = n(964486),
    T = n(397244),
    y = n(755388),
    I = n(160808),
    S = n(575675),
    N = n(866323),
    j = n(120842);
function R(e) {
    let { text: t } = e,
        n = (0, N.p)(t, {
            from: { opacity: 0, transform: "translate3d(0, 107%, 0)" },
            enter: { opacity: 1, transform: "translate3d(0, 0, 0)" },
            config: { duration: 220, clamp: !0 },
        });
    return (0, i.jsx)("div", {
        className: j.k,
        children: n((e, t) => (0, i.jsx)(S.animated.div, { className: j.H, style: e, children: t })),
    });
}
var O = n(29160),
    M = n(793574),
    P = n(688810),
    k = n(139523),
    L = n(521502),
    D = n(380610),
    w = n(628983),
    U = n(105530),
    G = n(18235),
    F = n(183184),
    B = n(384059),
    V = n(480890),
    H = n(826673),
    W = n(142617),
    z = n(361158),
    K = n(359527),
    Y = n(820828),
    q = n(601255),
    Q = n(562819),
    $ = n(449582),
    X = n(351952),
    Z = n(88686),
    J = n(118555),
    ee = n(945810),
    et = n(417869),
    en = n(153488),
    ei = n(652215);
let el = new Set([ei.fg2.PLAYSTATION, ei.fg2.PLAYSTATION_STAGING, ei.fg2.XBOX]),
    er = (0, ee.mj)({
        name: "2026-11-console-connection-coachmark",
        kind: "user",
        defaultConfig: { enabled: !1 },
        variations: { 1: { enabled: !0 }, 2: { enabled: !0 }, 3: { enabled: !0 } },
    });
var ea = n(302223),
    es = n(546942),
    eo = n(609425),
    eu = n(922301),
    ec = n(16371),
    ed = n(643501),
    em = n(46653),
    ef = n(661191);
let ep = (0, ee.mj)({
    name: "2026-12-holiday-gift-card-marketing",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 1: { enabled: !0 } },
});
var eg = n(425565),
    eh = n(520535),
    eA = n(552122),
    eC = n(74848),
    ev = n(607399),
    eE = n(646514),
    ex = n(935154),
    e_ = n(780338);
if (221552 != n.j) var v = n(192308);
var eb = n(234103),
    eT = n(165862),
    ey = n(877784),
    eI = n(812993),
    eS = n(26137),
    eN = n(473935),
    ej = n(305866),
    eR = n(707554),
    eO = n(95362),
    eM = n(22231),
    eP = n(329921),
    ek = n(805251),
    eL = n(765671),
    eD = n(861304),
    ew = n(287809),
    eU = n(682618),
    eG = n(257339),
    eF = n(982240),
    eB = n(620143),
    eV = n(737667),
    eH = n(470739),
    eW = n(289873),
    ez = n(366056),
    eK = n(477782),
    eY = n(320448),
    eq = n(834730),
    eQ = n(993401),
    e$ = n(146587),
    eX = n(211450);
function eZ(e) {
    return (0, i.jsx)("div", {
        className: eX.wE,
        children: (0, i.jsx)(eT.W, {
            "data-menu-migrated": !0,
            variant: "fixed",
            hideScroller: !0,
            onSelect: void 0,
            ...e,
        }),
    });
}
function eJ(e) {
    let {
            action: t,
            onClick: n,
            icon: r,
            label: a,
            sublabel: s,
            trailing: o,
            renderSubmenu: u,
            ref: c,
            submenuTargetElementRef: d,
            submenuAlign: m,
            shouldKeepSubmenuOpen: f,
        } = e,
        p = null != n,
        A = (0, eQ.rE)({ action: t, onClick: n }),
        [C, E] = l.useState(!1),
        x = l.useRef(null),
        _ = c ?? x,
        b = null != u,
        T = b && p,
        y = l.useCallback(() => {
            E(!0);
        }, []),
        I = l.useCallback(() => {
            (0, v.ue)() || f?.() || E(!1);
        }, [f]);
    function S() {
        return (0, i.jsxs)(i.Fragment, {
            children: [
                (0, i.jsx)("div", { className: eX.iA, children: (0, i.jsx)(r, { size: "xs", color: "currentColor" }) }),
                (0, i.jsxs)("div", {
                    className: eX.$H,
                    children: [
                        (0, i.jsxs)("div", {
                            children: [
                                (0, i.jsx)(eq.E, {
                                    color: "currentColor",
                                    variant: "body-sm/medium",
                                    className: eX.W1,
                                    children: a,
                                }),
                                (0, i.jsx)(eq.E, { color: "currentColor", variant: "body-xs/medium", children: s }),
                            ],
                        }),
                        o,
                    ],
                }),
            ],
        });
    }
    function N(e) {
        let t;
        return (
            (t = T
                ? (0, i.jsxs)(i.Fragment, {
                      children: [
                          (0, i.jsx)(h.D, { className: eX.ef, onClick: A, children: S() }),
                          (0, i.jsx)(h.D, {
                              className: eX.ap,
                              "aria-label": e$.intl.string(e$.t.PdRCRg),
                              ...e,
                              onClick: y,
                              children: (0, i.jsx)(eY.ChevronSmallRightIcon, { size: "xs", color: "currentColor" }),
                          }),
                      ],
                  })
                : b
                  ? (0, i.jsxs)(h.D, {
                        className: eX.ef,
                        ...e,
                        onClick: y,
                        children: [
                            S(),
                            (0, i.jsx)("div", {
                                className: eX.ap,
                                children: (0, i.jsx)(eY.ChevronSmallRightIcon, { size: "xs", color: "currentColor" }),
                            }),
                        ],
                    })
                  : (0, i.jsx)(h.D, { className: eX.ef, onClick: A, children: S() })),
            (0, i.jsx)("div", { ref: _, className: eX.jG, children: t })
        );
    }
    return b
        ? (0, i.jsx)("li", {
              className: eX.j$,
              onMouseEnter: y,
              onMouseLeave: I,
              children: (0, i.jsx)(g.Y, {
                  targetElementRef: d ?? _,
                  align: m,
                  spacing: 0,
                  renderPopout: u,
                  shouldShow: C,
                  onRequestClose: I,
                  children: N,
              }),
          })
        : (0, i.jsx)("li", { className: eX.j$, children: N() });
}
function e0(e) {
    let { children: t, "aria-label": n } = e;
    return (0, i.jsx)("ul", { "aria-label": n, children: t });
}
var e1 = n(719718),
    e2 = n(103254),
    e3 = n(796104),
    e5 = n(402102);
let e8 = {
        FAKE_DATA: { stats: { voice: { totalVoiceMinutes: 54423, totalVoiceMinutesPercentile: 92 } }, character: null },
        GLOBAL_STATS: { stats: null, character: null },
        ZERO_STATS: {
            stats: {
                voice: { totalVoiceMinutes: 0, totalVoiceMinutesPercentile: 0 },
                messages: { numMessagesSent: 0, numMessagesSentPercentile: 0 },
                guilds: { guilds: [] },
                emojis: { numEmojisSent: 0, numEmojisSentPercentile: 0, emojis: [] },
                games: {
                    totalGamesPlayed: 0,
                    totalGamesPlayedPercentile: 0,
                    games: [],
                    totalDaysPlayed: 0,
                    totalDaysPlayedPercentile: 0,
                },
                sidekick: null,
                users: [],
                power: { powerLevel: 0, powerLevelPercentile: 0 },
            },
            character: null,
        },
        UNAVAILABLE: { availability: e5.u.UNAVAILABLE },
        NO_CHARACTER: { availability: e5.u.NO_CHARACTER },
        COMPACT_ASSETS: { compactAssets: !0 },
    },
    e6 = (0, n(196765).v)(() => ({ isNoCharacter: !1, isCompactAssets: !1 }));
var e7 = n(858899);
function e4(e, t) {
    (0, e7.P0)({ text: e, variant: "success" === t ? "success" : "critical" });
}
var e9 = n(76460);
function te(e, t, n) {
    return {
        id: e,
        label: t,
        action: () => {
            let e = (function () {
                let { isNoCharacter: e, isCompactAssets: t } = e6.getState();
                return { ...(e ? e8.NO_CHARACTER : {}), ...(t ? e8.COMPACT_ASSETS : {}) };
            })();
            return (0, e2.D)("qa_menu", { ...e, ...n });
        },
    };
}
let tt = [
    te("open", e9.default.yLZjcu),
    {
        id: "reset",
        label: e9.default["2DL3aX"],
        description: e9.default.X1JWCe,
        action: async () => {
            (await (0, e3.sm)())
                ? e4(e$.intl.string(e$.t.i4jeWR), "success")
                : e4(e$.intl.string(e$.t.fEptJP), "failure");
        },
    },
    te("open-fake-data", e9.default.kPBZ5M, e8.FAKE_DATA),
    te("open-global-stats", e9.default.UwiUbM, e8.GLOBAL_STATS),
    te("open-zero-stats", e9.default.BYW9oX, e8.ZERO_STATS),
];
te("open-unavailable", e9.default["58TARv"], e8.UNAVAILABLE);
let tn = ["reset"];
var ti = n(276375),
    tl = n(641214);
function tr() {
    return (0, i.jsx)(eW.y, { type: eW.t.SPINNING_CIRCLE_SIMPLE, className: tl.u1, itemClassName: tl.$N });
}
function ta(e) {
    let { onClose: t } = e,
        n = (0, W.hF)("CheckpointUserStatusMenuItem"),
        l = (function (e) {
            switch (e) {
                case "off":
                    return [];
                case "reset_only":
                    return tt.filter((e) => tn.includes(e.id));
                case "all":
                    return tt;
            }
        })(n),
        r = (0, c.bG)([e1.A], () => e1.A.isFetching);
    return (0, i.jsx)(eJ, {
        icon: r ? tr : ez.ExperimentalCheckpointIcon,
        label: e$.intl.string(ti.default["8hclXY"]),
        sublabel: (0, i.jsx)("span", { className: tl.$B, children: e$.intl.string(ti.default.BFc4lY) }),
        onClick: async function () {
            (await (0, e2.D)("user_profile_account_popout"), t());
        },
        renderSubmenu:
            "off" !== n
                ? (e) => {
                      let { closePopout: n } = e;
                      return (0, i.jsx)(eZ, {
                          navId: "checkpoint-qa-submenu",
                          "aria-label": e$.intl.string(e9.default["9dS734"]),
                          className: tl.gn,
                          onClose: n,
                          children: l.map((e) =>
                              (0, i.jsx)(
                                  eK.Dr,
                                  {
                                      id: e.id,
                                      label: e$.intl.string(e.label),
                                      subtext: null != e.description ? e$.intl.string(e.description) : void 0,
                                      action: () => {
                                          (t(), e.action());
                                      },
                                  },
                                  e.id,
                              ),
                          ),
                      });
                  }
                : void 0,
    });
}
var ts = n(176781),
    to = n(780964),
    tu = n(766075),
    tc = n(734066),
    td = n(419490),
    tm = n(409067),
    tf = n(271597),
    tp = n(315710),
    tg = n(534514),
    th = n(475358),
    tA = n(866665),
    tC = n(408278),
    tv = n(625903),
    tE = n(404778),
    tx = n(516521),
    t_ = n(43990),
    tb = n(532624),
    tT = n(927813),
    ty = n(879631),
    tI = n(350535),
    tS = n(341923),
    tN = n(572164),
    tj = n(953932),
    tR = n(280483),
    tO = n(890856),
    tM = n(713517),
    tP = n(609174),
    tk = n(151184);
function tL(e) {
    let { onBeforeEdit: t, variant: n = "primary" } = e,
        r = (0, tP.Y_)(),
        { analyticsLocations: a } = (0, P.Ay)(),
        s = l.useCallback(
            (e) => {
                (e.stopPropagation(),
                    e.preventDefault(),
                    t?.(),
                    (0, tf.p)({ analyticsLocations: a, initialEditingClipId: r.id }));
            },
            [a, r, t],
        );
    return (0, i.jsx)(t_.$, {
        onClick: s,
        icon: eM.PencilIcon,
        variant: n,
        size: "sm",
        text: e$.intl.string(e$.t.bt75uw),
        fullWidth: !0,
    });
}
var tD = n(82716),
    tw = n(449397),
    tU = n(226870),
    tG = n(285072),
    tF = n(575172);
let tB = l.memo(function (e) {
    let { clip: t, isNew: n, onClose: r, className: s } = e,
        o = l.useRef(null),
        u = (0, Y.Oc)(t),
        { isHoveringOrFocusing: c } = (0, tM.A)(o),
        { analyticsLocations: d } = (0, P.Ay)(),
        m = l.useCallback(() => {
            (r?.(), (0, tf.p)({ analyticsLocations: d, initialEditingClipId: t.id }));
        }, [d, t.id, r]);
    return (0, i.jsx)(tP.Cl, {
        clip: t,
        children: (0, i.jsx)(tO.s, {
            ref: o,
            "aria-label": e$.intl.string(e$.t.bt75uw),
            onClick: m,
            className: a()(tF.Z1, s),
            children: (0, i.jsx)("div", {
                ref: u,
                className: tF.xn,
                tabIndex: -1,
                children: (0, i.jsxs)(tU.d, {
                    isStatic: !0,
                    children: [
                        n &&
                            (0, i.jsx)("div", {
                                className: tF.Ad,
                                children: (0, i.jsx)(ek.E, { type: "new", variant: "primary" }),
                            }),
                        (0, i.jsxs)(tG.h, {
                            isVisible: c,
                            className: tF.Lw,
                            children: [
                                (0, i.jsxs)("div", {
                                    className: tF.mY,
                                    children: [(0, i.jsx)(tD.z, {}), (0, i.jsx)(tk.k, {})],
                                }),
                                (0, i.jsxs)("div", {
                                    className: tF.E_,
                                    children: [
                                        (0, i.jsx)(tL, { onBeforeEdit: r, variant: "overlay-secondary" }),
                                        (0, i.jsx)(tw.e, {}),
                                    ],
                                }),
                            ],
                        }),
                    ],
                }),
            }),
        }),
    });
});
var tV = n(696016),
    tH = n(753070),
    tW = n(984951),
    tz = n(48127);
function tK(e) {
    let { onOpenGallery: t, onOpenSettings: n, onClose: r, setPopoutRef: s } = e;
    (0, tR.A)();
    let o = (0, Y.Zs)(r),
        u = l.useRef(null);
    (0, tp.tj)(u, { disable: o });
    let d = (0, c.yK)([td.Ay], () => Object.values(td.Ay.getClips())),
        m = (0, c.bG)([td.Ay], () => td.Ay.getSettings()),
        f = (0, c.bG)([td.Ay], () => td.Ay.getNewClipIds()),
        p = (0, tS.H)(),
        g = (0, c.bG)([td.Ay], () => td.Ay.getEnableAutoclipping()),
        h = (0, c.bG)([tb.Ay], () => tb.Ay.getKeybindForAction(ei.hCu.SAVE_CLIP)),
        A = l.useCallback(
            (e) => {
                ((u.current = e), s?.(e));
            },
            [s],
        ),
        C = !m.showPovClipsInGallery,
        v = l.useMemo(() => {
            let e = d.filter((e) => e.type === tV.nQ.CLIP && "" !== e.thumbnail && (!C || !(0, tm.kD)(e)));
            return (e.sort((e, t) => t.createdAt - e.createdAt), e);
        }, [d, C]),
        E = l.useMemo(() => v.slice(0, 16), [v]),
        x = v.length > 16,
        _ = null != h ? tI.dI(h.shortcut, !0) : null,
        b = [
            (0, ty.$)(m.clipsLength / tT.A.Millis.SECOND),
            (0, tH.zr)(m.clipsQuality.resolution),
            e$.intl.formatToPlainString(e$.t.Qb44XH, { fps: m.clipsQuality.frameRate }),
        ];
    return (
        p && b.push(e$.intl.string(tW.default.XWkJoi)),
        (0, i.jsxs)("div", {
            ref: A,
            className: a()(tz.SW, { [tz.cB]: o }),
            "aria-hidden": o || void 0,
            inert: o,
            role: "dialog",
            "aria-label": e$.intl.string(e$.t.z2jK6X),
            children: [
                (0, i.jsxs)("div", {
                    className: tz.wx,
                    children: [
                        (0, i.jsxs)("div", {
                            className: tz.$,
                            children: [
                                (0, i.jsx)(tg.D, {
                                    variant: "heading-sm/semibold",
                                    color: "text-strong",
                                    children: e$.intl.string(e$.t.z2jK6X),
                                }),
                                null != _ && (0, i.jsx)(th.e, { className: tz.P, shortcut: _ }),
                            ],
                        }),
                        (0, i.jsxs)("div", {
                            className: tz.$s,
                            children: [
                                (0, i.jsx)(tA.m, {
                                    text: e$.intl.string(e$.t["3D5yo/"]),
                                    children: (0, i.jsx)(tC.K, {
                                        onClick: () => n(),
                                        icon: tv.SettingsIcon,
                                        size: "sm",
                                        variant: "icon-only",
                                        "aria-label": e$.intl.string(e$.t["3D5yo/"]),
                                    }),
                                }),
                                (0, i.jsx)(tA.m, {
                                    text: e$.intl.string(tW.default["55C2MH"]),
                                    children: (0, i.jsx)(tC.K, {
                                        onClick: () => t(),
                                        icon: ts.ClipsIcon,
                                        size: "sm",
                                        variant: "icon-only",
                                        "aria-label": e$.intl.string(tW.default["55C2MH"]),
                                    }),
                                }),
                            ],
                        }),
                    ],
                }),
                (0, i.jsxs)("div", {
                    className: tz.ov,
                    children: [
                        b.map((e, t) =>
                            (0, i.jsxs)(
                                l.Fragment,
                                {
                                    children: [
                                        t > 0 && (0, i.jsx)("span", { className: tz.LO, children: "\u2022" }),
                                        (0, i.jsx)(eq.E, {
                                            variant: "body-xs/normal",
                                            color: "text-muted",
                                            tag: "span",
                                            className: tz.c5,
                                            children: e,
                                        }),
                                    ],
                                },
                                e,
                            ),
                        ),
                        p &&
                            (0, i.jsx)(eq.E, {
                                variant: "body-xs/semibold",
                                color: g ? "text-strong" : "text-feedback-critical",
                                tag: "span",
                                className: tz.wS,
                                children: g ? e$.intl.string(tW.default.lTwKmt) : e$.intl.string(tW.default.GNDqtf),
                            }),
                    ],
                }),
                (0, i.jsx)(tE.c, {}),
                E.length > 0
                    ? (0, i.jsxs)(tx.Ch, {
                          className: tz.Vg,
                          fade: !0,
                          disableFocusRingScope: !0,
                          children: [
                              E.map((e) => (0, i.jsx)(tB, { clip: e, isNew: f.includes(e.id), onClose: r }, e.id)),
                              x &&
                                  (0, i.jsx)("div", {
                                      className: tz.qr,
                                      children: (0, i.jsx)(t_.$, {
                                          onClick: () => t(),
                                          text: e$.intl.string(tW.default["55C2MH"]),
                                          variant: "secondary",
                                          size: "sm",
                                      }),
                                  }),
                          ],
                      })
                    : (0, i.jsx)(tY, { keybindString: _ }),
            ],
        })
    );
}
function tY(e) {
    let { keybindString: t } = e,
        n = (0, tN.E)();
    return (0, i.jsxs)("div", {
        className: tz.p$,
        children: [
            (0, i.jsx)(eq.E, {
                variant: "body-md/medium",
                color: "text-default",
                className: tz.qO,
                children: e$.intl.string(tW.default.mjfghy),
            }),
            n
                ? null != t &&
                  (0, i.jsx)(eq.E, {
                      variant: "body-sm/medium",
                      color: "text-muted",
                      className: tz.CZ,
                      children: e$.intl.format(tW.default.y4zC7j, {
                          protipHook: (e) =>
                              (0, i.jsx)(
                                  eq.E,
                                  {
                                      variant: "body-sm/medium",
                                      color: "text-feedback-positive",
                                      tag: "span",
                                      children: e,
                                  },
                                  "protip",
                              ),
                          keybind: (0, i.jsx)(th.e, { shortcut: t }, "keybind"),
                      }),
                  })
                : (0, i.jsx)(tj.A, {}),
        ],
    });
}
function tq(e) {
    let { onClose: t, popoutContainerRef: n } = e,
        r = (0, tc.sw)(),
        { analyticsLocations: a } = (0, P.Ay)(),
        s = !(0, c.bG)([td.Ay], () => td.Ay.getSettings().showPovClipsInGallery),
        o = (0, c.bG)(
            [td.Ay],
            () => {
                let e = td.Ay.getNewClipIds();
                return s
                    ? e.filter((e) => {
                          let t = td.Ay.getClipById(e);
                          return null != t && !(0, tm.kD)(t);
                      }).length
                    : e.length;
            },
            [s],
        ),
        u = l.useCallback(
            (e) => {
                (t(), (0, tf.p)({ analyticsLocations: a, initialEditingClipId: e }));
            },
            [a, t],
        ),
        d = l.useCallback(() => {
            (t(), (0, tu.openUserSettings)(to.WebUserSettings.CLIPS_PANEL));
        }, [t]);
    return r
        ? (0, i.jsx)(eJ, {
              action: "PRESS_CLIPS",
              icon: ts.ClipsIcon,
              label: e$.intl.string(e$.t.z2jK6X),
              trailing: o > 0 ? (0, i.jsx)(eI.hV, { count: o }) : null,
              onClick: () => u(),
              submenuTargetElementRef: n,
              submenuAlign: "bottom",
              shouldKeepSubmenuOpen: Y.zp,
              renderSubmenu: (e) => (0, i.jsx)(tK, { ...e, onOpenGallery: u, onOpenSettings: d, onClose: t }),
          })
        : null;
}
var tQ = n(971217),
    t$ = n(577390),
    tX = n(287727),
    tZ = n(31956),
    tJ = n(744808),
    t0 = n(645507),
    t1 = n(263775),
    t2 = n(970931),
    t3 = n(789645),
    t5 = n(775602),
    t8 = n(832248),
    t6 = n(462887),
    t7 = n(736653),
    t4 = n(439174),
    t9 = n(270060),
    ne = n(105909),
    nt = n(682901);
function nn() {
    let e = (0, ne.Xb)(),
        t = (0, t9.h)();
    if (null == e || !t) return null;
    let n = new Date().getTime();
    for (let t = nt.sp.length - 1; t >= 0; t--) {
        let i = nt.VD[nt.sp[t]],
            l = new Date(e);
        if ((l.setMonth(l.getMonth() + i.tenureReqNumMonths), l.setHours(l.getHours() + 30), n > l.getTime()))
            if (n - l.getTime() < 6048e5) return i.id;
            else break;
    }
    return null;
}
let ni = {
        [nt.Ac.PREMIUM_TENURE_1_MONTH]: { dark: " #D76C1F, #F79C53", light: " #8E2A0B, #D4681C" },
        [nt.Ac.PREMIUM_TENURE_3_MONTH]: { dark: " #8F9E9E, #C0CBD1", light: " #53555F, #697979" },
        [nt.Ac.PREMIUM_TENURE_6_MONTH]: { dark: " #ED8200, #FFCE46", light: " #744400, #CC7000" },
        [nt.Ac.PREMIUM_TENURE_12_MONTH]: { dark: " #36AAFF, #7BE7CB", light: " #006394, #0089EB" },
        [nt.Ac.PREMIUM_TENURE_24_MONTH]: { dark: " #8670FF, #C2BDFF", light: " #5423CC, #8670FF" },
        [nt.Ac.PREMIUM_TENURE_36_MONTH]: { dark: " #009423, #67FF33", light: " #005C15, #009E25" },
        [nt.Ac.PREMIUM_TENURE_60_MONTH]: { dark: " #E83068, #FF8F70", light: " #881141, #DD1852" },
        [nt.Ac.PREMIUM_TENURE_72_MONTH]: { dark: " #829AE8, #DDB4FF, #A2D6FF", light: " #6881D4, #956CB8, #5491A0" },
    },
    nl = {
        [nt.Ac.PREMIUM_TENURE_1_MONTH]: {
            dark: "https://cdn.discordapp.com/assets/content/76b6239d8631db63ae8ddfae2959791fe02bcc550c376cb35d77ef9df1a62ee5.webm",
            light: "https://cdn.discordapp.com/assets/content/f09f5aa678c2d463109f0ca84a572646c1b6b21974865e84ac92f3c3a3f50b87.webm",
        },
        [nt.Ac.PREMIUM_TENURE_3_MONTH]: {
            dark: "https://cdn.discordapp.com/assets/content/333650072ffe3aa581594ad0a78d525ce57e9e34bd236acb81db8b75aa25df7c.webm",
            light: "https://cdn.discordapp.com/assets/content/adb6e9b17112ca46167a49c50860b17c3aae5f0e56be9c82baa62ffdd664ad24.webm",
        },
        [nt.Ac.PREMIUM_TENURE_6_MONTH]: {
            dark: "https://cdn.discordapp.com/assets/content/279e3118d1cfcc6cfa8decab76b4153e4c3c1eff8a2e77888ae51b96c7292888.webm",
            light: "https://cdn.discordapp.com/assets/content/e2d18cff69e5718d2836557c0089cf5056f5e833e25e28b6e98bdbc1503d726f.webm",
        },
        [nt.Ac.PREMIUM_TENURE_12_MONTH]: {
            dark: "https://cdn.discordapp.com/assets/content/74b1267eebcf0dcd18ac9fb16c89d231604489cfa3d0eebcd71a4c24962e3538.webm",
            light: "https://cdn.discordapp.com/assets/content/20265cc95d50db21c86b4a217c967c535561fcb6bfa733df6ba1d0393ca5f980.webm",
        },
        [nt.Ac.PREMIUM_TENURE_24_MONTH]: {
            dark: "https://cdn.discordapp.com/assets/content/68ae410145a1ab508c52f2431e5f808b4cd60d89d74d41f07d6a85ce75106a2a.webm",
            light: "https://cdn.discordapp.com/assets/content/7aba50f994ce9e66bacabe14aafb881e43997136887f81054f1f025f032f7aea.webm",
        },
        [nt.Ac.PREMIUM_TENURE_36_MONTH]: {
            dark: "https://cdn.discordapp.com/assets/content/03f8fb27edf5fc0c15d71326623a871339eab9fc36316afab2fcce955049d726.webm",
            light: "https://cdn.discordapp.com/assets/content/566f4db88f64218ac2df0ac3af6bbc975dcd25044e5fdceb0ee8889b2b13c86c.webm",
        },
        [nt.Ac.PREMIUM_TENURE_60_MONTH]: {
            dark: "https://cdn.discordapp.com/assets/content/d2e0f57d4f0054e58fa2b13a28e2ccef6168ffd752760b84feff4da9b076912a.webm",
            light: "https://cdn.discordapp.com/assets/content/2bbcfd689cc2c402457c21c93b81c98537936d7e54ac6ac46d6a3133519b0101.webm",
        },
        [nt.Ac.PREMIUM_TENURE_72_MONTH]: {
            dark: "https://cdn.discordapp.com/assets/content/2d56eadb5dd14d8bc5d74a55d04cef85bfc2d083b6b0ea53f389c9f34993237a.webm",
            light: "https://cdn.discordapp.com/assets/content/c5e4aed8b111912db02d0aa12a73d162720f27aaf432000378344e94cde1ec65.webm",
        },
    };
var nr = n(570484);
let na = l.lazy(() => Promise.all([n.e(969274), n.e(924832)]).then(n.bind(n, 748579)));
function ns() {
    let e = (0, c.bG)([t5.Ay], () => t5.Ay.useReducedMotion),
        t = (0, t8.A)((e) => e.shouldRenderTenureLevelUp),
        n = (function () {
            let e = nn(),
                t = (0, t6.M)((0, t7.Ay)());
            if (null == e) return null;
            let n = ni[e],
                i = nl[e],
                l = {
                    currentBadge: (0, t4.e0)(e),
                    currentBadgeTextGradient: t ? n?.dark : n?.light,
                    levelUpVideoSrc: t ? i?.dark : i?.light,
                },
                r = nt.sp.indexOf(e);
            if (r > 0) {
                let e = nt.sp[r - 1],
                    n = ni[e];
                ((l.prevBadge = (0, t4.e0)(e)), (l.prevBadgeTextGradient = t ? n?.dark : n?.light));
            }
            return l;
        })(),
        [r, a] = l.useState(null);
    return (null != n && null == r && a(n), e || !t || null == r) ? null : (0, i.jsx)(no, { levelUpData: r });
}
function no(e) {
    let { levelUpData: t } = e,
        n = l.useRef(null),
        r = l.useCallback(() => {
            t8.A.setState({ shouldRenderTenureLevelUp: !1 });
        }, []);
    return (0, i.jsx)(tp.Ok, {
        containerRef: n,
        children: (0, i.jsxs)("div", {
            className: nr.i,
            children: [
                (0, i.jsx)("div", {
                    className: nr.b,
                    children: (0, i.jsx)(tA.m, {
                        text: e$.intl.string(e$.t.cpT0Cq),
                        children: (0, i.jsx)(tC.K, {
                            icon: t3.XSmallIcon,
                            variant: "secondary",
                            size: "sm",
                            onClick: r,
                            "aria-label": e$.intl.string(e$.t.cpT0Cq),
                        }),
                    }),
                }),
                (0, i.jsx)(l.Suspense, { fallback: null, children: (0, i.jsx)(na, { levelUpData: t }) }),
            ],
        }),
    });
}
var nu = n(397562),
    nc = n(206835),
    nd = n(183555),
    nm = n(262),
    nf = n(527212),
    np = n(100663),
    ng = n(718019),
    nh = n(522411),
    nA = n(915614),
    nC = n(24444),
    nv = n(559506),
    nE = n(646986),
    nx = n(494213),
    n_ = n(946356),
    nb = n(465829),
    nT = n(587168),
    ny = n(624479),
    nI = n(206845),
    nS = n(957565),
    nN = n(427262),
    nj = n(62119);
function nR(e) {
    let { user: t, isVisible: n } = e,
        { trackUserProfileAction: l } = (0, nd.NJ)();
    return nS.p5
        ? (0, i.jsx)(nI.A, {
              text: e$.intl.string(e$.t.y5MwJy),
              delay: 0,
              "aria-label": !1,
              copyValue: nN.Ay.getUserTag(t, { decoration: "never", identifiable: "always" }),
              onCopy: () => l({ action: "COPY_USERNAME" }),
              children: (e) =>
                  (0, i.jsx)(h.D, {
                      ...e,
                      className: a()(nj.c, { [nj.R]: n }),
                      "aria-label": e$.intl.string(e$.t.y5MwJy),
                      children: (0, i.jsx)(ny.CopyIcon, { size: "xs", color: "currentColor" }),
                  }),
          })
        : null;
}
var nO = n(706482),
    nM = n(804329),
    nP = n(442228),
    nk = n(253932),
    nL = n(362862),
    nD = n(621466),
    nw = n(318254),
    nU = n(863610),
    nG = n(421773),
    nF = n(318346),
    nB = n(923138),
    nV = n(309954),
    nH = n(673125),
    nW = n(489422),
    nz = n(769001);
function nK(e) {
    let { popoutContainerRef: t, scrollerRef: n, shouldScrollIntoView: r, onCloseAccountPopout: s } = e;
    (0, nB.I)({ enabled: !0 });
    let { balance: o } = (0, nV.W)(),
        u = (0, c.bG)([nH.Ay], () =>
            nH.Ay.userOpenedWalletViaProfileDCF ? nH.Y0.NEW_ACHIEVEMENT : nH.Ay.clientUnreadNotificationType,
        );
    l.useEffect(
        () => () => {
            nH.Ay.setUserOpenedWalletViaProfileDCF(!1);
        },
        [],
    );
    let { isHovered: d, onMouseEnter: m, onMouseLeave: f, setIsHovered: p, cancelTimers: A } = (0, nG.A)(0, 500),
        C = l.useCallback(() => {
            (0, v.ue)() || f();
        }, [f]),
        E = l.useRef(null),
        x = l.useRef(null),
        _ = l.useRef(null),
        b = l.useCallback(
            (e) => {
                (_.current?.disconnect(),
                    (_.current = null),
                    null != e &&
                        ((_.current = new ResizeObserver(() => {
                            A();
                        })),
                        _.current.observe(e)));
            },
            [A],
        );
    (l.useEffect(() => () => _.current?.disconnect(), []),
        l.useEffect(() => {
            if (d)
                return (document.addEventListener("mouseover", e), () => document.removeEventListener("mouseover", e));
            function e(e) {
                if ((0, v.ue)()) return;
                let t = (0, nD.vq)(e.target, Element) ? e.target : null,
                    n = t?.closest(`.${eX.j$}`);
                null != n && n !== E.current && (A(), p(!1));
            }
        }, [d, A, p]));
    let T = l.useRef(!1);
    l.useEffect(() => {
        d || (T.current = !1);
    }, [d]);
    let y = l.useCallback(() => {
            (T.current ||
                ((T.current = !0),
                (0, nF.Y)({
                    pageType: M.A.USER_PROFILE_ACCOUNT_POPOUT,
                    sectionType: M.A.ORB_WALLET,
                    ctaObject: M.A.ORB_WALLET_OPEN_FROM_PROFILE,
                })),
                m());
        }, [m]),
        I = (0, eQ.rE)({ action: "PRESS_ORBS", onClick: y });
    l.useEffect(() => {
        let e = n?.current,
            t = E.current;
        if (!r || null == e || null == t) return;
        function i() {
            if (null == e || null == t) return;
            let n = e.getBoundingClientRect(),
                i = t.getBoundingClientRect(),
                l = i.bottom + 24 - n.bottom,
                r = n.top - (i.top - 24);
            l > 0 ? (e.scrollTop += l) : r > 0 && (e.scrollTop -= r);
        }
        let l = requestAnimationFrame(i),
            a = new ResizeObserver(i);
        for (let t of (a.observe(e), Array.from(e.children))) a.observe(t);
        function s() {
            (a.disconnect(), clearTimeout(o));
        }
        let o = setTimeout(s, 3e3);
        return (
            e.addEventListener("wheel", s, { once: !0 }),
            e.addEventListener("pointerdown", s, { once: !0 }),
            () => {
                (cancelAnimationFrame(l),
                    s(),
                    e.removeEventListener("wheel", s),
                    e.removeEventListener("pointerdown", s));
            }
        );
    }, [r, n]);
    let S = l.useMemo(
            () =>
                null != o
                    ? e$.intl.format(e$.t["8xDISf"], { balance: String(o) })
                    : (0, i.jsx)(nU.n, { dotRadius: 3.5, themed: !0, className: nz.K }),
            [o],
        ),
        N = l.useMemo(
            () =>
                u === nH.Y0.NEW_ACHIEVEMENT
                    ? (0, i.jsx)(ek.E, { type: "new", variant: "primary" })
                    : u === nH.Y0.UNCLAIMED_ACHIEVEMENT
                      ? (0, i.jsx)(ek.E, { type: { text: e$.intl.string(e$.t.O13yhz) }, variant: "primary" })
                      : null,
            [u],
        ),
        j = l.useCallback(() => {
            (A(), p(!1), s());
        }, [A, p, s]),
        R = l.useCallback(
            (e) => {
                let { relatedTarget: t } = e;
                (0, nD.vq)(t, Node) && null != E.current && E.current.contains(t) && A();
            },
            [A],
        );
    return (0, i.jsx)("li", {
        ref: E,
        className: eX.j$,
        onMouseEnter: y,
        onMouseLeave: C,
        children: (0, i.jsx)(g.Y, {
            targetElementRef: t,
            align: "bottom",
            spacing: -16,
            renderPopout: () =>
                (0, i.jsx)("div", {
                    ref: b,
                    onMouseEnter: m,
                    onMouseLeave: R,
                    children: (0, i.jsx)(nW.vG, { onCloseWallet: j, returnRef: x, isProfilePopout: !0 }),
                }),
            shouldShow: d,
            onRequestClose: C,
            children: (e) =>
                (0, i.jsx)("div", {
                    className: eX.jG,
                    children: (0, i.jsxs)(h.D, {
                        innerRef: x,
                        className: eX.ef,
                        ...e,
                        onClick: I,
                        children: [
                            (0, i.jsx)("div", {
                                className: eX.iA,
                                children: (0, i.jsx)(nw.OrbsIcon, { color: "currentColor", size: "xs" }),
                            }),
                            (0, i.jsx)("div", {
                                className: eX.$H,
                                children: (0, i.jsx)("div", {
                                    children: (0, i.jsx)(eq.E, {
                                        color: "currentColor",
                                        variant: "body-sm/medium",
                                        className: eX.W1,
                                        children: S,
                                    }),
                                }),
                            }),
                            (0, i.jsxs)("div", {
                                className: a()(eX.ap, nz._),
                                children: [
                                    N,
                                    (0, i.jsx)(eY.ChevronSmallRightIcon, { size: "xs", color: "currentColor" }),
                                ],
                            }),
                        ],
                    }),
                }),
        }),
    });
}
var nY = n(290863),
    nq = n(351906),
    nQ = n(562153),
    n$ = n(927578);
let nX = (0, ee.mj)({
        name: "2026-12-account-popout-cleanup",
        kind: "user",
        defaultConfig: { enabled: !1, hideActivity: !1 },
        variations: {
            0: { enabled: !1, hideActivity: !1 },
            1: { enabled: !0, hideActivity: !1 },
            2: { enabled: !0, hideActivity: !0 },
        },
    }),
    nZ = (0, ee.mj)({
        name: "2026-12-account-popout-hide-badges-menu-item",
        kind: "user",
        defaultConfig: { enabled: !1 },
        variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
    });
var nJ = n(628284),
    n0 = n(695366),
    n1 = n(413599),
    n2 = n(619019),
    n3 = n(129230),
    n5 = n(429707),
    n8 = n(274303),
    n6 = n(994125),
    n7 = n(347853),
    n4 = n(573879),
    n9 = n(559117),
    ie = n(43105),
    it = n(661439),
    ii = n(385113),
    il = n(352003),
    ir = n(429913),
    ia = n(334074),
    is = n(633075),
    io = n(667049),
    iu = n(90165),
    ic = n(403362),
    id = n(49999),
    im = n(518477);
function ip(e) {
    let { targetElementRef: t, onClose: r } = e,
        [a, s] = l.useState(!1),
        o = (0, c.bG)([em.default], () => em.default.getId()),
        { eligibleApplications: u, markAsDismissed: m } = (function () {
            let e = (0, c.yK)([ii.A], () => ii.A.getFeaturedApplicationIds());
            ((0, il.A)(e),
                l.useEffect(() => {
                    (0, it.X)();
                }, []));
            let t = (0, c.bG)([em.default], () => em.default.getId()),
                n = (0, io.A)(t),
                i = l.useMemo(() => n.filter((e) => e instanceof is.R), [n]),
                r = (0, ir.A)(e),
                a = l.useMemo(() => r.filter(ic.Vq), [r]),
                s = (0, c.cf)([iu.A], () => {
                    let t = {};
                    for (let n of e) {
                        let e = a.find((e) => e.id === n)?.getCanonicalGameId();
                        null != e && (t[n] = iu.A.getLastPlayedDateTime(e));
                    }
                    return t;
                }),
                o = l.useMemo(() => {
                    let e = Date.now();
                    return a.filter((t) => {
                        if (i.some((e) => e.applicationId === t.id)) return !1;
                        let n = s[t.id];
                        return null != n && e - n < 7776e6;
                    });
                }, [a, i, s]),
                { eligibleToShow: u, markAsDismissed: m } = (0, ia.hj)({
                    applications: o,
                    dismissibleContent: d.M.APP_WIDGET_V2_PROFILE_UPSELL_COACHMARK,
                    cooldownConfig: ia.SH,
                });
            return {
                eligibleApplications: l.useMemo(() => o.filter((e) => u.includes(e.id)), [o, u]),
                markAsDismissed: m,
            };
        })();
    return ((0, l.useEffect)(() => {
        0 !== u.length &&
            Promise.all([
                n.e(728431),
                n.e(887141),
                n.e(488602),
                n.e(742931),
                n.e(593932),
                n.e(733814),
                n.e(970129),
                n.e(607468),
                n.e(393514),
                n.e(440636),
                n.e(568960),
                n.e(315289),
                n.e(102717),
                n.e(562772),
                n.e(106980),
                n.e(173642),
                n.e(751775),
                n.e(790484),
                n.e(211004),
                n.e(401177),
                n.e(224529),
                n.e(62849),
                n.e(489020),
                n.e(670058),
                n.e(527798),
                n.e(892877),
                n.e(782963),
                n.e(677624),
                n.e(165291),
                n.e(796668),
                n.e(203816),
                n.e(65206),
                n.e(941160),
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
                n.e(906470),
                n.e(736663),
                n.e(361243),
                n.e(419121),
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
                n.e(923981),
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
                n.e(574858),
                n.e(74886),
                n.e(143882),
                n.e(546547),
                n.e(102075),
                n.e(412408),
                n.e(193457),
                n.e(892937),
                n.e(490449),
                n.e(362420),
                n.e(281652),
                n.e(888499),
                n.e(839182),
                n.e(934487),
                n.e(535918),
                n.e(549553),
                n.e(595990),
                n.e(218781),
                n.e(665509),
                n.e(70379),
                n.e(417333),
                n.e(513677),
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
                n.e(942374),
                n.e(827789),
                n.e(960235),
                n.e(486137),
                n.e(646284),
                n.e(733115),
                n.e(80421),
                n.e(206027),
                n.e(830228),
                n.e(393471),
                n.e(637492),
                n.e(198329),
                n.e(399082),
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
                n.e(713708),
                n.e(776273),
                n.e(913823),
                n.e(282833),
                n.e(572963),
                n.e(838090),
                n.e(554241),
                n.e(780262),
                n.e(521930),
                n.e(203930),
                n.e(599201),
                n.e(655708),
                n.e(600607),
                n.e(870663),
                n.e(88599),
                n.e(437065),
                n.e(636373),
                n.e(570673),
                n.e(89190),
                n.e(952548),
                n.e(893917),
                n.e(229787),
                n.e(889638),
                n.e(943780),
                n.e(782969),
                n.e(490188),
                n.e(508469),
                n.e(493344),
                n.e(938813),
                n.e(252552),
                n.e(608032),
                n.e(77473),
                n.e(823300),
                n.e(547801),
                n.e(194667),
                n.e(538513),
                n.e(677420),
                n.e(186212),
                n.e(325047),
                n.e(919726),
                n.e(152377),
                n.e(415545),
                n.e(440142),
                n.e(144472),
                n.e(356675),
                n.e(90085),
                n.e(387530),
                n.e(984105),
                n.e(229292),
                n.e(536973),
                n.e(144179),
                n.e(414712),
                n.e(141049),
                n.e(83835),
                n.e(568881),
                n.e(867541),
                n.e(908081),
                n.e(671367),
                n.e(914248),
                n.e(170417),
                n.e(350949),
                n.e(829260),
                n.e(922606),
                n.e(965061),
                n.e(469709),
                n.e(555732),
                n.e(321243),
                n.e(800916),
                n.e(228590),
                n.e(401980),
                n.e(134504),
                n.e(280098),
                n.e(946430),
                n.e(582486),
                n.e(906550),
                n.e(859859),
                n.e(248985),
                n.e(704374),
                n.e(553683),
                n.e(779899),
                n.e(181162),
                n.e(186546),
                n.e(915686),
                n.e(737797),
                n.e(571294),
                n.e(825650),
                n.e(966048),
                n.e(443256),
                n.e(247339),
                n.e(114633),
                n.e(373566),
                n.e(909063),
                n.e(720161),
                n.e(444856),
                n.e(621351),
                n.e(781324),
                n.e(485256),
                n.e(318035),
                n.e(659624),
                n.e(963172),
                n.e(634786),
                n.e(373267),
                n.e(272887),
                n.e(101014),
                n.e(803410),
                n.e(702385),
                n.e(237946),
                n.e(550260),
                n.e(819445),
                n.e(69658),
                n.e(656962),
            ]).then(n.bind(n, 276224));
    }, [u.length]),
    0 === u.length)
        ? null
        : (0, i.jsx)(ie.A, {
              targetElementRef: t,
              position: "right",
              gradientColor: "blue",
              graphic: {
                  type: "image",
                  src: "https://cdn.discordapp.com/assets/content/c7446f4156b0cb7fde3b34dd50bb48a7f4699c72a5b2e42ba16091f8c8a93a13.svg",
              },
              title: e$.intl.string(e$.t.HMWL9c),
              body: e$.intl.string(e$.t["9hfy3A"]),
              onRequestClose: () =>
                  m(
                      u.map((e) => e.id),
                      id.i.USER_DISMISS,
                  ),
              actions: [
                  {
                      text: e$.intl.string(e$.t.VSLDly),
                      loading: a,
                      onClick: function () {
                          (s(!0),
                              (0, np.openUserProfileModal)({ userId: o, tabSection: im.RP.WIDGETS })
                                  .then(() => {
                                      let e = u.map((e) => e.id);
                                      ((0, v.mM)(
                                          async () => {
                                              let { default: t } = await Promise.all([
                                                  n.e(546547),
                                                  n.e(102075),
                                                  n.e(412408),
                                                  n.e(193457),
                                                  n.e(892937),
                                                  n.e(549553),
                                                  n.e(487697),
                                                  n.e(913823),
                                                  n.e(763096),
                                                  n.e(90085),
                                                  n.e(984105),
                                                  n.e(127671),
                                                  n.e(555732),
                                                  n.e(906550),
                                                  n.e(181162),
                                                  n.e(915686),
                                                  n.e(737797),
                                                  n.e(720161),
                                                  n.e(101014),
                                                  n.e(336324),
                                                  n.e(714334),
                                              ]).then(n.bind(n, 715693));
                                              return (n) =>
                                                  (0, i.jsx)(t, {
                                                      ...n,
                                                      trackUserProfileEditAction: () => {},
                                                      highlightedApplicationIds: e,
                                                  });
                                          },
                                          { stackingBehavior: "stack" },
                                      ),
                                          m(
                                              u.map((e) => e.id),
                                              id.i.TAKE_ACTION,
                                          ),
                                          r());
                                  })
                                  .finally(() => s(!1)));
                      },
                  },
              ],
          });
}
var ig = n(894768),
    ih = n(818348),
    iA = n(709516);
function iC() {
    let e = (0, c.bG)([ig.A], () => ig.A.getStatus()),
        t = (0, nN.MU)(e) ?? "",
        n = e === ih.cl.INVISIBLE || e === ih.cl.OFFLINE;
    return (0, i.jsxs)("div", {
        className: iA.k,
        children: [
            (0, i.jsxs)(A.A, { tag: "div", children: [e$.intl.string(e$.t.AHoLf4), ":"] }),
            t,
            t.length > 0 &&
                n &&
                (0, i.jsx)(tA.m, {
                    text: e$.intl.string(e$.t.L99HQm),
                    children: (0, i.jsx)(n0.CircleErrorIcon, {
                        size: "xs",
                        color: eE.A.colors.STATUS_WARNING,
                        "aria-label": e$.intl.string(e$.t.L99HQm),
                    }),
                }),
        ],
    });
}
var iv = n(146901),
    iE = n(827827);
let ix = [
        { duration: 15 * tT.A.Millis.MINUTE, label: () => e$.intl.string(e$.t["8ot6gv"]) },
        { duration: tT.A.Millis.HOUR, label: () => e$.intl.string(e$.t.UMWBZr) },
        { duration: 8 * tT.A.Millis.HOUR, label: () => e$.intl.string(e$.t.EpAXPC) },
        { duration: tT.A.Millis.DAY, label: () => e$.intl.string(e$.t["755t4q"]) },
        { duration: 3 * tT.A.Millis.DAY, label: () => e$.intl.string(e$.t["f3/1ch"]) },
        { duration: void 0, label: () => e$.intl.string(e$.t["46dqJY"]) },
    ],
    i_ = "forever";
function ib(e) {
    let { status: t, currentStatus: n, description: l } = e,
        r = t !== ei.clD.ONLINE,
        a = (0, i.jsx)(i.Fragment, {
            children: ix.map((e) => {
                let { duration: l, label: r } = e;
                return (0, i.jsx)(
                    eK.Dr,
                    {
                        id: `${t}-${l}`,
                        label: r(),
                        action: () => (0, iE.A)({ nextStatus: t, prevStatus: n, durationMillis: l }),
                        dontCloseOnAction: !0,
                    },
                    l ?? i_,
                );
            }),
        });
    return (0, i.jsx)(eK.Dr, {
        id: t,
        keepItemStyles: !0,
        hasSubmenu: r,
        label: (0, nN.MU)(t),
        subtext: l,
        iconLeft: () => (0, i.jsx)(ex.nW, { status: t, size: 10 }),
        leadingAccessory: { type: "status", status: t },
        action: () => {
            (0, iE.A)({ nextStatus: t, prevStatus: n });
        },
        dontCloseOnAction: !0,
        children: r ? a : void 0,
    });
}
function iT(e) {
    if (null == e || "0" === e) return;
    let { kind: t, dateString: n, timeString: i } = (0, iv._)(e);
    return "today" === t
        ? e$.intl.formatToPlainString(e$.t.ZxxHIO, { timeString: i })
        : e$.intl.formatToPlainString(e$.t["9OFjSe"], { dateString: n, timeString: i });
}
var iy = n(996988),
    iI = n(207634),
    iS = n(47453);
function iN(e) {
    let { currentUser: t, onClose: n, setPopoutRef: r, openedAt: s, className: o } = e,
        u = __OVERLAY__,
        m = (0, nf.Ay)(t.id, void 0),
        { analyticsLocations: g } = (0, P.Ay)(M.A.USER_PROFILE_ACCOUNT_POPOUT),
        h = (0, nd.pb)({ layout: "ACCOUNT_POPOUT", userId: t.id, guildId: void 0 });
    (0, nu.A)(g, m, im.R7.ACCOUNT_POPOUT);
    let { ref: C } = (0, eL.Ay)(),
        { isHoveringOrFocusing: E, isHovering: x } = (0, tM.A)(C);
    (l.useEffect(() => {
        r?.(C.current);
    }, [C, r]),
        l.useEffect(
            () => (
                t8.A.setState({ isOpen: !0 }),
                () => t8.A.setState({ isOpen: !1, shouldRenderTenureLevelUp: !1, shouldScrollToOrbsMenuItem: !1 })
            ),
            [],
        ));
    let _ = (0, c.bG)([nY.A], () => nY.A.getStatus(t.id)),
        b = iT(nk.CY.useSetting()),
        T = (0, c.bG)([nq.A], () => nq.A.hidePersonalInformation),
        y = (0, t2.kB)(),
        I = nk.Q_.useSetting(),
        S = (function (e) {
            let t = nk.CY.useSetting(),
                n = (0, t2.kB)(),
                l = nk.Jr.useSetting();
            function r(i) {
                let l = iT(t);
                if (e === i && null != l) return l;
                switch (i) {
                    case ei.clD.DND:
                        return n ? e$.intl.string(e$.t.day5A6) : e$.intl.string(e$.t["tq/fMK"]);
                    case ei.clD.INVISIBLE:
                        return e$.intl.string(e$.t.zPc6Mc);
                    default:
                        return;
                }
            }
            let a = (0, i.jsx)(i.Fragment, {
                    children: ix.map((t) => {
                        let { duration: n, label: l } = t;
                        return (0, i.jsx)(
                            eK.Dr,
                            {
                                id: `${e}-${n}`,
                                label: l(),
                                action: () => {
                                    (0, t2.ES)(!0, n);
                                },
                                dontCloseOnAction: !0,
                            },
                            n ?? i_,
                        );
                    }),
                }),
                s = ib({ status: ei.clD.ONLINE, currentStatus: e }),
                o = ib({ status: ei.clD.IDLE, currentStatus: e, description: r(ei.clD.IDLE) }),
                u = ib({ status: ei.clD.DND, currentStatus: e, description: r(ei.clD.DND) }),
                c = ib({ status: ei.clD.INVISIBLE, currentStatus: e, description: r(ei.clD.INVISIBLE) });
            return (0, i.jsxs)(i.Fragment, {
                children: [
                    s,
                    (0, i.jsx)(eK.bX, {}, "menu-separator-statuses"),
                    o,
                    u,
                    c,
                    n
                        ? (0, i.jsxs)(i.Fragment, {
                              children: [
                                  (0, i.jsx)(eK.bX, {}, "menu-separator-statuses"),
                                  (0, i.jsx)(
                                      eK.Dr,
                                      {
                                          id: "quiet-mode",
                                          "aria-label": "focus mode",
                                          keepItemStyles: !0,
                                          hasSubmenu: !0,
                                          label: e$.intl.string(e$.t.gJRnwK),
                                          iconLeft: e_.BellSlashIcon,
                                          leadingAccessory: { type: "icon", icon: e_.BellSlashIcon },
                                          badge: { text: e$.intl.string(e$.t.ApAu9f) },
                                          subtext:
                                              null != l && "0" !== l
                                                  ? e$.intl.format(e$.t.BWD8fs, {
                                                        endTime: new Date(Number(l)).toLocaleString(
                                                            e$.intl.currentLocale,
                                                            {
                                                                month: "numeric",
                                                                day: "numeric",
                                                                hour: "numeric",
                                                                minute: "2-digit",
                                                            },
                                                        ),
                                                    })
                                                  : e$.intl.string(e$.t["Br1q+x"]),
                                          action: () => {
                                              (0, t2.ES)(!n);
                                          },
                                          dontCloseOnAction: !0,
                                          children: a,
                                      },
                                      "quiet-mode",
                                  ),
                              ],
                          })
                        : null,
                ],
            });
        })(_),
        N = (function (e) {
            let t = (0, c.bG)([ew.default], () => ew.default.getCurrentUser()),
                n = (0, c.bG)([nq.A], () => nq.A.hidePersonalInformation),
                l = (0, c.bG)([n1.A], () => (0, t6.M)(n1.A.theme)),
                { multiAccountUsers: r } = (0, n6.K)(),
                a = r.map((r) => {
                    let a = new n2.A(r),
                        s = a.id === t?.id,
                        o = r.tokenStatus === n8.U.INVALID,
                        u = n ? null : `#${a.discriminator}`;
                    return (0, i.jsx)(
                        eK.Dr,
                        {
                            id: a.id,
                            focusedClassName: n9.in,
                            void_label: (e) => {
                                let { isFocused: t } = e;
                                return (0, i.jsxs)("div", {
                                    className: n9.ci,
                                    children: [
                                        (0, i.jsx)(f.eu, {
                                            src: a.getAvatarURL(void 0, 40),
                                            size: p._3.SIZE_24,
                                            "aria-label": r.username,
                                        }),
                                        (0, i.jsxs)("div", {
                                            className: n9.DD,
                                            children: [
                                                (0, i.jsx)(eq.E, {
                                                    className: n9.gE,
                                                    variant: "body-sm/normal",
                                                    children: nN.Ay.getUserTag(a, {
                                                        mode: "username",
                                                        identifiable: n ? "never" : "always",
                                                    }),
                                                }),
                                                !a.hasUniqueUsername() &&
                                                    (0, i.jsx)(eq.E, {
                                                        className: n9.df,
                                                        variant: "body-sm/normal",
                                                        children: u,
                                                    }),
                                            ],
                                        }),
                                        s &&
                                            (0, i.jsx)(nJ.CircleCheckIcon, {
                                                size: "sm",
                                                color: t
                                                    ? eE.A.unsafe_rawColors.WHITE.css
                                                    : eE.A.unsafe_rawColors.BRAND_500.css,
                                                secondaryColor:
                                                    (t && l) || (t && !l)
                                                        ? eE.A.unsafe_rawColors.BRAND_500.css
                                                        : eE.A.unsafe_rawColors.WHITE.css,
                                                className: n9.s0,
                                            }),
                                        o &&
                                            (0, i.jsx)(n0.CircleErrorIcon, {
                                                color: eE.A.unsafe_rawColors.RED_400.css,
                                                secondaryColor:
                                                    (t && l) || (t && !l)
                                                        ? eE.A.unsafe_rawColors.BRAND_500.css
                                                        : eE.A.unsafe_rawColors.WHITE.css,
                                                size: "xs",
                                                className: n9.s0,
                                            }),
                                    ],
                                });
                            },
                            action: () => {
                                if ((e?.(), o)) (0, n7.A)();
                                else {
                                    var n;
                                    (n = a.id) !== t?.id &&
                                        (n3.default.track(ei.HAw.MULTI_ACCOUNT_SWITCH_ATTEMPT, {
                                            location: { section: ei.JJy.USER_PROFILE },
                                        }),
                                        n5.Mx(n, void 0, n4.WX.MULTI_ACCOUNT_MENU));
                                }
                            },
                        },
                        a.id,
                    );
                });
            return (
                a.push(
                    (0, i.jsxs)(i.Fragment, {
                        children: [
                            (0, i.jsx)(eK.bX, {}),
                            (0, i.jsx)(eK.Dr, {
                                id: "manage-accounts",
                                label: e$.intl.string(e$.t.WbFpq4),
                                action: () => {
                                    (e?.(), (0, n7.A)());
                                },
                            }),
                        ],
                    }),
                ),
                a
            );
        })(n),
        j = (0, nc.A)({ analyticsLocations: g }),
        R = (0, n$.TW)(t),
        O = (function (e) {
            let { location: t } = e,
                n = (0, c.bG)([ew.default], () => ew.default.getCurrentUser()?.id);
            l.useEffect(() => {
                null == n || eF.Ay.hasCatalogFor(n) || (0, eU.RS)(n);
            }, [n]);
            let i = (0, c.bG)(
                    [eF.Ay],
                    () => (null != n && eF.Ay.hasCatalogFor(n) ? eF.Ay.getUnreadBadges(n).length : 0),
                    [n],
                ),
                r = (0, c.bG)(
                    [eF.Ay, eG.A],
                    () => {
                        if (0 === i) return 0;
                        let e = eG.A.getSeenBadgeIndicators();
                        return eF.Ay.getBadges(n).filter(
                            (t) =>
                                !0 !== t.has_updates &&
                                (t.owned || t.is_earnable) &&
                                (0, eV.Ce)(t.badge_id) &&
                                !e.has(t.badge_id),
                        ).length;
                    },
                    [n, i],
                );
            return (0, eB.e)({ location: t, hasUnread: i > 0 }) ? i + r : 0;
        })({ location: "UserProfileAccountPopout" }),
        k = l.useRef(null),
        L = l.useRef(null),
        D = l.useRef(null),
        w = (0, tX.A)(m?.profileFrame?.skuId),
        U = (0, t$.A)(m?.profileFrame?.skuId);
    (0, tZ.A)({ skuId: m?.profileFrame?.skuId, openedAt: s, context: h, analyticsLocations: g });
    let G = l.useRef((0, t8.A)((e) => e.shouldRenderTenureLevelUp)),
        F = l.useMemo(() => (0, t0.A)(), []),
        [B, V] = l.useState(() => t8.A.getState().shouldRenderTenureLevelUp);
    function H(e) {
        (n?.(), (0, np.openUserProfileModal)({ customStatusPrompt: F, sourceAnalyticsLocations: g, ...h, ...e }));
    }
    l.useEffect(() => {
        let e = setTimeout(() => {
            V(!1);
        }, 500);
        return () => clearTimeout(e);
    }, []);
    let z = m?.widgets != null && m.widgets.length > 0,
        K = l.useCallback(() => {
            n();
        }, [n]),
        Y = l.useCallback(() => {
            (j(), K());
        }, [j, K]),
        q = (0, nL.Hy)({ location: "UserProfileAccountPopout" }),
        Q = (0, W.FX)("UserProfileAccountPopout"),
        $ = (0, t8.A)((e) => e.shouldScrollToOrbsMenuItem),
        { enabled: X, hideActivity: Z } = nX.useConfig({ location: "UserProfileAccountPopout" }),
        J = (function (e) {
            let { location: t, hasVisibleBadges: n } = e;
            return (0, c.bG)([ee.Bt], () => n && nZ.getConfig({ location: t }).enabled, [n, t]);
        })({ location: "UserProfileAccountPopout", hasVisibleBadges: (0, nm.A)(m).length > 0 }),
        [et, en] = (0, t1.kn)([d.M.DISPLAY_NAME_STYLES_FLYWHEEL_EDIT_PROFILE_NEW_BADGE], {
            groupName: void 0,
            bypassAutoDismiss: !0,
        }),
        el = l.useId(),
        er =
            Q &&
            (0, i.jsx)(n_.A.Overlay, {
                className: eX.g0,
                children: (0, i.jsx)(e0, { children: (0, i.jsx)(ta, { onClose: n }) }),
            }),
        ea = (0, i.jsx)(eJ, {
            action: "PRESS_SET_STATUS",
            label: (0, i.jsx)(iC, {}),
            sublabel: null != b && b,
            icon: () => (0, i.jsx)(ex.nW, { status: _, size: 12 }),
            trailing: (y || _ === ei.clD.DND) && (0, i.jsx)(e_.BellSlashIcon, { size: "xxs" }),
            renderSubmenu: ev.Fr
                ? void 0
                : (e) => {
                      let { closePopout: t } = e;
                      return (0, i.jsx)(eZ, {
                          navId: "set-status-submenu",
                          className: eX.hQ,
                          "aria-label": e$.intl.string(e$.t.E13trI),
                          onClose: t,
                          children: S,
                      });
                  },
            onClick: ev.Fr
                ? () => {
                      (n(),
                          (0, v.mM)(
                              () =>
                                  new Promise((e) =>
                                      e((e) => {
                                          let { onClose: t, ...n } = e;
                                          return (0, i.jsx)(eb.d, {
                                              onClose: t,
                                              ...n,
                                              size: "sm",
                                              "aria-label": e$.intl.string(e$.t["3Uj+2p"]),
                                              children: (0, i.jsx)(eT.W, {
                                                  "data-menu-migrated": !0,
                                                  navId: "set-status-submenu-mobile-web",
                                                  variant: "fixed",
                                                  "aria-label": e$.intl.string(e$.t.E13trI),
                                                  hideScroller: !0,
                                                  onClose: t,
                                                  onSelect: void 0,
                                                  children: S,
                                              }),
                                          });
                                      }),
                                  ),
                          ));
                  }
                : void 0,
        }),
        es =
            !J &&
            (0, i.jsx)(eJ, {
                action: "PRESS_VIEW_BADGES",
                icon: ey.RibbonIcon,
                label: e$.intl.string(e$.t.l6w3Vj),
                trailing:
                    O > 0
                        ? (0, i.jsxs)(i.Fragment, {
                              children: [
                                  (0, i.jsx)(eI.hV, {
                                      count: O,
                                      color: eE.A.colors.BADGE_PRIMARY_BACKGROUND.css,
                                      "aria-hidden": !0,
                                  }),
                                  (0, i.jsx)(A.A, { children: e$.intl.formatToPlainString(e$.t.v9Dvub, { count: O }) }),
                              ],
                          })
                        : null,
                onClick: () => {
                    ((0, eD.default)({
                        actionName: "badge_directory_opened",
                        displayedUserId: t.id,
                        isSociallyNavigated: !1,
                        hasUnreadIndicator: O > 0,
                        source: "account_popout",
                    }),
                        n(),
                        (0, eH.openBadgeDirectoryModal)({ viewingCurrentUserBadges: !0 }));
                },
            }),
        eo = (0, i.jsx)(tq, { onClose: n, popoutContainerRef: C }),
        eu =
            q &&
            (0, i.jsx)(nK, { popoutContainerRef: C, scrollerRef: D, shouldScrollIntoView: $, onCloseAccountPopout: n }),
        ec = (0, i.jsx)(eJ, {
            action: "PRESS_SWITCH_ACCOUNTS",
            icon: eS.UserCircleIcon,
            label: e$.intl.string(e$.t.oMNyYN),
            onClick: () => {
                (n(), (0, n7.A)());
            },
            renderSubmenu: (e) => {
                let { closePopout: t } = e;
                return (0, i.jsx)(eZ, {
                    navId: "switch-accounts-submenu",
                    "aria-label": e$.intl.string(e$.t.wFhVqL),
                    onClose: t,
                    children: N,
                });
            },
        }),
        ed =
            !__OVERLAY__ &&
            nS.p5 &&
            I &&
            (0, i.jsx)(eJ, {
                action: "COPY_USER_ID",
                icon: eN.IdIcon,
                label: e$.intl.string(e$.t["/AXYnE"]),
                onClick: () => {
                    ((0, nS.C)(t.id), n());
                },
            });
    return (0, i.jsx)(P.f5, {
        value: g,
        children: (0, i.jsx)(nd.of, {
            value: h,
            openedAt: s,
            fetchStartedAt: m?.fetchStartedAt,
            fetchEndedAt: m?.fetchEndedAt,
            isLoaded: m?.isLoaded,
            children: (0, i.jsxs)(ej.l, {
                ref: C,
                "aria-labelledby": el,
                className: a()(eX.jC, o),
                "data-layer": "base",
                children: [
                    (0, i.jsx)(A.A, {
                        children: (0, i.jsx)(eR.H, { id: el, children: e$.intl.string(e$.t["5fWB8U"]) }),
                    }),
                    (0, i.jsxs)(eR.F, {
                        children: [
                            (0, i.jsxs)(n_.A, {
                                className: eX.BK,
                                user: t,
                                displayProfile: m,
                                themeType: iy.d.POPOUT,
                                children: [
                                    X && (0, i.jsx)(nT.A, { children: (0, i.jsx)(nO.yo, { user: t }) }),
                                    (0, i.jsxs)("div", {
                                        className: iS.wx,
                                        children: [
                                            (0, i.jsx)(nA.A, { user: t, displayProfile: m, themeType: iy.d.POPOUT }),
                                            (0, i.jsx)(ng.A, {
                                                user: t,
                                                displayProfile: m,
                                                avatarSize: iI.T[iy.d.POPOUT].avatarSize,
                                                onOpenProfile: u ? void 0 : H,
                                            }),
                                            (0, i.jsx)(nM.A, {
                                                ref: k,
                                                user: t,
                                                themeType: iy.d.POPOUT,
                                                onCloseProfile: n,
                                                prompt: F,
                                            }),
                                        ],
                                    }),
                                    (0, i.jsxs)(eO.Ip, {
                                        ref: D,
                                        className: eX.rf,
                                        style: { pointerEvents: B ? "none" : void 0 },
                                        children: [
                                            (0, i.jsx)(nv.A, { userId: t.id }),
                                            (0, i.jsx)(nb.Ay, {
                                                className: X ? void 0 : eX.eF,
                                                user: t,
                                                displayName: nQ.Ay.getName(void 0, null, t),
                                                onClickName: u ? void 0 : H,
                                                displayNameTrailing: (0, i.jsx)(nR, { user: t, isVisible: E }),
                                                pronouns: m?.pronouns,
                                                trailing: (0, i.jsx)(nh.A, {
                                                    displayProfile: m,
                                                    themeType: iy.d.POPOUT,
                                                    onClose: n,
                                                    shouldGlowTenureBadge: G.current,
                                                    shouldHideUnreadDot: !J,
                                                }),
                                            }),
                                            (0, i.jsx)(nC.A, { isPremiumUser: R, onInteraction: n }),
                                            !X &&
                                                (0, i.jsx)(nP.A, {
                                                    userId: t.id,
                                                    userBio: m?.bio,
                                                    hidePersonalInformation: T,
                                                    onClose: n,
                                                }),
                                            !X &&
                                                z &&
                                                (0, i.jsx)(nx.A, {
                                                    user: t,
                                                    widgets: m?.widgets,
                                                    onOpenUserProfileModal: H,
                                                }),
                                            !Z &&
                                                (0, i.jsx)(nE.A, {
                                                    user: t,
                                                    currentUser: t,
                                                    onOpenUserProfileModal: H,
                                                    onClose: n,
                                                }),
                                            X
                                                ? (0, i.jsxs)(i.Fragment, {
                                                      children: [
                                                          (0, i.jsxs)("div", {
                                                              ref: L,
                                                              className: eX.Gv,
                                                              children: [
                                                                  (0, i.jsx)(eQ.FD, {
                                                                      action: "EDIT_PROFILE",
                                                                      variant: "primary",
                                                                      size: "sm",
                                                                      fullWidth: !0,
                                                                      icon: eM.PencilIcon,
                                                                      text: e$.intl.string(e$.t.s5vZlQ),
                                                                      "aria-label":
                                                                          null != et
                                                                              ? `${e$.intl.string(e$.t.s5vZlQ)}, ${e$.intl.string(e$.t.y2b7CA)}`
                                                                              : void 0,
                                                                      onClick: function () {
                                                                          (null != et && en(id.i.TAKE_ACTION), Y());
                                                                      },
                                                                  }),
                                                                  null != et && (0, i.jsx)(eP.N, { className: eX.zW }),
                                                              ],
                                                          }),
                                                          (0, i.jsxs)("div", {
                                                              className: eX.T_,
                                                              children: [
                                                                  er,
                                                                  (0, i.jsx)(n_.A.Overlay, {
                                                                      className: eX.g0,
                                                                      children: (0, i.jsxs)(e0, {
                                                                          children: [es, eu, eo],
                                                                      }),
                                                                  }),
                                                                  (0, i.jsx)(n_.A.Overlay, {
                                                                      className: eX.g0,
                                                                      children: (0, i.jsxs)(e0, {
                                                                          children: [ea, ec, ed],
                                                                      }),
                                                                  }),
                                                              ],
                                                          }),
                                                      ],
                                                  })
                                                : (0, i.jsxs)("div", {
                                                      className: eX.T_,
                                                      children: [
                                                          er,
                                                          (0, i.jsx)(n_.A.Overlay, {
                                                              className: eX.g0,
                                                              children: (0, i.jsxs)(e0, {
                                                                  children: [
                                                                      (0, i.jsx)(eJ, {
                                                                          action: "EDIT_PROFILE",
                                                                          label: e$.intl.string(e$.t.s5vZlQ),
                                                                          icon: eM.PencilIcon,
                                                                          trailing:
                                                                              null != et
                                                                                  ? (0, i.jsx)("div", {
                                                                                        className: eX.IO,
                                                                                        "aria-hidden": !0,
                                                                                        children: (0, i.jsx)(ek.E, {
                                                                                            type: "new",
                                                                                            variant: "primary",
                                                                                        }),
                                                                                    })
                                                                                  : null,
                                                                          onClick: () => {
                                                                              (null != et && en(id.i.TAKE_ACTION), Y());
                                                                          },
                                                                          ref: L,
                                                                      }),
                                                                      ea,
                                                                      es,
                                                                      eo,
                                                                      eu,
                                                                  ],
                                                              }),
                                                          }),
                                                          (0, i.jsx)(n_.A.Overlay, {
                                                              className: eX.g0,
                                                              children: (0, i.jsxs)(e0, { children: [ec, ed] }),
                                                          }),
                                                      ],
                                                  }),
                                        ],
                                    }),
                                    m?.profileEffect != null &&
                                        !G.current &&
                                        (0, i.jsx)(tQ.A, { skuId: m.profileEffect.skuId, isHovering: x }),
                                    null != w && (0, i.jsx)(tJ.A, { frame: w, fadeIn: U }),
                                ],
                            }),
                            (0, i.jsx)(ip, { targetElementRef: L, onClose: n }),
                            (0, i.jsx)(ns, {}),
                        ],
                    }),
                ],
            }),
        }),
    });
}
var ij = n(201805),
    iR = n(209932),
    iO = n(655116),
    iM = n(365958),
    iP = n(342296),
    ik = n(540185),
    iL = n(51906),
    iD = n(311043),
    iw = n(851767),
    iU = n(735321),
    iG = n(264382),
    iF = n(917445),
    iB = n(288366),
    iV = n(852712),
    iH = n(389960),
    iW = n(173660),
    iz = n(616356),
    iK = n(734057),
    iY = n(629016),
    iq = n(186111),
    iQ = n(24898),
    i$ = n(495867),
    iX = n(967198),
    iZ = n(485296),
    iJ = n(977997),
    i0 = n(486020),
    i1 = n(203982),
    i2 = n(536194),
    i3 = n(253400),
    i5 = n(994314),
    i8 = n(485599),
    i6 = n(116833);
function i7(e) {
    let t = "progress" === e.variant,
        n = t
            ? {
                  title: e$.intl.string(e$.t.uwDBSq),
                  body: e$.intl.formatToPlainString(e$.t.Mk5nzZ, { count: e.newBadgeCount }),
              }
            : { title: e$.intl.string(e$.t["5GD53o"]), body: e$.intl.string(e$.t["2Rb7tE"]) };
    return (0, i.jsx)(ie.A, {
        targetElementRef: e.targetElementRef,
        shouldShow: !0,
        position: "top",
        alignmentStrategy: "edge",
        align: "left",
        caretConfig: { align: "start" },
        size: "lg",
        graphic: {
            type: "dynamic",
            component: i6.DynamicGraphicComponent.BADGE_DIRECTORY_NUX,
            props: { hasProgress: t, badgeIconUrls: t ? e.badgeIconUrls : void 0 },
        },
        title: n.title,
        body: n.body,
        actions: [{ variant: "primary", text: e$.intl.string(e$.t.pHo9tZ), onClick: e.onPrimaryAction }],
        onRequestClose: e.onRequestClose,
    });
}
function i4(e) {
    let { variantProps: t, targetElementRef: n, markAsDismissed: l } = e;
    return (0, i.jsx)(i7, {
        ...t,
        onPrimaryAction: () => {
            (l(id.i.TAKE_ACTION), (0, eD.trackOwnBadgeDirectoryOpened)("nux"), (0, eH.openBadgeDirectoryModal)());
        },
        onRequestClose: () => l(id.i.USER_DISMISS),
        targetElementRef: n,
    });
}
function i9(e) {
    let { targetElementRef: t, markAsDismissed: n } = e;
    return (0, i.jsx)(ie.A, {
        targetElementRef: t,
        position: "top",
        alignmentStrategy: "edge",
        align: "left",
        caretConfig: { align: "start" },
        title: e$.intl.string(ti.default.gY1STb),
        body: e$.intl.string(ti.default["Vlu+rH"]),
        onRequestClose: () => n(id.i.USER_DISMISS),
        actions: [
            {
                text: e$.intl.string(ti.default.e3fPDg),
                onClick: async () => {
                    (await (0, e2.D)("relaunch_coachmark")) && n(id.i.TAKE_ACTION);
                },
            },
        ],
    });
}
var le = n(206248);
function lt(e) {
    let { targetElementRef: t, markAsDismissed: n, onCheckItOut: l, position: r, shouldShow: a = !0, children: s } = e,
        o = (0, tc.sw)();
    return (0, i.jsxs)(i.Fragment, {
        children: [
            s,
            a && o
                ? (0, i.jsx)(le.H, {
                      targetElementRef: t,
                      title: e$.intl.string(tW.default.Qn21R6),
                      body: e$.intl.string(tW.default.eFDg0b),
                      badge: "beta",
                      assetUrl:
                          "https://cdn.discordapp.com/assets/content/4c8a4a5e95e1fc7ef746d21f8fb3153da946324813f8551c86a19266ed8e9ab0.png",
                      disableMediaViewer: !0,
                      position: r,
                      caretConfig: { align: "center" },
                      action: {
                          text: e$.intl.string(e$.t.RzWDqY),
                          onClick: function () {
                              (n(id.i.TAKE_ACTION), l());
                          },
                      },
                      onRequestClose: function () {
                          n(id.i.USER_DISMISS);
                      },
                  })
                : null,
        ],
    });
}
var ln = n(379848),
    li = n(626584),
    ll = n(757036),
    lr = n(531685),
    la = n(259065),
    ls = n(963545),
    lo = n(78294);
let lu = new li.A("DisplayNameStylesFlywheelCoachmark");
function lc(e) {
    let { markAsDismissed: t, targetElementRef: n, children: r } = e,
        { analyticsLocations: a } = (0, P.Ay)(),
        s = (0, l.useRef)(null),
        o = (0, c.bG)([lr.A], () => lr.A.isFocused()),
        u = (0, ll.L)(nt.PremiumTypes.TIER_2),
        d = (0, l.useCallback)(() => {
            t(id.i.TAKE_ACTION);
            let e = ew.default.getCurrentUser();
            null != e &&
                (0, np.openUserProfileModal)({
                    userId: e.id,
                    sourceAnalyticsLocations: a,
                    onModalOpen: () => {
                        (0, la.L)({ analyticsLocations: a, stackingBehavior: "stack" });
                    },
                });
        }, [t, a]),
        m = (0, l.useCallback)(() => {
            t(id.i.USER_DISMISS);
        }, [t]);
    (0, l.useEffect)(() => {
        o && s.current?.paused ? s.current?.play().catch(lu.error) : o || s.current?.pause();
    }, [o]);
    let f = u ? [e$.intl.string(ls.default.TyUdka)] : [e$.intl.string(ls.default.dluV0R)];
    return (0, i.jsxs)(i.Fragment, {
        children: [
            r,
            (0, i.jsx)(ie.A, {
                targetElementRef: n,
                shouldShow: !0,
                onRequestClose: m,
                align: "right",
                position: "top",
                caretConfig: { align: "center" },
                gradientColor: "nitro-pink",
                graphic: { type: "video", ref: s, src: lo.A, aspectRatio: "21/9", loop: !0 },
                size: "lg",
                title: e$.intl.string(ls.default.cYwrp8),
                body: f,
                actions: [{ text: e$.intl.string(e$.t["4P5I8V"]), variant: "primary", onClick: d }],
            }),
        ],
    });
}
var ld = n(45780),
    lm = n(696451),
    lf = n(71393),
    lp = n(685073),
    lg = n(73153);
let lh = { lastSeenInfos: {} },
    lA = lh;
class lC extends c.Ay.PersistedStore {
    static displayName = "GuildTagChangedCoachmarkStore";
    static persistKey = "GuildTagChangedCoachmarkStore";
    initialize(e) {
        lA = e ?? lh;
    }
    getState() {
        return lA;
    }
    getGuildLastSeenInfo(e) {
        return lA.lastSeenInfos[e] ?? null;
    }
}
let lv = new lC(lg.h, {
    GUILD_TAG_CHANGED_COACHMARK_SEEN: function (e) {
        let { guildId: t, lastSeenInfo: n } = e;
        lA.lastSeenInfos[t] = n;
    },
    LOGOUT: function () {
        lA = lh;
    },
});
var lE = n(514661);
let lx = new li.A("GuildTagAvailableCoachmark");
function l_(e) {
    let t = (0, c.bG)([lf.A], () => lf.A.getGuild(e.guildId));
    function n(n) {
        (t?.profile?.tag != null &&
            lg.h.dispatch({
                type: "GUILD_TAG_CHANGED_COACHMARK_SEEN",
                guildId: t.id,
                lastSeenInfo: { tag: t.profile.tag },
            }),
            e.onDismiss?.(n));
    }
    let { isAdopting: l, onAdoptTag: r, onEditProfile: a } = (0, lE.A)(t?.id ?? null, () => n(id.i.TAKE_ACTION));
    if (null == t || !(0, lp.q0)(t))
        return (lx.error("GuildTagChangedCoachmark rendered without guildId for a guild with tags."), e.children);
    let s = [
        { text: e$.intl.string(e$.t.jwEaiX), loading: l, onClick: r, variant: "primary" },
        { text: e$.intl.string(e$.t.s5vZlQ), onClick: a, variant: "secondary" },
    ];
    return (0, i.jsxs)(i.Fragment, {
        children: [
            e.children,
            (0, i.jsx)(ie.A, {
                targetElementRef: e.targetElementRef,
                shouldShow: !0,
                position: "top",
                graphic: {
                    type: "dynamic",
                    component: i6.DynamicGraphicComponent.GUILD_TAG_COACHMARK_ASSET,
                    props: { guildId: t.id, guildProfile: t.profile },
                },
                title: e$.intl.formatToPlainString(e$.t["m/Tc3n"], { guildName: t.name }),
                body: e$.intl.string(e$.t.DrAXIr),
                actions: s,
                size: "md",
                onRequestClose: () => n(id.i.USER_DISMISS),
            }),
        ],
    });
}
function lb(e) {
    let t = (0, c.bG)([lf.A], () => lf.A.getGuild(e.guildId));
    function n(t) {
        e.onDismiss?.(t);
    }
    let { isAdopting: l, onAdoptTag: r, onEditProfile: a } = (0, lE.A)(t?.id ?? null, () => n(id.i.TAKE_ACTION));
    if (null == t || !(0, lp.q0)(t))
        return (lx.error("GuildTagAvailableCoachmark rendered without guildId for a guild with tags."), e.children);
    let s = [
        { text: e$.intl.string(e$.t.jwEaiX), loading: l, onClick: r, variant: "primary" },
        { text: e$.intl.string(e$.t.s5vZlQ), onClick: a, variant: "secondary" },
    ];
    return (0, i.jsxs)(i.Fragment, {
        children: [
            e.children,
            (0, i.jsx)(ie.A, {
                targetElementRef: e.targetElementRef,
                shouldShow: !0,
                position: "top",
                graphic: {
                    type: "dynamic",
                    component: i6.DynamicGraphicComponent.GUILD_TAG_COACHMARK_ASSET,
                    props: { guildId: t.id, guildProfile: t.profile },
                },
                title: e$.intl.formatToPlainString(e$.t.VFqnyU, { guildName: t.name }),
                body: e$.intl.string(e$.t.DrAXIr),
                actions: s,
                size: "md",
                onRequestClose: () => n(id.i.USER_DISMISS),
            }),
        ],
    });
}
var lT = n(843010),
    ly = n(764231),
    lI = n(208223);
function lS(e) {
    let { groupName: t, targetElementRef: n } = e,
        l = nn(),
        r = (0, c.bG)([t5.Ay], () => t5.Ay.useReducedMotion),
        a = (0, t8.A)((e) => e.isOpen),
        s = (0, lT.G)(),
        o = !r && null != l && !a && !s,
        u = (0, eB.e)({ location: "TenureLevelUpPopover", hasUnread: o });
    return !o || u
        ? null
        : (0, i.jsx)(ln.zJ, {
              contentType: d.M.NITRO_TENURE_BADGE_LEVEL_UP,
              timeRecurringConfig: { cooldownDurationMs: 12096e5 },
              groupName: t,
              children: (e) => {
                  let { visibleContent: t, markAsDismissed: r } = e;
                  return (0, i.jsx)(lN, {
                      recentlyLeveledTenureBadge: l,
                      markAsDismissed: r,
                      targetElementRef: n,
                      shouldShow: t === d.M.NITRO_TENURE_BADGE_LEVEL_UP,
                  });
              },
          });
}
function lN(e) {
    let { recentlyLeveledTenureBadge: t, markAsDismissed: n, targetElementRef: r, shouldShow: a } = e,
        s = nt.sp.indexOf(t),
        o = (0, lI.I)(nt.sp[s > 0 ? s - 1 : s]).ambient,
        u = (0, l.useCallback)(() => {
            (n(id.i.TAKE_ACTION),
                t8.A.setState({ shouldRenderTenureLevelUp: !0 }),
                i1._.dispatch(ei.jej.SHOW_ACCOUNT_PROFILE_POPOUT, {}));
        }, [n]),
        c = (0, l.useCallback)(() => {
            n(id.i.USER_DISMISS);
        }, [n]),
        d = nt.VD[t],
        m = e$.intl.formatToPlainString(e$.t.ewkaVR, {
            timeMilestone: (0, ly.T)(d.id, d.tenureReqNumMonths)?.toLocaleLowerCase(),
        }),
        f = [{ text: e$.intl.string(e$.t.RzWDqY), variant: "primary", onClick: u }];
    return (0, i.jsx)(ie.A, {
        targetElementRef: r,
        onRequestClose: c,
        shouldShow: a,
        caretConfig: { align: "center" },
        graphic: null != o ? { type: "image", src: o, aspectRatio: "6/4" } : void 0,
        size: "lg",
        title: e$.intl.string(e$.t.VoDxsV),
        body: m,
        actions: f,
    });
}
var lj = n(764014);
function lR(e) {
    let { targetElementRef: t } = e,
        n = (0, t8.A)((e) => e.isOpen),
        [l, r] = (0, t1.kn)(n ? [] : [d.M.ORB_WALLET_PROFILE_INTRODUCTION_COACHMARK], {
            groupName: id.m.ACCOUNT_NAME_ZONE,
            bypassAutoDismiss: !0,
        });
    return l === d.M.ORB_WALLET_PROFILE_INTRODUCTION_COACHMARK
        ? (0, i.jsx)(ie.A, {
              targetElementRef: t,
              graphic: { type: "image", src: lj.A },
              position: "top",
              alignmentStrategy: "edge",
              align: "left",
              caretConfig: { align: "start" },
              title: e$.intl.string(e$.t["Q+dH5r"]),
              body: e$.intl.string(e$.t.YKJw4W),
              onRequestClose: () => r(id.i.USER_DISMISS),
              actions: [
                  {
                      text: e$.intl.string(e$.t.dcOuei),
                      onClick: function () {
                          (r(id.i.TAKE_ACTION),
                              t8.A.setState({ shouldScrollToOrbsMenuItem: !0 }),
                              nH.Ay.setUserOpenedWalletViaProfileDCF(!0),
                              i1._.dispatch(ei.jej.SHOW_ACCOUNT_PROFILE_POPOUT, {}));
                      },
                  },
              ],
          })
        : null;
}
function lO(e) {
    let { isQuestBarEmpty: t, hasLoadedQuestBar: n } = (0, ij.c9)(),
        { analyticsLocations: l } = (0, P.Ay)(),
        r = null != e.targetElementRef.current && t && n,
        [a, s] = (function (e) {
            let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                { shouldShow: n = !0 } = t,
                i = (0, ld.G$)(d.V.ADOPT_CLAN_IDENTITY_NOTICE, e ?? ""),
                l = (0, c.bG)(
                    [lf.A, ew.default, lm.Ay],
                    () => {
                        if (null === e) return !1;
                        let t = lf.A.getGuild(e);
                        if (void 0 === t || !(0, lp.Rg)(t) || null == t.profile || null === t.profile.tag) return !1;
                        let n = ew.default.getCurrentUser();
                        if (
                            void 0 === n ||
                            (n.primaryGuild?.identityGuildId === t.id && n.primaryGuild?.tag === t.profile.tag)
                        )
                            return !1;
                        let i = lm.Ay.getMember(e, n.id);
                        return null != i && !i.isPending;
                    },
                    [e],
                );
            return (0, t1.ww)(l && n && !i ? [d.M.GUILD_TAG_AVAILABLE_COACHMARK_V2] : [], e ?? "null");
        })(e.guildId, { shouldShow: r }),
        [o, u] = (function (e) {
            let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                { shouldShow: n = !0 } = t,
                i = e?.primaryGuild,
                l = i?.identityGuildId ?? null,
                r = (0, c.bG)([lv], () => (null === l ? null : lv.getGuildLastSeenInfo(l))),
                a = (0, c.bG)([lf.A], () => lf.A.getGuild(l)?.profile?.tag),
                s = null != a && i?.identityGuildId === l && i?.tag === null,
                o = null != l && r?.tag === a,
                u = null !== l && s && !o;
            return (0, t1.Wl)(u && n ? d.M.GUILD_TAG_UPDATED_COACHMARK : null, { cooldownDurationMs: 864e5 });
        })(e.currentUser, { shouldShow: r });
    return r
        ? a === d.M.GUILD_TAG_AVAILABLE_COACHMARK_V2
            ? (0, i.jsx)(lb, {
                  guildId: e.guildId,
                  onDismiss: s,
                  targetElementRef: e.targetElementRef,
                  children: e.children,
              })
            : o === d.M.GUILD_TAG_UPDATED_COACHMARK
              ? (0, i.jsx)(l_, {
                    guildId: e.currentUser.primaryGuild?.identityGuildId ?? null,
                    onDismiss: u,
                    targetElementRef: e.targetElementRef,
                    children: e.children,
                })
              : (0, i.jsxs)(i.Fragment, {
                    children: [
                        (0, i.jsx)(lS, { groupName: id.m.ACCOUNT_NAME_ZONE, targetElementRef: e.targetElementRef }),
                        e.isOrbchievementsEnabled && (0, i.jsx)(lR, { targetElementRef: e.targetElementRef }),
                        (0, i.jsx)(ln.Ay, {
                            contentTypes: e.additionalDCs ?? [],
                            groupName: id.m.ACCOUNT_NAME_ZONE,
                            children: (t) => {
                                let { visibleContent: n, markAsDismissed: r } = t;
                                switch (n) {
                                    case d.M.DISPLAY_NAME_STYLES_FLYWHEEL_COACHMARK:
                                        return (0, i.jsx)(lc, {
                                            markAsDismissed: r,
                                            targetElementRef: e.targetElementRef,
                                            children: e.children,
                                        });
                                    case d.M.CLIPS_PRIMARY_ENTRY_POINT_COACHMARK:
                                        return (0, i.jsx)(lt, {
                                            markAsDismissed: r,
                                            position: "top",
                                            targetElementRef: e.targetElementRef,
                                            onCheckItOut: () => (0, tf.p)({ analyticsLocations: l }),
                                            children: e.children,
                                        });
                                    case d.M.BADGE_DIRECTORY_NUX_POPOVER:
                                        return (0, i.jsxs)(i.Fragment, {
                                            children: [
                                                e.children,
                                                (0, i.jsx)(i4, {
                                                    variantProps: e.badgeDirectoryNuxPopoverVariant,
                                                    markAsDismissed: r,
                                                    targetElementRef: e.targetElementRef,
                                                }),
                                            ],
                                        });
                                    case d.M.BUILD_A_BEAR_RELAUNCH_COACHMARK:
                                        return (0, i.jsxs)(i.Fragment, {
                                            children: [
                                                e.children,
                                                (0, i.jsx)(i9, {
                                                    markAsDismissed: r,
                                                    targetElementRef: e.targetElementRef,
                                                }),
                                            ],
                                        });
                                    default:
                                        return e.children;
                                }
                            },
                        }),
                    ],
                })
        : e.children;
}
var lM = n(348858),
    lP = n(615675),
    lk = n(900797),
    lL = n(847374),
    lD = n(617354),
    lw = n(96020),
    lU = n(42473),
    lG = n(731854),
    lF = n(516171),
    lB = n(577755);
function lV(e) {
    let {
            selfDeaf: t,
            serverDeaf: n,
            awaitingRemote: r,
            onClick: s,
            iconForeground: o,
            nameplate: u,
            shouldShowOutputDeviceChangedTooltip: c,
            dismissTooltips: d,
        } = e,
        m = t || n,
        {
            Component: f,
            play: p,
            events: { onMouseEnter: h, onMouseLeave: A },
        } = (0, lM.I)(m ? "undeafen" : "deafen"),
        C = n ? lP.HeadphonesDenyIcon : f,
        { name: v } = (0, eC.x5)(lG.oh.AUDIO_OUTPUT),
        E = (0, lD.A)(t, n, r),
        { analyticsLocations: x } = (0, P.Ay)(M.A.AUDIO_OUTPUT_BUTTON),
        _ = l.useRef(null);
    return (
        l.useEffect(() => () => p(), [m, p]),
        (0, i.jsx)(P.f5, {
            value: x,
            children: (0, i.jsx)(g.Y, {
                targetElementRef: _,
                renderPopout: (e) => {
                    let { closePopout: t } = e;
                    return (
                        d(),
                        (0, i.jsx)(P.f5, {
                            value: x,
                            children: (0, i.jsx)(lw.A, {
                                onInteraction: (0, V.s)("AudioDeviceMenu", M.A.ACCOUNT),
                                onClose: t,
                                renderOutputDevices: !0,
                                renderOutputVolume: !0,
                                maybeRenderSpatialAudioCheckbox: !0,
                                renderSettingsButton: !0,
                            }),
                        })
                    );
                },
                position: "top",
                align: "left",
                animation: g.Y.Animation.FADE,
                spacing: 4,
                children: (e, t) => {
                    let { onClick: l } = e,
                        { isShown: d } = t,
                        f = d ? lk.ChevronSmallUpIcon : lL.ChevronSmallDownIcon;
                    return (0, i.jsxs)("div", {
                        ref: _,
                        className: a()(lF.Lh, { [lF.v8]: m, [lF.q6]: d }),
                        children: [
                            (0, i.jsx)(lU.A, {
                                "aria-checked": m,
                                "aria-label": e$.intl.string(e$.t.wjcRFX),
                                className: lF.eT,
                                disabled: r,
                                icon: (0, i.jsx)(C, {
                                    size: "custom",
                                    width: 20,
                                    height: 20,
                                    color: m ? eE.A.colors.ICON_VOICE_MUTED : "currentColor",
                                    className: o,
                                }),
                                iconForeground: m ? lB.o : void 0,
                                innerClassName: a()({ [lB.T]: n }),
                                onClick: s,
                                onContextMenu: l,
                                onMouseEnter: h,
                                onMouseLeave: A,
                                plated: null != u,
                                redGlow: m,
                                role: "switch",
                                tooltipText: E,
                            }),
                            (0, i.jsx)(lU.A, {
                                className: a()(lF.UT, { [lF.q6]: d }),
                                disabled: r,
                                icon: (0, i.jsx)(f, {
                                    className: lF.$$,
                                    size: "custom",
                                    width: 12,
                                    height: 12,
                                    color: m ? eE.A.colors.ICON_VOICE_MUTED : "currentColor",
                                }),
                                onClick: l,
                                onContextMenu: l,
                                plated: null != u,
                                redGlow: m,
                                tooltipType: c ? "green_void_do_not_use" : void 0,
                                tooltipForceOpen: c,
                                tooltipPositionKey: c
                                    ? e$.intl.formatToPlainString(e$.t["f+DDY/"], { outputDeviceName: v })
                                    : void 0,
                                tooltipShouldShow: !d,
                                tooltipText: c
                                    ? e$.intl.format(e$.t["f+DDY/"], { outputDeviceName: v })
                                    : e$.intl.string(e$.t.aA4Vce),
                                "aria-label": c
                                    ? e$.intl.formatToPlainString(e$.t["f+DDY/"], { outputDeviceName: v })
                                    : e$.intl.string(e$.t.aA4Vce),
                            }),
                        ],
                    });
                },
            }),
        })
    );
}
var lH = n(523875),
    lW = n(666654),
    lz = n(993719);
let lK = {};
class lY extends c.Ay.Store {
    static displayName = "CallFeedbackTutorialStore";
    getIsTutorialActive(e) {
        return lK[e] ?? !1;
    }
}
let lq = new lY(lg.h, {
    CALL_FEEDBACK_TUTORIAL_SHOW: function (e) {
        let { tutorialKey: t } = e;
        lK[t] = !0;
    },
    CALL_FEEDBACK_TUTORIAL_DISMISS: function (e) {
        let { tutorialKey: t } = e;
        lK[t] = !1;
    },
});
var lQ = n(362823),
    l$ = n(980923),
    lX = n(492808),
    lZ = n(222176),
    lJ = n(973324);
function l0(e) {
    let t,
        {
            selfMute: n,
            serverMute: r,
            suppress: s,
            awaitingRemote: o,
            iconForeground: u,
            onMouseEnter: d,
            onMouseLeave: m,
            onClick: f,
            nameplate: p,
            shouldShowSpeakingWhileMutedTooltip: h,
            shouldShowSpeakingWhilePTTTooltip: A,
            shouldShowInputDeviceChangedTooltip: C,
            shouldShowPTTJoinTooltip: v,
            dismissTooltips: E,
            speaking: x,
        } = e,
        _ = (0, c.bG)([iQ.Ay], () => iQ.Ay.getMode() === lG.TB.PUSH_TO_TALK),
        b = (0, c.bG)([iQ.Ay], () => iQ.Ay.getSettings().modeOptions.shortcut),
        T = (0, c.bG)([lq], () => lq.getIsTutorialActive(lQ.v.MUTE_TUTORIAL)),
        y = (0, c.bG)([i$.A], () => null != i$.A.getChannelId()),
        { name: I } = (0, eC.x5)(lG.oh.AUDIO_INPUT),
        { enabledInputProfiles: S } = (0, iV.d)({ location: "MicrophoneButton" }),
        N = l.useRef(null),
        j = n || s || r,
        R = (0, lH.L)(j ? "unmute" : "mute"),
        { analyticsLocations: O } = (0, P.Ay)(M.A.AUDIO_INPUT_BUTTON),
        { Component: k, events: L, play: D } = R,
        w = r || s ? lW.MicrophoneDenyIcon : k;
    l.useEffect(() => () => D(), [j, D]);
    let U = (0, l$.A)(n, r, s, o);
    t = h
        ? { tooltipType: "green_void_do_not_use", tooltipText: e$.intl.string(e$.t["29gnR4"]), tooltipForceOpen: !0 }
        : v || A
          ? {
                tooltipType: "green_void_do_not_use",
                tooltipText: e$.intl.format(e$.t.c1qUOQ, { keybind: tI.dI(b).toLocaleUpperCase() }),
                tooltipForceOpen: !0,
            }
          : { tooltipText: U };
    let G = _ && y,
        F = j ? eE.A.colors.ICON_VOICE_MUTED : "currentColor",
        B = l.useCallback(() => {
            (f(), T && lz.N(lQ.v.MUTE_TUTORIAL));
        }, [f, T]);
    return (0, i.jsxs)(P.f5, {
        value: O,
        children: [
            (0, i.jsx)(g.Y, {
                targetElementRef: N,
                renderPopout: (e) => {
                    let { closePopout: t } = e;
                    return (
                        E(),
                        (0, i.jsx)(P.f5, {
                            value: O,
                            children: (0, i.jsx)(lw.A, {
                                onInteraction: (0, V.s)("AudioDeviceMenu", M.A.ACCOUNT),
                                onClose: t,
                                maybeRenderPTTCheckbox: !0,
                                renderInputProfiles: S.length > 0,
                                renderInputDevices: !0,
                                maybeRenderInputMeter: !0,
                                renderInputVolume: !0,
                                renderSettingsButton: !0,
                            }),
                        })
                    );
                },
                position: "top",
                align: "left",
                animation: g.Y.Animation.FADE,
                spacing: 4,
                children: (e, n) => {
                    let { onClick: l } = e,
                        { isShown: r } = n,
                        s = r ? lk.ChevronSmallUpIcon : lL.ChevronSmallDownIcon;
                    return (0, i.jsxs)("div", {
                        ref: N,
                        className: a()(lF.Lh, { [lF.v8]: j, [lF.q6]: r }),
                        children: [
                            (0, i.jsx)(lU.A, {
                                "aria-checked": j,
                                "aria-label": e$.intl.string(e$.t.w4m945),
                                className: lF.eT,
                                disabled: o,
                                icon: (0, i.jsx)(w, { size: "custom", width: 20, height: 20, color: F, className: u }),
                                onClick: B,
                                onContextMenu: l,
                                onMouseEnter: () => {
                                    (d(), L.onMouseEnter());
                                },
                                onMouseLeave: () => {
                                    (m(), L.onMouseLeave());
                                },
                                plated: null != p,
                                redGlow: j,
                                role: "switch",
                                ...t,
                                children: G ? (0, i.jsx)("div", { className: a()(lZ.U, { [lZ.z]: x }) }) : null,
                            }),
                            (0, i.jsx)(lU.A, {
                                "aria-label": C
                                    ? e$.intl.formatToPlainString(e$.t["18wnuD"], { inputDeviceName: I })
                                    : e$.intl.string(e$.t.fRzCbB),
                                className: a()(lF.UT, { [lF.q6]: r }),
                                disabled: o,
                                icon: (0, i.jsx)(s, {
                                    className: lF.$$,
                                    size: "custom",
                                    width: 12,
                                    height: 12,
                                    color: F,
                                }),
                                onClick: l,
                                onContextMenu: l,
                                onMouseEnter: d,
                                onMouseLeave: m,
                                plated: null != p,
                                redGlow: j,
                                tooltipType: C ? "green_void_do_not_use" : void 0,
                                tooltipForceOpen: C,
                                tooltipPositionKey: C
                                    ? e$.intl.formatToPlainString(e$.t["18wnuD"], { inputDeviceName: I })
                                    : void 0,
                                tooltipShouldShow: !r,
                                tooltipText: C
                                    ? e$.intl.format(e$.t["18wnuD"], { inputDeviceName: I })
                                    : e$.intl.string(e$.t.fRzCbB),
                            }),
                        ],
                    });
                },
            }),
            (0, i.jsx)(ie.A, {
                targetElementRef: N,
                shouldShow: T,
                graphic: { type: "image", src: lJ.A },
                onRequestClose: () => {
                    lz.N(lQ.v.MUTE_TUTORIAL);
                },
                position: "top",
                title: e$.intl.string(lX.default.VG4zAf),
                body: e$.intl.string(lX.default["8VIRzR"]),
            }),
        ],
    });
}
var l1 = n(935399),
    l2 = n(505312),
    l3 = n(848847),
    l5 = n(218394),
    l8 = n(468550),
    l6 = n(871926);
function l7(e) {
    let { targetElementRef: t, suppressed: n = !1 } = e,
        l = (0, l8.sY)((e) => e.showDiskFullPopover),
        r = (0, l8.sY)((e) => null != e.largeLibraryPopover);
    return __OVERLAY__ || !l || n || r ? null : (0, i.jsx)(l4, { targetElementRef: t });
}
function l4(e) {
    let { targetElementRef: t } = e;
    (0, l6.A)("disk_full_popover", "free_space");
    let n = (0, l5.j)(),
        [r, a] = l.useState(n);
    return (
        n && !r && a(!0),
        l.useEffect(() => {
            if (!r) return;
            let e = new m.Ep();
            return (e.start(tV.fz, l8.RL), () => e.stop());
        }, [r]),
        (0, i.jsx)(ie.A, {
            targetElementRef: t,
            shouldShow: !0,
            position: "top",
            alignmentStrategy: "edge",
            align: "right",
            caretConfig: { align: "end" },
            title: e$.intl.string(tW.default.JjL5D6),
            body: e$.intl.format(tW.default.GP8IbM, { limit: 5 }),
            actions: [{ text: e$.intl.string(e$.t["NX+WJN"]), variant: "secondary", onClick: l8.Lg }],
            onRequestClose: (e) => {
                "user:explicit" === e || "user:escape" === e || "system:click_outside" === e
                    ? (0, l8.Lg)()
                    : (0, l8.RL)();
            },
        })
    );
}
var l9 = n(731821);
async function re() {
    ((0, l8.aQ)("large_library_popover", "library_size", "turn_on"), (0, l8.h8)());
    let { default: e } = await n.e(211163).then(n.bind(n, 77718));
    e({ autoDeleteEnabled: !0 });
}
function rt() {
    ((0, l8.aQ)("large_library_popover", "library_size", "never_show"),
        (0, l8.h8)(),
        lg.h.dispatch({ type: "CLIPS_LARGE_LIBRARY_PROMPT_DONT_SHOW_AGAIN" }));
}
function rn(e) {
    (("user:explicit" === e || "user:escape" === e || "system:click_outside" === e) &&
        (0, l8.aQ)("large_library_popover", "library_size", "dismiss"),
        (0, l8.h8)());
}
function ri(e) {
    let { targetElementRef: t, suppressed: n = !1 } = e,
        r = (0, l8.sY)((e) => e.largeLibraryPopover),
        a = (0, l8.sY)((e) => e.largeLibraryPopoverShownInfo),
        s = (0, c.bG)([iq.A], () => iq.A.hasLayers()),
        o = (0, v.Rv)(),
        u = !__OVERLAY__ && null != r && !n && !s && !o,
        d = u && null != a,
        m = l.useRef(!1);
    if (
        (l.useEffect(() => {
            if (null == r) {
                m.current = !1;
                return;
            }
            if (!u) return void (0, l8.Uo)(null);
            let e = (0, l9.A)({ ignoreCooldown: !0 });
            null == e ? (0, l8.h8)() : (0, l8.Uo)(e);
        }, [r, u]),
        l.useEffect(() => {
            d &&
                !m.current &&
                ((m.current = !0),
                lg.h.dispatch({ type: "CLIPS_LARGE_LIBRARY_PROMPT_SHOWN" }),
                (0, l8.zk)("large_library_popover", "library_size"));
        }, [d]),
        __OVERLAY__ || null == r)
    )
        return null;
    let f = a ?? r;
    return (0, i.jsx)(ie.A, {
        targetElementRef: t,
        shouldShow: d,
        position: "top",
        alignmentStrategy: "edge",
        align: "right",
        caretConfig: { align: "end" },
        title: e$.intl.formatToPlainString(tW.default.ob3gKS, { freed: f.freedGb }),
        body: e$.intl.formatToPlainString(tW.default.Xl7zU5, { days: f.afterDays }),
        textLink: { text: e$.intl.string(tW.default.scH52b), onClick: rt },
        actions: [{ text: e$.intl.string(tW.default.MIZQi8), variant: "primary", onClick: re }],
        onRequestClose: rn,
    });
}
var rl = n(22363),
    rr = n(802516),
    ra = n(573648),
    rs = n(128232),
    ro = n(277657),
    ru = n(690364),
    rc = n(522978);
let rd = "console_connection_coachmark",
    rm = new li.A("ConsoleConnectionCoachmark");
function rf(e) {
    let { markAsDismissed: t, targetElementRef: n } = e,
        r = l.useMemo(() => {
            function e(e) {
                (!(async function (e) {
                    let t;
                    e === ei.fg2.XBOX ? ru.x() : rs.x();
                    try {
                        t = await (0, ro.V)(e);
                    } catch (t) {
                        (rm.error("Error starting console sign-in; falling back to the link modal", t),
                            (0, rc.A)({ platformType: e, location: rd }));
                        return;
                    }
                    e === ei.fg2.XBOX ? ru.t([rd], t) : rs.t([rd], e, t);
                })(e),
                    t(id.i.TAKE_ACTION));
            }
            return [
                {
                    text: ra.A.get(ei.fg2.PLAYSTATION).name,
                    icon: rl.PlaystationNeutralIcon,
                    variant: "secondary",
                    onClick: () => e(ei.fg2.PLAYSTATION),
                },
                {
                    text: ra.A.get(ei.fg2.XBOX).name,
                    icon: rr.XboxNeutralIcon,
                    variant: "secondary",
                    onClick: () => e(ei.fg2.XBOX),
                },
            ];
        }, [t]),
        a = l.useCallback(() => {
            t(id.i.USER_DISMISS);
        }, [t]);
    return (0, i.jsx)(ie.A, {
        targetElementRef: n,
        graphic: {
            type: "image",
            src: "https://cdn.discordapp.com/assets/content/f5860f559ea2857185a554648b2a0b140e16bea35ed1dff11b697afd49ee2447.png",
            aspectRatio: "2/1",
        },
        title: e$.intl.string(e$.t.ZCib6v),
        body: e$.intl.string(e$.t.ikWQ2x),
        position: "top",
        caretConfig: { align: "end" },
        actions: r,
        onRequestClose: a,
    });
}
var rp = n(387933);
function rg(e) {
    let { markAsDismissed: t, targetElementRef: n } = e,
        { analyticsLocations: r } = (0, P.Ay)(M.A.CUSTOM_TYPING_INDICATOR_MARKETING_COACHMARK),
        a = l.useCallback(() => {
            (t(id.i.TAKE_ACTION),
                (0, tu.openUserSettings)(to.WebUserSettings.APPEARANCE_TYPING_INDICATOR_CATEGORY, {
                    analyticsLocations: r,
                }));
        }, [t, r]),
        s = l.useCallback(() => {
            t(id.i.USER_DISMISS);
        }, [t]);
    return (0, i.jsx)(ie.A, {
        targetElementRef: n,
        onRequestClose: s,
        position: "top",
        caretConfig: { align: "end" },
        size: "lg",
        graphic: {
            type: "dynamic",
            component: i6.DynamicGraphicComponent.CUSTOM_TYPING_INDICATOR_MARKETING,
            props: {},
            aspectRatio: "16/9",
        },
        gradientColor: "nitro-pink",
        badge: { type: "beta", variant: "expressive" },
        title: e$.intl.string(rp.default.uGxDiu),
        body: e$.intl.string(rp.default.yezU3E),
        actions: [{ text: e$.intl.string(rp.default.TswY68), variant: "primary", onClick: a }],
    });
}
var rh = n(327436),
    rA = n(771781),
    rC = n(975807),
    rv = n(218564),
    rE = n(699997);
function rx(e) {
    let { markAsDismissed: t, targetElementRef: n } = e,
        r = (0, rv.l)("holiday_coachmark"),
        a = l.useMemo(
            () => [
                {
                    text: e$.intl.string(e$.t.boqtTA),
                    variant: "primary",
                    onClick: () => {
                        (r("buy_now", { url: eg.C1 }), (0, rC.A)(eg.C1), t(id.i.TAKE_ACTION));
                    },
                },
            ],
            [t, r],
        ),
        s = l.useCallback(() => {
            t(id.i.USER_DISMISS);
        }, [t]);
    return (0, i.jsx)(ie.A, {
        targetElementRef: n,
        size: "video",
        graphic: {
            type: "image",
            src: "https://cdn.discordapp.com/assets/content/3de784220f5a08f37874ef647ebdafdc82997777e88342aaf2946b4f59c6663c.png",
            aspectRatio: "16/9",
        },
        title: e$.intl.string(rE.default.FBTrPZ),
        body: e$.intl.string(rE.default.oaSJoH),
        position: "top",
        caretConfig: { align: "end" },
        actions: a,
        onRequestClose: s,
    });
}
function r_(e) {
    let { markAsDismissed: t, targetElementRef: n } = e,
        { analyticsLocations: l } = (0, P.Ay)(M.A.HOLIDAY_COACHMARK);
    return (0, i.jsx)(ie.A, {
        targetElementRef: n,
        align: "center",
        position: "top",
        caretConfig: { align: "end" },
        graphic: {
            type: "image",
            src: "https://cdn.discordapp.com/assets/content/fcf847e6a0778e63233f830819236b2b36b763964a681cc16be294394b72d93b.svg",
            aspectRatio: "6/4",
        },
        title: e$.intl.string(e$.t["6CxPoB"]),
        body: [e$.intl.format(e$.t.IVzJ8G, { settingsHook: (e) => e })],
        actions: [
            {
                text: e$.intl.string(e$.t.NENZhS),
                onClick: function () {
                    ((0, tu.openUserSettings)(to.WebUserSettings.NOTIFICATION_HOLIDAY_SOUNDPACK, {
                        analyticsLocations: l,
                    }),
                        t(id.i.TAKE_ACTION));
                },
            },
        ],
        gradientColor: "purple",
        onRequestClose: () => t(id.i.USER_DISMISS),
    });
}
var rb = n(88001),
    rT = n(82740),
    ry = n(438705);
function rI(e) {
    let { targetElementRef: t, shouldShow: n, onDismiss: r } = e,
        a = l.useCallback(() => {
            (r(), (0, tu.openUserSettings)(to.WebUserSettings.SUBSCRIPTIONS_PANEL));
        }, [r]);
    return (0, i.jsx)(ie.A, {
        targetElementRef: t,
        position: "top",
        caretConfig: { align: "start" },
        size: "md",
        graphic: { type: "image", src: ry },
        shouldShow: n,
        title: e$.intl.format(rT.default.bx8sR9, { premiumGroupProductName: (0, rb.DP)() }),
        body: e$.intl.format(rT.default.Pw4OFZ, { premiumGroupProductName: (0, rb.DP)() }),
        onRequestClose: r,
        actions: [{ text: e$.intl.string(rT.default.DD26QR), onClick: a }],
    });
}
var rS = n(873298),
    rN = n(840387);
function rj(e) {
    let { markAsDismissed: t, targetElementRef: n } = e,
        r = (0, rN.Z)(),
        a = nk.KP.useSetting(),
        s = r && a !== rS.KP.FRIENDS_AND_ALL_GUILDS,
        o = l.useCallback(() => {
            (t(id.i.TAKE_ACTION), (0, tu.openUserSettings)(to.WebUserSettings.PROFILE_PRIVACY_CATEGORY));
        }, [t]),
        u = l.useCallback(() => {
            t(id.i.USER_DISMISS);
        }, [t]),
        c = s
            ? a === rS.KP.FRIENDS_ONLY
                ? e$.intl.string(e$.t["/hogEy"])
                : e$.intl.string(e$.t["6hEfm1"])
            : e$.intl.string(e$.t.bnNxW1);
    return (0, i.jsx)(ie.A, {
        targetElementRef: n,
        shouldShow: !0,
        onRequestClose: u,
        align: "center",
        position: "top",
        caretConfig: { align: "end" },
        graphic: {
            type: "image",
            src: "https://cdn.discordapp.com/assets/content/6127c744cb2822ba2b138271130d9493e2579c126af2ee58921b6f988c6a46d6.svg",
        },
        title: e$.intl.string(e$.t.Ve4nS1),
        body: c,
        size: "md",
        gradientColor: "purple",
        actions: [{ text: e$.intl.string(e$.t.eOoTMX), variant: "primary", onClick: o }],
    });
}
var rR = n(245604),
    rO = n(741534),
    rM = n(424595);
function rP(e) {
    let { markAsDismissed: t, targetElementRef: n } = e,
        { analyticsLocations: r } = (0, P.Ay)(),
        a = l.useCallback(() => {
            t(id.i.TAKE_ACTION);
            let e = new rM.kM({ clips: [] });
            ((0, iU.Y5)(e) &&
                (0, rO.un)({ action: "WIDGET_ADDED", analyticsLocations: r, ...e.getProfileEditAnalyticsOptions() }),
                (0, np.openUserProfileModal)({
                    userId: em.default.getId(),
                    sourceAnalyticsLocations: r,
                    hideRestrictedProfile: !0,
                    tabSection: im.RP.WIDGETS,
                    scrollTarget: ik.x.CLIPS_GALLERY,
                }));
        }, [t, r]),
        s = l.useCallback(() => {
            t(id.i.USER_DISMISS);
        }, [t]);
    return (0, i.jsx)(ie.A, {
        targetElementRef: n,
        onRequestClose: s,
        position: "top",
        caretConfig: { align: "end" },
        badge: "new",
        title: e$.intl.string(tW.default.lKtw5F),
        body: e$.intl.string(tW.default.G9seUg),
        actions: [
            { text: e$.intl.string(tW.default["67T1VD"]), icon: rR.CirclePlusIcon, variant: "primary", onClick: a },
        ],
    });
}
var rk = n(415443),
    rL = n(28863),
    rD = n(275100),
    rw = n(847444),
    rU = n(861996);
function rG(e) {
    let { enabled: t, activeLabCount: n, targetRef: r, children: s } = e,
        { isHovered: o, setIsHovered: u, onMouseEnter: c, onMouseLeave: d, cancelTimers: m } = (0, nG.A)(0, 300),
        [f, p] = l.useState(!1);
    !t && (o || f) && (u(!1), p(!1));
    let h = t && (o || f),
        A = l.useRef(null),
        C = l.useRef(!1);
    l.useEffect(
        () => () => {
            C.current = !1;
        },
        [],
    );
    let v = l.useCallback(() => {
        ((C.current = !1), m(), u(!1), p(!1));
    }, [m, u]);
    l.useEffect(() => {
        t || (m(), (C.current = !1));
    }, [m, t]);
    let E = l.useCallback(() => {
            A.current?.querySelector("a, button, [tabindex]")?.focus();
        }, []),
        x = l.useCallback(
            (e) => {
                let t = A.current;
                (null == e && t?.contains(t.ownerDocument.activeElement) && (r.current?.focus(), v()),
                    (A.current = e),
                    null != e && C.current && ((C.current = !1), E()));
            },
            [v, E, r],
        ),
        _ = l.useCallback(
            (e) => {
                let t = e.relatedTarget;
                null == t ||
                    !t.isConnected ||
                    r.current?.matches(":focus-visible") !== !0 ||
                    e.currentTarget.contains(t) ||
                    A.current?.contains(t) ||
                    p(!0);
            },
            [r],
        ),
        b = l.useCallback((e) => {
            let t = e.relatedTarget;
            e.currentTarget.contains(t) || A.current?.contains(t) || ((C.current = !1), p(!1));
        }, []),
        T = l.useCallback(
            (e) => {
                e || (A.current?.contains(A.current.ownerDocument.activeElement) && r.current?.focus(), v());
            },
            [v, r],
        ),
        y = l.useCallback(
            (e) => {
                let t = e.target === r.current,
                    n = (0, nD.vq)(e.target, Node) && (A.current?.contains(e.target) ?? !1);
                t && ("ArrowUp" === e.key || "ArrowDown" === e.key)
                    ? (e.preventDefault(), m(), p(!0), null != A.current ? E() : (C.current = !0))
                    : t && "Escape" === e.key && h
                      ? (e.preventDefault(), v())
                      : n && "Tab" === e.key && (e.preventDefault(), r.current?.focus(), e.shiftKey || v());
            },
            [m, v, E, h, r],
        ),
        I = l.useCallback(
            (e) => {
                ((0, nD.vq)(e.target, Node) && A.current?.contains(e.target)) || v();
            },
            [v],
        ),
        S = l.useCallback(() => {
            ((0, rD.df)(rD.x3.GEAR_CARD), v(), (0, tu.openUserSettings)(to.WebUserSettings.DISCORD_LABS_CATEGORY));
        }, [v]);
    return (0, i.jsxs)("div", {
        className: rU.Ny,
        onMouseEnter: t ? c : void 0,
        onMouseLeave: t ? d : void 0,
        onFocus: t ? _ : void 0,
        onBlur: t ? b : void 0,
        onKeyDown: t ? y : void 0,
        onClick: t ? I : void 0,
        children: [
            s,
            t
                ? (0, i.jsx)(g.Y, {
                      shouldShow: h,
                      onRequestClose: () => T(!1),
                      targetElementRef: r,
                      position: "top",
                      align: "center",
                      spacing: 8,
                      renderPopout: (e) => {
                          let { position: t } = e;
                          return (0, i.jsxs)("div", {
                              ref: x,
                              className: a()(rU.Nr, "bottom" === t ? rU.xU : rU.dI),
                              children: [
                                  (0, i.jsx)(eq.E, {
                                      variant: "body-sm/medium",
                                      children: e$.intl.string(e$.t.cduTBL),
                                  }),
                                  (0, i.jsx)(rL.Anchor, {
                                      className: rU.nf,
                                      useDefaultUnderlineStyles: !1,
                                      onClick: S,
                                      children: (0, i.jsx)(eq.E, {
                                          variant: "body-xs/medium",
                                          color: "none",
                                          children: e$.intl.formatToPlainString(rw.default.QnLmGt, { count: n }),
                                      }),
                                  }),
                              ],
                          });
                      },
                      children: () => null,
                  })
                : null,
        ],
    });
}
function rF(e) {
    let t,
        n,
        {
            webBuildOverride: r,
            onClick: a,
            onContextMenu: s,
            dismissibleContents: o,
            iconForeground: u,
            nameplate: c,
        } = e,
        m = l.useRef(null),
        [f, p] = l.useState(!1),
        g = (0, rA.uW)(o) || f,
        { isQuestBarEmpty: h, hasLoadedQuestBar: A } = (0, ij.c9)(),
        C = A && h;
    (0, l1.Ay)(() => {
        function e() {
            return p(!0);
        }
        return (
            i1._.subscribe(ei.jej.PREMIUM_GROUP_PURCHASE_FLOW_COMPLETED, e),
            () => {
                i1._.unsubscribe(ei.jej.PREMIUM_GROUP_PURCHASE_FLOW_COMPLETED, e);
            }
        );
    });
    let v = l.useCallback(() => {
            (p(!1), a());
        }, [a]),
        E = (0, rh.A)(),
        x = E > 0 && null == r,
        _ = (0, l8.sY)((e) => e.showDiskFullPopover || null != e.largeLibraryPopover),
        b = x && C && !g && !_,
        T = eh.A.coachmarkDismissibleContent;
    if (null != r) {
        let e = (0, rk.A)("1798538060212", !0);
        t =
            null != e
                ? e$.intl.formatToPlainString(e$.t.wve4kg, { webBuildOverride: r.id, builtAt: e })
                : e$.intl.formatToPlainString(e$.t.Gzh6ZP, { webBuildOverride: r.id });
    } else t = e$.intl.string(e$.t.cduTBL);
    let y = tv.SettingsIcon,
        S = (0, l2.w)();
    y = null != r || x ? l3.SettingsInfoIcon : S.Component;
    let N = x ? e$.intl.formatToPlainString(rw.default.k4GZOR, { count: E }) : e$.intl.string(e$.t.cduTBL);
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(rG, {
                enabled: b,
                activeLabCount: E,
                targetRef: m,
                children: (0, i.jsx)(lU.A, {
                    ref: m,
                    tooltipText: x ? N : t,
                    tooltipShouldShow: !b,
                    tooltipPositionKey: n,
                    onClick: v,
                    onContextMenu: s,
                    "aria-label": N,
                    icon: (0, i.jsx)(y, { size: "refresh_sm", color: "currentColor", className: u }),
                    ...(x ? {} : S.events),
                    plated: null != c,
                }),
            }),
            C &&
                (0, i.jsxs)(i.Fragment, {
                    children: [
                        (0, i.jsx)(rI, { targetElementRef: m, shouldShow: f, onDismiss: () => p(!1) }),
                        (0, i.jsx)(l7, { targetElementRef: m, suppressed: g }),
                        (0, i.jsx)(ri, { targetElementRef: m, suppressed: g }),
                        (0, i.jsx)(ln.Ay, {
                            contentTypes: o,
                            groupName: id.m.ACCOUNT_NAME_ZONE,
                            children: (e) => {
                                let { visibleContent: t, markAsDismissed: n } = e;
                                return t === d.M.TINY_BRONCO && null != I.hm
                                    ? (0, i.jsx)(l.Suspense, {
                                          fallback: null,
                                          children: (0, i.jsx)(I.hm, { markAsDismissed: n, targetElementRef: m }),
                                      })
                                    : t === d.M.PRIVATE_PROFILE_COACHMARK
                                      ? (0, i.jsx)(rj, { markAsDismissed: n, targetElementRef: m })
                                      : t === d.M.GIFT_CARDS_HOLIDAY_MARKETING_COACHMARK
                                        ? (0, i.jsx)(rx, { markAsDismissed: n, targetElementRef: m })
                                        : t === d.M.CONSOLE_CONNECTION_COACHMARK
                                          ? (0, i.jsx)(rf, { markAsDismissed: n, targetElementRef: m })
                                          : t === d.M.CUSTOM_TYPING_INDICATOR_DESKTOP_MARKETING_POPOVER
                                            ? (0, i.jsx)(rg, { markAsDismissed: n, targetElementRef: m })
                                            : t === d.M.CLIPS_PROFILE_WIDGET_NUX_POPOUT
                                              ? (0, i.jsx)(rP, { markAsDismissed: n, targetElementRef: m })
                                              : null != T && t === T
                                                ? (0, i.jsx)(r_, { markAsDismissed: n, targetElementRef: m })
                                                : null;
                            },
                        }),
                    ],
                }),
        ],
    });
}
var rB = n(358285);
let rV = i3.Ay.getEnableHardwareAcceleration() ? f.Js : f.eu,
    rH = 2.5 * tT.A.Millis.SECOND,
    rW = 2 * tT.A.Millis.MINUTE,
    rz = 5 * tT.A.Millis.SECOND;
function rK(e) {
    let t,
        n,
        {
            ref: r,
            speaking: s,
            playingSoundboard: o,
            voiceDb: u = -1 / 0,
            streaming: c,
            currentUser: d,
            status: m,
            handleClick: f,
            handleMouseLeave: A,
            renderNameTag: C,
            nameplate: v,
            avatarDecoration: E,
            "data-jump-section": _,
        } = e,
        b = l.useRef(null),
        T = r ?? b,
        y = (0, i0.F_)({ avatarDecoration: E, size: (0, Q.T)(p._3.SIZE_32) }),
        I = (0, eo.A)(),
        { updateOpenPopoutRef: S } =
            ((t = l.useRef(null)),
            (n = l.useCallback((e) => {
                t.current = () => {
                    (e.onMouseDown(), e.onClick());
                };
            }, [])),
            l.useEffect(() => {
                function e() {
                    t.current?.();
                }
                return (
                    i1._.subscribe(ei.jej.SHOW_ACCOUNT_PROFILE_POPOUT, e),
                    () => {
                        i1._.unsubscribe(ei.jej.SHOW_ACCOUNT_PROFILE_POPOUT, e);
                    }
                );
            }),
            { updateOpenPopoutRef: n }),
        N = (0, X.K)(v),
        j = (0, Y.bg)(),
        R = (0, Y.Td)();
    return null == d
        ? null
        : (0, i.jsx)(x.A, {
              object: ei.ZSU.AVATAR,
              children: (0, i.jsx)(iP.A, {
                  user: d,
                  targetElementRef: T,
                  clickTrap: !j,
                  preload: () =>
                      (0, iM.A)(d.id, d.getAvatarURL(void 0, iP.S), {
                          type: "account_popout",
                          withMutualGuilds: !1,
                          withMutualFriends: !1,
                          guildId: void 0,
                      }),
                  renderPopout: (e, t) => {
                      let { closePopout: n, setPopoutRef: l } = e;
                      return (0, i.jsx)(iN, {
                          currentUser: d,
                          openedAt: t,
                          onClose: n,
                          setPopoutRef: l,
                          className: a()(rB.dI, { [rB.UU]: R }),
                      });
                  },
                  position: "top",
                  align: "left",
                  animation: g.Y.Animation.FADE,
                  spacing: 14,
                  fixed: !0,
                  ignoreModalClicks: !0,
                  onRequestClose: () => {
                      A();
                  },
                  children: (e) => {
                      S(e);
                      let { onMouseEnter: t, onMouseDown: n, ...l } = e;
                      return (0, i.jsxs)("div", {
                          ref: T,
                          style: N,
                          onMouseEnter: t,
                          onMouseDown: n,
                          onClick: (t) => {
                              (e.onClick?.(t), f?.(t));
                          },
                          className: a()(rB.Q9, { [rB.ZQ]: null != v }),
                          children: [
                              (0, i.jsx)(h.D, {
                                  ...l,
                                  onClick: (t) => {
                                      (t.stopPropagation(), e.onClick?.(t), f?.(t));
                                  },
                                  "aria-label": e$.intl.string(e$.t["5fWB8U"]),
                                  focusProps: { ringTarget: T },
                                  className: rB.$n,
                                  "data-jump-section": _,
                              }),
                              (0, i.jsx)(rV, {
                                  size: p._3.SIZE_32,
                                  src: d.getAvatarURL(void 0, 28, !1),
                                  avatarDecoration: y,
                                  status: c ? ei.clD.STREAMING : m,
                                  voiceStatus: (0, p.n$)(s, o),
                                  voiceDb: u,
                                  className: rB.my,
                                  "aria-hidden": !0,
                              }),
                              (0, i.jsx)("div", { className: rB.oM, children: C(I) }),
                          ],
                      });
                  },
              }),
          });
}
class rY extends l.PureComponent {
    speakingWhileMutedTooltipTimeout = new m.Ep();
    lastSpeakingWhileMutedNotificationTime = void 0;
    state = { hovered: !1, shouldShowNametagTooltip: !1, shouldShowSpeakingWhileMutedTooltip: !1, hoveringOnMute: !1 };
    containerRef = l.createRef();
    avatarWithPopoutRef = l.createRef();
    componentDidUpdate(e) {
        let { speakingWhileMuted: t, occluded: n } = e,
            { speakingWhileMuted: i, occluded: l } = this.props;
        (l !== n && this.handleOccludedChanged(), i !== t && this.handleSpeakingWhileMutedChanged());
    }
    componentWillUnmount() {
        this.speakingWhileMutedTooltipTimeout.stop();
    }
    handleToggleSelfMute = () => {
        let { serverMute: e, suppress: t, selfMute: n } = this.props;
        ((0, F.A)(e, t, ei.JJy.ACCOUNT_PANEL), (0, B.XJ)(M.A.ACCOUNT, B.OP.MIC, n));
    };
    handleToggleSelfDeaf = () => {
        let { serverDeaf: e, selfDeaf: t } = this.props;
        ((0, G.A)(e, ei.JJy.ACCOUNT_PANEL), (0, B.XJ)(M.A.ACCOUNT, B.OP.DEAFEN, !t));
    };
    handleOpenAccountSettings = () => {
        (this.dismissTooltips(),
            i$.A.isConnected()
                ? (0, tu.openUserSettings)(to.WebUserSettings.VOICE_AND_VIDEO_PANEL)
                : (0, tu.openUserSettings)());
    };
    handleOpenSettingsContextMenu = (e) => {
        let { currentUser: t } = this.props;
        null != t &&
            (0, E.L3)(e, async () => {
                let { default: e } = await Promise.all([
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
                    n.e(906470),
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
                    n.e(923981),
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
                    n.e(593932),
                    n.e(674248),
                    n.e(228263),
                    n.e(533781),
                    n.e(493888),
                    n.e(328276),
                    n.e(461815),
                    n.e(524434),
                    n.e(653294),
                    n.e(672402),
                    n.e(226229),
                    n.e(118994),
                    n.e(516497),
                    n.e(24774),
                    n.e(326794),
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
                    n.e(102717),
                    n.e(458855),
                    n.e(305161),
                    n.e(746470),
                    n.e(923556),
                    n.e(17256),
                    n.e(849071),
                    n.e(226867),
                    n.e(754366),
                    n.e(657682),
                    n.e(600336),
                    n.e(535413),
                    n.e(172413),
                    n.e(145006),
                    n.e(954811),
                    n.e(239502),
                    n.e(38956),
                    n.e(684119),
                    n.e(934081),
                    n.e(880186),
                    n.e(302458),
                    n.e(732130),
                    n.e(102137),
                    n.e(655282),
                    n.e(375971),
                    n.e(792818),
                    n.e(861161),
                    n.e(579958),
                    n.e(27612),
                    n.e(770248),
                    n.e(657266),
                    n.e(622074),
                    n.e(438208),
                    n.e(903758),
                    n.e(614866),
                    n.e(96922),
                    n.e(292699),
                    n.e(906079),
                    n.e(731013),
                    n.e(531521),
                    n.e(509292),
                    n.e(446860),
                    n.e(28636),
                    n.e(24312),
                    n.e(622936),
                    n.e(216947),
                    n.e(301850),
                    n.e(926787),
                    n.e(870423),
                    n.e(94233),
                    n.e(464838),
                    n.e(52317),
                    n.e(40074),
                    n.e(733814),
                    n.e(84961),
                    n.e(377476),
                    n.e(874899),
                    n.e(746309),
                    n.e(883221),
                    n.e(97585),
                    n.e(66462),
                    n.e(214566),
                    n.e(109917),
                    n.e(727797),
                    n.e(368991),
                    n.e(272807),
                    n.e(593779),
                    n.e(65206),
                    n.e(574858),
                    n.e(656997),
                    n.e(828849),
                    n.e(74886),
                    n.e(143882),
                    n.e(944121),
                    n.e(114785),
                    n.e(817940),
                    n.e(643363),
                    n.e(980902),
                    n.e(157771),
                    n.e(648197),
                    n.e(43853),
                    n.e(102170),
                    n.e(401071),
                    n.e(499273),
                    n.e(283543),
                    n.e(715958),
                    n.e(560042),
                    n.e(824992),
                    n.e(977663),
                    n.e(562255),
                    n.e(564787),
                    n.e(769590),
                    n.e(674),
                    n.e(161411),
                    n.e(966268),
                    n.e(72322),
                    n.e(683084),
                    n.e(927808),
                    n.e(273298),
                    n.e(217047),
                    n.e(602096),
                    n.e(365166),
                    n.e(716860),
                    n.e(28320),
                    n.e(150183),
                    n.e(394692),
                    n.e(272788),
                    n.e(91003),
                    n.e(3445),
                    n.e(465071),
                    n.e(595944),
                    n.e(279626),
                    n.e(859516),
                    n.e(903731),
                    n.e(181166),
                    n.e(636527),
                    n.e(257182),
                    n.e(535918),
                    n.e(49571),
                    n.e(577885),
                    n.e(643167),
                    n.e(280999),
                    n.e(391384),
                    n.e(242967),
                    n.e(557729),
                    n.e(537014),
                    n.e(693615),
                    n.e(363750),
                    n.e(28420),
                    n.e(477550),
                    n.e(71930),
                    n.e(97191),
                    n.e(385504),
                    n.e(310994),
                    n.e(770720),
                    n.e(195830),
                    n.e(219472),
                    n.e(524620),
                    n.e(16651),
                    n.e(846582),
                    n.e(53719),
                    n.e(474677),
                    n.e(992535),
                    n.e(317383),
                    n.e(319056),
                    n.e(955410),
                    n.e(868052),
                    n.e(106980),
                    n.e(974969),
                    n.e(486932),
                    n.e(114386),
                    n.e(179028),
                    n.e(118556),
                    n.e(899719),
                    n.e(553489),
                    n.e(120239),
                    n.e(213217),
                    n.e(951540),
                    n.e(833298),
                    n.e(527302),
                    n.e(423538),
                    n.e(700572),
                    n.e(14775),
                    n.e(915213),
                    n.e(530166),
                    n.e(665509),
                    n.e(70379),
                    n.e(417333),
                    n.e(513677),
                    n.e(503376),
                    n.e(494822),
                    n.e(214663),
                    n.e(926132),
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
                    n.e(399082),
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
                    n.e(391763),
                    n.e(21921),
                    n.e(572963),
                    n.e(811310),
                    n.e(763096),
                    n.e(942724),
                    n.e(161275),
                    n.e(761253),
                    n.e(844780),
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
                    n.e(571210),
                    n.e(521930),
                    n.e(203930),
                    n.e(166495),
                    n.e(890440),
                    n.e(308555),
                    n.e(885434),
                    n.e(599201),
                    n.e(586127),
                    n.e(508371),
                    n.e(854622),
                    n.e(188379),
                    n.e(344502),
                    n.e(836863),
                    n.e(179049),
                    n.e(88342),
                    n.e(37977),
                    n.e(606949),
                    n.e(655708),
                    n.e(470068),
                    n.e(146070),
                    n.e(867767),
                    n.e(375441),
                    n.e(783276),
                    n.e(590365),
                    n.e(647177),
                    n.e(989088),
                    n.e(600607),
                    n.e(136149),
                    n.e(688047),
                    n.e(870663),
                    n.e(817989),
                    n.e(88599),
                    n.e(311802),
                    n.e(668802),
                    n.e(177102),
                    n.e(698965),
                    n.e(203589),
                    n.e(147626),
                    n.e(613867),
                    n.e(741678),
                    n.e(689393),
                    n.e(727779),
                    n.e(412743),
                    n.e(631358),
                    n.e(717602),
                    n.e(644193),
                    n.e(459414),
                    n.e(437065),
                    n.e(891585),
                    n.e(636373),
                    n.e(570673),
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
                    n.e(987478),
                    n.e(782969),
                    n.e(265914),
                    n.e(704727),
                    n.e(374916),
                    n.e(235313),
                    n.e(248330),
                    n.e(803332),
                    n.e(373004),
                    n.e(13974),
                    n.e(938149),
                    n.e(408362),
                    n.e(490188),
                    n.e(480436),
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
                    n.e(288738),
                    n.e(936614),
                    n.e(938813),
                    n.e(996868),
                    n.e(908834),
                    n.e(368062),
                    n.e(252552),
                    n.e(667092),
                    n.e(608032),
                    n.e(859991),
                    n.e(676156),
                    n.e(77473),
                    n.e(709371),
                    n.e(599719),
                    n.e(258398),
                    n.e(603998),
                    n.e(823300),
                    n.e(547801),
                    n.e(916758),
                    n.e(390213),
                    n.e(579245),
                    n.e(356664),
                    n.e(194667),
                    n.e(538513),
                    n.e(677420),
                    n.e(186212),
                    n.e(325047),
                    n.e(490010),
                    n.e(531741),
                    n.e(652212),
                    n.e(919726),
                    n.e(152377),
                    n.e(691671),
                    n.e(415545),
                    n.e(465157),
                    n.e(660249),
                    n.e(440142),
                    n.e(939171),
                    n.e(612287),
                    n.e(720064),
                    n.e(733416),
                    n.e(658216),
                    n.e(550033),
                    n.e(305557),
                    n.e(321640),
                    n.e(938579),
                    n.e(36227),
                    n.e(144141),
                    n.e(935948),
                    n.e(226863),
                    n.e(692513),
                    n.e(93907),
                    n.e(944801),
                    n.e(295175),
                    n.e(848625),
                    n.e(92295),
                    n.e(460773),
                    n.e(458886),
                    n.e(356675),
                    n.e(458273),
                    n.e(208018),
                    n.e(589916),
                    n.e(163069),
                    n.e(883952),
                    n.e(159957),
                    n.e(739840),
                    n.e(90085),
                    n.e(387530),
                    n.e(984105),
                    n.e(229666),
                    n.e(896804),
                    n.e(414591),
                    n.e(652111),
                    n.e(968763),
                    n.e(581292),
                    n.e(838056),
                    n.e(923934),
                    n.e(229292),
                    n.e(443643),
                    n.e(741111),
                    n.e(411353),
                    n.e(745267),
                    n.e(215920),
                    n.e(536973),
                    n.e(603303),
                    n.e(298107),
                    n.e(144179),
                    n.e(144989),
                    n.e(954289),
                    n.e(295998),
                    n.e(626198),
                    n.e(258709),
                    n.e(508829),
                    n.e(480945),
                    n.e(437961),
                    n.e(780611),
                    n.e(201243),
                    n.e(9205),
                    n.e(141049),
                    n.e(97009),
                    n.e(228850),
                    n.e(469853),
                    n.e(819193),
                    n.e(276297),
                    n.e(365011),
                    n.e(720045),
                    n.e(528384),
                    n.e(83835),
                    n.e(269786),
                    n.e(568881),
                    n.e(472789),
                    n.e(113945),
                    n.e(527687),
                    n.e(803191),
                    n.e(867541),
                    n.e(78601),
                    n.e(780407),
                    n.e(908081),
                    n.e(687142),
                    n.e(950535),
                    n.e(671367),
                    n.e(465928),
                    n.e(164519),
                    n.e(914248),
                    n.e(886913),
                    n.e(342234),
                    n.e(81189),
                    n.e(294607),
                    n.e(899202),
                    n.e(137937),
                    n.e(892759),
                    n.e(760989),
                    n.e(200203),
                    n.e(675367),
                    n.e(973819),
                    n.e(170417),
                    n.e(904774),
                    n.e(86293),
                    n.e(726294),
                    n.e(559754),
                    n.e(168768),
                    n.e(624643),
                    n.e(124647),
                    n.e(15428),
                    n.e(151081),
                    n.e(350949),
                    n.e(829260),
                    n.e(277016),
                    n.e(396325),
                    n.e(781949),
                    n.e(384794),
                    n.e(517149),
                    n.e(922606),
                    n.e(627069),
                    n.e(965061),
                    n.e(604336),
                    n.e(574678),
                    n.e(26001),
                    n.e(469709),
                    n.e(555732),
                    n.e(321243),
                    n.e(142512),
                    n.e(368684),
                    n.e(800916),
                    n.e(512162),
                    n.e(866008),
                    n.e(163918),
                    n.e(228590),
                    n.e(761525),
                    n.e(273937),
                    n.e(742726),
                    n.e(377663),
                    n.e(341701),
                    n.e(830873),
                    n.e(31366),
                    n.e(749736),
                    n.e(897073),
                    n.e(575227),
                    n.e(468083),
                    n.e(563075),
                    n.e(401980),
                    n.e(369501),
                    n.e(548730),
                    n.e(39689),
                    n.e(127659),
                    n.e(871467),
                    n.e(788976),
                    n.e(51892),
                    n.e(841838),
                    n.e(695221),
                    n.e(795752),
                    n.e(946430),
                    n.e(146149),
                    n.e(612449),
                    n.e(570226),
                    n.e(124916),
                    n.e(396854),
                    n.e(998882),
                    n.e(303710),
                    n.e(525499),
                    n.e(79216),
                    n.e(906550),
                    n.e(545006),
                    n.e(419360),
                    n.e(10622),
                    n.e(949013),
                    n.e(202669),
                    n.e(860003),
                    n.e(645830),
                    n.e(960816),
                    n.e(916519),
                    n.e(954310),
                    n.e(587732),
                    n.e(642761),
                    n.e(501888),
                    n.e(733771),
                    n.e(36509),
                    n.e(87729),
                    n.e(271203),
                    n.e(946039),
                    n.e(799657),
                    n.e(966598),
                    n.e(995602),
                    n.e(499353),
                    n.e(297663),
                    n.e(102657),
                    n.e(859859),
                    n.e(961246),
                    n.e(220803),
                    n.e(228011),
                    n.e(176952),
                    n.e(358775),
                    n.e(979522),
                    n.e(186799),
                    n.e(261770),
                    n.e(96200),
                    n.e(569468),
                    n.e(263587),
                    n.e(886492),
                    n.e(360536),
                    n.e(686774),
                    n.e(165908),
                    n.e(759174),
                    n.e(175284),
                    n.e(631262),
                    n.e(269442),
                    n.e(983947),
                    n.e(101851),
                    n.e(944727),
                    n.e(350681),
                    n.e(956814),
                    n.e(705871),
                    n.e(527462),
                    n.e(186546),
                    n.e(168031),
                    n.e(798394),
                    n.e(600827),
                    n.e(28245),
                    n.e(384820),
                    n.e(932011),
                    n.e(447975),
                    n.e(156132),
                    n.e(154168),
                    n.e(1078),
                    n.e(774542),
                    n.e(506627),
                    n.e(443256),
                    n.e(340346),
                    n.e(888205),
                    n.e(373566),
                    n.e(744630),
                    n.e(815057),
                    n.e(991531),
                    n.e(818066),
                    n.e(666601),
                    n.e(702846),
                    n.e(521331),
                    n.e(762975),
                    n.e(213520),
                    n.e(54377),
                    n.e(363237),
                    n.e(815330),
                    n.e(515497),
                    n.e(523638),
                    n.e(363508),
                    n.e(420912),
                    n.e(864926),
                    n.e(450541),
                    n.e(647999),
                    n.e(465574),
                    n.e(679700),
                    n.e(195316),
                    n.e(195782),
                    n.e(659624),
                    n.e(262720),
                    n.e(454085),
                    n.e(483518),
                    n.e(531997),
                    n.e(649351),
                    n.e(798384),
                    n.e(787462),
                    n.e(986629),
                    n.e(943534),
                    n.e(124564),
                    n.e(918339),
                    n.e(809940),
                    n.e(313052),
                    n.e(639721),
                    n.e(419631),
                    n.e(82384),
                    n.e(903820),
                    n.e(876892),
                    n.e(334624),
                    n.e(819305),
                    n.e(816799),
                    n.e(492618),
                    n.e(881930),
                    n.e(873084),
                    n.e(352351),
                    n.e(892858),
                    n.e(311525),
                    n.e(864353),
                    n.e(671710),
                    n.e(830224),
                    n.e(499240),
                    n.e(483102),
                    n.e(704457),
                    n.e(580890),
                    n.e(902552),
                    n.e(689588),
                    n.e(990080),
                    n.e(604513),
                    n.e(118558),
                    n.e(701384),
                    n.e(524084),
                    n.e(11647),
                    n.e(600339),
                    n.e(451449),
                    n.e(44264),
                    n.e(444790),
                    n.e(925253),
                    n.e(266590),
                    n.e(947439),
                    n.e(968602),
                    n.e(365230),
                    n.e(257806),
                    n.e(983058),
                    n.e(745528),
                    n.e(684595),
                    n.e(166182),
                    n.e(817468),
                    n.e(87641),
                    n.e(322783),
                    n.e(770112),
                    n.e(379937),
                    n.e(126387),
                    n.e(613306),
                    n.e(939081),
                    n.e(874913),
                    n.e(488292),
                    n.e(710569),
                    n.e(569940),
                    n.e(927609),
                    n.e(869387),
                    n.e(211163),
                    n.e(993720),
                    n.e(936475),
                    n.e(654658),
                    n.e(176144),
                    n.e(745403),
                    n.e(654624),
                    n.e(445254),
                    n.e(406132),
                    n.e(809548),
                    n.e(543456),
                    n.e(96857),
                ]).then(n.bind(n, 230016));
                return (t) =>
                    (0, i.jsx)(e, { ...t, onClose: E.Z_, onInteraction: (0, V.s)("UserSettingsMenu", M.A.ACCOUNT) });
            });
    };
    audioOnInteractionHandler = (0, V.s)("AudioDeviceMenu", M.A.ACCOUNT);
    handleInputAudioContextMenu = (e, t) => {
        (this.dismissTooltips(),
            (0, E.L3)(e, async () => {
                let { default: e } = await Promise.all([n.e(360536), n.e(678827)]).then(n.bind(n, 385318));
                return () => {
                    let { enabledInputProfiles: n } = (0, iV.d)({ location: "Account" });
                    return (0, i.jsx)(P.f5, {
                        value: t,
                        children: (0, i.jsx)(e, {
                            onClose: E.Z_,
                            renderInputDevices: !0,
                            renderInputProfiles: n.length > 0,
                            renderInputVolume: !0,
                            minimal: !0,
                            onInteraction: this.audioOnInteractionHandler,
                        }),
                    });
                };
            }));
    };
    handleOutputAudioContextMenu = (e, t) => {
        (this.dismissTooltips(),
            (0, E.L3)(e, async () => {
                let { default: e } = await Promise.all([n.e(360536), n.e(678827)]).then(n.bind(n, 385318));
                return () =>
                    (0, i.jsx)(P.f5, {
                        value: t,
                        children: (0, i.jsx)(e, {
                            onClose: E.Z_,
                            renderOutputDevices: !0,
                            renderOutputVolume: !0,
                            minimal: !0,
                            onInteraction: this.audioOnInteractionHandler,
                        }),
                    });
            }));
    };
    handleMouseEnter = () => {
        this.setState({ hovered: !0 });
    };
    handleMouseLeave = () => {
        this.setState({ hovered: !1 });
    };
    handleMouseEnterMute = () => {
        (this.setState({ hoveringOnMute: !0, shouldShowSpeakingWhileMutedTooltip: !1 }),
            this.speakingWhileMutedTooltipTimeout.stop());
    };
    handleMouseLeaveMute = () => {
        this.setState({ hoveringOnMute: !1 });
    };
    dismissSpeakingWhileMutedTooltip = () => {
        (this.setState({ shouldShowSpeakingWhileMutedTooltip: !1 }), this.speakingWhileMutedTooltipTimeout.stop());
    };
    dismissTooltips = () => {
        (this.props.onDismissDeviceChangedTooltip?.(), this.dismissSpeakingWhileMutedTooltip());
    };
    handleOccludedChanged = () => {
        let { occluded: e } = this.props;
        e && this.setState({ shouldShowNametagTooltip: !1, shouldShowSpeakingWhileMutedTooltip: !1 });
    };
    handleSpeakingWhileMutedChanged = () => {
        let { selfMute: e, speakingWhileMuted: t, occluded: n, deviceChangedTooltipType: i } = this.props,
            { hoveringOnMute: l } = this.state,
            r =
                void 0 === this.lastSpeakingWhileMutedNotificationTime ||
                performance.now() - this.lastSpeakingWhileMutedNotificationTime > rW;
        t
            ? !l &&
              e &&
              !n &&
              r &&
              null == i &&
              this.setState({ shouldShowSpeakingWhileMutedTooltip: !0 }, () => {
                  ((this.lastSpeakingWhileMutedNotificationTime = performance.now()),
                      this.speakingWhileMutedTooltipTimeout.start(rH, () =>
                          this.setState({ shouldShowSpeakingWhileMutedTooltip: !1 }),
                      ));
              })
            : (this.setState({ shouldShowSpeakingWhileMutedTooltip: !1 }),
              this.speakingWhileMutedTooltipTimeout.stop());
    };
    renderStatus() {
        let { hovered: e } = this.state,
            {
                activities: t,
                applicationStream: n,
                currentUser: l,
                status: r,
                userTag: a,
                voiceChannel: s,
            } = this.props;
        if (null == l) return null;
        if ((0, T.A)({ activities: t, status: r, applicationStream: n, voiceChannel: s }))
            return (0, i.jsxs)(O.A, {
                hoverText: a,
                forceHover: e,
                children: [
                    (0, i.jsx)(A.A, { children: nN.Ay.humanizeStatus(r) }),
                    (0, i.jsx)(y.A, {
                        user: l,
                        activities: t,
                        applicationStream: n,
                        voiceChannel: s,
                        textClassName: rB.XD,
                        hideTooltip: !0,
                    }),
                ],
            });
        let o = t?.find((e) => {
            let { type: t } = e;
            return t === u.$.CUSTOM_STATUS;
        });
        return null != o
            ? (0, i.jsxs)(O.A, {
                  hoverText: a,
                  forceHover: e,
                  children: [
                      (0, i.jsx)(A.A, { children: nN.Ay.humanizeStatus(r) }),
                      (0, i.jsx)(ea.A, { activity: o, emojiClassName: rB.Zg, className: rB.WO }),
                  ],
              })
            : null != r && r !== ei.clD.UNKNOWN && l.hasUniqueUsername()
              ? (0, i.jsx)(O.A, {
                    hoverText: a,
                    forceHover: e,
                    children: (0, i.jsx)(R, { text: nN.Ay.humanizeStatus(r) }),
                })
              : a;
    }
    renderNameTag = (e) => {
        let { currentUser: t, username: n } = this.props;
        return null == t
            ? null
            : (0, i.jsxs)(i.Fragment, {
                  children: [
                      (0, i.jsx)("div", {
                          className: rB.eW,
                          children: (0, i.jsx)(i8.A, {
                              className: a()({ [rB.e8]: null != e }),
                              children: (0, i.jsx)(ec.A, {
                                  userName: n,
                                  displayNameStyles: e,
                                  effectDisplayType: this.state.hovered ? eu.G.ANIMATED : eu.G.STATIC,
                                  loop: !0,
                                  inProfile: !0,
                              }),
                          }),
                      }),
                      (0, i.jsx)("div", {
                          className: rB.XP,
                          children: (0, i.jsx)(i5.A, { children: this.renderStatus() }),
                      }),
                  ],
              });
    };
    renderNameZone(e) {
        let {
            badgeDirectoryNuxPopoverVariant: t,
            currentUser: n,
            dismissibleContents: l,
            isOrbchievementsEnabled: r,
        } = this.props;
        return null == n
            ? null
            : (0, i.jsx)(lO, {
                  guildId: this.props.selectedGuildId ?? null,
                  currentUser: n,
                  targetElementRef: this.avatarWithPopoutRef,
                  badgeDirectoryNuxPopoverVariant: t,
                  additionalDCs: l.avatar,
                  isOrbchievementsEnabled: r,
                  children: (0, i.jsx)(rK, {
                      ...this.props,
                      ref: this.avatarWithPopoutRef,
                      handleMouseLeave: this.handleMouseLeave,
                      renderNameTag: this.renderNameTag,
                      "data-jump-section": e["data-jump-section"],
                  }),
              });
    }
    render() {
        let { currentUser: e, nameplate: t, voiceChannel: n, isQuestBarEmpty: l, isListenAlongVisible: r } = this.props,
            s = this.state.hovered;
        return null == e
            ? null
            : (0, i.jsx)(C.sk, {
                  children: (e) =>
                      (0, i.jsxs)("div", {
                          ref: this.containerRef,
                          className: a()(rB.kL, { [rB.UG]: null != n, [rB.bc]: !l, [rB.G5]: r }),
                          onMouseEnter: this.handleMouseEnter,
                          onMouseLeave: this.handleMouseLeave,
                          children: [
                              (0, i.jsx)(J.A, { nameplate: t, hovered: s, placement: Z.u.ACCOUNT }),
                              this.renderNameZone(e),
                              (0, i.jsx)(rq, {
                                  ...this.props,
                                  ...this.state,
                                  accountContainerRef: this.containerRef,
                                  handleMouseEnterMute: this.handleMouseEnterMute,
                                  handleMouseLeaveMute: this.handleMouseLeaveMute,
                                  handleToggleSelfMute: this.handleToggleSelfMute,
                                  handleToggleSelfDeaf: this.handleToggleSelfDeaf,
                                  handleInputAudioContextMenu: this.handleInputAudioContextMenu,
                                  handleOutputAudioContextMenu: this.handleOutputAudioContextMenu,
                                  handleOpenAccountSettings: this.handleOpenAccountSettings,
                                  handleOpenSettingsContextMenu: this.handleOpenSettingsContextMenu,
                                  dismissTooltips: this.dismissTooltips,
                              }),
                          ],
                      }),
              });
    }
}
function rq(e) {
    let {
            selfDeaf: t,
            selfMute: n,
            awaitingRemote: r,
            serverMute: a,
            serverDeaf: s,
            suppress: o,
            shouldShowSpeakingWhileMutedTooltip: u,
            webBuildOverride: c,
            handleMouseEnterMute: d,
            handleMouseLeaveMute: m,
            handleToggleSelfDeaf: f,
            handleToggleSelfMute: p,
            handleInputAudioContextMenu: g,
            handleOutputAudioContextMenu: h,
            handleOpenAccountSettings: A,
            handleOpenSettingsContextMenu: C,
            dismissibleContents: v,
            occluded: E,
            nameplate: x,
            accountContainerRef: _,
            deviceChangedTooltipType: b,
            dismissTooltips: T,
            speaking: y,
        } = e,
        S = (0, X.K)(x);
    function N() {
        let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return (0, i.jsx)(rF, {
            webBuildOverride: c,
            onClick: A,
            onContextMenu: C,
            dismissibleContents: [...v.settings, ...e],
            iconForeground: null != x ? rB.t4 : void 0,
            nameplate: x,
        });
    }
    return (0, i.jsxs)("div", {
        className: rB.Uo,
        style: S,
        children: [
            (0, i.jsx)(l0, {
                accountContainerRef: _,
                selfMute: n,
                serverMute: a,
                suppress: o,
                awaitingRemote: r,
                onMouseEnter: d,
                onMouseLeave: m,
                onClick: p,
                onContextMenu: g,
                iconForeground: null != x ? rB.t4 : void 0,
                nameplate: x,
                shouldShowSpeakingWhileMutedTooltip: u,
                shouldShowInputDeviceChangedTooltip: !u && "input" === b,
                dismissTooltips: T,
                speaking: y,
            }),
            (0, i.jsx)(lV, {
                selfDeaf: t,
                serverDeaf: s,
                onClick: f,
                onContextMenu: h,
                awaitingRemote: r,
                iconForeground: null != x ? rB.t4 : void 0,
                nameplate: x,
                shouldShowOutputDeviceChangedTooltip: "output" === b,
                dismissTooltips: T,
            }),
            null != I.hE
                ? (0, i.jsx)(l.Suspense, { fallback: N(), children: (0, i.jsx)(I.hE, { occluded: E, children: N }) })
                : N(),
        ],
    });
}
function rQ(e) {
    let t = (0, c.bG)([i$.A], () => null != i$.A.getChannelId()),
        n = (0, eC.Py)(e),
        i = l.useRef(new m.Ep()),
        [r, a] = l.useState(!1);
    l.useEffect(() => {
        t &&
            n &&
            (a(!0),
            i.current.start(rz, () => {
                a(!1);
            }));
    }, [t, n]);
    let s = l.useCallback(() => {
        (a(!1), i.current.stop());
    }, []);
    return (
        (0, b.l0)(() => {
            i.current.stop();
        }),
        { shouldShowTooltip: r, dismissTooltip: s }
    );
}
function r$() {
    let e = (0, c.bG)([ew.default], () => ew.default.getCurrentUser()),
        t = (0, c.bG)([em.default], () => em.default.getId()),
        {
            activities: n,
            streaming: r,
            status: a,
        } = (0, c.cf)([ig.A], () => {
            let e = ig.A.getActivities();
            return {
                activities: e,
                streaming:
                    null !=
                    e.find((e) => {
                        let { type: t } = e;
                        return t === u.$.STREAMING;
                    }),
                status: ig.A.getStatus(),
            };
        }),
        s = (0, c.bG)([iz.A], () => iz.A.getAnyStreamForUser(t)),
        m = (0, _.A)({ userId: t }),
        f = (0, c.bG)([iR.A], () => iR.A.isUserPlayingSounds(t)),
        p = (0, c.bG)([iZ.A], () => iZ.A.getVoiceVolume(t)),
        g = nN.Ay.useUserTag(e, { decoration: "never" }),
        h = (0, c.bG)([i$.A, iK.A], () => {
            let e = i$.A.getChannelId();
            return null != e ? iK.A.getChannel(e) : null;
        }),
        { mute: A, selfMute: C, suppress: E } = (0, iW.A)(h),
        { selfDeaf: x, deaf: b } = (0, iH.A)(h),
        T = (0, c.bG)([L.A], () => ((0, D.kK)() ? L.A.getCurrentBuildOverride().overrides?.discord_web : null)),
        y = (0, c.bG)(
            [iQ.Ay, iJ.A],
            () => {
                var e;
                return (
                    iQ.Ay.getSpeakingWhileMuted() &&
                    ((e = null != h ? iJ.A.getVoiceStateForChannel(h.id) : null),
                    !(E || e?.mute) && (!h?.isGuildStageVoice() || (0, U.eY)(e) === U.zF.ON_STAGE))
                );
            },
            [h, E],
        ),
        I = (0, c.bG)([w.A], () => w.A.isFullscreenInContext()),
        S = (0, c.bG)([iq.A], () => iq.A.hasLayers()),
        N = (0, v.re)(v.DX) || S || i2.P.isDisallowPopupsSet() || I,
        j = (0, c.bG)([ed.default], () => null != ed.default.getAwaitingRemoteSessionInfo()),
        R = (0, c.bG)([iX.A], () => iX.A.getGuildId()),
        O = e?.avatarDecoration,
        G = (0, q.A)(O),
        F = nN.Ay.useName(e) ?? "",
        { analyticsLocations: B } = (0, P.Ay)(M.A.ACCOUNT),
        V = (0, $.r)({ user: e, guildId: void 0 }),
        { isQuestBarEmpty: Y } = (0, ij.c9)(),
        Q = (0, c.bG)([iO.A, ew.default, iY.A], () => {
            let e,
                t = iO.A.getSyncingWith(),
                n = iO.A.getActivity(),
                i = [];
            return (
                null != t ? (e = t.partyId) : null != n && null != n.party && null != n.party.id && (e = n.party.id),
                null != e &&
                    (i = o()(Array.from(iY.A.getParty(e) ?? []))
                        .map((e) => ew.default.getUser(e))
                        .filter(ic.Vq)
                        .value()),
                i.length > 1
            );
        }),
        X = { avatar: [], settings: [] },
        Z = (0, nL.Hy)({ location: "Account" }) && !N,
        J = eA.A.useIsEligible(),
        ee = eh.A.coachmarkDismissibleContent,
        ea = (function (e) {
            var t;
            let n = (0, c.bG)([em.default], () => em.default.getId()),
                i = null != n && ef.default.age(n) >= eg.Cw,
                { enabled: l } = ((t = { location: e }), { enabled: ep.useConfig(t).enabled });
            return i && l;
        })("AccountCoachmark"),
        eo = (function (e) {
            let { enabled: t } = er.useConfig({ location: e }),
                n = (0, c.bG)(
                    [et.A],
                    () =>
                        !et.A.isFetching() &&
                        !et.A.getAccounts().some((e) => {
                            let { type: t } = e;
                            return el.has(t);
                        }),
                ),
                i = (0, c.bG)([en.A], () => en.A.hasConsented(ei.YAq.PERSONALIZATION));
            return t && n && i;
        })("AccountCoachmark"),
        eu = (0, es.GZ)("AccountCoachmark"),
        ec = (0, k.b)({ currentUserId: e?.id }),
        eC = (function (e) {
            let t = (0, W.Pr)(e),
                n = (0, H.HX)(d.M.BUILD_A_BEAR_INTRO),
                i = (0, z.xr)((e) => e.fullScreenLayers.some((e) => e.key === K.p)),
                r = l.useRef(i),
                [a, s] = l.useState(!1);
            return (
                l.useEffect(() => {
                    i !== r.current && ((r.current = i), i || s(!0));
                }, [i]),
                t && n && !i && a
            );
        })("AccountCoachmark"),
        ev = (function (e) {
            let t = (0, tc.sw)(),
                n = (0, c.bG)([td.Ay, iD.A], () => {
                    let { showPovClipsInGallery: e } = td.Ay.getSettings();
                    return Object.values(td.Ay.getClips()).some((t) => {
                        let n = null != t.applicationId ? (iD.A.getGame(t.applicationId) ?? null) : null;
                        return (0, iB.A)(t, n, e);
                    });
                }),
                { enabled: i } = iG.A.useConfig({ location: e }, { autoTrackExposure: t && n }),
                r = i && t && n,
                a = (0, c.bG)([em.default], () => em.default.getId());
            l.useEffect(() => {
                r && (0, iL.yO)((0, iF.A)(a));
            }, [r, a]);
            let s = (0, c.bG)(
                    [iw.A],
                    () => {
                        let e = iw.A.getUserProfile(a);
                        return null != e && (null != e.widgets || null == e.fetchError);
                    },
                    [a],
                ),
                o = (0, io.A)(a),
                u = s && !o.some((e) => e.type === ik.x.CLIPS_GALLERY) && !(0, iU.eH)(o);
            return r && u;
        })("AccountCoachmark");
    N ||
        (X.avatar.push(d.M.DISPLAY_NAME_STYLES_FLYWHEEL_COACHMARK),
        null != ec && X.avatar.push(d.M.BADGE_DIRECTORY_NUX_POPOVER),
        eC && X.avatar.push(d.M.BUILD_A_BEAR_RELAUNCH_COACHMARK),
        J && null != ee && X.settings.push(ee),
        ea && X.settings.push(d.M.GIFT_CARDS_HOLIDAY_MARKETING_COACHMARK),
        eo && X.settings.push(d.M.CONSOLE_CONNECTION_COACHMARK),
        eu && X.settings.push(d.M.CUSTOM_TYPING_INDICATOR_DESKTOP_MARKETING_POPOVER),
        ev && X.settings.push(d.M.CLIPS_PROFILE_WIDGET_NUX_POPOUT),
        X.settings.push(d.M.PRIVATE_PROFILE_COACHMARK));
    let { shouldShowTooltip: eE, dismissTooltip: ex } = rQ(lG.oh.AUDIO_INPUT),
        { shouldShowTooltip: e_, dismissTooltip: eb } = rQ(lG.oh.AUDIO_OUTPUT),
        eT = l.useMemo(() => (eE ? "input" : e_ ? "output" : void 0), [eE, e_]),
        ey = l.useCallback(
            (e) => {
                switch (e) {
                    case "input":
                        ex();
                        break;
                    case "output":
                        eb();
                }
            },
            [ex, eb],
        );
    return (0, i.jsx)(P.f5, {
        value: B,
        children: (0, i.jsx)(rY, {
            currentUser: e,
            username: F,
            activities: n,
            applicationStream: s,
            voiceChannel: h,
            dismissibleContents: X,
            badgeDirectoryNuxPopoverVariant: ec,
            isOrbchievementsEnabled: Z,
            userTag: g,
            occluded: N,
            selfDeaf: x,
            selfMute: C,
            serverDeaf: b,
            serverMute: A,
            speaking: m,
            playingSoundboard: f,
            voiceDb: p,
            speakingWhileMuted: y,
            status: a,
            streaming: r,
            suppress: E,
            webBuildOverride: T,
            awaitingRemote: j,
            nameplate: V,
            selectedGuildId: R,
            avatarDecoration: G,
            isQuestBarEmpty: Y,
            isListenAlongVisible: Q,
            deviceChangedTooltipType: eT,
            onDismissDeviceChangedTooltip: () => ey(eT),
        }),
    });
}
