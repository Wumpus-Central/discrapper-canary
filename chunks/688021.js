(n.d(t, { g: () => rB, A: () => rW }), n(321073));
var l = n(477900),
    i = n(582128),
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
    g = n(265872),
    h = n(939249),
    A = n(140735),
    C = n(312138);
if (221552 == n.j) var E = n(192308);
var x = n(442433),
    v = n(820284),
    _ = n(717558),
    b = n(964486),
    y = n(397244),
    T = n(755388),
    I = n(160808),
    S = n(156150),
    j = n(866323),
    N = n(120842);
function R(e) {
    let { text: t } = e,
        n = (0, j.p)(t, {
            from: { opacity: 0, transform: "translate3d(0, 107%, 0)" },
            enter: { opacity: 1, transform: "translate3d(0, 0, 0)" },
            config: { duration: 220, clamp: !0 },
        });
    return (0, l.jsx)("div", {
        className: N.k,
        children: n((e, t) => (0, l.jsx)(S.animated.div, { className: N.H, style: e, children: t })),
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
    V = n(258509),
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
    el = n(652215);
let ei = new Set([el.fg2.PLAYSTATION, el.fg2.PLAYSTATION_STAGING, el.fg2.XBOX]),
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
    eE = n(607399),
    ex = n(646514),
    ev = n(935154),
    e_ = n(780338);
if (221552 != n.j) var E = n(192308);
var eb = n(234103),
    ey = n(165862),
    eT = n(877784),
    eI = n(812993),
    eS = n(26137),
    ej = n(473935),
    eN = n(305866),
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
    return (0, l.jsx)("div", {
        className: eX.wE,
        children: (0, l.jsx)(ey.W, {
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
        [C, x] = i.useState(!1),
        v = i.useRef(null),
        _ = c ?? v,
        b = null != u,
        y = b && p,
        T = i.useCallback(() => {
            x(!0);
        }, []),
        I = i.useCallback(() => {
            (0, E.ue)() || f?.() || x(!1);
        }, [f]);
    function S() {
        return (0, l.jsxs)(l.Fragment, {
            children: [
                (0, l.jsx)("div", { className: eX.iA, children: (0, l.jsx)(r, { size: "xs", color: "currentColor" }) }),
                (0, l.jsxs)("div", {
                    className: eX.$H,
                    children: [
                        (0, l.jsxs)("div", {
                            children: [
                                (0, l.jsx)(eq.E, {
                                    color: "currentColor",
                                    variant: "body-sm/medium",
                                    className: eX.W1,
                                    children: a,
                                }),
                                (0, l.jsx)(eq.E, { color: "currentColor", variant: "body-xs/medium", children: s }),
                            ],
                        }),
                        o,
                    ],
                }),
            ],
        });
    }
    function j(e) {
        let t;
        return (
            (t = y
                ? (0, l.jsxs)(l.Fragment, {
                      children: [
                          (0, l.jsx)(h.D, { className: eX.ef, onClick: A, children: S() }),
                          (0, l.jsx)(h.D, {
                              className: eX.ap,
                              "aria-label": e$.intl.string(e$.t.PdRCRg),
                              ...e,
                              onClick: T,
                              children: (0, l.jsx)(eY.ChevronSmallRightIcon, { size: "xs", color: "currentColor" }),
                          }),
                      ],
                  })
                : b
                  ? (0, l.jsxs)(h.D, {
                        className: eX.ef,
                        ...e,
                        onClick: T,
                        children: [
                            S(),
                            (0, l.jsx)("div", {
                                className: eX.ap,
                                children: (0, l.jsx)(eY.ChevronSmallRightIcon, { size: "xs", color: "currentColor" }),
                            }),
                        ],
                    })
                  : (0, l.jsx)(h.D, { className: eX.ef, onClick: A, children: S() })),
            (0, l.jsx)("div", { ref: _, className: eX.jG, children: t })
        );
    }
    return b
        ? (0, l.jsx)("li", {
              className: eX.j$,
              onMouseEnter: T,
              onMouseLeave: I,
              children: (0, l.jsx)(g.Y, {
                  targetElementRef: d ?? _,
                  align: m,
                  spacing: 0,
                  renderPopout: u,
                  shouldShow: C,
                  onRequestClose: I,
                  children: j,
              }),
          })
        : (0, l.jsx)("li", { className: eX.j$, children: j() });
}
function e0(e) {
    let { children: t, "aria-label": n } = e;
    return (0, l.jsx)("ul", { "aria-label": n, children: t });
}
var e1 = n(719718),
    e2 = n(103254),
    e8 = n(796104),
    e6 = n(402102);
let e5 = {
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
        UNAVAILABLE: { availability: e6.u.UNAVAILABLE },
        NO_CHARACTER: { availability: e6.u.NO_CHARACTER },
        COMPACT_ASSETS: { compactAssets: !0 },
    },
    e3 = (0, n(196765).v)(() => ({ isNoCharacter: !1, isCompactAssets: !1 }));
var e7 = n(858899);
function e4(e, t) {
    (0, e7.P0)({ text: e, variant: "success" === t ? "success" : "critical" });
}
var e9 = n(130024);
function te(e, t, n) {
    return {
        id: e,
        label: t,
        action: () => {
            let e = (function () {
                let { isNoCharacter: e, isCompactAssets: t } = e3.getState();
                return { ...(e ? e5.NO_CHARACTER : {}), ...(t ? e5.COMPACT_ASSETS : {}) };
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
            (await (0, e8.sm)())
                ? e4(e$.intl.string(e$.t.i4jeWR), "success")
                : e4(e$.intl.string(e$.t.fEptJP), "failure");
        },
    },
    te("open-fake-data", e9.default.kPBZ5M, e5.FAKE_DATA),
    te("open-global-stats", e9.default.UwiUbM, e5.GLOBAL_STATS),
    te("open-zero-stats", e9.default.BYW9oX, e5.ZERO_STATS),
];
te("open-unavailable", e9.default["58TARv"], e5.UNAVAILABLE);
let tn = ["reset"];
var tl = n(171451),
    ti = n(641214);
function tr() {
    return (0, l.jsx)(eW.y, { type: eW.t.SPINNING_CIRCLE_SIMPLE, className: ti.u1, itemClassName: ti.$N });
}
function ta(e) {
    let { onClose: t } = e,
        n = (0, W.hF)("CheckpointUserStatusMenuItem"),
        i = (function (e) {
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
    return (0, l.jsx)(eJ, {
        icon: r ? tr : ez.ExperimentalCheckpointIcon,
        label: e$.intl.string(tl.default["8hclXY"]),
        sublabel: (0, l.jsx)("span", { className: ti.$B, children: e$.intl.string(tl.default.BFc4lY) }),
        onClick: async function () {
            (await (0, e2.D)("user_profile_account_popout"), t());
        },
        renderSubmenu:
            "off" !== n
                ? (e) => {
                      let { closePopout: n } = e;
                      return (0, l.jsx)(eZ, {
                          navId: "checkpoint-qa-submenu",
                          "aria-label": e$.intl.string(e9.default["9dS734"]),
                          className: ti.gn,
                          onClose: n,
                          children: i.map((e) =>
                              (0, l.jsx)(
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
    tE = n(625903),
    tx = n(404778),
    tv = n(516521),
    t_ = n(43990),
    tb = n(532624),
    ty = n(927813),
    tT = n(879631),
    tI = n(350535),
    tS = n(341923),
    tj = n(572164),
    tN = n(953932),
    tR = n(280483),
    tO = n(890856),
    tM = n(713517),
    tP = n(609174),
    tk = n(151184);
function tL(e) {
    let { onBeforeEdit: t, variant: n = "primary" } = e,
        r = (0, tP.Y_)(),
        { analyticsLocations: a } = (0, P.Ay)(),
        s = i.useCallback(
            (e) => {
                (e.stopPropagation(),
                    e.preventDefault(),
                    t?.(),
                    (0, tf.p)({ analyticsLocations: a, initialEditingClipId: r.id }));
            },
            [a, r, t],
        );
    return (0, l.jsx)(t_.$, {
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
let tB = i.memo(function (e) {
    let { clip: t, isNew: n, onClose: r, className: s } = e,
        o = i.useRef(null),
        u = (0, Y.Oc)(t),
        { isHoveringOrFocusing: c } = (0, tM.A)(o),
        { analyticsLocations: d } = (0, P.Ay)(),
        m = i.useCallback(() => {
            (r?.(), (0, tf.p)({ analyticsLocations: d, initialEditingClipId: t.id }));
        }, [d, t.id, r]);
    return (0, l.jsx)(tP.Cl, {
        clip: t,
        children: (0, l.jsx)(tO.s, {
            ref: o,
            "aria-label": e$.intl.string(e$.t.bt75uw),
            onClick: m,
            className: a()(tF.Z1, s),
            children: (0, l.jsx)("div", {
                ref: u,
                className: tF.xn,
                tabIndex: -1,
                children: (0, l.jsxs)(tU.d, {
                    isStatic: !0,
                    children: [
                        n &&
                            (0, l.jsx)("div", {
                                className: tF.Ad,
                                children: (0, l.jsx)(ek.E, { type: "new", variant: "primary" }),
                            }),
                        (0, l.jsxs)(tG.h, {
                            isVisible: c,
                            className: tF.Lw,
                            children: [
                                (0, l.jsxs)("div", {
                                    className: tF.mY,
                                    children: [(0, l.jsx)(tD.z, {}), (0, l.jsx)(tk.k, {})],
                                }),
                                (0, l.jsxs)("div", {
                                    className: tF.E_,
                                    children: [
                                        (0, l.jsx)(tL, { onBeforeEdit: r, variant: "overlay-secondary" }),
                                        (0, l.jsx)(tw.e, {}),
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
    tW = n(977715),
    tz = n(48127);
function tK(e) {
    let { onOpenGallery: t, onOpenSettings: n, onClose: r, setPopoutRef: s } = e;
    (0, tR.A)();
    let o = (0, Y.Zs)(r),
        u = i.useRef(null);
    (0, tp.tj)(u, { disable: o });
    let d = (0, c.yK)([td.Ay], () => Object.values(td.Ay.getClips())),
        m = (0, c.bG)([td.Ay], () => td.Ay.getSettings()),
        f = (0, c.bG)([td.Ay], () => td.Ay.getNewClipIds()),
        p = (0, tS.H)(),
        g = (0, c.bG)([td.Ay], () => td.Ay.getEnableAutoclipping()),
        h = (0, c.bG)([tb.Ay], () => tb.Ay.getKeybindForAction(el.hCu.SAVE_CLIP)),
        A = i.useCallback(
            (e) => {
                ((u.current = e), s?.(e));
            },
            [s],
        ),
        C = !m.showPovClipsInGallery,
        E = i.useMemo(() => {
            let e = d.filter((e) => e.type === tV.nQ.CLIP && "" !== e.thumbnail && (!C || !(0, tm.kD)(e)));
            return (e.sort((e, t) => t.createdAt - e.createdAt), e);
        }, [d, C]),
        x = i.useMemo(() => E.slice(0, 16), [E]),
        v = E.length > 16,
        _ = null != h ? tI.dI(h.shortcut, !0) : null,
        b = [
            (0, tT.$)(m.clipsLength / ty.A.Millis.SECOND),
            (0, tH.zr)(m.clipsQuality.resolution),
            e$.intl.formatToPlainString(e$.t.Qb44XH, { fps: m.clipsQuality.frameRate }),
        ];
    return (
        p && b.push(e$.intl.string(tW.default.XWkJoi)),
        (0, l.jsxs)("div", {
            ref: A,
            className: a()(tz.SW, { [tz.cB]: o }),
            "aria-hidden": o || void 0,
            inert: o,
            role: "dialog",
            "aria-label": e$.intl.string(e$.t.z2jK6X),
            children: [
                (0, l.jsxs)("div", {
                    className: tz.wx,
                    children: [
                        (0, l.jsxs)("div", {
                            className: tz.$,
                            children: [
                                (0, l.jsx)(tg.D, {
                                    variant: "heading-sm/semibold",
                                    color: "text-strong",
                                    children: e$.intl.string(e$.t.z2jK6X),
                                }),
                                null != _ && (0, l.jsx)(th.e, { className: tz.P, shortcut: _ }),
                            ],
                        }),
                        (0, l.jsxs)("div", {
                            className: tz.$s,
                            children: [
                                (0, l.jsx)(tA.m, {
                                    text: e$.intl.string(e$.t["3D5yo/"]),
                                    children: (0, l.jsx)(tC.K, {
                                        onClick: () => n(),
                                        icon: tE.SettingsIcon,
                                        size: "sm",
                                        variant: "icon-only",
                                        "aria-label": e$.intl.string(e$.t["3D5yo/"]),
                                    }),
                                }),
                                (0, l.jsx)(tA.m, {
                                    text: e$.intl.string(tW.default["55C2MH"]),
                                    children: (0, l.jsx)(tC.K, {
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
                (0, l.jsxs)("div", {
                    className: tz.ov,
                    children: [
                        b.map((e, t) =>
                            (0, l.jsxs)(
                                i.Fragment,
                                {
                                    children: [
                                        t > 0 && (0, l.jsx)("span", { className: tz.LO, children: "\u2022" }),
                                        (0, l.jsx)(eq.E, {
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
                            (0, l.jsx)(eq.E, {
                                variant: "body-xs/semibold",
                                color: g ? "text-strong" : "text-feedback-critical",
                                tag: "span",
                                className: tz.wS,
                                children: g ? e$.intl.string(tW.default.lTwKmt) : e$.intl.string(tW.default.GNDqtf),
                            }),
                    ],
                }),
                (0, l.jsx)(tx.c, {}),
                x.length > 0
                    ? (0, l.jsxs)(tv.Ch, {
                          className: tz.Vg,
                          fade: !0,
                          disableFocusRingScope: !0,
                          children: [
                              x.map((e) => (0, l.jsx)(tB, { clip: e, isNew: f.includes(e.id), onClose: r }, e.id)),
                              v &&
                                  (0, l.jsx)("div", {
                                      className: tz.qr,
                                      children: (0, l.jsx)(t_.$, {
                                          onClick: () => t(),
                                          text: e$.intl.string(tW.default["55C2MH"]),
                                          variant: "secondary",
                                          size: "sm",
                                      }),
                                  }),
                          ],
                      })
                    : (0, l.jsx)(tY, { keybindString: _ }),
            ],
        })
    );
}
function tY(e) {
    let { keybindString: t } = e,
        n = (0, tj.E)();
    return (0, l.jsxs)("div", {
        className: tz.p$,
        children: [
            (0, l.jsx)(eq.E, {
                variant: "body-md/medium",
                color: "text-default",
                className: tz.qO,
                children: e$.intl.string(tW.default.mjfghy),
            }),
            n
                ? null != t &&
                  (0, l.jsx)(eq.E, {
                      variant: "body-sm/medium",
                      color: "text-muted",
                      className: tz.CZ,
                      children: e$.intl.format(tW.default.y4zC7j, {
                          protipHook: (e) =>
                              (0, l.jsx)(
                                  eq.E,
                                  {
                                      variant: "body-sm/medium",
                                      color: "text-feedback-positive",
                                      tag: "span",
                                      children: e,
                                  },
                                  "protip",
                              ),
                          keybind: (0, l.jsx)(th.e, { shortcut: t }, "keybind"),
                      }),
                  })
                : (0, l.jsx)(tN.A, {}),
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
        u = i.useCallback(
            (e) => {
                (t(), (0, tf.p)({ analyticsLocations: a, initialEditingClipId: e }));
            },
            [a, t],
        ),
        d = i.useCallback(() => {
            (t(), (0, tu.openUserSettings)(to.WebUserSettings.CLIPS_PANEL));
        }, [t]);
    return r
        ? (0, l.jsx)(eJ, {
              action: "PRESS_CLIPS",
              icon: ts.ClipsIcon,
              label: e$.intl.string(e$.t.z2jK6X),
              trailing: o > 0 ? (0, l.jsx)(eI.hV, { count: o }) : null,
              onClick: () => u(),
              submenuTargetElementRef: n,
              submenuAlign: "bottom",
              shouldKeepSubmenuOpen: Y.zp,
              renderSubmenu: (e) => (0, l.jsx)(tK, { ...e, onOpenGallery: u, onOpenSettings: d, onClose: t }),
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
    t8 = n(789645),
    t6 = n(775602),
    t5 = n(832248),
    t3 = n(462887),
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
        let l = nt.VD[nt.sp[t]],
            i = new Date(e);
        if ((i.setMonth(i.getMonth() + l.tenureReqNumMonths), i.setHours(i.getHours() + 30), n > i.getTime()))
            if (n - i.getTime() < 6048e5) return l.id;
            else break;
    }
    return null;
}
let nl = {
        [nt.Ac.PREMIUM_TENURE_1_MONTH]: { dark: " #D76C1F, #F79C53", light: " #8E2A0B, #D4681C" },
        [nt.Ac.PREMIUM_TENURE_3_MONTH]: { dark: " #8F9E9E, #C0CBD1", light: " #53555F, #697979" },
        [nt.Ac.PREMIUM_TENURE_6_MONTH]: { dark: " #ED8200, #FFCE46", light: " #744400, #CC7000" },
        [nt.Ac.PREMIUM_TENURE_12_MONTH]: { dark: " #36AAFF, #7BE7CB", light: " #006394, #0089EB" },
        [nt.Ac.PREMIUM_TENURE_24_MONTH]: { dark: " #8670FF, #C2BDFF", light: " #5423CC, #8670FF" },
        [nt.Ac.PREMIUM_TENURE_36_MONTH]: { dark: " #009423, #67FF33", light: " #005C15, #009E25" },
        [nt.Ac.PREMIUM_TENURE_60_MONTH]: { dark: " #E83068, #FF8F70", light: " #881141, #DD1852" },
        [nt.Ac.PREMIUM_TENURE_72_MONTH]: { dark: " #829AE8, #DDB4FF, #A2D6FF", light: " #6881D4, #956CB8, #5491A0" },
    },
    ni = {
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
let na = i.lazy(() => Promise.all([n.e(969274), n.e(924832)]).then(n.bind(n, 748579)));
function ns() {
    let e = (0, c.bG)([t6.Ay], () => t6.Ay.useReducedMotion),
        t = (0, t5.A)((e) => e.shouldRenderTenureLevelUp),
        n = (function () {
            let e = nn(),
                t = (0, t3.M)((0, t7.Ay)());
            if (null == e) return null;
            let n = nl[e],
                l = ni[e],
                i = {
                    currentBadge: (0, t4.e0)(e),
                    currentBadgeTextGradient: t ? n?.dark : n?.light,
                    levelUpVideoSrc: t ? l?.dark : l?.light,
                },
                r = nt.sp.indexOf(e);
            if (r > 0) {
                let e = nt.sp[r - 1],
                    n = nl[e];
                ((i.prevBadge = (0, t4.e0)(e)), (i.prevBadgeTextGradient = t ? n?.dark : n?.light));
            }
            return i;
        })(),
        [r, a] = i.useState(null);
    return (null != n && null == r && a(n), e || !t || null == r) ? null : (0, l.jsx)(no, { levelUpData: r });
}
function no(e) {
    let { levelUpData: t } = e,
        n = i.useRef(null),
        r = i.useCallback(() => {
            t5.A.setState({ shouldRenderTenureLevelUp: !1 });
        }, []);
    return (0, l.jsx)(tp.Ok, {
        containerRef: n,
        children: (0, l.jsxs)("div", {
            className: nr.i,
            children: [
                (0, l.jsx)("div", {
                    className: nr.b,
                    children: (0, l.jsx)(tA.m, {
                        text: e$.intl.string(e$.t.cpT0Cq),
                        children: (0, l.jsx)(tC.K, {
                            icon: t8.XSmallIcon,
                            variant: "secondary",
                            size: "sm",
                            onClick: r,
                            "aria-label": e$.intl.string(e$.t.cpT0Cq),
                        }),
                    }),
                }),
                (0, l.jsx)(i.Suspense, { fallback: null, children: (0, l.jsx)(na, { levelUpData: t }) }),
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
    nE = n(559506),
    nx = n(646986),
    nv = n(494213),
    n_ = n(946356),
    nb = n(465829),
    ny = n(587168),
    nT = n(624479),
    nI = n(206845),
    nS = n(957565),
    nj = n(427262),
    nN = n(62119);
function nR(e) {
    let { user: t, isVisible: n } = e,
        { trackUserProfileAction: i } = (0, nd.NJ)();
    return nS.p5
        ? (0, l.jsx)(nI.A, {
              text: e$.intl.string(e$.t.y5MwJy),
              delay: 0,
              "aria-label": !1,
              copyValue: nj.Ay.getUserTag(t, { decoration: "never", identifiable: "always" }),
              onCopy: () => i({ action: "COPY_USERNAME" }),
              children: (e) =>
                  (0, l.jsx)(h.D, {
                      ...e,
                      className: a()(nN.c, { [nN.R]: n }),
                      "aria-label": e$.intl.string(e$.t.y5MwJy),
                      children: (0, l.jsx)(nT.CopyIcon, { size: "xs", color: "currentColor" }),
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
    i.useEffect(
        () => () => {
            nH.Ay.setUserOpenedWalletViaProfileDCF(!1);
        },
        [],
    );
    let { isHovered: d, onMouseEnter: m, onMouseLeave: f, setIsHovered: p, cancelTimers: A } = (0, nG.A)(0, 500),
        C = i.useCallback(() => {
            (0, E.ue)() || f();
        }, [f]),
        x = i.useRef(null),
        v = i.useRef(null),
        _ = i.useRef(null),
        b = i.useCallback(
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
    (i.useEffect(() => () => _.current?.disconnect(), []),
        i.useEffect(() => {
            if (d)
                return (document.addEventListener("mouseover", e), () => document.removeEventListener("mouseover", e));
            function e(e) {
                if ((0, E.ue)()) return;
                let t = (0, nD.vq)(e.target, Element) ? e.target : null,
                    n = t?.closest(`.${eX.j$}`);
                null != n && n !== x.current && (A(), p(!1));
            }
        }, [d, A, p]));
    let y = i.useRef(!1);
    i.useEffect(() => {
        d || (y.current = !1);
    }, [d]);
    let T = i.useCallback(() => {
            (y.current ||
                ((y.current = !0),
                (0, nF.Y)({
                    pageType: M.A.USER_PROFILE_ACCOUNT_POPOUT,
                    sectionType: M.A.ORB_WALLET,
                    ctaObject: M.A.ORB_WALLET_OPEN_FROM_PROFILE,
                })),
                m());
        }, [m]),
        I = (0, eQ.rE)({ action: "PRESS_ORBS", onClick: T });
    i.useEffect(() => {
        let e = n?.current,
            t = x.current;
        if (!r || null == e || null == t) return;
        function l() {
            if (null == e || null == t) return;
            let n = e.getBoundingClientRect(),
                l = t.getBoundingClientRect(),
                i = l.bottom + 24 - n.bottom,
                r = n.top - (l.top - 24);
            i > 0 ? (e.scrollTop += i) : r > 0 && (e.scrollTop -= r);
        }
        let i = requestAnimationFrame(l),
            a = new ResizeObserver(l);
        for (let t of (a.observe(e), Array.from(e.children))) a.observe(t);
        function s() {
            (a.disconnect(), clearTimeout(o));
        }
        let o = setTimeout(s, 3e3);
        return (
            e.addEventListener("wheel", s, { once: !0 }),
            e.addEventListener("pointerdown", s, { once: !0 }),
            () => {
                (cancelAnimationFrame(i),
                    s(),
                    e.removeEventListener("wheel", s),
                    e.removeEventListener("pointerdown", s));
            }
        );
    }, [r, n]);
    let S = i.useMemo(
            () =>
                null != o
                    ? e$.intl.format(e$.t["8xDISf"], { balance: String(o) })
                    : (0, l.jsx)(nU.n, { dotRadius: 3.5, themed: !0, className: nz.K }),
            [o],
        ),
        j = i.useMemo(
            () =>
                u === nH.Y0.NEW_ACHIEVEMENT
                    ? (0, l.jsx)(ek.E, { type: "new", variant: "primary" })
                    : u === nH.Y0.UNCLAIMED_ACHIEVEMENT
                      ? (0, l.jsx)(ek.E, { type: { text: e$.intl.string(e$.t.O13yhz) }, variant: "primary" })
                      : null,
            [u],
        ),
        N = i.useCallback(() => {
            (A(), p(!1), s());
        }, [A, p, s]),
        R = i.useCallback(
            (e) => {
                let { relatedTarget: t } = e;
                (0, nD.vq)(t, Node) && null != x.current && x.current.contains(t) && A();
            },
            [A],
        );
    return (0, l.jsx)("li", {
        ref: x,
        className: eX.j$,
        onMouseEnter: T,
        onMouseLeave: C,
        children: (0, l.jsx)(g.Y, {
            targetElementRef: t,
            align: "bottom",
            spacing: -16,
            renderPopout: () =>
                (0, l.jsx)("div", {
                    ref: b,
                    onMouseEnter: m,
                    onMouseLeave: R,
                    children: (0, l.jsx)(nW.vG, { onCloseWallet: N, returnRef: v, isProfilePopout: !0 }),
                }),
            shouldShow: d,
            onRequestClose: C,
            children: (e) =>
                (0, l.jsx)("div", {
                    className: eX.jG,
                    children: (0, l.jsxs)(h.D, {
                        innerRef: v,
                        className: eX.ef,
                        ...e,
                        onClick: I,
                        children: [
                            (0, l.jsx)("div", {
                                className: eX.iA,
                                children: (0, l.jsx)(nw.OrbsIcon, { color: "currentColor", size: "xs" }),
                            }),
                            (0, l.jsx)("div", {
                                className: eX.$H,
                                children: (0, l.jsx)("div", {
                                    children: (0, l.jsx)(eq.E, {
                                        color: "currentColor",
                                        variant: "body-sm/medium",
                                        className: eX.W1,
                                        children: S,
                                    }),
                                }),
                            }),
                            (0, l.jsxs)("div", {
                                className: a()(eX.ap, nz._),
                                children: [
                                    j,
                                    (0, l.jsx)(eY.ChevronSmallRightIcon, { size: "xs", color: "currentColor" }),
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
    n8 = n(129230),
    n6 = n(429707),
    n5 = n(274303),
    n3 = n(994125),
    n7 = n(347853),
    n4 = n(573879),
    n9 = n(559117),
    le = n(43105),
    lt = n(661439),
    ln = n(385113),
    ll = n(352003),
    li = n(429913),
    lr = n(334074),
    la = n(633075),
    ls = n(667049),
    lo = n(90165),
    lu = n(403362),
    lc = n(49999),
    ld = n(518477);
function lm(e) {
    let { targetElementRef: t, onClose: r } = e,
        [a, s] = i.useState(!1),
        o = (0, c.bG)([em.default], () => em.default.getId()),
        { eligibleApplications: u, markAsDismissed: m } = (function () {
            let e = (0, c.yK)([ln.A], () => ln.A.getFeaturedApplicationIds());
            ((0, ll.A)(e),
                i.useEffect(() => {
                    (0, lt.X)();
                }, []));
            let t = (0, c.bG)([em.default], () => em.default.getId()),
                n = (0, ls.A)(t),
                l = i.useMemo(() => n.filter((e) => e instanceof la.R), [n]),
                r = (0, li.A)(e),
                a = i.useMemo(() => r.filter(lu.Vq), [r]),
                s = (0, c.cf)([lo.A], () => {
                    let t = {};
                    for (let n of e) {
                        let e = a.find((e) => e.id === n)?.getCanonicalGameId();
                        null != e && (t[n] = lo.A.getLastPlayedDateTime(e));
                    }
                    return t;
                }),
                o = i.useMemo(() => {
                    let e = Date.now();
                    return a.filter((t) => {
                        if (l.some((e) => e.applicationId === t.id)) return !1;
                        let n = s[t.id];
                        return null != n && e - n < 7776e6;
                    });
                }, [a, l, s]),
                { eligibleToShow: u, markAsDismissed: m } = (0, lr.hj)({
                    applications: o,
                    dismissibleContent: d.M.APP_WIDGET_V2_PROFILE_UPSELL_COACHMARK,
                    cooldownConfig: lr.SH,
                });
            return {
                eligibleApplications: i.useMemo(() => o.filter((e) => u.includes(e.id)), [o, u]),
                markAsDismissed: m,
            };
        })();
    return ((0, i.useEffect)(() => {
        0 !== u.length &&
            Promise.all([
                n.e(728431),
                n.e(887141),
                n.e(488602),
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
                n.e(300641),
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
                n.e(638282),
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
                n.e(29159),
                n.e(910471),
                n.e(147662),
                n.e(813451),
                n.e(430858),
                n.e(364827),
                n.e(418646),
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
                n.e(752278),
                n.e(678157),
                n.e(755936),
                n.e(990067),
                n.e(385154),
                n.e(130795),
                n.e(313537),
                n.e(953665),
                n.e(397270),
                n.e(406222),
                n.e(761597),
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
                n.e(745959),
                n.e(858529),
                n.e(190335),
                n.e(481987),
                n.e(595653),
                n.e(958038),
                n.e(719466),
                n.e(832728),
                n.e(406174),
                n.e(27355),
                n.e(723625),
                n.e(913823),
                n.e(776273),
                n.e(713708),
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
                n.e(89190),
                n.e(952548),
                n.e(893917),
                n.e(889638),
                n.e(943780),
                n.e(782969),
                n.e(490188),
                n.e(229787),
                n.e(508469),
                n.e(493344),
                n.e(938813),
                n.e(252552),
                n.e(608032),
                n.e(823300),
                n.e(152377),
                n.e(77473),
                n.e(547801),
                n.e(440142),
                n.e(538513),
                n.e(677420),
                n.e(186212),
                n.e(325047),
                n.e(919726),
                n.e(415545),
                n.e(144472),
                n.e(851359),
                n.e(984105),
                n.e(414712),
                n.e(536973),
                n.e(144179),
                n.e(568881),
                n.e(908081),
                n.e(914248),
                n.e(829260),
                n.e(922606),
                n.e(965061),
                n.e(555732),
                n.e(671367),
                n.e(88239),
                n.e(469709),
                n.e(441602),
                n.e(228590),
                n.e(867541),
                n.e(401980),
                n.e(350949),
                n.e(134504),
                n.e(280098),
                n.e(946430),
                n.e(582486),
                n.e(906550),
                n.e(248985),
                n.e(704374),
                n.e(553683),
                n.e(181162),
                n.e(186546),
                n.e(915686),
                n.e(737797),
                n.e(571294),
                n.e(825650),
                n.e(966048),
                n.e(443256),
                n.e(247339),
                n.e(909063),
                n.e(114633),
                n.e(373566),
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
                n.e(859859),
                n.e(272887),
                n.e(291876),
                n.e(803410),
                n.e(235683),
                n.e(237946),
                n.e(550260),
                n.e(819445),
                n.e(69658),
                n.e(656962),
            ]).then(n.bind(n, 276224));
    }, [u.length]),
    0 === u.length)
        ? null
        : (0, l.jsx)(le.A, {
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
                      lc.i.USER_DISMISS,
                  ),
              actions: [
                  {
                      text: e$.intl.string(e$.t.VSLDly),
                      loading: a,
                      onClick: function () {
                          (s(!0),
                              (0, np.openUserProfileModal)({ userId: o, tabSection: ld.RP.WIDGETS })
                                  .then(() => {
                                      let e = u.map((e) => e.id);
                                      ((0, E.mM)(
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
                                                  n.e(984105),
                                                  n.e(555732),
                                                  n.e(906550),
                                                  n.e(181162),
                                                  n.e(915686),
                                                  n.e(737797),
                                                  n.e(720161),
                                                  n.e(291876),
                                                  n.e(360545),
                                              ]).then(n.bind(n, 414904));
                                              return (n) =>
                                                  (0, l.jsx)(t, {
                                                      ...n,
                                                      trackUserProfileEditAction: () => {},
                                                      highlightedApplicationIds: e,
                                                  });
                                          },
                                          { stackingBehavior: "stack" },
                                      ),
                                          m(
                                              u.map((e) => e.id),
                                              lc.i.TAKE_ACTION,
                                          ),
                                          r());
                                  })
                                  .finally(() => s(!1)));
                      },
                  },
              ],
          });
}
var lf = n(894768),
    lp = n(818348),
    lg = n(709516);
function lh() {
    let e = (0, c.bG)([lf.A], () => lf.A.getStatus()),
        t = (0, nj.MU)(e) ?? "",
        n = e === lp.cl.INVISIBLE || e === lp.cl.OFFLINE;
    return (0, l.jsxs)("div", {
        className: lg.k,
        children: [
            (0, l.jsxs)(A.A, { tag: "div", children: [e$.intl.string(e$.t.AHoLf4), ":"] }),
            t,
            t.length > 0 &&
                n &&
                (0, l.jsx)(tA.m, {
                    text: e$.intl.string(e$.t.L99HQm),
                    children: (0, l.jsx)(n0.CircleErrorIcon, {
                        size: "xs",
                        color: ex.A.colors.STATUS_WARNING,
                        "aria-label": e$.intl.string(e$.t.L99HQm),
                    }),
                }),
        ],
    });
}
var lA = n(146901),
    lC = n(827827);
let lE = [
        { duration: 15 * ty.A.Millis.MINUTE, label: () => e$.intl.string(e$.t["8ot6gv"]) },
        { duration: ty.A.Millis.HOUR, label: () => e$.intl.string(e$.t.UMWBZr) },
        { duration: 8 * ty.A.Millis.HOUR, label: () => e$.intl.string(e$.t.EpAXPC) },
        { duration: ty.A.Millis.DAY, label: () => e$.intl.string(e$.t["755t4q"]) },
        { duration: 3 * ty.A.Millis.DAY, label: () => e$.intl.string(e$.t["f3/1ch"]) },
        { duration: void 0, label: () => e$.intl.string(e$.t["46dqJY"]) },
    ],
    lx = "forever";
function lv(e) {
    let { status: t, currentStatus: n, description: i } = e,
        r = t !== el.clD.ONLINE,
        a = (0, l.jsx)(l.Fragment, {
            children: lE.map((e) => {
                let { duration: i, label: r } = e;
                return (0, l.jsx)(
                    eK.Dr,
                    {
                        id: `${t}-${i}`,
                        label: r(),
                        action: () => (0, lC.A)({ nextStatus: t, prevStatus: n, durationMillis: i }),
                        dontCloseOnAction: !0,
                    },
                    i ?? lx,
                );
            }),
        });
    return (0, l.jsx)(eK.Dr, {
        id: t,
        keepItemStyles: !0,
        hasSubmenu: r,
        label: (0, nj.MU)(t),
        subtext: i,
        iconLeft: () => (0, l.jsx)(ev.nW, { status: t, size: 10 }),
        leadingAccessory: { type: "status", status: t },
        action: () => {
            (0, lC.A)({ nextStatus: t, prevStatus: n });
        },
        dontCloseOnAction: !0,
        children: r ? a : void 0,
    });
}
function l_(e) {
    if (null == e || "0" === e) return;
    let { kind: t, dateString: n, timeString: l } = (0, lA._)(e);
    return "today" === t
        ? e$.intl.formatToPlainString(e$.t.ZxxHIO, { timeString: l })
        : e$.intl.formatToPlainString(e$.t["9OFjSe"], { dateString: n, timeString: l });
}
var lb = n(996988),
    ly = n(207634),
    lT = n(47453);
function lI(e) {
    let { currentUser: t, onClose: n, setPopoutRef: r, openedAt: s, className: o } = e,
        u = __OVERLAY__,
        m = (0, nf.Ay)(t.id, void 0),
        { analyticsLocations: g } = (0, P.Ay)(M.A.USER_PROFILE_ACCOUNT_POPOUT),
        h = (0, nd.pb)({ layout: "ACCOUNT_POPOUT", userId: t.id, guildId: void 0 });
    (0, nu.A)(g, m, ld.R7.ACCOUNT_POPOUT);
    let { ref: C } = (0, eL.Ay)(),
        { isHoveringOrFocusing: x, isHovering: v } = (0, tM.A)(C);
    (i.useEffect(() => {
        r?.(C.current);
    }, [C, r]),
        i.useEffect(
            () => (
                t5.A.setState({ isOpen: !0 }),
                () => t5.A.setState({ isOpen: !1, shouldRenderTenureLevelUp: !1, shouldScrollToOrbsMenuItem: !1 })
            ),
            [],
        ));
    let _ = (0, c.bG)([nY.A], () => nY.A.getStatus(t.id)),
        b = l_(nk.CY.useSetting()),
        y = (0, c.bG)([nq.A], () => nq.A.hidePersonalInformation),
        T = (0, t2.kB)(),
        I = nk.Q_.useSetting(),
        S = (function (e) {
            let t = nk.CY.useSetting(),
                n = (0, t2.kB)(),
                i = nk.Jr.useSetting();
            function r(l) {
                let i = l_(t);
                if (e === l && null != i) return i;
                switch (l) {
                    case el.clD.DND:
                        return n ? e$.intl.string(e$.t.day5A6) : e$.intl.string(e$.t["tq/fMK"]);
                    case el.clD.INVISIBLE:
                        return e$.intl.string(e$.t.zPc6Mc);
                    default:
                        return;
                }
            }
            let a = (0, l.jsx)(l.Fragment, {
                    children: lE.map((t) => {
                        let { duration: n, label: i } = t;
                        return (0, l.jsx)(
                            eK.Dr,
                            {
                                id: `${e}-${n}`,
                                label: i(),
                                action: () => {
                                    (0, t2.ES)(!0, n);
                                },
                                dontCloseOnAction: !0,
                            },
                            n ?? lx,
                        );
                    }),
                }),
                s = lv({ status: el.clD.ONLINE, currentStatus: e }),
                o = lv({ status: el.clD.IDLE, currentStatus: e, description: r(el.clD.IDLE) }),
                u = lv({ status: el.clD.DND, currentStatus: e, description: r(el.clD.DND) }),
                c = lv({ status: el.clD.INVISIBLE, currentStatus: e, description: r(el.clD.INVISIBLE) });
            return (0, l.jsxs)(l.Fragment, {
                children: [
                    s,
                    (0, l.jsx)(eK.bX, {}, "menu-separator-statuses"),
                    o,
                    u,
                    c,
                    n
                        ? (0, l.jsxs)(l.Fragment, {
                              children: [
                                  (0, l.jsx)(eK.bX, {}, "menu-separator-statuses"),
                                  (0, l.jsx)(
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
                                              null != i && "0" !== i
                                                  ? e$.intl.format(e$.t.BWD8fs, {
                                                        endTime: new Date(Number(i)).toLocaleString(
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
        j = (function (e) {
            let t = (0, c.bG)([ew.default], () => ew.default.getCurrentUser()),
                n = (0, c.bG)([nq.A], () => nq.A.hidePersonalInformation),
                i = (0, c.bG)([n1.A], () => (0, t3.M)(n1.A.theme)),
                { multiAccountUsers: r } = (0, n3.K)(),
                a = r.map((r) => {
                    let a = new n2.A(r),
                        s = a.id === t?.id,
                        o = r.tokenStatus === n5.U.INVALID,
                        u = n ? null : `#${a.discriminator}`;
                    return (0, l.jsx)(
                        eK.Dr,
                        {
                            id: a.id,
                            focusedClassName: n9.in,
                            void_label: (e) => {
                                let { isFocused: t } = e;
                                return (0, l.jsxs)("div", {
                                    className: n9.ci,
                                    children: [
                                        (0, l.jsx)(f.eu, {
                                            src: a.getAvatarURL(void 0, 40),
                                            size: p._3.SIZE_24,
                                            "aria-label": r.username,
                                        }),
                                        (0, l.jsxs)("div", {
                                            className: n9.DD,
                                            children: [
                                                (0, l.jsx)(eq.E, {
                                                    className: n9.gE,
                                                    variant: "body-sm/normal",
                                                    children: nj.Ay.getUserTag(a, {
                                                        mode: "username",
                                                        identifiable: n ? "never" : "always",
                                                    }),
                                                }),
                                                !a.hasUniqueUsername() &&
                                                    (0, l.jsx)(eq.E, {
                                                        className: n9.df,
                                                        variant: "body-sm/normal",
                                                        children: u,
                                                    }),
                                            ],
                                        }),
                                        s &&
                                            (0, l.jsx)(nJ.CircleCheckIcon, {
                                                size: "sm",
                                                color: t
                                                    ? ex.A.unsafe_rawColors.WHITE.css
                                                    : ex.A.unsafe_rawColors.BRAND_500.css,
                                                secondaryColor:
                                                    (t && i) || (t && !i)
                                                        ? ex.A.unsafe_rawColors.BRAND_500.css
                                                        : ex.A.unsafe_rawColors.WHITE.css,
                                                className: n9.s0,
                                            }),
                                        o &&
                                            (0, l.jsx)(n0.CircleErrorIcon, {
                                                color: ex.A.unsafe_rawColors.RED_400.css,
                                                secondaryColor:
                                                    (t && i) || (t && !i)
                                                        ? ex.A.unsafe_rawColors.BRAND_500.css
                                                        : ex.A.unsafe_rawColors.WHITE.css,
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
                                        (n8.default.track(el.HAw.MULTI_ACCOUNT_SWITCH_ATTEMPT, {
                                            location: { section: el.JJy.USER_PROFILE },
                                        }),
                                        n6.Mx(n, void 0, n4.WX.MULTI_ACCOUNT_MENU));
                                }
                            },
                        },
                        a.id,
                    );
                });
            return (
                a.push(
                    (0, l.jsxs)(l.Fragment, {
                        children: [
                            (0, l.jsx)(eK.bX, {}),
                            (0, l.jsx)(eK.Dr, {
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
        N = (0, nc.A)({ analyticsLocations: g }),
        R = (0, n$.TW)(t),
        O = (function (e) {
            let { location: t } = e,
                n = (0, c.bG)([ew.default], () => ew.default.getCurrentUser()?.id);
            i.useEffect(() => {
                null == n || eF.Ay.hasCatalogFor(n) || (0, eU.RS)(n);
            }, [n]);
            let l = (0, c.bG)(
                    [eF.Ay],
                    () => (null != n && eF.Ay.hasCatalogFor(n) ? eF.Ay.getUnreadBadges(n).length : 0),
                    [n],
                ),
                r = (0, c.bG)(
                    [eF.Ay, eG.A],
                    () => {
                        if (0 === l) return 0;
                        let e = eG.A.getSeenBadgeIndicators();
                        return eF.Ay.getBadges(n).filter(
                            (t) =>
                                !0 !== t.has_updates &&
                                (t.owned || t.is_earnable) &&
                                (0, eV.Ce)(t.badge_id) &&
                                !e.has(t.badge_id),
                        ).length;
                    },
                    [n, l],
                );
            return (0, eB.e)({ location: t, hasUnread: l > 0 }) ? l + r : 0;
        })({ location: "UserProfileAccountPopout" }),
        k = i.useRef(null),
        L = i.useRef(null),
        D = i.useRef(null),
        w = (0, tX.A)(m?.profileFrame?.skuId),
        U = (0, t$.A)(m?.profileFrame?.skuId);
    (0, tZ.A)({ skuId: m?.profileFrame?.skuId, openedAt: s, context: h, analyticsLocations: g });
    let G = i.useRef((0, t5.A)((e) => e.shouldRenderTenureLevelUp)),
        F = i.useMemo(() => (0, t0.A)(), []),
        [B, V] = i.useState(() => t5.A.getState().shouldRenderTenureLevelUp);
    function H(e) {
        (n?.(), (0, np.openUserProfileModal)({ customStatusPrompt: F, sourceAnalyticsLocations: g, ...h, ...e }));
    }
    i.useEffect(() => {
        let e = setTimeout(() => {
            V(!1);
        }, 500);
        return () => clearTimeout(e);
    }, []);
    let z = m?.widgets != null && m.widgets.length > 0,
        K = i.useCallback(() => {
            n();
        }, [n]),
        Y = i.useCallback(() => {
            (N(), K());
        }, [N, K]),
        q = (0, nL.Hy)({ location: "UserProfileAccountPopout" }),
        Q = (0, W.FX)("UserProfileAccountPopout"),
        $ = (0, t5.A)((e) => e.shouldScrollToOrbsMenuItem),
        { enabled: X, hideActivity: Z } = nX.useConfig({ location: "UserProfileAccountPopout" }),
        J = (function (e) {
            let { location: t, hasVisibleBadges: n } = e;
            return (0, c.bG)([ee.Bt], () => n && nZ.getConfig({ location: t }).enabled, [n, t]);
        })({ location: "UserProfileAccountPopout", hasVisibleBadges: (0, nm.A)(m).length > 0 }),
        [et, en] = (0, t1.kn)([d.M.DISPLAY_NAME_STYLES_FLYWHEEL_EDIT_PROFILE_NEW_BADGE], {
            groupName: void 0,
            bypassAutoDismiss: !0,
        }),
        ei = i.useId(),
        er =
            Q &&
            (0, l.jsx)(n_.A.Overlay, {
                className: eX.g0,
                children: (0, l.jsx)(e0, { children: (0, l.jsx)(ta, { onClose: n }) }),
            }),
        ea = (0, l.jsx)(eJ, {
            action: "PRESS_SET_STATUS",
            label: (0, l.jsx)(lh, {}),
            sublabel: null != b && b,
            icon: () => (0, l.jsx)(ev.nW, { status: _, size: 12 }),
            trailing: (T || _ === el.clD.DND) && (0, l.jsx)(e_.BellSlashIcon, { size: "xxs" }),
            renderSubmenu: eE.Fr
                ? void 0
                : (e) => {
                      let { closePopout: t } = e;
                      return (0, l.jsx)(eZ, {
                          navId: "set-status-submenu",
                          className: eX.hQ,
                          "aria-label": e$.intl.string(e$.t.E13trI),
                          onClose: t,
                          children: S,
                      });
                  },
            onClick: eE.Fr
                ? () => {
                      (n(),
                          (0, E.mM)(
                              () =>
                                  new Promise((e) =>
                                      e((e) => {
                                          let { onClose: t, ...n } = e;
                                          return (0, l.jsx)(eb.d, {
                                              onClose: t,
                                              ...n,
                                              size: "sm",
                                              "aria-label": e$.intl.string(e$.t["3Uj+2p"]),
                                              children: (0, l.jsx)(ey.W, {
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
            (0, l.jsx)(eJ, {
                action: "PRESS_VIEW_BADGES",
                icon: eT.RibbonIcon,
                label: e$.intl.string(e$.t.l6w3Vj),
                trailing:
                    O > 0
                        ? (0, l.jsxs)(l.Fragment, {
                              children: [
                                  (0, l.jsx)(eI.hV, {
                                      count: O,
                                      color: ex.A.colors.BADGE_PRIMARY_BACKGROUND.css,
                                      "aria-hidden": !0,
                                  }),
                                  (0, l.jsx)(A.A, { children: e$.intl.formatToPlainString(e$.t.v9Dvub, { count: O }) }),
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
        eo = (0, l.jsx)(tq, { onClose: n, popoutContainerRef: C }),
        eu =
            q &&
            (0, l.jsx)(nK, { popoutContainerRef: C, scrollerRef: D, shouldScrollIntoView: $, onCloseAccountPopout: n }),
        ec = (0, l.jsx)(eJ, {
            action: "PRESS_SWITCH_ACCOUNTS",
            icon: eS.UserCircleIcon,
            label: e$.intl.string(e$.t.oMNyYN),
            onClick: () => {
                (n(), (0, n7.A)());
            },
            renderSubmenu: (e) => {
                let { closePopout: t } = e;
                return (0, l.jsx)(eZ, {
                    navId: "switch-accounts-submenu",
                    "aria-label": e$.intl.string(e$.t.wFhVqL),
                    onClose: t,
                    children: j,
                });
            },
        }),
        ed =
            !__OVERLAY__ &&
            nS.p5 &&
            I &&
            (0, l.jsx)(eJ, {
                action: "COPY_USER_ID",
                icon: ej.IdIcon,
                label: e$.intl.string(e$.t["/AXYnE"]),
                onClick: () => {
                    ((0, nS.C)(t.id), n());
                },
            });
    return (0, l.jsx)(P.f5, {
        value: g,
        children: (0, l.jsx)(nd.of, {
            value: h,
            openedAt: s,
            fetchStartedAt: m?.fetchStartedAt,
            fetchEndedAt: m?.fetchEndedAt,
            isLoaded: m?.isLoaded,
            children: (0, l.jsxs)(eN.l, {
                ref: C,
                "aria-labelledby": ei,
                className: a()(eX.jC, o),
                "data-layer": "base",
                children: [
                    (0, l.jsx)(A.A, {
                        children: (0, l.jsx)(eR.H, { id: ei, children: e$.intl.string(e$.t["5fWB8U"]) }),
                    }),
                    (0, l.jsxs)(eR.F, {
                        children: [
                            (0, l.jsxs)(n_.A, {
                                className: eX.BK,
                                user: t,
                                displayProfile: m,
                                themeType: lb.d.POPOUT,
                                children: [
                                    X && (0, l.jsx)(ny.A, { children: (0, l.jsx)(nO.yo, { user: t }) }),
                                    (0, l.jsxs)("div", {
                                        className: lT.wx,
                                        children: [
                                            (0, l.jsx)(nA.A, { user: t, displayProfile: m, themeType: lb.d.POPOUT }),
                                            (0, l.jsx)(ng.A, {
                                                user: t,
                                                displayProfile: m,
                                                avatarSize: ly.T[lb.d.POPOUT].avatarSize,
                                                onOpenProfile: u ? void 0 : H,
                                            }),
                                            (0, l.jsx)(nM.A, {
                                                ref: k,
                                                user: t,
                                                themeType: lb.d.POPOUT,
                                                onCloseProfile: n,
                                                prompt: F,
                                            }),
                                        ],
                                    }),
                                    (0, l.jsxs)(eO.Ip, {
                                        ref: D,
                                        className: eX.rf,
                                        style: { pointerEvents: B ? "none" : void 0 },
                                        children: [
                                            (0, l.jsx)(nE.A, { userId: t.id }),
                                            (0, l.jsx)(nb.Ay, {
                                                className: X ? void 0 : eX.eF,
                                                user: t,
                                                displayName: nQ.Ay.getName(void 0, null, t),
                                                onClickName: u ? void 0 : H,
                                                displayNameTrailing: (0, l.jsx)(nR, { user: t, isVisible: x }),
                                                pronouns: m?.pronouns,
                                                trailing: (0, l.jsx)(nh.A, {
                                                    displayProfile: m,
                                                    themeType: lb.d.POPOUT,
                                                    onClose: n,
                                                    shouldGlowTenureBadge: G.current,
                                                    shouldHideUnreadDot: !J,
                                                }),
                                            }),
                                            (0, l.jsx)(nC.A, { isPremiumUser: R, onInteraction: n }),
                                            !X &&
                                                (0, l.jsx)(nP.A, {
                                                    userId: t.id,
                                                    userBio: m?.bio,
                                                    hidePersonalInformation: y,
                                                    onClose: n,
                                                }),
                                            !X &&
                                                z &&
                                                (0, l.jsx)(nv.A, {
                                                    user: t,
                                                    widgets: m?.widgets,
                                                    onOpenUserProfileModal: H,
                                                }),
                                            !Z &&
                                                (0, l.jsx)(nx.A, {
                                                    user: t,
                                                    currentUser: t,
                                                    onOpenUserProfileModal: H,
                                                    onClose: n,
                                                }),
                                            X
                                                ? (0, l.jsxs)(l.Fragment, {
                                                      children: [
                                                          (0, l.jsxs)("div", {
                                                              ref: L,
                                                              className: eX.Gv,
                                                              children: [
                                                                  (0, l.jsx)(eQ.FD, {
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
                                                                          (null != et && en(lc.i.TAKE_ACTION), Y());
                                                                      },
                                                                  }),
                                                                  null != et && (0, l.jsx)(eP.N, { className: eX.zW }),
                                                              ],
                                                          }),
                                                          (0, l.jsxs)("div", {
                                                              className: eX.T_,
                                                              children: [
                                                                  er,
                                                                  (0, l.jsx)(n_.A.Overlay, {
                                                                      className: eX.g0,
                                                                      children: (0, l.jsxs)(e0, {
                                                                          children: [es, eu, eo],
                                                                      }),
                                                                  }),
                                                                  (0, l.jsx)(n_.A.Overlay, {
                                                                      className: eX.g0,
                                                                      children: (0, l.jsxs)(e0, {
                                                                          children: [ea, ec, ed],
                                                                      }),
                                                                  }),
                                                              ],
                                                          }),
                                                      ],
                                                  })
                                                : (0, l.jsxs)("div", {
                                                      className: eX.T_,
                                                      children: [
                                                          er,
                                                          (0, l.jsx)(n_.A.Overlay, {
                                                              className: eX.g0,
                                                              children: (0, l.jsxs)(e0, {
                                                                  children: [
                                                                      (0, l.jsx)(eJ, {
                                                                          action: "EDIT_PROFILE",
                                                                          label: e$.intl.string(e$.t.s5vZlQ),
                                                                          icon: eM.PencilIcon,
                                                                          trailing:
                                                                              null != et
                                                                                  ? (0, l.jsx)("div", {
                                                                                        className: eX.IO,
                                                                                        "aria-hidden": !0,
                                                                                        children: (0, l.jsx)(ek.E, {
                                                                                            type: "new",
                                                                                            variant: "primary",
                                                                                        }),
                                                                                    })
                                                                                  : null,
                                                                          onClick: () => {
                                                                              (null != et && en(lc.i.TAKE_ACTION), Y());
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
                                                          (0, l.jsx)(n_.A.Overlay, {
                                                              className: eX.g0,
                                                              children: (0, l.jsxs)(e0, { children: [ec, ed] }),
                                                          }),
                                                      ],
                                                  }),
                                        ],
                                    }),
                                    m?.profileEffect != null &&
                                        !G.current &&
                                        (0, l.jsx)(tQ.A, { skuId: m.profileEffect.skuId, isHovering: v }),
                                    null != w && (0, l.jsx)(tJ.A, { frame: w, fadeIn: U }),
                                ],
                            }),
                            (0, l.jsx)(lm, { targetElementRef: L, onClose: n }),
                            (0, l.jsx)(ns, {}),
                        ],
                    }),
                ],
            }),
        }),
    });
}
var lS = n(201805),
    lj = n(209932),
    lN = n(655116),
    lR = n(365958),
    lO = n(342296),
    lM = n(540185),
    lP = n(51906),
    lk = n(311043),
    lL = n(851767),
    lD = n(735321),
    lw = n(264382),
    lU = n(917445),
    lG = n(288366),
    lF = n(852712),
    lB = n(389960),
    lV = n(173660),
    lH = n(616356),
    lW = n(734057),
    lz = n(629016),
    lK = n(186111),
    lY = n(24898),
    lq = n(495867),
    lQ = n(967198),
    l$ = n(485296),
    lX = n(977997),
    lZ = n(486020),
    lJ = n(203982),
    l0 = n(536194),
    l1 = n(253400),
    l2 = n(994314),
    l8 = n(485599),
    l6 = n(116833);
function l5(e) {
    let t = "progress" === e.variant,
        n = t
            ? {
                  title: e$.intl.string(e$.t.uwDBSq),
                  body: e$.intl.formatToPlainString(e$.t.Mk5nzZ, { count: e.newBadgeCount }),
              }
            : { title: e$.intl.string(e$.t["5GD53o"]), body: e$.intl.string(e$.t["2Rb7tE"]) };
    return (0, l.jsx)(le.A, {
        targetElementRef: e.targetElementRef,
        shouldShow: !0,
        position: "top",
        alignmentStrategy: "edge",
        align: "left",
        caretConfig: { align: "start" },
        size: "lg",
        graphic: {
            type: "dynamic",
            component: l6.DynamicGraphicComponent.BADGE_DIRECTORY_NUX,
            props: { hasProgress: t, badgeIconUrls: t ? e.badgeIconUrls : void 0 },
        },
        title: n.title,
        body: n.body,
        actions: [{ variant: "primary", text: e$.intl.string(e$.t.pHo9tZ), onClick: e.onPrimaryAction }],
        onRequestClose: e.onRequestClose,
    });
}
function l3(e) {
    let { variantProps: t, targetElementRef: n, markAsDismissed: i } = e;
    return (0, l.jsx)(l5, {
        ...t,
        onPrimaryAction: () => {
            (i(lc.i.TAKE_ACTION), (0, eD.trackOwnBadgeDirectoryOpened)("nux"), (0, eH.openBadgeDirectoryModal)());
        },
        onRequestClose: () => i(lc.i.USER_DISMISS),
        targetElementRef: n,
    });
}
function l7(e) {
    let { targetElementRef: t, markAsDismissed: n } = e;
    return (0, l.jsx)(le.A, {
        targetElementRef: t,
        position: "top",
        alignmentStrategy: "edge",
        align: "left",
        caretConfig: { align: "start" },
        title: e$.intl.string(tl.default.gY1STb),
        body: e$.intl.string(tl.default["Vlu+rH"]),
        onRequestClose: () => n(lc.i.USER_DISMISS),
        actions: [
            {
                text: e$.intl.string(tl.default.e3fPDg),
                onClick: async () => {
                    (await (0, e2.D)("relaunch_coachmark")) && n(lc.i.TAKE_ACTION);
                },
            },
        ],
    });
}
var l4 = n(206248);
function l9(e) {
    let { targetElementRef: t, markAsDismissed: n, onCheckItOut: i, position: r, shouldShow: a = !0, children: s } = e,
        o = (0, tc.sw)();
    return (0, l.jsxs)(l.Fragment, {
        children: [
            s,
            a && o
                ? (0, l.jsx)(l4.H, {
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
                              (n(lc.i.TAKE_ACTION), i());
                          },
                      },
                      onRequestClose: function () {
                          n(lc.i.USER_DISMISS);
                      },
                  })
                : null,
        ],
    });
}
var ie = n(379848),
    it = n(626584),
    il = n(757036),
    ii = n(531685),
    ir = n(259065),
    ia = n(3853),
    is = n(78294);
let io = new it.A("DisplayNameStylesFlywheelCoachmark");
function iu(e) {
    let { markAsDismissed: t, targetElementRef: n, children: r } = e,
        { analyticsLocations: a } = (0, P.Ay)(),
        s = (0, i.useRef)(null),
        o = (0, c.bG)([ii.A], () => ii.A.isFocused()),
        u = (0, il.L)(nt.PremiumTypes.TIER_2),
        d = (0, i.useCallback)(() => {
            t(lc.i.TAKE_ACTION);
            let e = ew.default.getCurrentUser();
            null != e &&
                (0, np.openUserProfileModal)({
                    userId: e.id,
                    sourceAnalyticsLocations: a,
                    onModalOpen: () => {
                        (0, ir.L)({ analyticsLocations: a, stackingBehavior: "stack" });
                    },
                });
        }, [t, a]),
        m = (0, i.useCallback)(() => {
            t(lc.i.USER_DISMISS);
        }, [t]);
    (0, i.useEffect)(() => {
        o && s.current?.paused ? s.current?.play().catch(io.error) : o || s.current?.pause();
    }, [o]);
    let f = u ? [e$.intl.string(ia.default.TyUdka)] : [e$.intl.string(ia.default.dluV0R)];
    return (0, l.jsxs)(l.Fragment, {
        children: [
            r,
            (0, l.jsx)(le.A, {
                targetElementRef: n,
                shouldShow: !0,
                onRequestClose: m,
                align: "right",
                position: "top",
                caretConfig: { align: "center" },
                gradientColor: "nitro-pink",
                graphic: { type: "video", ref: s, src: is.A, aspectRatio: "21/9", loop: !0 },
                size: "lg",
                title: e$.intl.string(ia.default.cYwrp8),
                body: f,
                actions: [{ text: e$.intl.string(e$.t["4P5I8V"]), variant: "primary", onClick: d }],
            }),
        ],
    });
}
var ic = n(45780),
    id = n(696451),
    im = n(71393),
    ip = n(685073),
    ig = n(73153);
let ih = { lastSeenInfos: {} },
    iA = ih;
class iC extends c.Ay.PersistedStore {
    static displayName = "GuildTagChangedCoachmarkStore";
    static persistKey = "GuildTagChangedCoachmarkStore";
    initialize(e) {
        iA = e ?? ih;
    }
    getState() {
        return iA;
    }
    getGuildLastSeenInfo(e) {
        return iA.lastSeenInfos[e] ?? null;
    }
}
let iE = new iC(ig.h, {
    GUILD_TAG_CHANGED_COACHMARK_SEEN: function (e) {
        let { guildId: t, lastSeenInfo: n } = e;
        iA.lastSeenInfos[t] = n;
    },
    LOGOUT: function () {
        iA = ih;
    },
});
var ix = n(514661);
let iv = new it.A("GuildTagAvailableCoachmark");
function i_(e) {
    let t = (0, c.bG)([im.A], () => im.A.getGuild(e.guildId));
    function n(n) {
        (t?.profile?.tag != null &&
            ig.h.dispatch({
                type: "GUILD_TAG_CHANGED_COACHMARK_SEEN",
                guildId: t.id,
                lastSeenInfo: { tag: t.profile.tag },
            }),
            e.onDismiss?.(n));
    }
    let { isAdopting: i, onAdoptTag: r, onEditProfile: a } = (0, ix.A)(t?.id ?? null, () => n(lc.i.TAKE_ACTION));
    if (null == t || !(0, ip.q0)(t))
        return (iv.error("GuildTagChangedCoachmark rendered without guildId for a guild with tags."), e.children);
    let s = [
        { text: e$.intl.string(e$.t.jwEaiX), loading: i, onClick: r, variant: "primary" },
        { text: e$.intl.string(e$.t.s5vZlQ), onClick: a, variant: "secondary" },
    ];
    return (0, l.jsxs)(l.Fragment, {
        children: [
            e.children,
            (0, l.jsx)(le.A, {
                targetElementRef: e.targetElementRef,
                shouldShow: !0,
                position: "top",
                graphic: {
                    type: "dynamic",
                    component: l6.DynamicGraphicComponent.GUILD_TAG_COACHMARK_ASSET,
                    props: { guildId: t.id, guildProfile: t.profile },
                },
                title: e$.intl.formatToPlainString(e$.t["m/Tc3n"], { guildName: t.name }),
                body: e$.intl.string(e$.t.DrAXIr),
                actions: s,
                size: "md",
                onRequestClose: () => n(lc.i.USER_DISMISS),
            }),
        ],
    });
}
function ib(e) {
    let t = (0, c.bG)([im.A], () => im.A.getGuild(e.guildId));
    function n(t) {
        e.onDismiss?.(t);
    }
    let { isAdopting: i, onAdoptTag: r, onEditProfile: a } = (0, ix.A)(t?.id ?? null, () => n(lc.i.TAKE_ACTION));
    if (null == t || !(0, ip.q0)(t))
        return (iv.error("GuildTagAvailableCoachmark rendered without guildId for a guild with tags."), e.children);
    let s = [
        { text: e$.intl.string(e$.t.jwEaiX), loading: i, onClick: r, variant: "primary" },
        { text: e$.intl.string(e$.t.s5vZlQ), onClick: a, variant: "secondary" },
    ];
    return (0, l.jsxs)(l.Fragment, {
        children: [
            e.children,
            (0, l.jsx)(le.A, {
                targetElementRef: e.targetElementRef,
                shouldShow: !0,
                position: "top",
                graphic: {
                    type: "dynamic",
                    component: l6.DynamicGraphicComponent.GUILD_TAG_COACHMARK_ASSET,
                    props: { guildId: t.id, guildProfile: t.profile },
                },
                title: e$.intl.formatToPlainString(e$.t.VFqnyU, { guildName: t.name }),
                body: e$.intl.string(e$.t.DrAXIr),
                actions: s,
                size: "md",
                onRequestClose: () => n(lc.i.USER_DISMISS),
            }),
        ],
    });
}
var iy = n(843010),
    iT = n(764231),
    iI = n(208223);
function iS(e) {
    let { groupName: t, targetElementRef: n } = e,
        i = nn(),
        r = (0, c.bG)([t6.Ay], () => t6.Ay.useReducedMotion),
        a = (0, t5.A)((e) => e.isOpen),
        s = (0, iy.G)(),
        o = !r && null != i && !a && !s,
        u = (0, eB.e)({ location: "TenureLevelUpPopover", hasUnread: o });
    return !o || u
        ? null
        : (0, l.jsx)(ie.zJ, {
              contentType: d.M.NITRO_TENURE_BADGE_LEVEL_UP,
              timeRecurringConfig: { cooldownDurationMs: 12096e5 },
              groupName: t,
              children: (e) => {
                  let { visibleContent: t, markAsDismissed: r } = e;
                  return (0, l.jsx)(ij, {
                      recentlyLeveledTenureBadge: i,
                      markAsDismissed: r,
                      targetElementRef: n,
                      shouldShow: t === d.M.NITRO_TENURE_BADGE_LEVEL_UP,
                  });
              },
          });
}
function ij(e) {
    let { recentlyLeveledTenureBadge: t, markAsDismissed: n, targetElementRef: r, shouldShow: a } = e,
        s = nt.sp.indexOf(t),
        o = (0, iI.I)(nt.sp[s > 0 ? s - 1 : s]).ambient,
        u = (0, i.useCallback)(() => {
            (n(lc.i.TAKE_ACTION),
                t5.A.setState({ shouldRenderTenureLevelUp: !0 }),
                lJ._.dispatch(el.jej.SHOW_ACCOUNT_PROFILE_POPOUT, {}));
        }, [n]),
        c = (0, i.useCallback)(() => {
            n(lc.i.USER_DISMISS);
        }, [n]),
        d = nt.VD[t],
        m = e$.intl.formatToPlainString(e$.t.ewkaVR, {
            timeMilestone: (0, iT.T)(d.id, d.tenureReqNumMonths)?.toLocaleLowerCase(),
        }),
        f = [{ text: e$.intl.string(e$.t.RzWDqY), variant: "primary", onClick: u }];
    return (0, l.jsx)(le.A, {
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
var iN = n(764014);
function iR(e) {
    let { targetElementRef: t } = e,
        n = (0, t5.A)((e) => e.isOpen),
        [i, r] = (0, t1.kn)(n ? [] : [d.M.ORB_WALLET_PROFILE_INTRODUCTION_COACHMARK], {
            groupName: lc.m.ACCOUNT_NAME_ZONE,
            bypassAutoDismiss: !0,
        });
    return i === d.M.ORB_WALLET_PROFILE_INTRODUCTION_COACHMARK
        ? (0, l.jsx)(le.A, {
              targetElementRef: t,
              graphic: { type: "image", src: iN.A },
              position: "top",
              alignmentStrategy: "edge",
              align: "left",
              caretConfig: { align: "start" },
              title: e$.intl.string(e$.t["Q+dH5r"]),
              body: e$.intl.string(e$.t.YKJw4W),
              onRequestClose: () => r(lc.i.USER_DISMISS),
              actions: [
                  {
                      text: e$.intl.string(e$.t.dcOuei),
                      onClick: function () {
                          (r(lc.i.TAKE_ACTION),
                              t5.A.setState({ shouldScrollToOrbsMenuItem: !0 }),
                              nH.Ay.setUserOpenedWalletViaProfileDCF(!0),
                              lJ._.dispatch(el.jej.SHOW_ACCOUNT_PROFILE_POPOUT, {}));
                      },
                  },
              ],
          })
        : null;
}
function iO(e) {
    let { isQuestBarEmpty: t, hasLoadedQuestBar: n } = (0, lS.c9)(),
        { analyticsLocations: i } = (0, P.Ay)(),
        r = null != e.targetElementRef.current && t && n,
        [a, s] = (function (e) {
            let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                { shouldShow: n = !0 } = t,
                l = (0, ic.G$)(d.V.ADOPT_CLAN_IDENTITY_NOTICE, e ?? ""),
                i = (0, c.bG)(
                    [im.A, ew.default, id.Ay],
                    () => {
                        if (null === e) return !1;
                        let t = im.A.getGuild(e);
                        if (void 0 === t || !(0, ip.Rg)(t) || null == t.profile || null === t.profile.tag) return !1;
                        let n = ew.default.getCurrentUser();
                        if (
                            void 0 === n ||
                            (n.primaryGuild?.identityGuildId === t.id && n.primaryGuild?.tag === t.profile.tag)
                        )
                            return !1;
                        let l = id.Ay.getMember(e, n.id);
                        return null != l && !l.isPending;
                    },
                    [e],
                );
            return (0, t1.ww)(i && n && !l ? [d.M.GUILD_TAG_AVAILABLE_COACHMARK_V2] : [], e ?? "null");
        })(e.guildId, { shouldShow: r }),
        [o, u] = (function (e) {
            let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                { shouldShow: n = !0 } = t,
                l = e?.primaryGuild,
                i = l?.identityGuildId ?? null,
                r = (0, c.bG)([iE], () => (null === i ? null : iE.getGuildLastSeenInfo(i))),
                a = (0, c.bG)([im.A], () => im.A.getGuild(i)?.profile?.tag),
                s = null != a && l?.identityGuildId === i && l?.tag === null,
                o = null != i && r?.tag === a,
                u = null !== i && s && !o;
            return (0, t1.Wl)(u && n ? d.M.GUILD_TAG_UPDATED_COACHMARK : null, { cooldownDurationMs: 864e5 });
        })(e.currentUser, { shouldShow: r });
    return r
        ? a === d.M.GUILD_TAG_AVAILABLE_COACHMARK_V2
            ? (0, l.jsx)(ib, {
                  guildId: e.guildId,
                  onDismiss: s,
                  targetElementRef: e.targetElementRef,
                  children: e.children,
              })
            : o === d.M.GUILD_TAG_UPDATED_COACHMARK
              ? (0, l.jsx)(i_, {
                    guildId: e.currentUser.primaryGuild?.identityGuildId ?? null,
                    onDismiss: u,
                    targetElementRef: e.targetElementRef,
                    children: e.children,
                })
              : (0, l.jsxs)(l.Fragment, {
                    children: [
                        (0, l.jsx)(iS, { groupName: lc.m.ACCOUNT_NAME_ZONE, targetElementRef: e.targetElementRef }),
                        e.isOrbchievementsEnabled && (0, l.jsx)(iR, { targetElementRef: e.targetElementRef }),
                        (0, l.jsx)(ie.Ay, {
                            contentTypes: e.additionalDCs ?? [],
                            groupName: lc.m.ACCOUNT_NAME_ZONE,
                            children: (t) => {
                                let { visibleContent: n, markAsDismissed: r } = t;
                                switch (n) {
                                    case d.M.DISPLAY_NAME_STYLES_FLYWHEEL_COACHMARK:
                                        return (0, l.jsx)(iu, {
                                            markAsDismissed: r,
                                            targetElementRef: e.targetElementRef,
                                            children: e.children,
                                        });
                                    case d.M.CLIPS_PRIMARY_ENTRY_POINT_COACHMARK:
                                        return (0, l.jsx)(l9, {
                                            markAsDismissed: r,
                                            position: "top",
                                            targetElementRef: e.targetElementRef,
                                            onCheckItOut: () => (0, tf.p)({ analyticsLocations: i }),
                                            children: e.children,
                                        });
                                    case d.M.BADGE_DIRECTORY_NUX_POPOVER:
                                        return (0, l.jsxs)(l.Fragment, {
                                            children: [
                                                e.children,
                                                (0, l.jsx)(l3, {
                                                    variantProps: e.badgeDirectoryNuxPopoverVariant,
                                                    markAsDismissed: r,
                                                    targetElementRef: e.targetElementRef,
                                                }),
                                            ],
                                        });
                                    case d.M.BUILD_A_BEAR_RELAUNCH_COACHMARK:
                                        return (0, l.jsxs)(l.Fragment, {
                                            children: [
                                                e.children,
                                                (0, l.jsx)(l7, {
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
var iM = n(348858),
    iP = n(615675),
    ik = n(900797),
    iL = n(847374),
    iD = n(617354),
    iw = n(96020),
    iU = n(42473),
    iG = n(731854),
    iF = n(516171),
    iB = n(577755);
function iV(e) {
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
        } = (0, iM.I)(m ? "undeafen" : "deafen"),
        C = n ? iP.HeadphonesDenyIcon : f,
        { name: E } = (0, eC.x5)(iG.oh.AUDIO_OUTPUT),
        x = (0, iD.A)(t, n, r),
        { analyticsLocations: v } = (0, P.Ay)(M.A.AUDIO_OUTPUT_BUTTON),
        _ = i.useRef(null);
    return (
        i.useEffect(() => () => p(), [m, p]),
        (0, l.jsx)(P.f5, {
            value: v,
            children: (0, l.jsx)(g.Y, {
                targetElementRef: _,
                renderPopout: (e) => {
                    let { closePopout: t } = e;
                    return (
                        d(),
                        (0, l.jsx)(P.f5, {
                            value: v,
                            children: (0, l.jsx)(iw.A, {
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
                    let { onClick: i } = e,
                        { isShown: d } = t,
                        f = d ? ik.ChevronSmallUpIcon : iL.ChevronSmallDownIcon;
                    return (0, l.jsxs)("div", {
                        ref: _,
                        className: a()(iF.Lh, { [iF.v8]: m, [iF.q6]: d }),
                        children: [
                            (0, l.jsx)(iU.A, {
                                "aria-checked": m,
                                "aria-label": e$.intl.string(e$.t.wjcRFX),
                                className: iF.eT,
                                disabled: r,
                                icon: (0, l.jsx)(C, {
                                    size: "custom",
                                    width: 20,
                                    height: 20,
                                    color: m ? ex.A.colors.ICON_VOICE_MUTED : "currentColor",
                                    className: o,
                                }),
                                iconForeground: m ? iB.o : void 0,
                                innerClassName: a()({ [iB.T]: n }),
                                onClick: s,
                                onContextMenu: i,
                                onMouseEnter: h,
                                onMouseLeave: A,
                                plated: null != u,
                                redGlow: m,
                                role: "switch",
                                tooltipText: x,
                            }),
                            (0, l.jsx)(iU.A, {
                                className: a()(iF.UT, { [iF.q6]: d }),
                                disabled: r,
                                icon: (0, l.jsx)(f, {
                                    className: iF.$$,
                                    size: "custom",
                                    width: 12,
                                    height: 12,
                                    color: m ? ex.A.colors.ICON_VOICE_MUTED : "currentColor",
                                }),
                                onClick: i,
                                onContextMenu: i,
                                plated: null != u,
                                redGlow: m,
                                tooltipType: c ? "green_void_do_not_use" : void 0,
                                tooltipForceOpen: c,
                                tooltipPositionKey: c
                                    ? e$.intl.formatToPlainString(e$.t["f+DDY/"], { outputDeviceName: E })
                                    : void 0,
                                tooltipShouldShow: !d,
                                tooltipText: c
                                    ? e$.intl.format(e$.t["f+DDY/"], { outputDeviceName: E })
                                    : e$.intl.string(e$.t.aA4Vce),
                                "aria-label": c
                                    ? e$.intl.formatToPlainString(e$.t["f+DDY/"], { outputDeviceName: E })
                                    : e$.intl.string(e$.t.aA4Vce),
                            }),
                        ],
                    });
                },
            }),
        })
    );
}
var iH = n(523875),
    iW = n(666654),
    iz = n(993719);
let iK = {};
class iY extends c.Ay.Store {
    static displayName = "CallFeedbackTutorialStore";
    getIsTutorialActive(e) {
        return iK[e] ?? !1;
    }
}
let iq = new iY(ig.h, {
    CALL_FEEDBACK_TUTORIAL_SHOW: function (e) {
        let { tutorialKey: t } = e;
        iK[t] = !0;
    },
    CALL_FEEDBACK_TUTORIAL_DISMISS: function (e) {
        let { tutorialKey: t } = e;
        iK[t] = !1;
    },
});
var iQ = n(362823),
    i$ = n(980923),
    iX = n(353724),
    iZ = n(222176),
    iJ = n(973324);
function i0(e) {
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
            shouldShowPTTJoinTooltip: E,
            dismissTooltips: x,
            speaking: v,
        } = e,
        _ = (0, c.bG)([lY.Ay], () => lY.Ay.getMode() === iG.TB.PUSH_TO_TALK),
        b = (0, c.bG)([lY.Ay], () => lY.Ay.getSettings().modeOptions.shortcut),
        y = (0, c.bG)([iq], () => iq.getIsTutorialActive(iQ.v.MUTE_TUTORIAL)),
        T = (0, c.bG)([lq.A], () => null != lq.A.getChannelId()),
        { name: I } = (0, eC.x5)(iG.oh.AUDIO_INPUT),
        { enabledInputProfiles: S } = (0, lF.d)({ location: "MicrophoneButton" }),
        j = i.useRef(null),
        N = n || s || r,
        R = (0, iH.L)(N ? "unmute" : "mute"),
        { analyticsLocations: O } = (0, P.Ay)(M.A.AUDIO_INPUT_BUTTON),
        { Component: k, events: L, play: D } = R,
        w = r || s ? iW.MicrophoneDenyIcon : k;
    i.useEffect(() => () => D(), [N, D]);
    let U = (0, i$.A)(n, r, s, o);
    t = h
        ? { tooltipType: "green_void_do_not_use", tooltipText: e$.intl.string(e$.t["29gnR4"]), tooltipForceOpen: !0 }
        : E || A
          ? {
                tooltipType: "green_void_do_not_use",
                tooltipText: e$.intl.format(e$.t.c1qUOQ, { keybind: tI.dI(b).toLocaleUpperCase() }),
                tooltipForceOpen: !0,
            }
          : { tooltipText: U };
    let G = _ && T,
        F = N ? ex.A.colors.ICON_VOICE_MUTED : "currentColor",
        B = i.useCallback(() => {
            (f(), y && iz.N(iQ.v.MUTE_TUTORIAL));
        }, [f, y]);
    return (0, l.jsxs)(P.f5, {
        value: O,
        children: [
            (0, l.jsx)(g.Y, {
                targetElementRef: j,
                renderPopout: (e) => {
                    let { closePopout: t } = e;
                    return (
                        x(),
                        (0, l.jsx)(P.f5, {
                            value: O,
                            children: (0, l.jsx)(iw.A, {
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
                    let { onClick: i } = e,
                        { isShown: r } = n,
                        s = r ? ik.ChevronSmallUpIcon : iL.ChevronSmallDownIcon;
                    return (0, l.jsxs)("div", {
                        ref: j,
                        className: a()(iF.Lh, { [iF.v8]: N, [iF.q6]: r }),
                        children: [
                            (0, l.jsx)(iU.A, {
                                "aria-checked": N,
                                "aria-label": e$.intl.string(e$.t.w4m945),
                                className: iF.eT,
                                disabled: o,
                                icon: (0, l.jsx)(w, { size: "custom", width: 20, height: 20, color: F, className: u }),
                                onClick: B,
                                onContextMenu: i,
                                onMouseEnter: () => {
                                    (d(), L.onMouseEnter());
                                },
                                onMouseLeave: () => {
                                    (m(), L.onMouseLeave());
                                },
                                plated: null != p,
                                redGlow: N,
                                role: "switch",
                                ...t,
                                children: G ? (0, l.jsx)("div", { className: a()(iZ.U, { [iZ.z]: v }) }) : null,
                            }),
                            (0, l.jsx)(iU.A, {
                                "aria-label": C
                                    ? e$.intl.formatToPlainString(e$.t["18wnuD"], { inputDeviceName: I })
                                    : e$.intl.string(e$.t.fRzCbB),
                                className: a()(iF.UT, { [iF.q6]: r }),
                                disabled: o,
                                icon: (0, l.jsx)(s, {
                                    className: iF.$$,
                                    size: "custom",
                                    width: 12,
                                    height: 12,
                                    color: F,
                                }),
                                onClick: i,
                                onContextMenu: i,
                                onMouseEnter: d,
                                onMouseLeave: m,
                                plated: null != p,
                                redGlow: N,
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
            (0, l.jsx)(le.A, {
                targetElementRef: j,
                shouldShow: y,
                graphic: { type: "image", src: iJ.A },
                onRequestClose: () => {
                    iz.N(iQ.v.MUTE_TUTORIAL);
                },
                position: "top",
                title: e$.intl.string(iX.default.VG4zAf),
                body: e$.intl.string(iX.default["8VIRzR"]),
            }),
        ],
    });
}
var i1 = n(935399),
    i2 = n(505312),
    i8 = n(848847),
    i6 = n(218394),
    i5 = n(468550),
    i3 = n(871926);
function i7(e) {
    let { targetElementRef: t, suppressed: n = !1 } = e,
        i = (0, i5.sY)((e) => e.showDiskFullPopover),
        r = (0, i5.sY)((e) => null != e.largeLibraryPopover);
    return __OVERLAY__ || !i || n || r ? null : (0, l.jsx)(i4, { targetElementRef: t });
}
function i4(e) {
    let { targetElementRef: t } = e;
    (0, i3.A)("disk_full_popover", "free_space");
    let n = (0, i6.j)(),
        [r, a] = i.useState(n);
    return (
        n && !r && a(!0),
        i.useEffect(() => {
            if (!r) return;
            let e = new m.Ep();
            return (e.start(tV.fz, i5.RL), () => e.stop());
        }, [r]),
        (0, l.jsx)(le.A, {
            targetElementRef: t,
            shouldShow: !0,
            position: "top",
            alignmentStrategy: "edge",
            align: "right",
            caretConfig: { align: "end" },
            title: e$.intl.string(tW.default.JjL5D6),
            body: e$.intl.format(tW.default.GP8IbM, { limit: 5 }),
            actions: [{ text: e$.intl.string(e$.t["NX+WJN"]), variant: "secondary", onClick: i5.Lg }],
            onRequestClose: (e) => {
                "user:explicit" === e || "user:escape" === e || "system:click_outside" === e
                    ? (0, i5.Lg)()
                    : (0, i5.RL)();
            },
        })
    );
}
var i9 = n(731821);
async function re() {
    ((0, i5.aQ)("large_library_popover", "library_size", "turn_on"), (0, i5.h8)());
    let { default: e } = await n.e(211163).then(n.bind(n, 77718));
    e({ autoDeleteEnabled: !0 });
}
function rt() {
    ((0, i5.aQ)("large_library_popover", "library_size", "never_show"),
        (0, i5.h8)(),
        ig.h.dispatch({ type: "CLIPS_LARGE_LIBRARY_PROMPT_DONT_SHOW_AGAIN" }));
}
function rn(e) {
    (("user:explicit" === e || "user:escape" === e || "system:click_outside" === e) &&
        (0, i5.aQ)("large_library_popover", "library_size", "dismiss"),
        (0, i5.h8)());
}
function rl(e) {
    let { targetElementRef: t, suppressed: n = !1 } = e,
        r = (0, i5.sY)((e) => e.largeLibraryPopover),
        a = (0, i5.sY)((e) => e.largeLibraryPopoverShownInfo),
        s = (0, c.bG)([lK.A], () => lK.A.hasLayers()),
        o = (0, E.Rv)(),
        u = !__OVERLAY__ && null != r && !n && !s && !o,
        d = u && null != a,
        m = i.useRef(!1);
    if (
        (i.useEffect(() => {
            if (null == r) {
                m.current = !1;
                return;
            }
            if (!u) return void (0, i5.Uo)(null);
            let e = (0, i9.A)({ ignoreCooldown: !0 });
            null == e ? (0, i5.h8)() : (0, i5.Uo)(e);
        }, [r, u]),
        i.useEffect(() => {
            d &&
                !m.current &&
                ((m.current = !0),
                ig.h.dispatch({ type: "CLIPS_LARGE_LIBRARY_PROMPT_SHOWN" }),
                (0, i5.zk)("large_library_popover", "library_size"));
        }, [d]),
        __OVERLAY__ || null == r)
    )
        return null;
    let f = a ?? r;
    return (0, l.jsx)(le.A, {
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
var ri = n(22363),
    rr = n(802516),
    ra = n(573648),
    rs = n(128232),
    ro = n(277657),
    ru = n(690364),
    rc = n(522978);
let rd = "console_connection_coachmark",
    rm = new it.A("ConsoleConnectionCoachmark");
function rf(e) {
    let { markAsDismissed: t, targetElementRef: n } = e,
        r = i.useMemo(() => {
            function e(e) {
                (!(async function (e) {
                    let t;
                    e === el.fg2.XBOX ? ru.x() : rs.x();
                    try {
                        t = await (0, ro.V)(e);
                    } catch (t) {
                        (rm.error("Error starting console sign-in; falling back to the link modal", t),
                            (0, rc.A)({ platformType: e, location: rd }));
                        return;
                    }
                    e === el.fg2.XBOX ? ru.t([rd], t) : rs.t([rd], e, t);
                })(e),
                    t(lc.i.TAKE_ACTION));
            }
            return [
                {
                    text: ra.A.get(el.fg2.PLAYSTATION).name,
                    icon: ri.PlaystationNeutralIcon,
                    variant: "secondary",
                    onClick: () => e(el.fg2.PLAYSTATION),
                },
                {
                    text: ra.A.get(el.fg2.XBOX).name,
                    icon: rr.XboxNeutralIcon,
                    variant: "secondary",
                    onClick: () => e(el.fg2.XBOX),
                },
            ];
        }, [t]),
        a = i.useCallback(() => {
            t(lc.i.USER_DISMISS);
        }, [t]);
    return (0, l.jsx)(le.A, {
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
var rp = n(552609);
function rg(e) {
    let { markAsDismissed: t, targetElementRef: n } = e,
        { analyticsLocations: r } = (0, P.Ay)(M.A.CUSTOM_TYPING_INDICATOR_MARKETING_COACHMARK),
        a = i.useCallback(() => {
            (t(lc.i.TAKE_ACTION),
                (0, tu.openUserSettings)(to.WebUserSettings.APPEARANCE_TYPING_INDICATOR_CATEGORY, {
                    analyticsLocations: r,
                }));
        }, [t, r]),
        s = i.useCallback(() => {
            t(lc.i.USER_DISMISS);
        }, [t]);
    return (0, l.jsx)(le.A, {
        targetElementRef: n,
        onRequestClose: s,
        position: "top",
        caretConfig: { align: "end" },
        size: "lg",
        graphic: {
            type: "dynamic",
            component: l6.DynamicGraphicComponent.CUSTOM_TYPING_INDICATOR_MARKETING,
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
var rh = n(771781),
    rA = n(975807),
    rC = n(218564),
    rE = n(585209);
function rx(e) {
    let { markAsDismissed: t, targetElementRef: n } = e,
        r = (0, rC.l)("holiday_coachmark"),
        a = i.useMemo(
            () => [
                {
                    text: e$.intl.string(e$.t.boqtTA),
                    variant: "primary",
                    onClick: () => {
                        (r("buy_now", { url: eg.C1 }), (0, rA.A)(eg.C1), t(lc.i.TAKE_ACTION));
                    },
                },
            ],
            [t, r],
        ),
        s = i.useCallback(() => {
            t(lc.i.USER_DISMISS);
        }, [t]);
    return (0, l.jsx)(le.A, {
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
function rv(e) {
    let { markAsDismissed: t, targetElementRef: n } = e,
        { analyticsLocations: i } = (0, P.Ay)(M.A.HOLIDAY_COACHMARK);
    return (0, l.jsx)(le.A, {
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
                        analyticsLocations: i,
                    }),
                        t(lc.i.TAKE_ACTION));
                },
            },
        ],
        gradientColor: "purple",
        onRequestClose: () => t(lc.i.USER_DISMISS),
    });
}
var r_ = n(88001),
    rb = n(63240),
    ry = n(438705);
function rT(e) {
    let { targetElementRef: t, shouldShow: n, onDismiss: r } = e,
        a = i.useCallback(() => {
            (r(), (0, tu.openUserSettings)(to.WebUserSettings.SUBSCRIPTIONS_PANEL));
        }, [r]);
    return (0, l.jsx)(le.A, {
        targetElementRef: t,
        position: "top",
        caretConfig: { align: "start" },
        size: "md",
        graphic: { type: "image", src: ry },
        shouldShow: n,
        title: e$.intl.format(rb.default.bx8sR9, { premiumGroupProductName: (0, r_.DP)() }),
        body: e$.intl.format(rb.default.Pw4OFZ, { premiumGroupProductName: (0, r_.DP)() }),
        onRequestClose: r,
        actions: [{ text: e$.intl.string(rb.default.DD26QR), onClick: a }],
    });
}
var rI = n(873298),
    rS = n(840387);
function rj(e) {
    let { markAsDismissed: t, targetElementRef: n } = e,
        r = (0, rS.Z)(),
        a = nk.KP.useSetting(),
        s = r && a !== rI.KP.FRIENDS_AND_ALL_GUILDS,
        o = i.useCallback(() => {
            (t(lc.i.TAKE_ACTION), (0, tu.openUserSettings)(to.WebUserSettings.PROFILE_PRIVACY_CATEGORY));
        }, [t]),
        u = i.useCallback(() => {
            t(lc.i.USER_DISMISS);
        }, [t]),
        c = s
            ? a === rI.KP.FRIENDS_ONLY
                ? e$.intl.string(e$.t["/hogEy"])
                : e$.intl.string(e$.t["6hEfm1"])
            : e$.intl.string(e$.t.bnNxW1);
    return (0, l.jsx)(le.A, {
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
var rN = n(245604),
    rR = n(741534),
    rO = n(424595);
function rM(e) {
    let { markAsDismissed: t, targetElementRef: n } = e,
        { analyticsLocations: r } = (0, P.Ay)(),
        a = i.useCallback(() => {
            t(lc.i.TAKE_ACTION);
            let e = new rO.kM({ clips: [] });
            ((0, lD.Y5)(e) &&
                (0, rR.un)({ action: "WIDGET_ADDED", analyticsLocations: r, ...e.getProfileEditAnalyticsOptions() }),
                (0, np.openUserProfileModal)({
                    userId: em.default.getId(),
                    sourceAnalyticsLocations: r,
                    hideRestrictedProfile: !0,
                    tabSection: ld.RP.WIDGETS,
                    scrollTarget: lM.x.CLIPS_GALLERY,
                }));
        }, [t, r]),
        s = i.useCallback(() => {
            t(lc.i.USER_DISMISS);
        }, [t]);
    return (0, l.jsx)(le.A, {
        targetElementRef: n,
        onRequestClose: s,
        position: "top",
        caretConfig: { align: "end" },
        badge: "new",
        title: e$.intl.string(tW.default.lKtw5F),
        body: e$.intl.string(tW.default.G9seUg),
        actions: [
            { text: e$.intl.string(tW.default["67T1VD"]), icon: rN.CirclePlusIcon, variant: "primary", onClick: a },
        ],
    });
}
var rP = n(415443);
function rk(e) {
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
        m = i.useRef(null),
        [f, p] = i.useState(!1),
        g = (0, rh.uW)(o) || f;
    (0, i1.Ay)(() => {
        function e() {
            return p(!0);
        }
        return (
            lJ._.subscribe(el.jej.PREMIUM_GROUP_PURCHASE_FLOW_COMPLETED, e),
            () => {
                lJ._.unsubscribe(el.jej.PREMIUM_GROUP_PURCHASE_FLOW_COMPLETED, e);
            }
        );
    });
    let h = i.useCallback(() => {
            (p(!1), a());
        }, [a]),
        A = eh.A.coachmarkDismissibleContent;
    if (null != r) {
        let e = (0, rP.A)("1797629517191", !0);
        t =
            null != e
                ? e$.intl.formatToPlainString(e$.t.wve4kg, { webBuildOverride: r.id, builtAt: e })
                : e$.intl.formatToPlainString(e$.t.Gzh6ZP, { webBuildOverride: r.id });
    } else t = e$.intl.string(e$.t.cduTBL);
    let C = tE.SettingsIcon,
        E = (0, i2.w)();
    return (
        (C = null != r ? i8.SettingsInfoIcon : E.Component),
        (0, l.jsxs)(l.Fragment, {
            children: [
                (0, l.jsx)(iU.A, {
                    ref: m,
                    tooltipText: t,
                    tooltipPositionKey: n,
                    onClick: h,
                    onContextMenu: s,
                    "aria-label": e$.intl.string(e$.t.cduTBL),
                    icon: (0, l.jsx)(C, { size: "refresh_sm", color: "currentColor", className: u }),
                    ...E.events,
                    plated: null != c,
                }),
                (0, l.jsx)(rT, { targetElementRef: m, shouldShow: f, onDismiss: () => p(!1) }),
                (0, l.jsx)(i7, { targetElementRef: m, suppressed: g }),
                (0, l.jsx)(rl, { targetElementRef: m, suppressed: g }),
                (0, l.jsx)(ie.Ay, {
                    contentTypes: o,
                    groupName: lc.m.ACCOUNT_NAME_ZONE,
                    children: (e) => {
                        let { visibleContent: t, markAsDismissed: n } = e;
                        return t === d.M.TINY_BRONCO && null != I.hm
                            ? (0, l.jsx)(i.Suspense, {
                                  fallback: null,
                                  children: (0, l.jsx)(I.hm, { markAsDismissed: n, targetElementRef: m }),
                              })
                            : t === d.M.PRIVATE_PROFILE_COACHMARK
                              ? (0, l.jsx)(rj, { markAsDismissed: n, targetElementRef: m })
                              : t === d.M.GIFT_CARDS_HOLIDAY_MARKETING_COACHMARK
                                ? (0, l.jsx)(rx, { markAsDismissed: n, targetElementRef: m })
                                : t === d.M.CONSOLE_CONNECTION_COACHMARK
                                  ? (0, l.jsx)(rf, { markAsDismissed: n, targetElementRef: m })
                                  : t === d.M.CUSTOM_TYPING_INDICATOR_DESKTOP_MARKETING_POPOVER
                                    ? (0, l.jsx)(rg, { markAsDismissed: n, targetElementRef: m })
                                    : t === d.M.CLIPS_PROFILE_WIDGET_NUX_POPOUT
                                      ? (0, l.jsx)(rM, { markAsDismissed: n, targetElementRef: m })
                                      : null != A && t === A
                                        ? (0, l.jsx)(rv, { markAsDismissed: n, targetElementRef: m })
                                        : null;
                    },
                }),
            ],
        })
    );
}
var rL = n(358285);
let rD = l1.Ay.getEnableHardwareAcceleration() ? f.Js : f.eu,
    rw = 2.5 * ty.A.Millis.SECOND,
    rU = 2 * ty.A.Millis.MINUTE,
    rG = 5 * ty.A.Millis.SECOND;
function rF(e) {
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
            nameplate: E,
            avatarDecoration: x,
            "data-jump-section": _,
        } = e,
        b = i.useRef(null),
        y = r ?? b,
        T = (0, lZ.F_)({ avatarDecoration: x, size: (0, Q.T)(p._3.SIZE_32) }),
        I = (0, eo.A)(),
        { updateOpenPopoutRef: S } =
            ((t = i.useRef(null)),
            (n = i.useCallback((e) => {
                t.current = () => {
                    (e.onMouseDown(), e.onClick());
                };
            }, [])),
            i.useEffect(() => {
                function e() {
                    t.current?.();
                }
                return (
                    lJ._.subscribe(el.jej.SHOW_ACCOUNT_PROFILE_POPOUT, e),
                    () => {
                        lJ._.unsubscribe(el.jej.SHOW_ACCOUNT_PROFILE_POPOUT, e);
                    }
                );
            }),
            { updateOpenPopoutRef: n }),
        j = (0, X.K)(E),
        N = (0, Y.bg)(),
        R = (0, Y.Td)();
    return null == d
        ? null
        : (0, l.jsx)(v.A, {
              object: el.ZSU.AVATAR,
              children: (0, l.jsx)(lO.A, {
                  user: d,
                  targetElementRef: y,
                  clickTrap: !N,
                  preload: () =>
                      (0, lR.A)(d.id, d.getAvatarURL(void 0, lO.S), {
                          type: "account_popout",
                          withMutualGuilds: !1,
                          withMutualFriends: !1,
                          guildId: void 0,
                      }),
                  renderPopout: (e, t) => {
                      let { closePopout: n, setPopoutRef: i } = e;
                      return (0, l.jsx)(lI, {
                          currentUser: d,
                          openedAt: t,
                          onClose: n,
                          setPopoutRef: i,
                          className: a()(rL.dI, { [rL.UU]: R }),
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
                      let { onMouseEnter: t, onMouseDown: n, ...i } = e;
                      return (0, l.jsxs)("div", {
                          ref: y,
                          style: j,
                          onMouseEnter: t,
                          onMouseDown: n,
                          onClick: (t) => {
                              (e.onClick?.(t), f?.(t));
                          },
                          className: a()(rL.Q9, { [rL.ZQ]: null != E }),
                          children: [
                              (0, l.jsx)(h.D, {
                                  ...i,
                                  onClick: (t) => {
                                      (t.stopPropagation(), e.onClick?.(t), f?.(t));
                                  },
                                  "aria-label": e$.intl.string(e$.t["5fWB8U"]),
                                  focusProps: { ringTarget: y },
                                  className: rL.$n,
                                  "data-jump-section": _,
                              }),
                              (0, l.jsx)(rD, {
                                  size: p._3.SIZE_32,
                                  src: d.getAvatarURL(void 0, 28, !1),
                                  avatarDecoration: T,
                                  status: c ? el.clD.STREAMING : m,
                                  voiceStatus: (0, p.n$)(s, o),
                                  voiceDb: u,
                                  className: rL.my,
                                  "aria-hidden": !0,
                              }),
                              (0, l.jsx)("div", { className: rL.oM, children: C(I) }),
                          ],
                      });
                  },
              }),
          });
}
class rB extends i.PureComponent {
    speakingWhileMutedTooltipTimeout = new m.Ep();
    lastSpeakingWhileMutedNotificationTime = void 0;
    state = { hovered: !1, shouldShowNametagTooltip: !1, shouldShowSpeakingWhileMutedTooltip: !1, hoveringOnMute: !1 };
    containerRef = i.createRef();
    avatarWithPopoutRef = i.createRef();
    componentDidUpdate(e) {
        let { speakingWhileMuted: t, occluded: n } = e,
            { speakingWhileMuted: l, occluded: i } = this.props;
        (i !== n && this.handleOccludedChanged(), l !== t && this.handleSpeakingWhileMutedChanged());
    }
    componentWillUnmount() {
        this.speakingWhileMutedTooltipTimeout.stop();
    }
    handleToggleSelfMute = () => {
        let { serverMute: e, suppress: t, selfMute: n } = this.props;
        ((0, F.A)(e, t, el.JJy.ACCOUNT_PANEL), (0, B.XJ)(M.A.ACCOUNT, B.OP.MIC, n));
    };
    handleToggleSelfDeaf = () => {
        let { serverDeaf: e, selfDeaf: t } = this.props;
        ((0, G.A)(e, el.JJy.ACCOUNT_PANEL), (0, B.XJ)(M.A.ACCOUNT, B.OP.DEAFEN, !t));
    };
    handleOpenAccountSettings = () => {
        (this.dismissTooltips(),
            lq.A.isConnected()
                ? (0, tu.openUserSettings)(to.WebUserSettings.VOICE_AND_VIDEO_PANEL)
                : (0, tu.openUserSettings)());
    };
    handleOpenSettingsContextMenu = (e) => {
        let { currentUser: t } = this.props;
        null != t &&
            (0, x.L3)(e, async () => {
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
                    n.e(300641),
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
                    n.e(638282),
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
                    n.e(613538),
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
                    n.e(493888),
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
                    n.e(374962),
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
                    n.e(401425),
                    n.e(934081),
                    n.e(880186),
                    n.e(302458),
                    n.e(556436),
                    n.e(280574),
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
                    n.e(274698),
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
                    n.e(245851),
                    n.e(971848),
                    n.e(652014),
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
                    n.e(860350),
                    n.e(769590),
                    n.e(301307),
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
                    n.e(3093),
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
                    n.e(310933),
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
                    n.e(29159),
                    n.e(910471),
                    n.e(147662),
                    n.e(813451),
                    n.e(430858),
                    n.e(364827),
                    n.e(418646),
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
                    n.e(752278),
                    n.e(678157),
                    n.e(755936),
                    n.e(990067),
                    n.e(385154),
                    n.e(130795),
                    n.e(313537),
                    n.e(953665),
                    n.e(397270),
                    n.e(406222),
                    n.e(393336),
                    n.e(761597),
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
                    n.e(745959),
                    n.e(858529),
                    n.e(190335),
                    n.e(481987),
                    n.e(595653),
                    n.e(958038),
                    n.e(719466),
                    n.e(832728),
                    n.e(406174),
                    n.e(27355),
                    n.e(723625),
                    n.e(126437),
                    n.e(481647),
                    n.e(749248),
                    n.e(929792),
                    n.e(704434),
                    n.e(900361),
                    n.e(913823),
                    n.e(776273),
                    n.e(713708),
                    n.e(282833),
                    n.e(572963),
                    n.e(811310),
                    n.e(391763),
                    n.e(21921),
                    n.e(844780),
                    n.e(942724),
                    n.e(161275),
                    n.e(761253),
                    n.e(763096),
                    n.e(838090),
                    n.e(858164),
                    n.e(362274),
                    n.e(857467),
                    n.e(331549),
                    n.e(977547),
                    n.e(570849),
                    n.e(45072),
                    n.e(139970),
                    n.e(676418),
                    n.e(173764),
                    n.e(554241),
                    n.e(430689),
                    n.e(940258),
                    n.e(41250),
                    n.e(780262),
                    n.e(132737),
                    n.e(521930),
                    n.e(203930),
                    n.e(890440),
                    n.e(308555),
                    n.e(885434),
                    n.e(599201),
                    n.e(586127),
                    n.e(508371),
                    n.e(854622),
                    n.e(166495),
                    n.e(192521),
                    n.e(470068),
                    n.e(344502),
                    n.e(836863),
                    n.e(179049),
                    n.e(571210),
                    n.e(37977),
                    n.e(606949),
                    n.e(655708),
                    n.e(146070),
                    n.e(867767),
                    n.e(783276),
                    n.e(203589),
                    n.e(590365),
                    n.e(647177),
                    n.e(989088),
                    n.e(600607),
                    n.e(136149),
                    n.e(688047),
                    n.e(870663),
                    n.e(817989),
                    n.e(88599),
                    n.e(668802),
                    n.e(489749),
                    n.e(177102),
                    n.e(147626),
                    n.e(88342),
                    n.e(613867),
                    n.e(741678),
                    n.e(689393),
                    n.e(727779),
                    n.e(412743),
                    n.e(631358),
                    n.e(717602),
                    n.e(831085),
                    n.e(459414),
                    n.e(437065),
                    n.e(891585),
                    n.e(415266),
                    n.e(636373),
                    n.e(382465),
                    n.e(294857),
                    n.e(89190),
                    n.e(15481),
                    n.e(432209),
                    n.e(952548),
                    n.e(632756),
                    n.e(311802),
                    n.e(893917),
                    n.e(491793),
                    n.e(335395),
                    n.e(698965),
                    n.e(651614),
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
                    n.e(695358),
                    n.e(767837),
                    n.e(473384),
                    n.e(493344),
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
                    n.e(709371),
                    n.e(599719),
                    n.e(235313),
                    n.e(916758),
                    n.e(603998),
                    n.e(823300),
                    n.e(152377),
                    n.e(258398),
                    n.e(390213),
                    n.e(77473),
                    n.e(490010),
                    n.e(531741),
                    n.e(691671),
                    n.e(547801),
                    n.e(579245),
                    n.e(465157),
                    n.e(660249),
                    n.e(440142),
                    n.e(652212),
                    n.e(612287),
                    n.e(720064),
                    n.e(538513),
                    n.e(677420),
                    n.e(733416),
                    n.e(939171),
                    n.e(186212),
                    n.e(325047),
                    n.e(550033),
                    n.e(692513),
                    n.e(305557),
                    n.e(321640),
                    n.e(938579),
                    n.e(658216),
                    n.e(919726),
                    n.e(295175),
                    n.e(36227),
                    n.e(144141),
                    n.e(226863),
                    n.e(415545),
                    n.e(460773),
                    n.e(93907),
                    n.e(944801),
                    n.e(92295),
                    n.e(208018),
                    n.e(589916),
                    n.e(458886),
                    n.e(833636),
                    n.e(848625),
                    n.e(458273),
                    n.e(163069),
                    n.e(851359),
                    n.e(608),
                    n.e(935948),
                    n.e(229666),
                    n.e(896804),
                    n.e(414591),
                    n.e(652111),
                    n.e(741111),
                    n.e(968763),
                    n.e(883952),
                    n.e(159957),
                    n.e(984105),
                    n.e(298107),
                    n.e(411353),
                    n.e(258709),
                    n.e(215920),
                    n.e(536973),
                    n.e(603303),
                    n.e(838056),
                    n.e(356675),
                    n.e(144179),
                    n.e(954289),
                    n.e(295998),
                    n.e(480945),
                    n.e(819193),
                    n.e(437961),
                    n.e(780611),
                    n.e(201243),
                    n.e(228850),
                    n.e(508829),
                    n.e(276297),
                    n.e(365011),
                    n.e(720045),
                    n.e(26001),
                    n.e(528384),
                    n.e(927914),
                    n.e(269786),
                    n.e(568881),
                    n.e(97009),
                    n.e(113945),
                    n.e(527687),
                    n.e(78601),
                    n.e(780407),
                    n.e(908081),
                    n.e(687142),
                    n.e(950535),
                    n.e(758972),
                    n.e(790611),
                    n.e(914248),
                    n.e(886913),
                    n.e(342234),
                    n.e(81189),
                    n.e(892759),
                    n.e(760989),
                    n.e(144989),
                    n.e(200203),
                    n.e(675367),
                    n.e(973819),
                    n.e(904774),
                    n.e(726294),
                    n.e(559754),
                    n.e(168768),
                    n.e(624643),
                    n.e(124647),
                    n.e(15428),
                    n.e(151081),
                    n.e(829260),
                    n.e(781949),
                    n.e(9205),
                    n.e(384794),
                    n.e(517149),
                    n.e(922606),
                    n.e(627069),
                    n.e(965061),
                    n.e(604336),
                    n.e(574678),
                    n.e(555732),
                    n.e(88239),
                    n.e(340996),
                    n.e(469709),
                    n.e(441602),
                    n.e(368684),
                    n.e(472789),
                    n.e(967874),
                    n.e(612449),
                    n.e(228590),
                    n.e(761525),
                    n.e(273937),
                    n.e(803191),
                    n.e(867541),
                    n.e(742726),
                    n.e(377663),
                    n.e(341701),
                    n.e(830873),
                    n.e(294607),
                    n.e(137937),
                    n.e(31366),
                    n.e(749736),
                    n.e(575227),
                    n.e(468083),
                    n.e(563075),
                    n.e(401980),
                    n.e(548730),
                    n.e(39689),
                    n.e(127659),
                    n.e(871467),
                    n.e(350949),
                    n.e(788976),
                    n.e(51892),
                    n.e(841838),
                    n.e(396325),
                    n.e(800916),
                    n.e(277016),
                    n.e(695221),
                    n.e(795752),
                    n.e(897073),
                    n.e(209561),
                    n.e(86293),
                    n.e(946430),
                    n.e(124916),
                    n.e(512162),
                    n.e(866008),
                    n.e(163918),
                    n.e(396854),
                    n.e(998882),
                    n.e(369501),
                    n.e(303710),
                    n.e(525499),
                    n.e(79216),
                    n.e(545006),
                    n.e(419360),
                    n.e(10622),
                    n.e(949013),
                    n.e(202669),
                    n.e(860003),
                    n.e(656778),
                    n.e(587732),
                    n.e(146149),
                    n.e(645830),
                    n.e(733771),
                    n.e(87729),
                    n.e(946039),
                    n.e(799657),
                    n.e(966598),
                    n.e(995602),
                    n.e(499353),
                    n.e(297663),
                    n.e(961246),
                    n.e(228011),
                    n.e(176952),
                    n.e(96200),
                    n.e(569468),
                    n.e(886492),
                    n.e(360536),
                    n.e(960816),
                    n.e(686774),
                    n.e(759174),
                    n.e(175284),
                    n.e(102657),
                    n.e(631262),
                    n.e(269442),
                    n.e(983947),
                    n.e(944727),
                    n.e(350681),
                    n.e(705871),
                    n.e(527462),
                    n.e(501888),
                    n.e(186546),
                    n.e(168031),
                    n.e(802183),
                    n.e(271203),
                    n.e(186799),
                    n.e(932011),
                    n.e(384820),
                    n.e(447975),
                    n.e(156132),
                    n.e(101851),
                    n.e(154168),
                    n.e(809962),
                    n.e(774542),
                    n.e(506627),
                    n.e(956814),
                    n.e(443256),
                    n.e(340346),
                    n.e(888205),
                    n.e(220803),
                    n.e(373566),
                    n.e(744630),
                    n.e(815057),
                    n.e(991531),
                    n.e(818066),
                    n.e(666601),
                    n.e(702846),
                    n.e(263587),
                    n.e(521331),
                    n.e(762975),
                    n.e(576068),
                    n.e(636421),
                    n.e(745590),
                    n.e(325757),
                    n.e(523638),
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
                    n.e(165908),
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
                    n.e(645670),
                    n.e(873084),
                    n.e(37373),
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
                    n.e(943288),
                    n.e(474213),
                    n.e(565329),
                    n.e(211163),
                    n.e(993720),
                    n.e(654658),
                    n.e(638396),
                    n.e(276143),
                    n.e(184064),
                    n.e(654624),
                    n.e(445254),
                    n.e(406132),
                    n.e(809548),
                    n.e(543456),
                    n.e(96857),
                ]).then(n.bind(n, 230016));
                return (t) =>
                    (0, l.jsx)(e, { ...t, onClose: x.Z_, onInteraction: (0, V.s)("UserSettingsMenu", M.A.ACCOUNT) });
            });
    };
    audioOnInteractionHandler = (0, V.s)("AudioDeviceMenu", M.A.ACCOUNT);
    handleInputAudioContextMenu = (e, t) => {
        (this.dismissTooltips(),
            (0, x.L3)(e, async () => {
                let { default: e } = await Promise.all([n.e(360536), n.e(678827)]).then(n.bind(n, 385318));
                return () => {
                    let { enabledInputProfiles: n } = (0, lF.d)({ location: "Account" });
                    return (0, l.jsx)(P.f5, {
                        value: t,
                        children: (0, l.jsx)(e, {
                            onClose: x.Z_,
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
            (0, x.L3)(e, async () => {
                let { default: e } = await Promise.all([n.e(360536), n.e(678827)]).then(n.bind(n, 385318));
                return () =>
                    (0, l.jsx)(P.f5, {
                        value: t,
                        children: (0, l.jsx)(e, {
                            onClose: x.Z_,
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
        let { selfMute: e, speakingWhileMuted: t, occluded: n, deviceChangedTooltipType: l } = this.props,
            { hoveringOnMute: i } = this.state,
            r =
                void 0 === this.lastSpeakingWhileMutedNotificationTime ||
                performance.now() - this.lastSpeakingWhileMutedNotificationTime > rU;
        t
            ? !i &&
              e &&
              !n &&
              r &&
              null == l &&
              this.setState({ shouldShowSpeakingWhileMutedTooltip: !0 }, () => {
                  ((this.lastSpeakingWhileMutedNotificationTime = performance.now()),
                      this.speakingWhileMutedTooltipTimeout.start(rw, () =>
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
                currentUser: i,
                status: r,
                userTag: a,
                voiceChannel: s,
            } = this.props;
        if (null == i) return null;
        if ((0, y.A)({ activities: t, status: r, applicationStream: n, voiceChannel: s }))
            return (0, l.jsxs)(O.A, {
                hoverText: a,
                forceHover: e,
                children: [
                    (0, l.jsx)(A.A, { children: nj.Ay.humanizeStatus(r) }),
                    (0, l.jsx)(T.A, {
                        user: i,
                        activities: t,
                        applicationStream: n,
                        voiceChannel: s,
                        textClassName: rL.XD,
                        hideTooltip: !0,
                    }),
                ],
            });
        let o = t?.find((e) => {
            let { type: t } = e;
            return t === u.$.CUSTOM_STATUS;
        });
        return null != o
            ? (0, l.jsxs)(O.A, {
                  hoverText: a,
                  forceHover: e,
                  children: [
                      (0, l.jsx)(A.A, { children: nj.Ay.humanizeStatus(r) }),
                      (0, l.jsx)(ea.A, { activity: o, emojiClassName: rL.Zg, className: rL.WO }),
                  ],
              })
            : null != r && r !== el.clD.UNKNOWN && i.hasUniqueUsername()
              ? (0, l.jsx)(O.A, {
                    hoverText: a,
                    forceHover: e,
                    children: (0, l.jsx)(R, { text: nj.Ay.humanizeStatus(r) }),
                })
              : a;
    }
    renderNameTag = (e) => {
        let { currentUser: t, username: n } = this.props;
        return null == t
            ? null
            : (0, l.jsxs)(l.Fragment, {
                  children: [
                      (0, l.jsx)("div", {
                          className: rL.eW,
                          children: (0, l.jsx)(l8.A, {
                              className: a()({ [rL.e8]: null != e }),
                              children: (0, l.jsx)(ec.A, {
                                  userName: n,
                                  displayNameStyles: e,
                                  effectDisplayType: this.state.hovered ? eu.G.ANIMATED : eu.G.STATIC,
                                  loop: !0,
                                  inProfile: !0,
                              }),
                          }),
                      }),
                      (0, l.jsx)("div", {
                          className: rL.XP,
                          children: (0, l.jsx)(l2.A, { children: this.renderStatus() }),
                      }),
                  ],
              });
    };
    renderNameZone(e) {
        let {
            badgeDirectoryNuxPopoverVariant: t,
            currentUser: n,
            dismissibleContents: i,
            isOrbchievementsEnabled: r,
        } = this.props;
        return null == n
            ? null
            : (0, l.jsx)(iO, {
                  guildId: this.props.selectedGuildId ?? null,
                  currentUser: n,
                  targetElementRef: this.avatarWithPopoutRef,
                  badgeDirectoryNuxPopoverVariant: t,
                  additionalDCs: i.avatar,
                  isOrbchievementsEnabled: r,
                  children: (0, l.jsx)(rF, {
                      ...this.props,
                      ref: this.avatarWithPopoutRef,
                      handleMouseLeave: this.handleMouseLeave,
                      renderNameTag: this.renderNameTag,
                      "data-jump-section": e["data-jump-section"],
                  }),
              });
    }
    render() {
        let { currentUser: e, nameplate: t, voiceChannel: n, isQuestBarEmpty: i, isListenAlongVisible: r } = this.props,
            s = this.state.hovered;
        return null == e
            ? null
            : (0, l.jsx)(C.sk, {
                  children: (e) =>
                      (0, l.jsxs)("div", {
                          ref: this.containerRef,
                          className: a()(rL.kL, { [rL.UG]: null != n, [rL.bc]: !i, [rL.G5]: r }),
                          onMouseEnter: this.handleMouseEnter,
                          onMouseLeave: this.handleMouseLeave,
                          children: [
                              (0, l.jsx)(J.A, { nameplate: t, hovered: s, placement: Z.u.ACCOUNT }),
                              this.renderNameZone(e),
                              (0, l.jsx)(rV, {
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
function rV(e) {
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
            dismissibleContents: E,
            occluded: x,
            nameplate: v,
            accountContainerRef: _,
            deviceChangedTooltipType: b,
            dismissTooltips: y,
            speaking: T,
        } = e,
        S = (0, X.K)(v);
    function j() {
        let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return (0, l.jsx)(rk, {
            webBuildOverride: c,
            onClick: A,
            onContextMenu: C,
            dismissibleContents: [...E.settings, ...e],
            iconForeground: null != v ? rL.t4 : void 0,
            nameplate: v,
        });
    }
    return (0, l.jsxs)("div", {
        className: rL.Uo,
        style: S,
        children: [
            (0, l.jsx)(i0, {
                accountContainerRef: _,
                selfMute: n,
                serverMute: a,
                suppress: o,
                awaitingRemote: r,
                onMouseEnter: d,
                onMouseLeave: m,
                onClick: p,
                onContextMenu: g,
                iconForeground: null != v ? rL.t4 : void 0,
                nameplate: v,
                shouldShowSpeakingWhileMutedTooltip: u,
                shouldShowInputDeviceChangedTooltip: !u && "input" === b,
                dismissTooltips: y,
                speaking: T,
            }),
            (0, l.jsx)(iV, {
                selfDeaf: t,
                serverDeaf: s,
                onClick: f,
                onContextMenu: h,
                awaitingRemote: r,
                iconForeground: null != v ? rL.t4 : void 0,
                nameplate: v,
                shouldShowOutputDeviceChangedTooltip: "output" === b,
                dismissTooltips: y,
            }),
            null != I.hE
                ? (0, l.jsx)(i.Suspense, { fallback: j(), children: (0, l.jsx)(I.hE, { occluded: x, children: j }) })
                : j(),
        ],
    });
}
function rH(e) {
    let t = (0, c.bG)([lq.A], () => null != lq.A.getChannelId()),
        n = (0, eC.Py)(e),
        l = i.useRef(new m.Ep()),
        [r, a] = i.useState(!1);
    i.useEffect(() => {
        t &&
            n &&
            (a(!0),
            l.current.start(rG, () => {
                a(!1);
            }));
    }, [t, n]);
    let s = i.useCallback(() => {
        (a(!1), l.current.stop());
    }, []);
    return (
        (0, b.l0)(() => {
            l.current.stop();
        }),
        { shouldShowTooltip: r, dismissTooltip: s }
    );
}
function rW() {
    let e = (0, c.bG)([ew.default], () => ew.default.getCurrentUser()),
        t = (0, c.bG)([em.default], () => em.default.getId()),
        {
            activities: n,
            streaming: r,
            status: a,
        } = (0, c.cf)([lf.A], () => {
            let e = lf.A.getActivities();
            return {
                activities: e,
                streaming:
                    null !=
                    e.find((e) => {
                        let { type: t } = e;
                        return t === u.$.STREAMING;
                    }),
                status: lf.A.getStatus(),
            };
        }),
        s = (0, c.bG)([lH.A], () => lH.A.getAnyStreamForUser(t)),
        m = (0, _.A)({ userId: t }),
        f = (0, c.bG)([lj.A], () => lj.A.isUserPlayingSounds(t)),
        p = (0, c.bG)([l$.A], () => l$.A.getVoiceVolume(t)),
        g = nj.Ay.useUserTag(e, { decoration: "never" }),
        h = (0, c.bG)([lq.A, lW.A], () => {
            let e = lq.A.getChannelId();
            return null != e ? lW.A.getChannel(e) : null;
        }),
        { mute: A, selfMute: C, suppress: x } = (0, lV.A)(h),
        { selfDeaf: v, deaf: b } = (0, lB.A)(h),
        y = (0, c.bG)([L.A], () => ((0, D.kK)() ? L.A.getCurrentBuildOverride().overrides?.discord_web : null)),
        T = (0, c.bG)(
            [lY.Ay, lX.A],
            () => {
                var e;
                return (
                    lY.Ay.getSpeakingWhileMuted() &&
                    ((e = null != h ? lX.A.getVoiceStateForChannel(h.id) : null),
                    !(x || e?.mute) && (!h?.isGuildStageVoice() || (0, U.eY)(e) === U.zF.ON_STAGE))
                );
            },
            [h, x],
        ),
        I = (0, c.bG)([w.A], () => w.A.isFullscreenInContext()),
        S = (0, c.bG)([lK.A], () => lK.A.hasLayers()),
        j = (0, E.re)(E.DX) || S || l0.P.isDisallowPopupsSet() || I,
        N = (0, c.bG)([ed.default], () => null != ed.default.getAwaitingRemoteSessionInfo()),
        R = (0, c.bG)([lQ.A], () => lQ.A.getGuildId()),
        O = e?.avatarDecoration,
        G = (0, q.A)(O),
        F = nj.Ay.useName(e) ?? "",
        { analyticsLocations: B } = (0, P.Ay)(M.A.ACCOUNT),
        V = (0, $.r)({ user: e, guildId: void 0 }),
        { isQuestBarEmpty: Y } = (0, lS.c9)(),
        Q = (0, c.bG)([lN.A, ew.default, lz.A], () => {
            let e,
                t = lN.A.getSyncingWith(),
                n = lN.A.getActivity(),
                l = [];
            return (
                null != t ? (e = t.partyId) : null != n && null != n.party && null != n.party.id && (e = n.party.id),
                null != e &&
                    (l = o()(Array.from(lz.A.getParty(e) ?? []))
                        .map((e) => ew.default.getUser(e))
                        .filter(lu.Vq)
                        .value()),
                l.length > 1
            );
        }),
        X = { avatar: [], settings: [] },
        Z = (0, nL.Hy)({ location: "Account" }) && !j,
        J = eA.A.useIsEligible(),
        ee = eh.A.coachmarkDismissibleContent,
        ea = (function (e) {
            var t;
            let n = (0, c.bG)([em.default], () => em.default.getId()),
                l = null != n && ef.default.age(n) >= eg.Cw,
                { enabled: i } = ((t = { location: e }), { enabled: ep.useConfig(t).enabled });
            return l && i;
        })("AccountCoachmark"),
        eo = (function (e) {
            let { enabled: t } = er.useConfig({ location: e }),
                n = (0, c.bG)(
                    [et.A],
                    () =>
                        !et.A.isFetching() &&
                        !et.A.getAccounts().some((e) => {
                            let { type: t } = e;
                            return ei.has(t);
                        }),
                ),
                l = (0, c.bG)([en.A], () => en.A.hasConsented(el.YAq.PERSONALIZATION));
            return t && n && l;
        })("AccountCoachmark"),
        eu = (0, es.GZ)("AccountCoachmark"),
        ec = (0, k.b)({ currentUserId: e?.id }),
        eC = (function (e) {
            let t = (0, W.Pr)(e),
                n = (0, H.HX)(d.M.BUILD_A_BEAR_INTRO),
                l = (0, z.xr)((e) => e.fullScreenLayers.some((e) => e.key === K.p)),
                r = i.useRef(l),
                [a, s] = i.useState(!1);
            return (
                i.useEffect(() => {
                    l !== r.current && ((r.current = l), l || s(!0));
                }, [l]),
                t && n && !l && a
            );
        })("AccountCoachmark"),
        eE = (function (e) {
            let t = (0, tc.sw)(),
                n = (0, c.bG)([td.Ay, lk.A], () => {
                    let { showPovClipsInGallery: e } = td.Ay.getSettings();
                    return Object.values(td.Ay.getClips()).some((t) => {
                        let n = null != t.applicationId ? (lk.A.getGame(t.applicationId) ?? null) : null;
                        return (0, lG.A)(t, n, e);
                    });
                }),
                { enabled: l } = lw.A.useConfig({ location: e }, { autoTrackExposure: t && n }),
                r = l && t && n,
                a = (0, c.bG)([em.default], () => em.default.getId());
            i.useEffect(() => {
                r && (0, lP.yO)((0, lU.A)(a));
            }, [r, a]);
            let s = (0, c.bG)(
                    [lL.A],
                    () => {
                        let e = lL.A.getUserProfile(a);
                        return null != e && (null != e.widgets || null == e.fetchError);
                    },
                    [a],
                ),
                o = (0, ls.A)(a),
                u = s && !o.some((e) => e.type === lM.x.CLIPS_GALLERY) && !(0, lD.eH)(o);
            return r && u;
        })("AccountCoachmark");
    j ||
        (X.avatar.push(d.M.DISPLAY_NAME_STYLES_FLYWHEEL_COACHMARK),
        null != ec && X.avatar.push(d.M.BADGE_DIRECTORY_NUX_POPOVER),
        eC && X.avatar.push(d.M.BUILD_A_BEAR_RELAUNCH_COACHMARK),
        J && null != ee && X.settings.push(ee),
        ea && X.settings.push(d.M.GIFT_CARDS_HOLIDAY_MARKETING_COACHMARK),
        eo && X.settings.push(d.M.CONSOLE_CONNECTION_COACHMARK),
        eu && X.settings.push(d.M.CUSTOM_TYPING_INDICATOR_DESKTOP_MARKETING_POPOVER),
        eE && X.settings.push(d.M.CLIPS_PROFILE_WIDGET_NUX_POPOUT),
        X.settings.push(d.M.PRIVATE_PROFILE_COACHMARK));
    let { shouldShowTooltip: ex, dismissTooltip: ev } = rH(iG.oh.AUDIO_INPUT),
        { shouldShowTooltip: e_, dismissTooltip: eb } = rH(iG.oh.AUDIO_OUTPUT),
        ey = i.useMemo(() => (ex ? "input" : e_ ? "output" : void 0), [ex, e_]),
        eT = i.useCallback(
            (e) => {
                switch (e) {
                    case "input":
                        ev();
                        break;
                    case "output":
                        eb();
                }
            },
            [ev, eb],
        );
    return (0, l.jsx)(P.f5, {
        value: B,
        children: (0, l.jsx)(rB, {
            currentUser: e,
            username: F,
            activities: n,
            applicationStream: s,
            voiceChannel: h,
            dismissibleContents: X,
            badgeDirectoryNuxPopoverVariant: ec,
            isOrbchievementsEnabled: Z,
            userTag: g,
            occluded: j,
            selfDeaf: v,
            selfMute: C,
            serverDeaf: b,
            serverMute: A,
            speaking: m,
            playingSoundboard: f,
            voiceDb: p,
            speakingWhileMuted: T,
            status: a,
            streaming: r,
            suppress: x,
            webBuildOverride: y,
            awaitingRemote: N,
            nameplate: V,
            selectedGuildId: R,
            avatarDecoration: G,
            isQuestBarEmpty: Y,
            isListenAlongVisible: Q,
            deviceChangedTooltipType: ey,
            onDismissDeviceChangedTooltip: () => eT(ey),
        }),
    });
}
