(n.d(t, { g: () => rT, A: () => rj }), n(321073));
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
    h = n(265872),
    g = n(939249),
    A = n(140735),
    C = n(312138);
if (221552 == n.j) var v = n(192308);
var x = n(442433),
    E = n(820284),
    _ = n(717558),
    b = n(964486),
    y = n(397244),
    T = n(755388),
    S = n(160808),
    I = n(156150),
    j = n(866323),
    N = n(120842);
function R(e) {
    let { text: t } = e,
        n = (0, j.p)(t, {
            from: { opacity: 0, transform: "translate3d(0, 107%, 0)" },
            enter: { opacity: 1, transform: "translate3d(0, 0, 0)" },
            config: { duration: 220, clamp: !0 },
        });
    return (0, i.jsx)("div", {
        className: N.k,
        children: n((e, t) => (0, i.jsx)(I.animated.div, { className: N.H, style: e, children: t })),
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
    J = n(214881),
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
    es = n(609425),
    eo = n(922301),
    eu = n(16371),
    ec = n(643501),
    ed = n(46653),
    em = n(661191);
let ef = (0, ee.mj)({
    name: "2026-12-holiday-gift-card-marketing",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 1: { enabled: !0 } },
});
var ep = n(425565),
    eh = n(520535),
    eg = n(552122),
    eA = n(74848),
    eC = n(607399),
    ev = n(646514),
    ex = n(935154),
    eE = n(780338);
if (221552 != n.j) var v = n(192308);
var e_ = n(234103),
    eb = n(165862),
    ey = n(877784),
    eT = n(812993),
    eS = n(26137),
    eI = n(473935),
    ej = n(305866),
    eN = n(707554),
    eR = n(95362),
    eO = n(22231),
    eM = n(329921),
    eP = n(805251),
    ek = n(765671),
    eL = n(861304),
    eD = n(287809),
    ew = n(682618),
    eU = n(257339),
    eG = n(982240),
    eF = n(620143),
    eB = n(737667),
    eV = n(470739),
    eH = n(289873),
    eW = n(366056),
    ez = n(477782),
    eK = n(320448),
    eY = n(834730),
    eq = n(993401),
    eQ = n(146587),
    e$ = n(211450);
function eX(e) {
    return (0, i.jsx)("div", {
        className: e$.wE,
        children: (0, i.jsx)(eb.W, {
            "data-menu-migrated": !0,
            variant: "fixed",
            hideScroller: !0,
            onSelect: void 0,
            ...e,
        }),
    });
}
function eZ(e) {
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
        A = (0, eq.rE)({ action: t, onClick: n }),
        [C, x] = l.useState(!1),
        E = l.useRef(null),
        _ = c ?? E,
        b = null != u,
        y = b && p,
        T = l.useCallback(() => {
            x(!0);
        }, []),
        S = l.useCallback(() => {
            (0, v.ue)() || f?.() || x(!1);
        }, [f]);
    function I() {
        return (0, i.jsxs)(i.Fragment, {
            children: [
                (0, i.jsx)("div", { className: e$.iA, children: (0, i.jsx)(r, { size: "xs", color: "currentColor" }) }),
                (0, i.jsxs)("div", {
                    className: e$.$H,
                    children: [
                        (0, i.jsxs)("div", {
                            children: [
                                (0, i.jsx)(eY.E, {
                                    color: "currentColor",
                                    variant: "body-sm/medium",
                                    className: e$.W1,
                                    children: a,
                                }),
                                (0, i.jsx)(eY.E, { color: "currentColor", variant: "body-xs/medium", children: s }),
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
                ? (0, i.jsxs)(i.Fragment, {
                      children: [
                          (0, i.jsx)(g.D, { className: e$.ef, onClick: A, children: I() }),
                          (0, i.jsx)(g.D, {
                              className: e$.ap,
                              "aria-label": eQ.intl.string(eQ.t.PdRCRg),
                              ...e,
                              onClick: T,
                              children: (0, i.jsx)(eK.ChevronSmallRightIcon, { size: "xs", color: "currentColor" }),
                          }),
                      ],
                  })
                : b
                  ? (0, i.jsxs)(g.D, {
                        className: e$.ef,
                        ...e,
                        onClick: T,
                        children: [
                            I(),
                            (0, i.jsx)("div", {
                                className: e$.ap,
                                children: (0, i.jsx)(eK.ChevronSmallRightIcon, { size: "xs", color: "currentColor" }),
                            }),
                        ],
                    })
                  : (0, i.jsx)(g.D, { className: e$.ef, onClick: A, children: I() })),
            (0, i.jsx)("div", { ref: _, className: e$.jG, children: t })
        );
    }
    return b
        ? (0, i.jsx)("li", {
              className: e$.j$,
              onMouseEnter: T,
              onMouseLeave: S,
              children: (0, i.jsx)(h.Y, {
                  targetElementRef: d ?? _,
                  align: m,
                  spacing: 0,
                  renderPopout: u,
                  shouldShow: C,
                  onRequestClose: S,
                  children: j,
              }),
          })
        : (0, i.jsx)("li", { className: e$.j$, children: j() });
}
function eJ(e) {
    let { children: t, "aria-label": n } = e;
    return (0, i.jsx)("ul", { "aria-label": n, children: t });
}
var e0 = n(719718),
    e1 = n(103254),
    e2 = n(796104),
    e3 = n(402102);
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
        UNAVAILABLE: { availability: e3.u.UNAVAILABLE },
        NO_CHARACTER: { availability: e3.u.NO_CHARACTER },
        COMPACT_ASSETS: { compactAssets: !0 },
    },
    e8 = (0, n(196765).v)(() => ({ isNoCharacter: !1, isCompactAssets: !1 }));
var e6 = n(858899);
function e7(e, t) {
    (0, e6.P0)({ text: e, variant: "success" === t ? "success" : "critical" });
}
var e4 = n(718912);
function e9(e, t, n) {
    return {
        id: e,
        label: t,
        action: () => {
            let e = (function () {
                let { isNoCharacter: e, isCompactAssets: t } = e8.getState();
                return { ...(e ? e5.NO_CHARACTER : {}), ...(t ? e5.COMPACT_ASSETS : {}) };
            })();
            return (0, e1.D)("qa_menu", { ...e, ...n });
        },
    };
}
let te = [
    e9("open", e4.default.yLZjcu),
    {
        id: "reset",
        label: e4.default["2DL3aX"],
        description: e4.default.X1JWCe,
        action: async () => {
            (await (0, e2.sm)())
                ? e7(eQ.intl.string(eQ.t.i4jeWR), "success")
                : e7(eQ.intl.string(eQ.t.fEptJP), "failure");
        },
    },
    e9("open-fake-data", e4.default.kPBZ5M, e5.FAKE_DATA),
    e9("open-global-stats", e4.default.UwiUbM, e5.GLOBAL_STATS),
    e9("open-zero-stats", e4.default.BYW9oX, e5.ZERO_STATS),
];
e9("open-unavailable", e4.default["58TARv"], e5.UNAVAILABLE);
let tt = ["reset"];
var tn = n(547507),
    ti = n(641214);
function tl() {
    return (0, i.jsx)(eH.y, { type: eH.t.SPINNING_CIRCLE_SIMPLE, className: ti.u1, itemClassName: ti.$N });
}
function tr(e) {
    let { onClose: t } = e,
        n = (0, W.hF)("CheckpointUserStatusMenuItem"),
        l = (function (e) {
            switch (e) {
                case "off":
                    return [];
                case "reset_only":
                    return te.filter((e) => tt.includes(e.id));
                case "all":
                    return te;
            }
        })(n),
        r = (0, c.bG)([e0.A], () => e0.A.isFetching);
    return (0, i.jsx)(eZ, {
        icon: r ? tl : eW.ExperimentalCheckpointIcon,
        label: eQ.intl.string(tn.default["8hclXY"]),
        sublabel: (0, i.jsx)("span", { className: ti.$B, children: eQ.intl.string(tn.default.BFc4lY) }),
        onClick: async function () {
            (await (0, e1.D)("user_profile_account_popout"), t());
        },
        renderSubmenu:
            "off" !== n
                ? (e) => {
                      let { closePopout: n } = e;
                      return (0, i.jsx)(eX, {
                          navId: "checkpoint-qa-submenu",
                          "aria-label": eQ.intl.string(e4.default["9dS734"]),
                          className: ti.gn,
                          onClose: n,
                          children: l.map((e) =>
                              (0, i.jsx)(
                                  ez.Dr,
                                  {
                                      id: e.id,
                                      label: eQ.intl.string(e.label),
                                      subtext: null != e.description ? eQ.intl.string(e.description) : void 0,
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
var ta = n(176781),
    ts = n(780964),
    to = n(766075),
    tu = n(734066),
    tc = n(419490),
    td = n(409067),
    tm = n(271597),
    tf = n(315710),
    tp = n(534514),
    th = n(475358),
    tg = n(866665),
    tA = n(408278),
    tC = n(625903),
    tv = n(404778),
    tx = n(516521),
    tE = n(43990),
    t_ = n(532624),
    tb = n(927813),
    ty = n(879631),
    tT = n(350535),
    tS = n(341923),
    tI = n(572164),
    tj = n(953932),
    tN = n(280483),
    tR = n(890856),
    tO = n(713517),
    tM = n(609174),
    tP = n(151184);
function tk(e) {
    let { onBeforeEdit: t, variant: n = "primary" } = e,
        r = (0, tM.Y_)(),
        a = l.useCallback(
            (e) => {
                (e.stopPropagation(), e.preventDefault(), t?.(), (0, tm.p)({ initialEditingClipId: r.id }));
            },
            [r, t],
        );
    return (0, i.jsx)(tE.$, {
        onClick: a,
        icon: eO.PencilIcon,
        variant: n,
        size: "sm",
        text: eQ.intl.string(eQ.t.bt75uw),
        fullWidth: !0,
    });
}
var tL = n(82716),
    tD = n(449397),
    tw = n(399053),
    tU = n(285072),
    tG = n(575172);
let tF = l.memo(function (e) {
    let { clip: t, isNew: n, onClose: r, className: s } = e,
        o = l.useRef(null),
        u = (0, Y.Oc)(t),
        { isHoveringOrFocusing: c } = (0, tO.A)(o),
        d = l.useCallback(() => {
            (r?.(), (0, tm.p)({ initialEditingClipId: t.id }));
        }, [t.id, r]);
    return (0, i.jsx)(tM.Cl, {
        clip: t,
        children: (0, i.jsx)(tR.s, {
            ref: o,
            "aria-label": eQ.intl.string(eQ.t.bt75uw),
            onClick: d,
            className: a()(tG.Z1, s),
            children: (0, i.jsx)("div", {
                ref: u,
                className: tG.xn,
                tabIndex: -1,
                children: (0, i.jsxs)(tw.d, {
                    isStatic: !0,
                    children: [
                        n &&
                            (0, i.jsx)("div", {
                                className: tG.Ad,
                                children: (0, i.jsx)(eP.E, { type: "new", variant: "primary" }),
                            }),
                        (0, i.jsxs)(tU.h, {
                            isVisible: c,
                            className: tG.Lw,
                            children: [
                                (0, i.jsxs)("div", {
                                    className: tG.mY,
                                    children: [(0, i.jsx)(tL.z, {}), (0, i.jsx)(tP.k, {})],
                                }),
                                (0, i.jsxs)("div", {
                                    className: tG.E_,
                                    children: [
                                        (0, i.jsx)(tk, { onBeforeEdit: r, variant: "overlay-secondary" }),
                                        (0, i.jsx)(tD.e, {}),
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
var tB = n(696016),
    tV = n(753070),
    tH = n(636107),
    tW = n(48127);
function tz(e) {
    let { onOpenGallery: t, onOpenSettings: n, onClose: r, setPopoutRef: s } = e;
    (0, tN.A)();
    let o = (0, Y.Zs)(r),
        u = l.useRef(null);
    (0, tf.tj)(u, { disable: o });
    let d = (0, c.yK)([tc.Ay], () => Object.values(tc.Ay.getClips())),
        m = (0, c.bG)([tc.Ay], () => tc.Ay.getSettings()),
        f = (0, c.bG)([tc.Ay], () => tc.Ay.getNewClipIds()),
        p = (0, tS.H)(),
        h = (0, c.bG)([tc.Ay], () => tc.Ay.getEnableAutoclipping()),
        g = (0, c.bG)([t_.Ay], () => t_.Ay.getKeybindForAction(ei.hCu.SAVE_CLIP)),
        A = l.useCallback(
            (e) => {
                ((u.current = e), s?.(e));
            },
            [s],
        ),
        C = !m.showPovClipsInGallery,
        v = l.useMemo(() => {
            let e = d.filter((e) => e.type === tB.nQ.CLIP && "" !== e.thumbnail && (!C || !(0, td.kD)(e)));
            return (e.sort((e, t) => t.createdAt - e.createdAt), e);
        }, [d, C]),
        x = l.useMemo(() => v.slice(0, 16), [v]),
        E = v.length > 16,
        _ = null != g ? tT.dI(g.shortcut, !0) : null,
        b = [
            (0, ty.$)(m.clipsLength / tb.A.Millis.SECOND),
            (0, tV.zr)(m.clipsQuality.resolution),
            eQ.intl.formatToPlainString(eQ.t.Qb44XH, { fps: m.clipsQuality.frameRate }),
        ];
    return (
        p && b.push(eQ.intl.string(tH.default.XWkJoi)),
        (0, i.jsxs)("div", {
            ref: A,
            className: a()(tW.SW, { [tW.cB]: o }),
            "aria-hidden": o || void 0,
            inert: o,
            role: "dialog",
            "aria-label": eQ.intl.string(eQ.t.z2jK6X),
            children: [
                (0, i.jsxs)("div", {
                    className: tW.wx,
                    children: [
                        (0, i.jsxs)("div", {
                            className: tW.$,
                            children: [
                                (0, i.jsx)(tp.D, {
                                    variant: "heading-sm/semibold",
                                    color: "text-strong",
                                    children: eQ.intl.string(eQ.t.z2jK6X),
                                }),
                                null != _ && (0, i.jsx)(th.e, { className: tW.P, shortcut: _ }),
                            ],
                        }),
                        (0, i.jsxs)("div", {
                            className: tW.$s,
                            children: [
                                (0, i.jsx)(tg.m, {
                                    text: eQ.intl.string(eQ.t["3D5yo/"]),
                                    children: (0, i.jsx)(tA.K, {
                                        onClick: () => n(),
                                        icon: tC.SettingsIcon,
                                        size: "sm",
                                        variant: "icon-only",
                                        "aria-label": eQ.intl.string(eQ.t["3D5yo/"]),
                                    }),
                                }),
                                (0, i.jsx)(tg.m, {
                                    text: eQ.intl.string(tH.default["55C2MH"]),
                                    children: (0, i.jsx)(tA.K, {
                                        onClick: () => t(),
                                        icon: ta.ClipsIcon,
                                        size: "sm",
                                        variant: "icon-only",
                                        "aria-label": eQ.intl.string(tH.default["55C2MH"]),
                                    }),
                                }),
                            ],
                        }),
                    ],
                }),
                (0, i.jsxs)("div", {
                    className: tW.ov,
                    children: [
                        b.map((e, t) =>
                            (0, i.jsxs)(
                                l.Fragment,
                                {
                                    children: [
                                        t > 0 && (0, i.jsx)("span", { className: tW.LO, children: "\u2022" }),
                                        (0, i.jsx)(eY.E, {
                                            variant: "body-xs/normal",
                                            color: "text-muted",
                                            tag: "span",
                                            className: tW.c5,
                                            children: e,
                                        }),
                                    ],
                                },
                                e,
                            ),
                        ),
                        p &&
                            (0, i.jsx)(eY.E, {
                                variant: "body-xs/semibold",
                                color: h ? "text-strong" : "text-feedback-critical",
                                tag: "span",
                                className: tW.wS,
                                children: h ? eQ.intl.string(tH.default.lTwKmt) : eQ.intl.string(tH.default.GNDqtf),
                            }),
                    ],
                }),
                (0, i.jsx)(tv.c, {}),
                x.length > 0
                    ? (0, i.jsxs)(tx.Ch, {
                          className: tW.Vg,
                          fade: !0,
                          disableFocusRingScope: !0,
                          children: [
                              x.map((e) => (0, i.jsx)(tF, { clip: e, isNew: f.includes(e.id), onClose: r }, e.id)),
                              E &&
                                  (0, i.jsx)("div", {
                                      className: tW.qr,
                                      children: (0, i.jsx)(tE.$, {
                                          onClick: () => t(),
                                          text: eQ.intl.string(tH.default["55C2MH"]),
                                          variant: "secondary",
                                          size: "sm",
                                      }),
                                  }),
                          ],
                      })
                    : (0, i.jsx)(tK, { keybindString: _ }),
            ],
        })
    );
}
function tK(e) {
    let { keybindString: t } = e,
        n = (0, tI.E)();
    return (0, i.jsxs)("div", {
        className: tW.p$,
        children: [
            (0, i.jsx)(eY.E, {
                variant: "body-md/medium",
                color: "text-default",
                className: tW.qO,
                children: eQ.intl.string(tH.default.mjfghy),
            }),
            n
                ? null != t &&
                  (0, i.jsx)(eY.E, {
                      variant: "body-sm/medium",
                      color: "text-muted",
                      className: tW.CZ,
                      children: eQ.intl.format(tH.default.y4zC7j, {
                          protipHook: (e) =>
                              (0, i.jsx)(
                                  eY.E,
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
function tY(e) {
    let { onClose: t, popoutContainerRef: n } = e,
        r = (0, tu.sw)(),
        a = !(0, c.bG)([tc.Ay], () => tc.Ay.getSettings().showPovClipsInGallery),
        s = (0, c.bG)(
            [tc.Ay],
            () => {
                let e = tc.Ay.getNewClipIds();
                return a
                    ? e.filter((e) => {
                          let t = tc.Ay.getClipById(e);
                          return null != t && !(0, td.kD)(t);
                      }).length
                    : e.length;
            },
            [a],
        ),
        o = l.useCallback(
            (e) => {
                (t(), (0, tm.p)({ initialEditingClipId: e }));
            },
            [t],
        ),
        u = l.useCallback(() => {
            (t(), (0, to.openUserSettings)(ts.X.CLIPS_PANEL));
        }, [t]);
    return r
        ? (0, i.jsx)(eZ, {
              action: "PRESS_CLIPS",
              icon: ta.ClipsIcon,
              label: eQ.intl.string(eQ.t.z2jK6X),
              trailing: s > 0 ? (0, i.jsx)(eT.hV, { count: s }) : null,
              onClick: () => o(),
              submenuTargetElementRef: n,
              submenuAlign: "bottom",
              shouldKeepSubmenuOpen: Y.zp,
              renderSubmenu: (e) => (0, i.jsx)(tz, { ...e, onOpenGallery: o, onOpenSettings: u, onClose: t }),
          })
        : null;
}
var tq = n(971217),
    tQ = n(577390),
    t$ = n(287727),
    tX = n(31956),
    tZ = n(744808),
    tJ = n(645507),
    t0 = n(263775),
    t1 = n(970931),
    t2 = n(789645),
    t3 = n(775602),
    t5 = n(832248),
    t8 = n(462887),
    t6 = n(736653),
    t7 = n(439174),
    t4 = n(270060),
    t9 = n(105909),
    ne = n(682901);
function nt() {
    let e = (0, t9.Xb)(),
        t = (0, t4.h)();
    if (null == e || !t) return null;
    let n = new Date().getTime();
    for (let t = ne.sp.length - 1; t >= 0; t--) {
        let i = ne.VD[ne.sp[t]],
            l = new Date(e);
        if ((l.setMonth(l.getMonth() + i.tenureReqNumMonths), l.setHours(l.getHours() + 30), n > l.getTime()))
            if (n - l.getTime() < 6048e5) return i.id;
            else break;
    }
    return null;
}
let nn = {
        [ne.Ac.PREMIUM_TENURE_1_MONTH]: { dark: " #D76C1F, #F79C53", light: " #8E2A0B, #D4681C" },
        [ne.Ac.PREMIUM_TENURE_3_MONTH]: { dark: " #8F9E9E, #C0CBD1", light: " #53555F, #697979" },
        [ne.Ac.PREMIUM_TENURE_6_MONTH]: { dark: " #ED8200, #FFCE46", light: " #744400, #CC7000" },
        [ne.Ac.PREMIUM_TENURE_12_MONTH]: { dark: " #36AAFF, #7BE7CB", light: " #006394, #0089EB" },
        [ne.Ac.PREMIUM_TENURE_24_MONTH]: { dark: " #8670FF, #C2BDFF", light: " #5423CC, #8670FF" },
        [ne.Ac.PREMIUM_TENURE_36_MONTH]: { dark: " #009423, #67FF33", light: " #005C15, #009E25" },
        [ne.Ac.PREMIUM_TENURE_60_MONTH]: { dark: " #E83068, #FF8F70", light: " #881141, #DD1852" },
        [ne.Ac.PREMIUM_TENURE_72_MONTH]: { dark: " #829AE8, #DDB4FF, #A2D6FF", light: " #6881D4, #956CB8, #5491A0" },
    },
    ni = {
        [ne.Ac.PREMIUM_TENURE_1_MONTH]: {
            dark: "https://cdn.discordapp.com/assets/content/76b6239d8631db63ae8ddfae2959791fe02bcc550c376cb35d77ef9df1a62ee5.webm",
            light: "https://cdn.discordapp.com/assets/content/f09f5aa678c2d463109f0ca84a572646c1b6b21974865e84ac92f3c3a3f50b87.webm",
        },
        [ne.Ac.PREMIUM_TENURE_3_MONTH]: {
            dark: "https://cdn.discordapp.com/assets/content/333650072ffe3aa581594ad0a78d525ce57e9e34bd236acb81db8b75aa25df7c.webm",
            light: "https://cdn.discordapp.com/assets/content/adb6e9b17112ca46167a49c50860b17c3aae5f0e56be9c82baa62ffdd664ad24.webm",
        },
        [ne.Ac.PREMIUM_TENURE_6_MONTH]: {
            dark: "https://cdn.discordapp.com/assets/content/279e3118d1cfcc6cfa8decab76b4153e4c3c1eff8a2e77888ae51b96c7292888.webm",
            light: "https://cdn.discordapp.com/assets/content/e2d18cff69e5718d2836557c0089cf5056f5e833e25e28b6e98bdbc1503d726f.webm",
        },
        [ne.Ac.PREMIUM_TENURE_12_MONTH]: {
            dark: "https://cdn.discordapp.com/assets/content/74b1267eebcf0dcd18ac9fb16c89d231604489cfa3d0eebcd71a4c24962e3538.webm",
            light: "https://cdn.discordapp.com/assets/content/20265cc95d50db21c86b4a217c967c535561fcb6bfa733df6ba1d0393ca5f980.webm",
        },
        [ne.Ac.PREMIUM_TENURE_24_MONTH]: {
            dark: "https://cdn.discordapp.com/assets/content/68ae410145a1ab508c52f2431e5f808b4cd60d89d74d41f07d6a85ce75106a2a.webm",
            light: "https://cdn.discordapp.com/assets/content/7aba50f994ce9e66bacabe14aafb881e43997136887f81054f1f025f032f7aea.webm",
        },
        [ne.Ac.PREMIUM_TENURE_36_MONTH]: {
            dark: "https://cdn.discordapp.com/assets/content/03f8fb27edf5fc0c15d71326623a871339eab9fc36316afab2fcce955049d726.webm",
            light: "https://cdn.discordapp.com/assets/content/566f4db88f64218ac2df0ac3af6bbc975dcd25044e5fdceb0ee8889b2b13c86c.webm",
        },
        [ne.Ac.PREMIUM_TENURE_60_MONTH]: {
            dark: "https://cdn.discordapp.com/assets/content/d2e0f57d4f0054e58fa2b13a28e2ccef6168ffd752760b84feff4da9b076912a.webm",
            light: "https://cdn.discordapp.com/assets/content/2bbcfd689cc2c402457c21c93b81c98537936d7e54ac6ac46d6a3133519b0101.webm",
        },
        [ne.Ac.PREMIUM_TENURE_72_MONTH]: {
            dark: "https://cdn.discordapp.com/assets/content/2d56eadb5dd14d8bc5d74a55d04cef85bfc2d083b6b0ea53f389c9f34993237a.webm",
            light: "https://cdn.discordapp.com/assets/content/c5e4aed8b111912db02d0aa12a73d162720f27aaf432000378344e94cde1ec65.webm",
        },
    };
var nl = n(570484);
let nr = l.lazy(() => Promise.all([n.e(969274), n.e(924832)]).then(n.bind(n, 748579)));
function na() {
    let e = (0, c.bG)([t3.Ay], () => t3.Ay.useReducedMotion),
        t = (0, t5.A)((e) => e.shouldRenderTenureLevelUp),
        n = (function () {
            let e = nt(),
                t = (0, t8.M)((0, t6.Ay)());
            if (null == e) return null;
            let n = nn[e],
                i = ni[e],
                l = {
                    currentBadge: (0, t7.e0)(e),
                    currentBadgeTextGradient: t ? n?.dark : n?.light,
                    levelUpVideoSrc: t ? i?.dark : i?.light,
                },
                r = ne.sp.indexOf(e);
            if (r > 0) {
                let e = ne.sp[r - 1],
                    n = nn[e];
                ((l.prevBadge = (0, t7.e0)(e)), (l.prevBadgeTextGradient = t ? n?.dark : n?.light));
            }
            return l;
        })(),
        [r, a] = l.useState(null);
    return (null != n && null == r && a(n), e || !t || null == r) ? null : (0, i.jsx)(ns, { levelUpData: r });
}
function ns(e) {
    let { levelUpData: t } = e,
        n = l.useRef(null),
        r = l.useCallback(() => {
            t5.A.setState({ shouldRenderTenureLevelUp: !1 });
        }, []);
    return (0, i.jsx)(tf.Ok, {
        containerRef: n,
        children: (0, i.jsxs)("div", {
            className: nl.i,
            children: [
                (0, i.jsx)("div", {
                    className: nl.b,
                    children: (0, i.jsx)(tg.m, {
                        text: eQ.intl.string(eQ.t.cpT0Cq),
                        children: (0, i.jsx)(tA.K, {
                            icon: t2.XSmallIcon,
                            variant: "secondary",
                            size: "sm",
                            onClick: r,
                            "aria-label": eQ.intl.string(eQ.t.cpT0Cq),
                        }),
                    }),
                }),
                (0, i.jsx)(l.Suspense, { fallback: null, children: (0, i.jsx)(nr, { levelUpData: t }) }),
            ],
        }),
    });
}
var no = n(397562),
    nu = n(206835),
    nc = n(183555),
    nd = n(262),
    nm = n(527212),
    nf = n(100663),
    np = n(718019),
    nh = n(522411),
    ng = n(915614),
    nA = n(24444),
    nC = n(559506),
    nv = n(646986),
    nx = n(494213),
    nE = n(946356),
    n_ = n(465829),
    nb = n(587168),
    ny = n(624479),
    nT = n(206845),
    nS = n(957565),
    nI = n(427262),
    nj = n(62119);
function nN(e) {
    let { user: t, isVisible: n } = e,
        { trackUserProfileAction: l } = (0, nc.NJ)();
    return nS.p5
        ? (0, i.jsx)(nT.A, {
              text: eQ.intl.string(eQ.t.y5MwJy),
              delay: 0,
              "aria-label": !1,
              copyValue: nI.Ay.getUserTag(t, { decoration: "never", identifiable: "always" }),
              onCopy: () => l({ action: "COPY_USERNAME" }),
              children: (e) =>
                  (0, i.jsx)(g.D, {
                      ...e,
                      className: a()(nj.c, { [nj.R]: n }),
                      "aria-label": eQ.intl.string(eQ.t.y5MwJy),
                      children: (0, i.jsx)(ny.CopyIcon, { size: "xs", color: "currentColor" }),
                  }),
          })
        : null;
}
var nR = n(706482),
    nO = n(804329),
    nM = n(442228),
    nP = n(253932),
    nk = n(362862),
    nL = n(621466),
    nD = n(318254),
    nw = n(863610),
    nU = n(421773),
    nG = n(318346),
    nF = n(923138),
    nB = n(309954),
    nV = n(673125),
    nH = n(489422),
    nW = n(769001);
function nz(e) {
    let { popoutContainerRef: t, scrollerRef: n, shouldScrollIntoView: r, onCloseAccountPopout: s } = e;
    (0, nF.I)({ enabled: !0 });
    let { balance: o } = (0, nB.W)(),
        u = (0, c.bG)([nV.Ay], () =>
            nV.Ay.userOpenedWalletViaProfileDCF ? nV.Y0.NEW_ACHIEVEMENT : nV.Ay.clientUnreadNotificationType,
        );
    l.useEffect(
        () => () => {
            nV.Ay.setUserOpenedWalletViaProfileDCF(!1);
        },
        [],
    );
    let { isHovered: d, onMouseEnter: m, onMouseLeave: f, setIsHovered: p, cancelTimers: A } = (0, nU.A)(0, 500),
        C = l.useCallback(() => {
            (0, v.ue)() || f();
        }, [f]),
        x = l.useRef(null),
        E = l.useRef(null),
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
                let t = (0, nL.vq)(e.target, Element) ? e.target : null,
                    n = t?.closest(`.${e$.j$}`);
                null != n && n !== x.current && (A(), p(!1));
            }
        }, [d, A, p]));
    let y = l.useRef(!1);
    l.useEffect(() => {
        d || (y.current = !1);
    }, [d]);
    let T = l.useCallback(() => {
            (y.current ||
                ((y.current = !0),
                (0, nG.Y)({
                    pageType: M.A.USER_PROFILE_ACCOUNT_POPOUT,
                    sectionType: M.A.ORB_WALLET,
                    ctaObject: M.A.ORB_WALLET_OPEN_FROM_PROFILE,
                })),
                m());
        }, [m]),
        S = (0, eq.rE)({ action: "PRESS_ORBS", onClick: T });
    l.useEffect(() => {
        let e = n?.current,
            t = x.current;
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
    let I = l.useMemo(
            () =>
                null != o
                    ? eQ.intl.format(eQ.t["8xDISf"], { balance: String(o) })
                    : (0, i.jsx)(nw.n, { dotRadius: 3.5, themed: !0, className: nW.K }),
            [o],
        ),
        j = l.useMemo(
            () =>
                u === nV.Y0.NEW_ACHIEVEMENT
                    ? (0, i.jsx)(eP.E, { type: "new", variant: "primary" })
                    : u === nV.Y0.UNCLAIMED_ACHIEVEMENT
                      ? (0, i.jsx)(eP.E, { type: { text: eQ.intl.string(eQ.t.O13yhz) }, variant: "primary" })
                      : null,
            [u],
        ),
        N = l.useCallback(() => {
            (A(), p(!1), s());
        }, [A, p, s]),
        R = l.useCallback(
            (e) => {
                let { relatedTarget: t } = e;
                (0, nL.vq)(t, Node) && null != x.current && x.current.contains(t) && A();
            },
            [A],
        );
    return (0, i.jsx)("li", {
        ref: x,
        className: e$.j$,
        onMouseEnter: T,
        onMouseLeave: C,
        children: (0, i.jsx)(h.Y, {
            targetElementRef: t,
            align: "bottom",
            spacing: -16,
            renderPopout: () =>
                (0, i.jsx)("div", {
                    ref: b,
                    onMouseEnter: m,
                    onMouseLeave: R,
                    children: (0, i.jsx)(nH.vG, { onCloseWallet: N, returnRef: E, isProfilePopout: !0 }),
                }),
            shouldShow: d,
            onRequestClose: C,
            children: (e) =>
                (0, i.jsx)("div", {
                    className: e$.jG,
                    children: (0, i.jsxs)(g.D, {
                        innerRef: E,
                        className: e$.ef,
                        ...e,
                        onClick: S,
                        children: [
                            (0, i.jsx)("div", {
                                className: e$.iA,
                                children: (0, i.jsx)(nD.OrbsIcon, { color: "currentColor", size: "xs" }),
                            }),
                            (0, i.jsx)("div", {
                                className: e$.$H,
                                children: (0, i.jsx)("div", {
                                    children: (0, i.jsx)(eY.E, {
                                        color: "currentColor",
                                        variant: "body-sm/medium",
                                        className: e$.W1,
                                        children: I,
                                    }),
                                }),
                            }),
                            (0, i.jsxs)("div", {
                                className: a()(e$.ap, nW._),
                                children: [
                                    j,
                                    (0, i.jsx)(eK.ChevronSmallRightIcon, { size: "xs", color: "currentColor" }),
                                ],
                            }),
                        ],
                    }),
                }),
        }),
    });
}
var nK = n(290863),
    nY = n(351906),
    nq = n(562153),
    nQ = n(927578);
let n$ = (0, ee.mj)({
        name: "2026-12-account-popout-cleanup",
        kind: "user",
        defaultConfig: { enabled: !1, hideActivity: !1 },
        variations: {
            0: { enabled: !1, hideActivity: !1 },
            1: { enabled: !0, hideActivity: !1 },
            2: { enabled: !0, hideActivity: !0 },
        },
    }),
    nX = (0, ee.mj)({
        name: "2026-12-account-popout-hide-badges-menu-item",
        kind: "user",
        defaultConfig: { enabled: !1 },
        variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
    });
var nZ = n(628284),
    nJ = n(695366),
    n0 = n(413599),
    n1 = n(619019),
    n2 = n(129230),
    n3 = n(429707),
    n5 = n(274303),
    n8 = n(994125),
    n6 = n(347853),
    n7 = n(573879),
    n4 = n(559117),
    n9 = n(43105),
    ie = n(661439),
    it = n(385113),
    ii = n(352003),
    il = n(429913),
    ir = n(334074),
    ia = n(633075),
    is = n(667049),
    io = n(90165),
    iu = n(403362),
    ic = n(49999),
    id = n(518477);
function im(e) {
    let { targetElementRef: t, onClose: r } = e,
        [a, s] = l.useState(!1),
        o = (0, c.bG)([ed.default], () => ed.default.getId()),
        { eligibleApplications: u, markAsDismissed: m } = (function () {
            let e = (0, c.yK)([it.A], () => it.A.getFeaturedApplicationIds());
            ((0, ii.A)(e),
                l.useEffect(() => {
                    (0, ie.X)();
                }, []));
            let t = (0, c.bG)([ed.default], () => ed.default.getId()),
                n = (0, is.A)(t),
                i = l.useMemo(() => n.filter((e) => e instanceof ia.R), [n]),
                r = (0, il.A)(e),
                a = l.useMemo(() => r.filter(iu.Vq), [r]),
                s = (0, c.cf)([io.A], () => {
                    let t = {};
                    for (let n of e) {
                        let e = a.find((e) => e.id === n)?.getCanonicalGameId();
                        null != e && (t[n] = io.A.getLastPlayedDateTime(e));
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
                { eligibleToShow: u, markAsDismissed: m } = (0, ir.hj)({
                    applications: o,
                    dismissibleContent: d.M.APP_WIDGET_V2_PROFILE_UPSELL_COACHMARK,
                    cooldownConfig: ir.SH,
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
                n.e(733814),
                n.e(970129),
                n.e(607468),
                n.e(393514),
                n.e(440636),
                n.e(568960),
                n.e(315289),
                n.e(816027),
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
                n.e(483754),
                n.e(677624),
                n.e(165291),
                n.e(796668),
                n.e(203816),
                n.e(918221),
                n.e(504374),
                n.e(412117),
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
                n.e(750955),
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
                n.e(5053),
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
                n.e(377109),
                n.e(74886),
                n.e(143882),
                n.e(546547),
                n.e(102075),
                n.e(412408),
                n.e(193457),
                n.e(892937),
                n.e(490449),
                n.e(12592),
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
                n.e(127962),
                n.e(863232),
                n.e(332447),
                n.e(11301),
                n.e(959880),
                n.e(77333),
                n.e(633983),
                n.e(910471),
                n.e(813451),
                n.e(430858),
                n.e(364827),
                n.e(540126),
                n.e(942374),
                n.e(827789),
                n.e(960235),
                n.e(486137),
                n.e(646284),
                n.e(733115),
                n.e(365625),
                n.e(80421),
                n.e(206027),
                n.e(393471),
                n.e(637492),
                n.e(198329),
                n.e(678157),
                n.e(755936),
                n.e(990067),
                n.e(385154),
                n.e(130795),
                n.e(313537),
                n.e(544571),
                n.e(397270),
                n.e(406222),
                n.e(761597),
                n.e(373122),
                n.e(221856),
                n.e(686367),
                n.e(971508),
                n.e(147662),
                n.e(397451),
                n.e(920913),
                n.e(274501),
                n.e(965152),
                n.e(692990),
                n.e(305834),
                n.e(723625),
                n.e(745959),
                n.e(858529),
                n.e(222887),
                n.e(481987),
                n.e(595653),
                n.e(958038),
                n.e(719466),
                n.e(298397),
                n.e(830228),
                n.e(27355),
                n.e(953665),
                n.e(406174),
                n.e(776273),
                n.e(713708),
                n.e(913823),
                n.e(282833),
                n.e(393766),
                n.e(572963),
                n.e(838090),
                n.e(521930),
                n.e(203930),
                n.e(599201),
                n.e(554241),
                n.e(141049),
                n.e(780262),
                n.e(600607),
                n.e(88599),
                n.e(229787),
                n.e(870663),
                n.e(437065),
                n.e(952548),
                n.e(893917),
                n.e(83835),
                n.e(636373),
                n.e(230664),
                n.e(655708),
                n.e(889638),
                n.e(782969),
                n.e(490188),
                n.e(508469),
                n.e(493344),
                n.e(938813),
                n.e(252552),
                n.e(608032),
                n.e(823300),
                n.e(77473),
                n.e(440142),
                n.e(547801),
                n.e(186212),
                n.e(538513),
                n.e(919726),
                n.e(144472),
                n.e(325047),
                n.e(359258),
                n.e(334294),
                n.e(144179),
                n.e(536973),
                n.e(414712),
                n.e(908081),
                n.e(914248),
                n.e(922606),
                n.e(829260),
                n.e(965061),
                n.e(555732),
                n.e(255895),
                n.e(746479),
                n.e(401980),
                n.e(671367),
                n.e(568881),
                n.e(946430),
                n.e(350949),
                n.e(308651),
                n.e(582486),
                n.e(134504),
                n.e(248985),
                n.e(704374),
                n.e(553683),
                n.e(280098),
                n.e(181162),
                n.e(186546),
                n.e(547298),
                n.e(571294),
                n.e(966048),
                n.e(706443),
                n.e(674018),
                n.e(443256),
                n.e(247339),
                n.e(114633),
                n.e(373566),
                n.e(909063),
                n.e(915686),
                n.e(331370),
                n.e(621351),
                n.e(825650),
                n.e(781324),
                n.e(469709),
                n.e(886542),
                n.e(765114),
                n.e(659624),
                n.e(318035),
                n.e(963172),
                n.e(444856),
                n.e(634786),
                n.e(906550),
                n.e(373267),
                n.e(272887),
                n.e(291876),
                n.e(803410),
                n.e(235683),
                n.e(237946),
                n.e(550260),
                n.e(560460),
                n.e(69658),
                n.e(722455),
                n.e(656962),
            ]).then(n.bind(n, 276224));
    }, [u.length]),
    0 === u.length)
        ? null
        : (0, i.jsx)(n9.A, {
              targetElementRef: t,
              position: "right",
              gradientColor: "blue",
              graphic: {
                  type: "image",
                  src: "https://cdn.discordapp.com/assets/content/c7446f4156b0cb7fde3b34dd50bb48a7f4699c72a5b2e42ba16091f8c8a93a13.svg",
              },
              title: eQ.intl.string(eQ.t.HMWL9c),
              body: eQ.intl.string(eQ.t["9hfy3A"]),
              onRequestClose: () =>
                  m(
                      u.map((e) => e.id),
                      ic.i.USER_DISMISS,
                  ),
              actions: [
                  {
                      text: eQ.intl.string(eQ.t.VSLDly),
                      loading: a,
                      onClick: function () {
                          (s(!0),
                              (0, nf.openUserProfileModal)({ userId: o, tabSection: id.RP.WIDGETS })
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
                                                  n.e(555732),
                                                  n.e(181162),
                                                  n.e(547298),
                                                  n.e(674018),
                                                  n.e(915686),
                                                  n.e(331370),
                                                  n.e(906550),
                                                  n.e(291876),
                                                  n.e(360545),
                                              ]).then(n.bind(n, 414904));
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
                                              ic.i.TAKE_ACTION,
                                          ),
                                          r());
                                  })
                                  .finally(() => s(!1)));
                      },
                  },
              ],
          });
}
var ip = n(894768),
    ih = n(818348),
    ig = n(709516);
function iA() {
    let e = (0, c.bG)([ip.A], () => ip.A.getStatus()),
        t = (0, nI.MU)(e) ?? "",
        n = e === ih.cl.INVISIBLE || e === ih.cl.OFFLINE;
    return (0, i.jsxs)("div", {
        className: ig.k,
        children: [
            (0, i.jsxs)(A.A, { tag: "div", children: [eQ.intl.string(eQ.t.AHoLf4), ":"] }),
            t,
            t.length > 0 &&
                n &&
                (0, i.jsx)(tg.m, {
                    text: eQ.intl.string(eQ.t.L99HQm),
                    children: (0, i.jsx)(nJ.CircleErrorIcon, {
                        size: "xs",
                        color: ev.A.colors.STATUS_WARNING,
                        "aria-label": eQ.intl.string(eQ.t.L99HQm),
                    }),
                }),
        ],
    });
}
var iC = n(146901),
    iv = n(827827);
let ix = [
        { duration: 15 * tb.A.Millis.MINUTE, label: () => eQ.intl.string(eQ.t["8ot6gv"]) },
        { duration: tb.A.Millis.HOUR, label: () => eQ.intl.string(eQ.t.UMWBZr) },
        { duration: 8 * tb.A.Millis.HOUR, label: () => eQ.intl.string(eQ.t.EpAXPC) },
        { duration: tb.A.Millis.DAY, label: () => eQ.intl.string(eQ.t["755t4q"]) },
        { duration: 3 * tb.A.Millis.DAY, label: () => eQ.intl.string(eQ.t["f3/1ch"]) },
        { duration: void 0, label: () => eQ.intl.string(eQ.t["46dqJY"]) },
    ],
    iE = "forever";
function i_(e) {
    let { status: t, currentStatus: n, description: l } = e,
        r = t !== ei.clD.ONLINE,
        a = (0, i.jsx)(i.Fragment, {
            children: ix.map((e) => {
                let { duration: l, label: r } = e;
                return (0, i.jsx)(
                    ez.Dr,
                    {
                        id: `${t}-${l}`,
                        label: r(),
                        action: () => (0, iv.A)({ nextStatus: t, prevStatus: n, durationMillis: l }),
                        dontCloseOnAction: !0,
                    },
                    l ?? iE,
                );
            }),
        });
    return (0, i.jsx)(ez.Dr, {
        id: t,
        keepItemStyles: !0,
        hasSubmenu: r,
        label: (0, nI.MU)(t),
        subtext: l,
        iconLeft: () => (0, i.jsx)(ex.nW, { status: t, size: 10 }),
        leadingAccessory: { type: "status", status: t },
        action: () => {
            (0, iv.A)({ nextStatus: t, prevStatus: n });
        },
        dontCloseOnAction: !0,
        children: r ? a : void 0,
    });
}
function ib(e) {
    if (null == e || "0" === e) return;
    let { kind: t, dateString: n, timeString: i } = (0, iC._)(e);
    return "today" === t
        ? eQ.intl.formatToPlainString(eQ.t.ZxxHIO, { timeString: i })
        : eQ.intl.formatToPlainString(eQ.t["9OFjSe"], { dateString: n, timeString: i });
}
var iy = n(996988),
    iT = n(207634),
    iS = n(47453);
function iI(e) {
    let { currentUser: t, onClose: n, setPopoutRef: r, openedAt: s, className: o } = e,
        u = __OVERLAY__,
        m = (0, nm.Ay)(t.id, void 0),
        { analyticsLocations: h } = (0, P.Ay)(M.A.USER_PROFILE_ACCOUNT_POPOUT),
        g = (0, nc.pb)({ layout: "ACCOUNT_POPOUT", userId: t.id, guildId: void 0 });
    (0, no.A)(h, m, id.R7.ACCOUNT_POPOUT);
    let { ref: C } = (0, ek.Ay)(),
        { isHoveringOrFocusing: x, isHovering: E } = (0, tO.A)(C);
    (l.useEffect(() => {
        r?.(C.current);
    }, [C, r]),
        l.useEffect(
            () => (
                t5.A.setState({ isOpen: !0 }),
                () => t5.A.setState({ isOpen: !1, shouldRenderTenureLevelUp: !1, shouldScrollToOrbsMenuItem: !1 })
            ),
            [],
        ));
    let _ = (0, c.bG)([nK.A], () => nK.A.getStatus(t.id)),
        b = ib(nP.CY.useSetting()),
        y = (0, c.bG)([nY.A], () => nY.A.hidePersonalInformation),
        T = (0, t1.kB)(),
        S = nP.Q_.useSetting(),
        I = (function (e) {
            let t = nP.CY.useSetting(),
                n = (0, t1.kB)(),
                l = nP.Jr.useSetting();
            function r(i) {
                let l = ib(t);
                if (e === i && null != l) return l;
                switch (i) {
                    case ei.clD.DND:
                        return n ? eQ.intl.string(eQ.t.day5A6) : eQ.intl.string(eQ.t["tq/fMK"]);
                    case ei.clD.INVISIBLE:
                        return eQ.intl.string(eQ.t.zPc6Mc);
                    default:
                        return;
                }
            }
            let a = (0, i.jsx)(i.Fragment, {
                    children: ix.map((t) => {
                        let { duration: n, label: l } = t;
                        return (0, i.jsx)(
                            ez.Dr,
                            {
                                id: `${e}-${n}`,
                                label: l(),
                                action: () => {
                                    (0, t1.ES)(!0, n);
                                },
                                dontCloseOnAction: !0,
                            },
                            n ?? iE,
                        );
                    }),
                }),
                s = i_({ status: ei.clD.ONLINE, currentStatus: e }),
                o = i_({ status: ei.clD.IDLE, currentStatus: e, description: r(ei.clD.IDLE) }),
                u = i_({ status: ei.clD.DND, currentStatus: e, description: r(ei.clD.DND) }),
                c = i_({ status: ei.clD.INVISIBLE, currentStatus: e, description: r(ei.clD.INVISIBLE) });
            return (0, i.jsxs)(i.Fragment, {
                children: [
                    s,
                    (0, i.jsx)(ez.bX, {}, "menu-separator-statuses"),
                    o,
                    u,
                    c,
                    n
                        ? (0, i.jsxs)(i.Fragment, {
                              children: [
                                  (0, i.jsx)(ez.bX, {}, "menu-separator-statuses"),
                                  (0, i.jsx)(
                                      ez.Dr,
                                      {
                                          id: "quiet-mode",
                                          "aria-label": "focus mode",
                                          keepItemStyles: !0,
                                          hasSubmenu: !0,
                                          label: eQ.intl.string(eQ.t.gJRnwK),
                                          iconLeft: eE.BellSlashIcon,
                                          leadingAccessory: { type: "icon", icon: eE.BellSlashIcon },
                                          badge: { text: eQ.intl.string(eQ.t.ApAu9f) },
                                          subtext:
                                              null != l && "0" !== l
                                                  ? eQ.intl.format(eQ.t.BWD8fs, {
                                                        endTime: new Date(Number(l)).toLocaleString(
                                                            eQ.intl.currentLocale,
                                                            {
                                                                month: "numeric",
                                                                day: "numeric",
                                                                hour: "numeric",
                                                                minute: "2-digit",
                                                            },
                                                        ),
                                                    })
                                                  : eQ.intl.string(eQ.t["Br1q+x"]),
                                          action: () => {
                                              (0, t1.ES)(!n);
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
            let t = (0, c.bG)([eD.default], () => eD.default.getCurrentUser()),
                n = (0, c.bG)([nY.A], () => nY.A.hidePersonalInformation),
                l = (0, c.bG)([n0.A], () => (0, t8.M)(n0.A.theme)),
                { multiAccountUsers: r } = (0, n8.K)(),
                a = r.map((r) => {
                    let a = new n1.A(r),
                        s = a.id === t?.id,
                        o = r.tokenStatus === n5.U.INVALID,
                        u = n ? null : `#${a.discriminator}`;
                    return (0, i.jsx)(
                        ez.Dr,
                        {
                            id: a.id,
                            focusedClassName: n4.in,
                            void_label: (e) => {
                                let { isFocused: t } = e;
                                return (0, i.jsxs)("div", {
                                    className: n4.ci,
                                    children: [
                                        (0, i.jsx)(f.eu, {
                                            src: a.getAvatarURL(void 0, 40),
                                            size: p._3.SIZE_24,
                                            "aria-label": r.username,
                                        }),
                                        (0, i.jsxs)("div", {
                                            className: n4.DD,
                                            children: [
                                                (0, i.jsx)(eY.E, {
                                                    className: n4.gE,
                                                    variant: "body-sm/normal",
                                                    children: nI.Ay.getUserTag(a, {
                                                        mode: "username",
                                                        identifiable: n ? "never" : "always",
                                                    }),
                                                }),
                                                !a.hasUniqueUsername() &&
                                                    (0, i.jsx)(eY.E, {
                                                        className: n4.df,
                                                        variant: "body-sm/normal",
                                                        children: u,
                                                    }),
                                            ],
                                        }),
                                        s &&
                                            (0, i.jsx)(nZ.CircleCheckIcon, {
                                                size: "sm",
                                                color: t
                                                    ? ev.A.unsafe_rawColors.WHITE.css
                                                    : ev.A.unsafe_rawColors.BRAND_500.css,
                                                secondaryColor:
                                                    (t && l) || (t && !l)
                                                        ? ev.A.unsafe_rawColors.BRAND_500.css
                                                        : ev.A.unsafe_rawColors.WHITE.css,
                                                className: n4.s0,
                                            }),
                                        o &&
                                            (0, i.jsx)(nJ.CircleErrorIcon, {
                                                color: ev.A.unsafe_rawColors.RED_400.css,
                                                secondaryColor:
                                                    (t && l) || (t && !l)
                                                        ? ev.A.unsafe_rawColors.BRAND_500.css
                                                        : ev.A.unsafe_rawColors.WHITE.css,
                                                size: "xs",
                                                className: n4.s0,
                                            }),
                                    ],
                                });
                            },
                            action: () => {
                                if ((e?.(), o)) (0, n6.A)();
                                else {
                                    var n;
                                    (n = a.id) !== t?.id &&
                                        (n2.default.track(ei.HAw.MULTI_ACCOUNT_SWITCH_ATTEMPT, {
                                            location: { section: ei.JJy.USER_PROFILE },
                                        }),
                                        n3.Mx(n, void 0, n7.WX.MULTI_ACCOUNT_MENU));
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
                            (0, i.jsx)(ez.bX, {}),
                            (0, i.jsx)(ez.Dr, {
                                id: "manage-accounts",
                                label: eQ.intl.string(eQ.t.WbFpq4),
                                action: () => {
                                    (e?.(), (0, n6.A)());
                                },
                            }),
                        ],
                    }),
                ),
                a
            );
        })(n),
        N = (0, nu.A)({ analyticsLocations: h }),
        R = (0, nQ.TW)(t),
        O = (function (e) {
            let { location: t } = e,
                n = (0, c.bG)([eD.default], () => eD.default.getCurrentUser()?.id);
            l.useEffect(() => {
                null == n || eG.Ay.hasCatalogFor(n) || (0, ew.RS)(n);
            }, [n]);
            let i = (0, c.bG)(
                    [eG.Ay],
                    () => (null != n && eG.Ay.hasCatalogFor(n) ? eG.Ay.getUnreadBadges(n).length : 0),
                    [n],
                ),
                r = (0, c.bG)(
                    [eG.Ay, eU.A],
                    () => {
                        if (0 === i) return 0;
                        let e = eU.A.getSeenBadgeIndicators();
                        return eG.Ay.getBadges(n).filter(
                            (t) =>
                                !0 !== t.has_updates &&
                                (t.owned || t.is_earnable) &&
                                (0, eB.Ce)(t.badge_id) &&
                                !e.has(t.badge_id),
                        ).length;
                    },
                    [n, i],
                );
            return (0, eF.e)({ location: t, hasUnread: i > 0 }) ? i + r : 0;
        })({ location: "UserProfileAccountPopout" }),
        k = l.useRef(null),
        L = l.useRef(null),
        D = l.useRef(null),
        w = (0, t$.A)(m?.profileFrame?.skuId),
        U = (0, tQ.A)(m?.profileFrame?.skuId);
    (0, tX.A)({ skuId: m?.profileFrame?.skuId, openedAt: s, context: g, analyticsLocations: h });
    let G = l.useRef((0, t5.A)((e) => e.shouldRenderTenureLevelUp)),
        F = l.useMemo(() => (0, tJ.A)(), []),
        [B, V] = l.useState(() => t5.A.getState().shouldRenderTenureLevelUp);
    function H(e) {
        (n?.(), (0, nf.openUserProfileModal)({ customStatusPrompt: F, sourceAnalyticsLocations: h, ...g, ...e }));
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
            (N(), K());
        }, [N, K]),
        q = (0, nk.Hy)({ location: "UserProfileAccountPopout" }),
        Q = (0, W.FX)("UserProfileAccountPopout"),
        $ = (0, t5.A)((e) => e.shouldScrollToOrbsMenuItem),
        { enabled: X, hideActivity: Z } = n$.useConfig({ location: "UserProfileAccountPopout" }),
        J = (function (e) {
            let { location: t, hasVisibleBadges: n } = e;
            return (0, c.bG)([ee.Bt], () => n && nX.getConfig({ location: t }).enabled, [n, t]);
        })({ location: "UserProfileAccountPopout", hasVisibleBadges: (0, nd.A)(m).length > 0 }),
        [et, en] = (0, t0.kn)([d.M.DISPLAY_NAME_STYLES_FLYWHEEL_EDIT_PROFILE_NEW_BADGE], {
            groupName: void 0,
            bypassAutoDismiss: !0,
        }),
        el = l.useId(),
        er =
            Q &&
            (0, i.jsx)(nE.A.Overlay, {
                className: e$.g0,
                children: (0, i.jsx)(eJ, { children: (0, i.jsx)(tr, { onClose: n }) }),
            }),
        ea = (0, i.jsx)(eZ, {
            action: "PRESS_SET_STATUS",
            label: (0, i.jsx)(iA, {}),
            sublabel: null != b && b,
            icon: () => (0, i.jsx)(ex.nW, { status: _, size: 12 }),
            trailing: (T || _ === ei.clD.DND) && (0, i.jsx)(eE.BellSlashIcon, { size: "xxs" }),
            renderSubmenu: eC.Fr
                ? void 0
                : (e) => {
                      let { closePopout: t } = e;
                      return (0, i.jsx)(eX, {
                          navId: "set-status-submenu",
                          className: e$.hQ,
                          "aria-label": eQ.intl.string(eQ.t.E13trI),
                          onClose: t,
                          children: I,
                      });
                  },
            onClick: eC.Fr
                ? () => {
                      (n(),
                          (0, v.mM)(
                              () =>
                                  new Promise((e) =>
                                      e((e) => {
                                          let { onClose: t, ...n } = e;
                                          return (0, i.jsx)(e_.d, {
                                              onClose: t,
                                              ...n,
                                              size: "sm",
                                              "aria-label": eQ.intl.string(eQ.t["3Uj+2p"]),
                                              children: (0, i.jsx)(eb.W, {
                                                  "data-menu-migrated": !0,
                                                  navId: "set-status-submenu-mobile-web",
                                                  variant: "fixed",
                                                  "aria-label": eQ.intl.string(eQ.t.E13trI),
                                                  hideScroller: !0,
                                                  onClose: t,
                                                  onSelect: void 0,
                                                  children: I,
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
            (0, i.jsx)(eZ, {
                action: "PRESS_VIEW_BADGES",
                icon: ey.RibbonIcon,
                label: eQ.intl.string(eQ.t.l6w3Vj),
                trailing:
                    O > 0
                        ? (0, i.jsxs)(i.Fragment, {
                              children: [
                                  (0, i.jsx)(eT.hV, {
                                      count: O,
                                      color: ev.A.colors.BADGE_PRIMARY_BACKGROUND.css,
                                      "aria-hidden": !0,
                                  }),
                                  (0, i.jsx)(A.A, { children: eQ.intl.formatToPlainString(eQ.t.v9Dvub, { count: O }) }),
                              ],
                          })
                        : null,
                onClick: () => {
                    ((0, eL.default)({
                        actionName: "badge_directory_opened",
                        displayedUserId: t.id,
                        isSociallyNavigated: !1,
                        hasUnreadIndicator: O > 0,
                        source: "account_popout",
                    }),
                        n(),
                        (0, eV.openBadgeDirectoryModal)({ viewingCurrentUserBadges: !0 }));
                },
            }),
        eo = (0, i.jsx)(tY, { onClose: n, popoutContainerRef: C }),
        eu =
            q &&
            (0, i.jsx)(nz, { popoutContainerRef: C, scrollerRef: D, shouldScrollIntoView: $, onCloseAccountPopout: n }),
        ec = (0, i.jsx)(eZ, {
            action: "PRESS_SWITCH_ACCOUNTS",
            icon: eS.UserCircleIcon,
            label: eQ.intl.string(eQ.t.oMNyYN),
            onClick: () => {
                (n(), (0, n6.A)());
            },
            renderSubmenu: (e) => {
                let { closePopout: t } = e;
                return (0, i.jsx)(eX, {
                    navId: "switch-accounts-submenu",
                    "aria-label": eQ.intl.string(eQ.t.wFhVqL),
                    onClose: t,
                    children: j,
                });
            },
        }),
        ed =
            !__OVERLAY__ &&
            nS.p5 &&
            S &&
            (0, i.jsx)(eZ, {
                action: "COPY_USER_ID",
                icon: eI.IdIcon,
                label: eQ.intl.string(eQ.t["/AXYnE"]),
                onClick: () => {
                    ((0, nS.C)(t.id), n());
                },
            });
    return (0, i.jsx)(P.f5, {
        value: h,
        children: (0, i.jsx)(nc.of, {
            value: g,
            openedAt: s,
            fetchStartedAt: m?.fetchStartedAt,
            fetchEndedAt: m?.fetchEndedAt,
            isLoaded: m?.isLoaded,
            children: (0, i.jsxs)(ej.l, {
                ref: C,
                "aria-labelledby": el,
                className: a()(e$.jC, o),
                "data-layer": "base",
                children: [
                    (0, i.jsx)(A.A, {
                        children: (0, i.jsx)(eN.H, { id: el, children: eQ.intl.string(eQ.t["5fWB8U"]) }),
                    }),
                    (0, i.jsxs)(eN.F, {
                        children: [
                            (0, i.jsxs)(nE.A, {
                                className: e$.BK,
                                user: t,
                                displayProfile: m,
                                themeType: iy.d.POPOUT,
                                children: [
                                    X && (0, i.jsx)(nb.A, { children: (0, i.jsx)(nR.yo, { user: t }) }),
                                    (0, i.jsxs)("div", {
                                        className: iS.wx,
                                        children: [
                                            (0, i.jsx)(ng.A, { user: t, displayProfile: m, themeType: iy.d.POPOUT }),
                                            (0, i.jsx)(np.A, {
                                                user: t,
                                                displayProfile: m,
                                                avatarSize: iT.T[iy.d.POPOUT].avatarSize,
                                                onOpenProfile: u ? void 0 : H,
                                            }),
                                            (0, i.jsx)(nO.A, {
                                                ref: k,
                                                user: t,
                                                themeType: iy.d.POPOUT,
                                                onCloseProfile: n,
                                                prompt: F,
                                            }),
                                        ],
                                    }),
                                    (0, i.jsxs)(eR.Ip, {
                                        ref: D,
                                        className: e$.rf,
                                        style: { pointerEvents: B ? "none" : void 0 },
                                        children: [
                                            (0, i.jsx)(nC.A, { userId: t.id }),
                                            (0, i.jsx)(n_.Ay, {
                                                className: X ? void 0 : e$.eF,
                                                user: t,
                                                displayName: nq.Ay.getName(void 0, null, t),
                                                onClickName: u ? void 0 : H,
                                                displayNameTrailing: (0, i.jsx)(nN, { user: t, isVisible: x }),
                                                pronouns: m?.pronouns,
                                                trailing: (0, i.jsx)(nh.A, {
                                                    displayProfile: m,
                                                    themeType: iy.d.POPOUT,
                                                    onClose: n,
                                                    shouldGlowTenureBadge: G.current,
                                                }),
                                            }),
                                            (0, i.jsx)(nA.A, { isPremiumUser: R, onInteraction: n }),
                                            !X &&
                                                (0, i.jsx)(nM.A, {
                                                    userId: t.id,
                                                    userBio: m?.bio,
                                                    hidePersonalInformation: y,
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
                                                (0, i.jsx)(nv.A, {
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
                                                              className: e$.Gv,
                                                              children: [
                                                                  (0, i.jsx)(eq.FD, {
                                                                      action: "EDIT_PROFILE",
                                                                      variant: "primary",
                                                                      size: "sm",
                                                                      fullWidth: !0,
                                                                      icon: eO.PencilIcon,
                                                                      text: eQ.intl.string(eQ.t.s5vZlQ),
                                                                      "aria-label":
                                                                          null != et
                                                                              ? `${eQ.intl.string(eQ.t.s5vZlQ)}, ${eQ.intl.string(eQ.t.y2b7CA)}`
                                                                              : void 0,
                                                                      onClick: function () {
                                                                          (null != et && en(ic.i.TAKE_ACTION), Y());
                                                                      },
                                                                  }),
                                                                  null != et && (0, i.jsx)(eM.N, { className: e$.zW }),
                                                              ],
                                                          }),
                                                          (0, i.jsxs)("div", {
                                                              className: e$.T_,
                                                              children: [
                                                                  er,
                                                                  (0, i.jsx)(nE.A.Overlay, {
                                                                      className: e$.g0,
                                                                      children: (0, i.jsxs)(eJ, {
                                                                          children: [es, eu, eo],
                                                                      }),
                                                                  }),
                                                                  (0, i.jsx)(nE.A.Overlay, {
                                                                      className: e$.g0,
                                                                      children: (0, i.jsxs)(eJ, {
                                                                          children: [ea, ec, ed],
                                                                      }),
                                                                  }),
                                                              ],
                                                          }),
                                                      ],
                                                  })
                                                : (0, i.jsxs)("div", {
                                                      className: e$.T_,
                                                      children: [
                                                          er,
                                                          (0, i.jsx)(nE.A.Overlay, {
                                                              className: e$.g0,
                                                              children: (0, i.jsxs)(eJ, {
                                                                  children: [
                                                                      (0, i.jsx)(eZ, {
                                                                          action: "EDIT_PROFILE",
                                                                          label: eQ.intl.string(eQ.t.s5vZlQ),
                                                                          icon: eO.PencilIcon,
                                                                          trailing:
                                                                              null != et
                                                                                  ? (0, i.jsx)("div", {
                                                                                        className: e$.IO,
                                                                                        "aria-hidden": !0,
                                                                                        children: (0, i.jsx)(eP.E, {
                                                                                            type: "new",
                                                                                            variant: "primary",
                                                                                        }),
                                                                                    })
                                                                                  : null,
                                                                          onClick: () => {
                                                                              (null != et && en(ic.i.TAKE_ACTION), Y());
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
                                                          (0, i.jsx)(nE.A.Overlay, {
                                                              className: e$.g0,
                                                              children: (0, i.jsxs)(eJ, { children: [ec, ed] }),
                                                          }),
                                                      ],
                                                  }),
                                        ],
                                    }),
                                    m?.profileEffect != null &&
                                        !G.current &&
                                        (0, i.jsx)(tq.A, { skuId: m.profileEffect.skuId, isHovering: E }),
                                    null != w && (0, i.jsx)(tZ.A, { frame: w, fadeIn: U }),
                                ],
                            }),
                            (0, i.jsx)(im, { targetElementRef: L, onClose: n }),
                            (0, i.jsx)(na, {}),
                        ],
                    }),
                ],
            }),
        }),
    });
}
var ij = n(201805),
    iN = n(209932),
    iR = n(655116),
    iO = n(365958),
    iM = n(342296),
    iP = n(852712),
    ik = n(389960),
    iL = n(173660),
    iD = n(616356),
    iw = n(734057),
    iU = n(629016),
    iG = n(186111),
    iF = n(24898),
    iB = n(495867),
    iV = n(967198),
    iH = n(485296),
    iW = n(977997),
    iz = n(486020),
    iK = n(203982),
    iY = n(536194),
    iq = n(253400),
    iQ = n(994314),
    i$ = n(485599),
    iX = n(116833);
function iZ(e) {
    let t = "progress" === e.variant,
        n = t
            ? {
                  title: eQ.intl.string(eQ.t.uwDBSq),
                  body: eQ.intl.formatToPlainString(eQ.t.Mk5nzZ, { count: e.newBadgeCount }),
              }
            : { title: eQ.intl.string(eQ.t["5GD53o"]), body: eQ.intl.string(eQ.t["2Rb7tE"]) };
    return (0, i.jsx)(n9.A, {
        targetElementRef: e.targetElementRef,
        shouldShow: !0,
        position: "top",
        alignmentStrategy: "edge",
        align: "left",
        caretConfig: { align: "start" },
        size: "lg",
        graphic: {
            type: "dynamic",
            component: iX.DynamicGraphicComponent.BADGE_DIRECTORY_NUX,
            props: { hasProgress: t, badgeIconUrls: t ? e.badgeIconUrls : void 0 },
        },
        title: n.title,
        body: n.body,
        actions: [{ variant: "primary", text: eQ.intl.string(eQ.t.pHo9tZ), onClick: e.onPrimaryAction }],
        onRequestClose: e.onRequestClose,
    });
}
function iJ(e) {
    let { variantProps: t, targetElementRef: n, markAsDismissed: l } = e;
    return (0, i.jsx)(iZ, {
        ...t,
        onPrimaryAction: () => {
            (l(ic.i.TAKE_ACTION), (0, eL.trackOwnBadgeDirectoryOpened)("nux"), (0, eV.openBadgeDirectoryModal)());
        },
        onRequestClose: () => l(ic.i.USER_DISMISS),
        targetElementRef: n,
    });
}
function i0(e) {
    let { targetElementRef: t, markAsDismissed: n } = e;
    return (0, i.jsx)(n9.A, {
        targetElementRef: t,
        position: "top",
        alignmentStrategy: "edge",
        align: "left",
        caretConfig: { align: "start" },
        title: eQ.intl.string(tn.default.gY1STb),
        body: eQ.intl.string(tn.default["Vlu+rH"]),
        onRequestClose: () => n(ic.i.USER_DISMISS),
        actions: [
            {
                text: eQ.intl.string(tn.default.e3fPDg),
                onClick: async () => {
                    (await (0, e1.D)("relaunch_coachmark")) && n(ic.i.TAKE_ACTION);
                },
            },
        ],
    });
}
var i1 = n(206248);
function i2(e) {
    let { targetElementRef: t, markAsDismissed: n, onCheckItOut: l, position: r, shouldShow: a = !0, children: s } = e,
        o = (0, tu.sw)();
    return (0, i.jsxs)(i.Fragment, {
        children: [
            s,
            a && o
                ? (0, i.jsx)(i1.H, {
                      targetElementRef: t,
                      title: eQ.intl.string(tH.default.Qn21R6),
                      body: eQ.intl.string(tH.default.eFDg0b),
                      badge: "beta",
                      assetUrl:
                          "https://cdn.discordapp.com/assets/content/4c8a4a5e95e1fc7ef746d21f8fb3153da946324813f8551c86a19266ed8e9ab0.png",
                      disableMediaViewer: !0,
                      position: r,
                      caretConfig: { align: "center" },
                      action: {
                          text: eQ.intl.string(eQ.t.RzWDqY),
                          onClick: function () {
                              (n(ic.i.TAKE_ACTION), l());
                          },
                      },
                      onRequestClose: function () {
                          n(ic.i.USER_DISMISS);
                      },
                  })
                : null,
        ],
    });
}
var i3 = n(379848),
    i5 = n(626584),
    i8 = n(757036),
    i6 = n(531685),
    i7 = n(259065),
    i4 = n(873909),
    i9 = n(78294);
let le = new i5.A("DisplayNameStylesFlywheelCoachmark");
function lt(e) {
    let { markAsDismissed: t, targetElementRef: n, children: r } = e,
        { analyticsLocations: a } = (0, P.Ay)(),
        s = (0, l.useRef)(null),
        o = (0, c.bG)([i6.A], () => i6.A.isFocused()),
        u = (0, i8.L)(ne.PremiumTypes.TIER_2),
        d = (0, l.useCallback)(() => {
            t(ic.i.TAKE_ACTION);
            let e = eD.default.getCurrentUser();
            null != e &&
                (0, nf.openUserProfileModal)({
                    userId: e.id,
                    sourceAnalyticsLocations: a,
                    onModalOpen: () => {
                        (0, i7.L)({ analyticsLocations: a, stackingBehavior: "stack" });
                    },
                });
        }, [t, a]),
        m = (0, l.useCallback)(() => {
            t(ic.i.USER_DISMISS);
        }, [t]);
    (0, l.useEffect)(() => {
        o && s.current?.paused ? s.current?.play().catch(le.error) : o || s.current?.pause();
    }, [o]);
    let f = u ? [eQ.intl.string(i4.default.TyUdka)] : [eQ.intl.string(i4.default.dluV0R)];
    return (0, i.jsxs)(i.Fragment, {
        children: [
            r,
            (0, i.jsx)(n9.A, {
                targetElementRef: n,
                shouldShow: !0,
                onRequestClose: m,
                align: "right",
                position: "top",
                caretConfig: { align: "center" },
                gradientColor: "nitro-pink",
                graphic: { type: "video", ref: s, src: i9.A, aspectRatio: "21/9", loop: !0 },
                size: "lg",
                title: eQ.intl.string(i4.default.cYwrp8),
                body: f,
                actions: [{ text: eQ.intl.string(eQ.t["4P5I8V"]), variant: "primary", onClick: d }],
            }),
        ],
    });
}
var ln = n(45780),
    li = n(696451),
    ll = n(71393),
    lr = n(685073),
    la = n(73153);
let ls = { lastSeenInfos: {} },
    lo = ls;
class lu extends c.Ay.PersistedStore {
    static displayName = "GuildTagChangedCoachmarkStore";
    static persistKey = "GuildTagChangedCoachmarkStore";
    initialize(e) {
        lo = e ?? ls;
    }
    getState() {
        return lo;
    }
    getGuildLastSeenInfo(e) {
        return lo.lastSeenInfos[e] ?? null;
    }
}
let lc = new lu(la.h, {
    GUILD_TAG_CHANGED_COACHMARK_SEEN: function (e) {
        let { guildId: t, lastSeenInfo: n } = e;
        lo.lastSeenInfos[t] = n;
    },
    LOGOUT: function () {
        lo = ls;
    },
});
var ld = n(514661);
let lm = new i5.A("GuildTagAvailableCoachmark");
function lf(e) {
    let t = (0, c.bG)([ll.A], () => ll.A.getGuild(e.guildId));
    function n(n) {
        (t?.profile?.tag != null &&
            la.h.dispatch({
                type: "GUILD_TAG_CHANGED_COACHMARK_SEEN",
                guildId: t.id,
                lastSeenInfo: { tag: t.profile.tag },
            }),
            e.onDismiss?.(n));
    }
    let { isAdopting: l, onAdoptTag: r, onEditProfile: a } = (0, ld.A)(t?.id ?? null, () => n(ic.i.TAKE_ACTION));
    if (null == t || !(0, lr.q0)(t))
        return (lm.error("GuildTagChangedCoachmark rendered without guildId for a guild with tags."), e.children);
    let s = [
        { text: eQ.intl.string(eQ.t.jwEaiX), loading: l, onClick: r, variant: "primary" },
        { text: eQ.intl.string(eQ.t.s5vZlQ), onClick: a, variant: "secondary" },
    ];
    return (0, i.jsxs)(i.Fragment, {
        children: [
            e.children,
            (0, i.jsx)(n9.A, {
                targetElementRef: e.targetElementRef,
                shouldShow: !0,
                position: "top",
                graphic: {
                    type: "dynamic",
                    component: iX.DynamicGraphicComponent.GUILD_TAG_COACHMARK_ASSET,
                    props: { guildId: t.id, guildProfile: t.profile },
                },
                title: eQ.intl.formatToPlainString(eQ.t["m/Tc3n"], { guildName: t.name }),
                body: eQ.intl.string(eQ.t.DrAXIr),
                actions: s,
                size: "md",
                onRequestClose: () => n(ic.i.USER_DISMISS),
            }),
        ],
    });
}
function lp(e) {
    let t = (0, c.bG)([ll.A], () => ll.A.getGuild(e.guildId));
    function n(t) {
        e.onDismiss?.(t);
    }
    let { isAdopting: l, onAdoptTag: r, onEditProfile: a } = (0, ld.A)(t?.id ?? null, () => n(ic.i.TAKE_ACTION));
    if (null == t || !(0, lr.q0)(t))
        return (lm.error("GuildTagAvailableCoachmark rendered without guildId for a guild with tags."), e.children);
    let s = [
        { text: eQ.intl.string(eQ.t.jwEaiX), loading: l, onClick: r, variant: "primary" },
        { text: eQ.intl.string(eQ.t.s5vZlQ), onClick: a, variant: "secondary" },
    ];
    return (0, i.jsxs)(i.Fragment, {
        children: [
            e.children,
            (0, i.jsx)(n9.A, {
                targetElementRef: e.targetElementRef,
                shouldShow: !0,
                position: "top",
                graphic: {
                    type: "dynamic",
                    component: iX.DynamicGraphicComponent.GUILD_TAG_COACHMARK_ASSET,
                    props: { guildId: t.id, guildProfile: t.profile },
                },
                title: eQ.intl.formatToPlainString(eQ.t.VFqnyU, { guildName: t.name }),
                body: eQ.intl.string(eQ.t.DrAXIr),
                actions: s,
                size: "md",
                onRequestClose: () => n(ic.i.USER_DISMISS),
            }),
        ],
    });
}
var lh = n(843010),
    lg = n(764231),
    lA = n(208223);
function lC(e) {
    let { groupName: t, targetElementRef: n } = e,
        l = nt(),
        r = (0, c.bG)([t3.Ay], () => t3.Ay.useReducedMotion),
        a = (0, t5.A)((e) => e.isOpen),
        s = (0, lh.G)(),
        o = !r && null != l && !a && !s,
        u = (0, eF.e)({ location: "TenureLevelUpPopover", hasUnread: o });
    return !o || u
        ? null
        : (0, i.jsx)(i3.zJ, {
              contentType: d.M.NITRO_TENURE_BADGE_LEVEL_UP,
              timeRecurringConfig: { cooldownDurationMs: 12096e5 },
              groupName: t,
              children: (e) => {
                  let { visibleContent: t, markAsDismissed: r } = e;
                  return (0, i.jsx)(lv, {
                      recentlyLeveledTenureBadge: l,
                      markAsDismissed: r,
                      targetElementRef: n,
                      shouldShow: t === d.M.NITRO_TENURE_BADGE_LEVEL_UP,
                  });
              },
          });
}
function lv(e) {
    let { recentlyLeveledTenureBadge: t, markAsDismissed: n, targetElementRef: r, shouldShow: a } = e,
        s = ne.sp.indexOf(t),
        o = (0, lA.I)(ne.sp[s > 0 ? s - 1 : s]).ambient,
        u = (0, l.useCallback)(() => {
            (n(ic.i.TAKE_ACTION),
                t5.A.setState({ shouldRenderTenureLevelUp: !0 }),
                iK._.dispatch(ei.jej.SHOW_ACCOUNT_PROFILE_POPOUT, {}));
        }, [n]),
        c = (0, l.useCallback)(() => {
            n(ic.i.USER_DISMISS);
        }, [n]),
        d = ne.VD[t],
        m = eQ.intl.formatToPlainString(eQ.t.ewkaVR, {
            timeMilestone: (0, lg.T)(d.id, d.tenureReqNumMonths)?.toLocaleLowerCase(),
        }),
        f = [{ text: eQ.intl.string(eQ.t.RzWDqY), variant: "primary", onClick: u }];
    return (0, i.jsx)(n9.A, {
        targetElementRef: r,
        onRequestClose: c,
        shouldShow: a,
        caretConfig: { align: "center" },
        graphic: null != o ? { type: "image", src: o, aspectRatio: "6/4" } : void 0,
        size: "lg",
        title: eQ.intl.string(eQ.t.VoDxsV),
        body: m,
        actions: f,
    });
}
var lx = n(764014);
function lE(e) {
    let { targetElementRef: t } = e,
        n = (0, t5.A)((e) => e.isOpen),
        [l, r] = (0, t0.kn)(n ? [] : [d.M.ORB_WALLET_PROFILE_INTRODUCTION_COACHMARK], {
            groupName: ic.m.ACCOUNT_NAME_ZONE,
            bypassAutoDismiss: !0,
        });
    return l === d.M.ORB_WALLET_PROFILE_INTRODUCTION_COACHMARK
        ? (0, i.jsx)(n9.A, {
              targetElementRef: t,
              graphic: { type: "image", src: lx.A },
              position: "top",
              alignmentStrategy: "edge",
              align: "left",
              caretConfig: { align: "start" },
              title: eQ.intl.string(eQ.t["Q+dH5r"]),
              body: eQ.intl.string(eQ.t.YKJw4W),
              onRequestClose: () => r(ic.i.USER_DISMISS),
              actions: [
                  {
                      text: eQ.intl.string(eQ.t.dcOuei),
                      onClick: function () {
                          (r(ic.i.TAKE_ACTION),
                              t5.A.setState({ shouldScrollToOrbsMenuItem: !0 }),
                              nV.Ay.setUserOpenedWalletViaProfileDCF(!0),
                              iK._.dispatch(ei.jej.SHOW_ACCOUNT_PROFILE_POPOUT, {}));
                      },
                  },
              ],
          })
        : null;
}
function l_(e) {
    let { isQuestBarEmpty: t, hasLoadedQuestBar: n } = (0, ij.c9)(),
        l = null != e.targetElementRef.current && t && n,
        [r, a] = (function (e) {
            let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                { shouldShow: n = !0 } = t,
                i = (0, ln.G$)(d.V.ADOPT_CLAN_IDENTITY_NOTICE, e ?? ""),
                l = (0, c.bG)(
                    [ll.A, eD.default, li.Ay],
                    () => {
                        if (null === e) return !1;
                        let t = ll.A.getGuild(e);
                        if (void 0 === t || !(0, lr.Rg)(t) || null == t.profile || null === t.profile.tag) return !1;
                        let n = eD.default.getCurrentUser();
                        if (
                            void 0 === n ||
                            (n.primaryGuild?.identityGuildId === t.id && n.primaryGuild?.tag === t.profile.tag)
                        )
                            return !1;
                        let i = li.Ay.getMember(e, n.id);
                        return null != i && !i.isPending;
                    },
                    [e],
                );
            return (0, t0.ww)(l && n && !i ? [d.M.GUILD_TAG_AVAILABLE_COACHMARK_V2] : [], e ?? "null");
        })(e.guildId, { shouldShow: l }),
        [s, o] = (function (e) {
            let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                { shouldShow: n = !0 } = t,
                i = e?.primaryGuild,
                l = i?.identityGuildId ?? null,
                r = (0, c.bG)([lc], () => (null === l ? null : lc.getGuildLastSeenInfo(l))),
                a = (0, c.bG)([ll.A], () => ll.A.getGuild(l)?.profile?.tag),
                s = null != a && i?.identityGuildId === l && i?.tag === null,
                o = null != l && r?.tag === a,
                u = null !== l && s && !o;
            return (0, t0.Wl)(u && n ? d.M.GUILD_TAG_UPDATED_COACHMARK : null, { cooldownDurationMs: 864e5 });
        })(e.currentUser, { shouldShow: l });
    return l
        ? r === d.M.GUILD_TAG_AVAILABLE_COACHMARK_V2
            ? (0, i.jsx)(lp, {
                  guildId: e.guildId,
                  onDismiss: a,
                  targetElementRef: e.targetElementRef,
                  children: e.children,
              })
            : s === d.M.GUILD_TAG_UPDATED_COACHMARK
              ? (0, i.jsx)(lf, {
                    guildId: e.currentUser.primaryGuild?.identityGuildId ?? null,
                    onDismiss: o,
                    targetElementRef: e.targetElementRef,
                    children: e.children,
                })
              : (0, i.jsxs)(i.Fragment, {
                    children: [
                        (0, i.jsx)(lC, { groupName: ic.m.ACCOUNT_NAME_ZONE, targetElementRef: e.targetElementRef }),
                        e.isOrbchievementsEnabled && (0, i.jsx)(lE, { targetElementRef: e.targetElementRef }),
                        (0, i.jsx)(i3.Ay, {
                            contentTypes: e.additionalDCs ?? [],
                            groupName: ic.m.ACCOUNT_NAME_ZONE,
                            children: (t) => {
                                let { visibleContent: n, markAsDismissed: l } = t;
                                switch (n) {
                                    case d.M.DISPLAY_NAME_STYLES_FLYWHEEL_COACHMARK:
                                        return (0, i.jsx)(lt, {
                                            markAsDismissed: l,
                                            targetElementRef: e.targetElementRef,
                                            children: e.children,
                                        });
                                    case d.M.CLIPS_PRIMARY_ENTRY_POINT_COACHMARK:
                                        return (0, i.jsx)(i2, {
                                            markAsDismissed: l,
                                            position: "top",
                                            targetElementRef: e.targetElementRef,
                                            onCheckItOut: tm.p,
                                            children: e.children,
                                        });
                                    case d.M.BADGE_DIRECTORY_NUX_POPOVER:
                                        return (0, i.jsxs)(i.Fragment, {
                                            children: [
                                                e.children,
                                                (0, i.jsx)(iJ, {
                                                    variantProps: e.badgeDirectoryNuxPopoverVariant,
                                                    markAsDismissed: l,
                                                    targetElementRef: e.targetElementRef,
                                                }),
                                            ],
                                        });
                                    case d.M.BUILD_A_BEAR_RELAUNCH_COACHMARK:
                                        return (0, i.jsxs)(i.Fragment, {
                                            children: [
                                                e.children,
                                                (0, i.jsx)(i0, {
                                                    markAsDismissed: l,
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
var lb = n(348858),
    ly = n(615675),
    lT = n(900797),
    lS = n(847374),
    lI = n(617354),
    lj = n(96020),
    lN = n(42473),
    lR = n(731854),
    lO = n(516171),
    lM = n(577755);
function lP(e) {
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
            events: { onMouseEnter: g, onMouseLeave: A },
        } = (0, lb.I)(m ? "undeafen" : "deafen"),
        C = n ? ly.HeadphonesDenyIcon : f,
        { name: v } = (0, eA.x5)(lR.oh.AUDIO_OUTPUT),
        x = (0, lI.A)(t, n, r),
        { analyticsLocations: E } = (0, P.Ay)(M.A.AUDIO_OUTPUT_BUTTON),
        _ = l.useRef(null);
    return (
        l.useEffect(() => () => p(), [m, p]),
        (0, i.jsx)(P.f5, {
            value: E,
            children: (0, i.jsx)(h.Y, {
                targetElementRef: _,
                renderPopout: (e) => {
                    let { closePopout: t } = e;
                    return (
                        d(),
                        (0, i.jsx)(P.f5, {
                            value: E,
                            children: (0, i.jsx)(lj.A, {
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
                animation: h.Y.Animation.FADE,
                spacing: 4,
                children: (e, t) => {
                    let { onClick: l } = e,
                        { isShown: d } = t,
                        f = d ? lT.ChevronSmallUpIcon : lS.ChevronSmallDownIcon;
                    return (0, i.jsxs)("div", {
                        ref: _,
                        className: a()(lO.Lh, { [lO.v8]: m, [lO.q6]: d }),
                        children: [
                            (0, i.jsx)(lN.A, {
                                "aria-checked": m,
                                "aria-label": eQ.intl.string(eQ.t.wjcRFX),
                                className: lO.eT,
                                disabled: r,
                                icon: (0, i.jsx)(C, {
                                    size: "custom",
                                    width: 20,
                                    height: 20,
                                    color: m ? ev.A.colors.ICON_VOICE_MUTED : "currentColor",
                                    className: o,
                                }),
                                iconForeground: m ? lM.o : void 0,
                                innerClassName: a()({ [lM.T]: n }),
                                onClick: s,
                                onContextMenu: l,
                                onMouseEnter: g,
                                onMouseLeave: A,
                                plated: null != u,
                                redGlow: m,
                                role: "switch",
                                tooltipText: x,
                            }),
                            (0, i.jsx)(lN.A, {
                                className: a()(lO.UT, { [lO.q6]: d }),
                                disabled: r,
                                icon: (0, i.jsx)(f, {
                                    className: lO.$$,
                                    size: "custom",
                                    width: 12,
                                    height: 12,
                                    color: m ? ev.A.colors.ICON_VOICE_MUTED : "currentColor",
                                }),
                                onClick: l,
                                onContextMenu: l,
                                plated: null != u,
                                redGlow: m,
                                tooltipType: c ? "green_void_do_not_use" : void 0,
                                tooltipForceOpen: c,
                                tooltipPositionKey: c
                                    ? eQ.intl.formatToPlainString(eQ.t["f+DDY/"], { outputDeviceName: v })
                                    : void 0,
                                tooltipShouldShow: !d,
                                tooltipText: c
                                    ? eQ.intl.format(eQ.t["f+DDY/"], { outputDeviceName: v })
                                    : eQ.intl.string(eQ.t.aA4Vce),
                                "aria-label": c
                                    ? eQ.intl.formatToPlainString(eQ.t["f+DDY/"], { outputDeviceName: v })
                                    : eQ.intl.string(eQ.t.aA4Vce),
                            }),
                        ],
                    });
                },
            }),
        })
    );
}
var lk = n(523875),
    lL = n(666654),
    lD = n(993719);
let lw = {};
class lU extends c.Ay.Store {
    static displayName = "CallFeedbackTutorialStore";
    getIsTutorialActive(e) {
        return lw[e] ?? !1;
    }
}
let lG = new lU(la.h, {
    CALL_FEEDBACK_TUTORIAL_SHOW: function (e) {
        let { tutorialKey: t } = e;
        lw[t] = !0;
    },
    CALL_FEEDBACK_TUTORIAL_DISMISS: function (e) {
        let { tutorialKey: t } = e;
        lw[t] = !1;
    },
});
var lF = n(362823),
    lB = n(980923),
    lV = n(224324),
    lH = n(222176),
    lW = n(973324);
function lz(e) {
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
            shouldShowSpeakingWhileMutedTooltip: g,
            shouldShowSpeakingWhilePTTTooltip: A,
            shouldShowInputDeviceChangedTooltip: C,
            shouldShowPTTJoinTooltip: v,
            dismissTooltips: x,
            speaking: E,
        } = e,
        _ = (0, c.bG)([iF.Ay], () => iF.Ay.getMode() === lR.TB.PUSH_TO_TALK),
        b = (0, c.bG)([iF.Ay], () => iF.Ay.getSettings().modeOptions.shortcut),
        y = (0, c.bG)([lG], () => lG.getIsTutorialActive(lF.v.MUTE_TUTORIAL)),
        T = (0, c.bG)([iB.A], () => null != iB.A.getChannelId()),
        { name: S } = (0, eA.x5)(lR.oh.AUDIO_INPUT),
        { enabledInputProfiles: I } = (0, iP.d)({ location: "MicrophoneButton" }),
        j = l.useRef(null),
        N = n || s || r,
        R = (0, lk.L)(N ? "unmute" : "mute"),
        { analyticsLocations: O } = (0, P.Ay)(M.A.AUDIO_INPUT_BUTTON),
        { Component: k, events: L, play: D } = R,
        w = r || s ? lL.MicrophoneDenyIcon : k;
    l.useEffect(() => () => D(), [N, D]);
    let U = (0, lB.A)(n, r, s, o);
    t = g
        ? { tooltipType: "green_void_do_not_use", tooltipText: eQ.intl.string(eQ.t["29gnR4"]), tooltipForceOpen: !0 }
        : v || A
          ? {
                tooltipType: "green_void_do_not_use",
                tooltipText: eQ.intl.format(eQ.t.c1qUOQ, { keybind: tT.dI(b).toLocaleUpperCase() }),
                tooltipForceOpen: !0,
            }
          : { tooltipText: U };
    let G = _ && T,
        F = N ? ev.A.colors.ICON_VOICE_MUTED : "currentColor",
        B = l.useCallback(() => {
            (f(), y && lD.N(lF.v.MUTE_TUTORIAL));
        }, [f, y]);
    return (0, i.jsxs)(P.f5, {
        value: O,
        children: [
            (0, i.jsx)(h.Y, {
                targetElementRef: j,
                renderPopout: (e) => {
                    let { closePopout: t } = e;
                    return (
                        x(),
                        (0, i.jsx)(P.f5, {
                            value: O,
                            children: (0, i.jsx)(lj.A, {
                                onInteraction: (0, V.s)("AudioDeviceMenu", M.A.ACCOUNT),
                                onClose: t,
                                maybeRenderPTTCheckbox: !0,
                                renderInputProfiles: I.length > 0,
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
                animation: h.Y.Animation.FADE,
                spacing: 4,
                children: (e, n) => {
                    let { onClick: l } = e,
                        { isShown: r } = n,
                        s = r ? lT.ChevronSmallUpIcon : lS.ChevronSmallDownIcon;
                    return (0, i.jsxs)("div", {
                        ref: j,
                        className: a()(lO.Lh, { [lO.v8]: N, [lO.q6]: r }),
                        children: [
                            (0, i.jsx)(lN.A, {
                                "aria-checked": N,
                                "aria-label": eQ.intl.string(eQ.t.w4m945),
                                className: lO.eT,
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
                                redGlow: N,
                                role: "switch",
                                ...t,
                                children: G ? (0, i.jsx)("div", { className: a()(lH.U, { [lH.z]: E }) }) : null,
                            }),
                            (0, i.jsx)(lN.A, {
                                "aria-label": C
                                    ? eQ.intl.formatToPlainString(eQ.t["18wnuD"], { inputDeviceName: S })
                                    : eQ.intl.string(eQ.t.fRzCbB),
                                className: a()(lO.UT, { [lO.q6]: r }),
                                disabled: o,
                                icon: (0, i.jsx)(s, {
                                    className: lO.$$,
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
                                redGlow: N,
                                tooltipType: C ? "green_void_do_not_use" : void 0,
                                tooltipForceOpen: C,
                                tooltipPositionKey: C
                                    ? eQ.intl.formatToPlainString(eQ.t["18wnuD"], { inputDeviceName: S })
                                    : void 0,
                                tooltipShouldShow: !r,
                                tooltipText: C
                                    ? eQ.intl.format(eQ.t["18wnuD"], { inputDeviceName: S })
                                    : eQ.intl.string(eQ.t.fRzCbB),
                            }),
                        ],
                    });
                },
            }),
            (0, i.jsx)(n9.A, {
                targetElementRef: j,
                shouldShow: y,
                graphic: { type: "image", src: lW.A },
                onRequestClose: () => {
                    lD.N(lF.v.MUTE_TUTORIAL);
                },
                position: "top",
                title: eQ.intl.string(lV.default.VG4zAf),
                body: eQ.intl.string(lV.default["8VIRzR"]),
            }),
        ],
    });
}
var lK = n(935399),
    lY = n(505312),
    lq = n(848847),
    lQ = n(218394),
    l$ = n(468550),
    lX = n(871926);
function lZ(e) {
    let { targetElementRef: t, suppressed: n = !1 } = e,
        l = (0, l$.sY)((e) => e.showDiskFullPopover),
        r = (0, l$.sY)((e) => null != e.largeLibraryPopover);
    return __OVERLAY__ || !l || n || r ? null : (0, i.jsx)(lJ, { targetElementRef: t });
}
function lJ(e) {
    let { targetElementRef: t } = e;
    (0, lX.A)("disk_full_popover");
    let n = (0, lQ.j)(),
        [r, a] = l.useState(n);
    return (
        n && !r && a(!0),
        l.useEffect(() => {
            if (!r) return;
            let e = new m.Ep();
            return (e.start(tB.fz, l$.RL), () => e.stop());
        }, [r]),
        (0, i.jsx)(n9.A, {
            targetElementRef: t,
            shouldShow: !0,
            position: "top",
            alignmentStrategy: "edge",
            align: "right",
            caretConfig: { align: "end" },
            title: eQ.intl.string(tH.default.JjL5D6),
            body: eQ.intl.format(tH.default.GP8IbM, { limit: 5 }),
            actions: [{ text: eQ.intl.string(eQ.t["NX+WJN"]), variant: "secondary", onClick: l$.Lg }],
            onRequestClose: (e) => {
                "user:explicit" === e || "user:escape" === e || "system:click_outside" === e
                    ? (0, l$.Lg)()
                    : (0, l$.RL)();
            },
        })
    );
}
var l0 = n(731821);
async function l1() {
    (0, l$.h8)();
    let { default: e } = await n.e(211163).then(n.bind(n, 77718));
    e({ autoDeleteEnabled: !0 });
}
function l2() {
    ((0, l$.h8)(), la.h.dispatch({ type: "CLIPS_LARGE_LIBRARY_PROMPT_DONT_SHOW_AGAIN" }));
}
function l3(e) {
    let { targetElementRef: t, suppressed: n = !1 } = e,
        r = (0, l$.sY)((e) => e.largeLibraryPopover),
        a = (0, l$.sY)((e) => e.largeLibraryPopoverShownInfo),
        s = (0, c.bG)([iG.A], () => iG.A.hasLayers()),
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
            if (!u) return void (0, l$.Uo)(null);
            let e = (0, l0.A)({ ignoreCooldown: !0 });
            null == e ? (0, l$.h8)() : (0, l$.Uo)(e);
        }, [r, u]),
        l.useEffect(() => {
            d && !m.current && ((m.current = !0), la.h.dispatch({ type: "CLIPS_LARGE_LIBRARY_PROMPT_SHOWN" }));
        }, [d]),
        __OVERLAY__ || null == r)
    )
        return null;
    let f = a ?? r;
    return (0, i.jsx)(n9.A, {
        targetElementRef: t,
        shouldShow: d,
        position: "top",
        alignmentStrategy: "edge",
        align: "right",
        caretConfig: { align: "end" },
        title: eQ.intl.formatToPlainString(tH.default.ob3gKS, { freed: f.freedGb }),
        body: eQ.intl.formatToPlainString(tH.default.Xl7zU5, { days: f.afterDays }),
        textLink: { text: eQ.intl.string(tH.default.scH52b), onClick: l2 },
        actions: [{ text: eQ.intl.string(tH.default.MIZQi8), variant: "primary", onClick: l1 }],
        onRequestClose: l$.h8,
    });
}
var l5 = n(22363),
    l8 = n(802516),
    l6 = n(573648),
    l7 = n(128232),
    l4 = n(277657),
    l9 = n(690364),
    re = n(522978);
let rt = "console_connection_coachmark",
    rn = new i5.A("ConsoleConnectionCoachmark");
function ri(e) {
    let { markAsDismissed: t, targetElementRef: n } = e,
        r = l.useMemo(() => {
            function e(e) {
                (!(async function (e) {
                    let t;
                    e === ei.fg2.XBOX ? l9.x() : l7.x();
                    try {
                        t = await (0, l4.V)(e);
                    } catch (t) {
                        (rn.error("Error starting console sign-in; falling back to the link modal", t),
                            (0, re.A)({ platformType: e, location: rt }));
                        return;
                    }
                    e === ei.fg2.XBOX ? l9.t([rt], t) : l7.t([rt], e, t);
                })(e),
                    t(ic.i.TAKE_ACTION));
            }
            return [
                {
                    text: l6.A.get(ei.fg2.PLAYSTATION).name,
                    icon: l5.PlaystationNeutralIcon,
                    variant: "secondary",
                    onClick: () => e(ei.fg2.PLAYSTATION),
                },
                {
                    text: l6.A.get(ei.fg2.XBOX).name,
                    icon: l8.XboxNeutralIcon,
                    variant: "secondary",
                    onClick: () => e(ei.fg2.XBOX),
                },
            ];
        }, [t]),
        a = l.useCallback(() => {
            t(ic.i.USER_DISMISS);
        }, [t]);
    return (0, i.jsx)(n9.A, {
        targetElementRef: n,
        graphic: {
            type: "image",
            src: "https://cdn.discordapp.com/assets/content/f5860f559ea2857185a554648b2a0b140e16bea35ed1dff11b697afd49ee2447.png",
            aspectRatio: "2/1",
        },
        title: eQ.intl.string(eQ.t.ZCib6v),
        body: eQ.intl.string(eQ.t.ikWQ2x),
        position: "top",
        caretConfig: { align: "end" },
        actions: r,
        onRequestClose: a,
    });
}
var rl = n(971932),
    rr = n(975807),
    ra = n(218564),
    rs = n(993);
function ro(e) {
    let { markAsDismissed: t, targetElementRef: n } = e,
        r = (0, ra.l)("holiday_coachmark"),
        a = l.useMemo(
            () => [
                {
                    text: eQ.intl.string(eQ.t.boqtTA),
                    variant: "primary",
                    onClick: () => {
                        (r("buy_now", { url: ep.C1 }), (0, rr.A)(ep.C1), t(ic.i.TAKE_ACTION));
                    },
                },
            ],
            [t, r],
        ),
        s = l.useCallback(() => {
            t(ic.i.USER_DISMISS);
        }, [t]);
    return (0, i.jsx)(n9.A, {
        targetElementRef: n,
        size: "video",
        graphic: {
            type: "image",
            src: "https://cdn.discordapp.com/assets/content/3de784220f5a08f37874ef647ebdafdc82997777e88342aaf2946b4f59c6663c.png",
            aspectRatio: "16/9",
        },
        title: eQ.intl.string(rs.default.FBTrPZ),
        body: eQ.intl.string(rs.default.oaSJoH),
        position: "top",
        caretConfig: { align: "end" },
        actions: a,
        onRequestClose: s,
    });
}
function ru(e) {
    let { markAsDismissed: t, targetElementRef: n } = e,
        { analyticsLocations: l } = (0, P.Ay)(M.A.HOLIDAY_COACHMARK);
    return (0, i.jsx)(n9.A, {
        targetElementRef: n,
        align: "center",
        position: "top",
        caretConfig: { align: "end" },
        graphic: {
            type: "image",
            src: "https://cdn.discordapp.com/assets/content/fcf847e6a0778e63233f830819236b2b36b763964a681cc16be294394b72d93b.svg",
            aspectRatio: "6/4",
        },
        title: eQ.intl.string(eQ.t["6CxPoB"]),
        body: [eQ.intl.format(eQ.t.IVzJ8G, { settingsHook: (e) => e })],
        actions: [
            {
                text: eQ.intl.string(eQ.t.NENZhS),
                onClick: function () {
                    ((0, to.openUserSettings)(ts.X.NOTIFICATION_HOLIDAY_SOUNDPACK, { analyticsLocations: l }),
                        t(ic.i.TAKE_ACTION));
                },
            },
        ],
        gradientColor: "purple",
        onRequestClose: () => t(ic.i.USER_DISMISS),
    });
}
var rc = n(88001),
    rd = n(707328),
    rm = n(438705);
function rf(e) {
    let { targetElementRef: t, shouldShow: n, onDismiss: r } = e,
        a = l.useCallback(() => {
            (r(), (0, to.openUserSettings)(ts.X.SUBSCRIPTIONS_PANEL));
        }, [r]);
    return (0, i.jsx)(n9.A, {
        targetElementRef: t,
        position: "top",
        caretConfig: { align: "start" },
        size: "md",
        graphic: { type: "image", src: rm },
        shouldShow: n,
        title: eQ.intl.format(rd.default.bx8sR9, { premiumGroupProductName: (0, rc.DP)() }),
        body: eQ.intl.format(rd.default.Pw4OFZ, { premiumGroupProductName: (0, rc.DP)() }),
        onRequestClose: r,
        actions: [{ text: eQ.intl.string(rd.default.DD26QR), onClick: a }],
    });
}
var rp = n(873298),
    rh = n(840387);
function rg(e) {
    let { markAsDismissed: t, targetElementRef: n } = e,
        r = (0, rh.Z)(),
        a = nP.KP.useSetting(),
        s = r && a !== rp.KP.FRIENDS_AND_ALL_GUILDS,
        o = l.useCallback(() => {
            (t(ic.i.TAKE_ACTION), (0, to.openUserSettings)(ts.X.PROFILE_PRIVACY_CATEGORY));
        }, [t]),
        u = l.useCallback(() => {
            t(ic.i.USER_DISMISS);
        }, [t]),
        c = s
            ? a === rp.KP.FRIENDS_ONLY
                ? eQ.intl.string(eQ.t["/hogEy"])
                : eQ.intl.string(eQ.t["6hEfm1"])
            : eQ.intl.string(eQ.t.bnNxW1);
    return (0, i.jsx)(n9.A, {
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
        title: eQ.intl.string(eQ.t.Ve4nS1),
        body: c,
        size: "md",
        gradientColor: "purple",
        actions: [{ text: eQ.intl.string(eQ.t.eOoTMX), variant: "primary", onClick: o }],
    });
}
var rA = n(415443);
function rC(e) {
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
        h = (0, rl.uW)(o) || f;
    (0, lK.Ay)(() => {
        function e() {
            return p(!0);
        }
        return (
            iK._.subscribe(ei.jej.PREMIUM_GROUP_PURCHASE_FLOW_COMPLETED, e),
            () => {
                iK._.unsubscribe(ei.jej.PREMIUM_GROUP_PURCHASE_FLOW_COMPLETED, e);
            }
        );
    });
    let g = l.useCallback(() => {
            (p(!1), a());
        }, [a]),
        A = eh.A.coachmarkDismissibleContent;
    if (null != r) {
        let e = (0, rA.A)("1796953472524", !0);
        t =
            null != e
                ? eQ.intl.formatToPlainString(eQ.t.wve4kg, { webBuildOverride: r.id, builtAt: e })
                : eQ.intl.formatToPlainString(eQ.t.Gzh6ZP, { webBuildOverride: r.id });
    } else t = eQ.intl.string(eQ.t.cduTBL);
    let C = tC.SettingsIcon,
        v = (0, lY.w)();
    return (
        (C = null != r ? lq.SettingsInfoIcon : v.Component),
        (0, i.jsxs)(i.Fragment, {
            children: [
                (0, i.jsx)(lN.A, {
                    ref: m,
                    tooltipText: t,
                    tooltipPositionKey: n,
                    onClick: g,
                    onContextMenu: s,
                    "aria-label": eQ.intl.string(eQ.t.cduTBL),
                    icon: (0, i.jsx)(C, { size: "refresh_sm", color: "currentColor", className: u }),
                    ...v.events,
                    plated: null != c,
                }),
                (0, i.jsx)(rf, { targetElementRef: m, shouldShow: f, onDismiss: () => p(!1) }),
                (0, i.jsx)(lZ, { targetElementRef: m, suppressed: h }),
                (0, i.jsx)(l3, { targetElementRef: m, suppressed: h }),
                (0, i.jsx)(i3.Ay, {
                    contentTypes: o,
                    groupName: ic.m.ACCOUNT_NAME_ZONE,
                    children: (e) => {
                        let { visibleContent: t, markAsDismissed: n } = e;
                        return t === d.M.TINY_BRONCO && null != S.hm
                            ? (0, i.jsx)(l.Suspense, {
                                  fallback: null,
                                  children: (0, i.jsx)(S.hm, { markAsDismissed: n, targetElementRef: m }),
                              })
                            : t === d.M.PRIVATE_PROFILE_COACHMARK
                              ? (0, i.jsx)(rg, { markAsDismissed: n, targetElementRef: m })
                              : t === d.M.GIFT_CARDS_HOLIDAY_MARKETING_COACHMARK
                                ? (0, i.jsx)(ro, { markAsDismissed: n, targetElementRef: m })
                                : t === d.M.CONSOLE_CONNECTION_COACHMARK
                                  ? (0, i.jsx)(ri, { markAsDismissed: n, targetElementRef: m })
                                  : null != A && t === A
                                    ? (0, i.jsx)(ru, { markAsDismissed: n, targetElementRef: m })
                                    : null;
                    },
                }),
            ],
        })
    );
}
var rv = n(358285);
let rx = iq.Ay.getEnableHardwareAcceleration() ? f.Js : f.eu,
    rE = 2.5 * tb.A.Millis.SECOND,
    r_ = 2 * tb.A.Millis.MINUTE,
    rb = 5 * tb.A.Millis.SECOND;
function ry(e) {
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
            avatarDecoration: x,
            "data-jump-section": _,
        } = e,
        b = l.useRef(null),
        y = r ?? b,
        T = (0, iz.F_)({ avatarDecoration: x, size: (0, Q.Te)(p._3.SIZE_32) }),
        S = (0, es.A)(),
        { updateOpenPopoutRef: I } =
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
                    iK._.subscribe(ei.jej.SHOW_ACCOUNT_PROFILE_POPOUT, e),
                    () => {
                        iK._.unsubscribe(ei.jej.SHOW_ACCOUNT_PROFILE_POPOUT, e);
                    }
                );
            }),
            { updateOpenPopoutRef: n }),
        j = (0, X.K)(v),
        N = (0, Y.bg)(),
        R = (0, Y.Td)();
    return null == d
        ? null
        : (0, i.jsx)(E.A, {
              object: ei.ZSU.AVATAR,
              children: (0, i.jsx)(iM.A, {
                  user: d,
                  targetElementRef: y,
                  clickTrap: !N,
                  preload: () =>
                      (0, iO.A)(d.id, d.getAvatarURL(void 0, iM.S), {
                          type: "account_popout",
                          withMutualGuilds: !1,
                          withMutualFriends: !1,
                          guildId: void 0,
                      }),
                  renderPopout: (e, t) => {
                      let { closePopout: n, setPopoutRef: l } = e;
                      return (0, i.jsx)(iI, {
                          currentUser: d,
                          openedAt: t,
                          onClose: n,
                          setPopoutRef: l,
                          className: a()(rv.dI, { [rv.UU]: R }),
                      });
                  },
                  position: "top",
                  align: "left",
                  animation: h.Y.Animation.FADE,
                  spacing: 14,
                  fixed: !0,
                  ignoreModalClicks: !0,
                  onRequestClose: () => {
                      A();
                  },
                  children: (e) => {
                      I(e);
                      let { onMouseEnter: t, onMouseDown: n, ...l } = e;
                      return (0, i.jsxs)("div", {
                          ref: y,
                          style: j,
                          onMouseEnter: t,
                          onMouseDown: n,
                          onClick: (t) => {
                              (e.onClick?.(t), f?.(t));
                          },
                          className: a()(rv.Q9, { [rv.ZQ]: null != v }),
                          children: [
                              (0, i.jsx)(g.D, {
                                  ...l,
                                  onClick: (t) => {
                                      (t.stopPropagation(), e.onClick?.(t), f?.(t));
                                  },
                                  "aria-label": eQ.intl.string(eQ.t["5fWB8U"]),
                                  focusProps: { ringTarget: y },
                                  className: rv.$n,
                                  "data-jump-section": _,
                              }),
                              (0, i.jsx)(rx, {
                                  size: p._3.SIZE_32,
                                  src: d.getAvatarURL(void 0, 28, !1),
                                  avatarDecoration: T,
                                  status: c ? ei.clD.STREAMING : m,
                                  voiceStatus: (0, p.n$)(s, o),
                                  voiceDb: u,
                                  className: rv.my,
                                  "aria-hidden": !0,
                              }),
                              (0, i.jsx)("div", { className: rv.oM, children: C(S) }),
                          ],
                      });
                  },
              }),
          });
}
class rT extends l.PureComponent {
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
            iB.A.isConnected() ? (0, to.openUserSettings)(ts.X.VOICE_AND_VIDEO_PANEL) : (0, to.openUserSettings)());
    };
    handleOpenSettingsContextMenu = (e) => {
        let { currentUser: t } = this.props;
        null != t &&
            (0, x.L3)(e, async () => {
                let { default: e } = await Promise.all([
                    n.e(578667),
                    n.e(71866),
                    n.e(891473),
                    n.e(412117),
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
                    n.e(750955),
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
                    n.e(5053),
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
                    n.e(857052),
                    n.e(9796),
                    n.e(952068),
                    n.e(768289),
                    n.e(772565),
                    n.e(514595),
                    n.e(79492),
                    n.e(533781),
                    n.e(328276),
                    n.e(225307),
                    n.e(683426),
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
                    n.e(74336),
                    n.e(978898),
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
                    n.e(974119),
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
                    n.e(831854),
                    n.e(942305),
                    n.e(147637),
                    n.e(84993),
                    n.e(592268),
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
                    n.e(243852),
                    n.e(714144),
                    n.e(816027),
                    n.e(458855),
                    n.e(305161),
                    n.e(141648),
                    n.e(17256),
                    n.e(849071),
                    n.e(226867),
                    n.e(754366),
                    n.e(657682),
                    n.e(600336),
                    n.e(535413),
                    n.e(172413),
                    n.e(145006),
                    n.e(998670),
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
                    n.e(373738),
                    n.e(531521),
                    n.e(934981),
                    n.e(446860),
                    n.e(28636),
                    n.e(24312),
                    n.e(622936),
                    n.e(216947),
                    n.e(301850),
                    n.e(926787),
                    n.e(870423),
                    n.e(727139),
                    n.e(993562),
                    n.e(464838),
                    n.e(274698),
                    n.e(40074),
                    n.e(733814),
                    n.e(726399),
                    n.e(377476),
                    n.e(597622),
                    n.e(746309),
                    n.e(883221),
                    n.e(97585),
                    n.e(305721),
                    n.e(921528),
                    n.e(214566),
                    n.e(109917),
                    n.e(727797),
                    n.e(368991),
                    n.e(494925),
                    n.e(593779),
                    n.e(918221),
                    n.e(377109),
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
                    n.e(650723),
                    n.e(860350),
                    n.e(769590),
                    n.e(580305),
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
                    n.e(572149),
                    n.e(257182),
                    n.e(535918),
                    n.e(49571),
                    n.e(577885),
                    n.e(643167),
                    n.e(280999),
                    n.e(391384),
                    n.e(242967),
                    n.e(557729),
                    n.e(463143),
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
                    n.e(311913),
                    n.e(868052),
                    n.e(106980),
                    n.e(974969),
                    n.e(310933),
                    n.e(114386),
                    n.e(179028),
                    n.e(899719),
                    n.e(387466),
                    n.e(277162),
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
                    n.e(127962),
                    n.e(503376),
                    n.e(751543),
                    n.e(926132),
                    n.e(863232),
                    n.e(332447),
                    n.e(11301),
                    n.e(959880),
                    n.e(77333),
                    n.e(633983),
                    n.e(910471),
                    n.e(813451),
                    n.e(430858),
                    n.e(364827),
                    n.e(540126),
                    n.e(942374),
                    n.e(827789),
                    n.e(960235),
                    n.e(486137),
                    n.e(646284),
                    n.e(733115),
                    n.e(365625),
                    n.e(80421),
                    n.e(206027),
                    n.e(393471),
                    n.e(637492),
                    n.e(198329),
                    n.e(678157),
                    n.e(755936),
                    n.e(990067),
                    n.e(385154),
                    n.e(130795),
                    n.e(313537),
                    n.e(544571),
                    n.e(397270),
                    n.e(406222),
                    n.e(761597),
                    n.e(373122),
                    n.e(221856),
                    n.e(686367),
                    n.e(971508),
                    n.e(147662),
                    n.e(397451),
                    n.e(920913),
                    n.e(274501),
                    n.e(965152),
                    n.e(692990),
                    n.e(305834),
                    n.e(723625),
                    n.e(393336),
                    n.e(745959),
                    n.e(858529),
                    n.e(222887),
                    n.e(481987),
                    n.e(595653),
                    n.e(958038),
                    n.e(719466),
                    n.e(298397),
                    n.e(830228),
                    n.e(27355),
                    n.e(953665),
                    n.e(406174),
                    n.e(126437),
                    n.e(481647),
                    n.e(749248),
                    n.e(704434),
                    n.e(776273),
                    n.e(713708),
                    n.e(900361),
                    n.e(913823),
                    n.e(282833),
                    n.e(393766),
                    n.e(21921),
                    n.e(811310),
                    n.e(391763),
                    n.e(161275),
                    n.e(761253),
                    n.e(572963),
                    n.e(676418),
                    n.e(838090),
                    n.e(844780),
                    n.e(763096),
                    n.e(858164),
                    n.e(362274),
                    n.e(857467),
                    n.e(331549),
                    n.e(977547),
                    n.e(570849),
                    n.e(45072),
                    n.e(942724),
                    n.e(139970),
                    n.e(173764),
                    n.e(940258),
                    n.e(521930),
                    n.e(203930),
                    n.e(166495),
                    n.e(890440),
                    n.e(308555),
                    n.e(885434),
                    n.e(599201),
                    n.e(586127),
                    n.e(41250),
                    n.e(508371),
                    n.e(571210),
                    n.e(344502),
                    n.e(554241),
                    n.e(836863),
                    n.e(179049),
                    n.e(132737),
                    n.e(141049),
                    n.e(606949),
                    n.e(470068),
                    n.e(146070),
                    n.e(780262),
                    n.e(854622),
                    n.e(629482),
                    n.e(590365),
                    n.e(88342),
                    n.e(989088),
                    n.e(37977),
                    n.e(600607),
                    n.e(136149),
                    n.e(817989),
                    n.e(88599),
                    n.e(363709),
                    n.e(177102),
                    n.e(203589),
                    n.e(147626),
                    n.e(647177),
                    n.e(613867),
                    n.e(870663),
                    n.e(689393),
                    n.e(311802),
                    n.e(727779),
                    n.e(668802),
                    n.e(412743),
                    n.e(717602),
                    n.e(787813),
                    n.e(437065),
                    n.e(891585),
                    n.e(698965),
                    n.e(382465),
                    n.e(294857),
                    n.e(15481),
                    n.e(952548),
                    n.e(893917),
                    n.e(491793),
                    n.e(631358),
                    n.e(980925),
                    n.e(459414),
                    n.e(83835),
                    n.e(335395),
                    n.e(636373),
                    n.e(882777),
                    n.e(214285),
                    n.e(945413),
                    n.e(402026),
                    n.e(163235),
                    n.e(230664),
                    n.e(655708),
                    n.e(632756),
                    n.e(564850),
                    n.e(941040),
                    n.e(124791),
                    n.e(648344),
                    n.e(170104),
                    n.e(889638),
                    n.e(553984),
                    n.e(902564),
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
                    n.e(741678),
                    n.e(490188),
                    n.e(676156),
                    n.e(852617),
                    n.e(125964),
                    n.e(737021),
                    n.e(775951),
                    n.e(254506),
                    n.e(874342),
                    n.e(235313),
                    n.e(533015),
                    n.e(976516),
                    n.e(400501),
                    n.e(508469),
                    n.e(985794),
                    n.e(695358),
                    n.e(767837),
                    n.e(473384),
                    n.e(493344),
                    n.e(432209),
                    n.e(936614),
                    n.e(938813),
                    n.e(996868),
                    n.e(978696),
                    n.e(368062),
                    n.e(252552),
                    n.e(667092),
                    n.e(709657),
                    n.e(608032),
                    n.e(859991),
                    n.e(709371),
                    n.e(797378),
                    n.e(480436),
                    n.e(823300),
                    n.e(987478),
                    n.e(916758),
                    n.e(603998),
                    n.e(77473),
                    n.e(390213),
                    n.e(579245),
                    n.e(490010),
                    n.e(258398),
                    n.e(531741),
                    n.e(440142),
                    n.e(939171),
                    n.e(691671),
                    n.e(547801),
                    n.e(550033),
                    n.e(465157),
                    n.e(660249),
                    n.e(186212),
                    n.e(612287),
                    n.e(720064),
                    n.e(538513),
                    n.e(733416),
                    n.e(652212),
                    n.e(919726),
                    n.e(325047),
                    n.e(359258),
                    n.e(692513),
                    n.e(305557),
                    n.e(321640),
                    n.e(938579),
                    n.e(36227),
                    n.e(144141),
                    n.e(226863),
                    n.e(334294),
                    n.e(460773),
                    n.e(93907),
                    n.e(26001),
                    n.e(944801),
                    n.e(229666),
                    n.e(92295),
                    n.e(208018),
                    n.e(589916),
                    n.e(159957),
                    n.e(740524),
                    n.e(848625),
                    n.e(458273),
                    n.e(968763),
                    n.e(163069),
                    n.e(883952),
                    n.e(28456),
                    n.e(935948),
                    n.e(414591),
                    n.e(652111),
                    n.e(144179),
                    n.e(741111),
                    n.e(215920),
                    n.e(536973),
                    n.e(658216),
                    n.e(838056),
                    n.e(356675),
                    n.e(896804),
                    n.e(182305),
                    n.e(298107),
                    n.e(411353),
                    n.e(258709),
                    n.e(603303),
                    n.e(458886),
                    n.e(295175),
                    n.e(954289),
                    n.e(295998),
                    n.e(508829),
                    n.e(480945),
                    n.e(819193),
                    n.e(276297),
                    n.e(365011),
                    n.e(780611),
                    n.e(201243),
                    n.e(950535),
                    n.e(774203),
                    n.e(269786),
                    n.e(113945),
                    n.e(228850),
                    n.e(437961),
                    n.e(908081),
                    n.e(720045),
                    n.e(687142),
                    n.e(712468),
                    n.e(914248),
                    n.e(804786),
                    n.e(922606),
                    n.e(527687),
                    n.e(973819),
                    n.e(78601),
                    n.e(726294),
                    n.e(829260),
                    n.e(342234),
                    n.e(81189),
                    n.e(9205),
                    n.e(384794),
                    n.e(144989),
                    n.e(200203),
                    n.e(904774),
                    n.e(965061),
                    n.e(377804),
                    n.e(559754),
                    n.e(780407),
                    n.e(168768),
                    n.e(624643),
                    n.e(574678),
                    n.e(124647),
                    n.e(15428),
                    n.e(151081),
                    n.e(555732),
                    n.e(96274),
                    n.e(255895),
                    n.e(367724),
                    n.e(781949),
                    n.e(800916),
                    n.e(161824),
                    n.e(312071),
                    n.e(746479),
                    n.e(401980),
                    n.e(127659),
                    n.e(377663),
                    n.e(568881),
                    n.e(341701),
                    n.e(294607),
                    n.e(472789),
                    n.e(137937),
                    n.e(42834),
                    n.e(468083),
                    n.e(803191),
                    n.e(548730),
                    n.e(39689),
                    n.e(946430),
                    n.e(871467),
                    n.e(350949),
                    n.e(788976),
                    n.e(368684),
                    n.e(51892),
                    n.e(841838),
                    n.e(396325),
                    n.e(124916),
                    n.e(695221),
                    n.e(396854),
                    n.e(897073),
                    n.e(886913),
                    n.e(967874),
                    n.e(512162),
                    n.e(866008),
                    n.e(830750),
                    n.e(760989),
                    n.e(369501),
                    n.e(303710),
                    n.e(545006),
                    n.e(419360),
                    n.e(528384),
                    n.e(525499),
                    n.e(949013),
                    n.e(202669),
                    n.e(860003),
                    n.e(749736),
                    n.e(79216),
                    n.e(785330),
                    n.e(10622),
                    n.e(587732),
                    n.e(645830),
                    n.e(733771),
                    n.e(946039),
                    n.e(799657),
                    n.e(995602),
                    n.e(961246),
                    n.e(795752),
                    n.e(176952),
                    n.e(87729),
                    n.e(96200),
                    n.e(569468),
                    n.e(966598),
                    n.e(886492),
                    n.e(146149),
                    n.e(360536),
                    n.e(686774),
                    n.e(138733),
                    n.e(228011),
                    n.e(759174),
                    n.e(998882),
                    n.e(175284),
                    n.e(983947),
                    n.e(944727),
                    n.e(350681),
                    n.e(774542),
                    n.e(705871),
                    n.e(527462),
                    n.e(501888),
                    n.e(186546),
                    n.e(960816),
                    n.e(168031),
                    n.e(271203),
                    n.e(932011),
                    n.e(162439),
                    n.e(447975),
                    n.e(102657),
                    n.e(631262),
                    n.e(156132),
                    n.e(154168),
                    n.e(168482),
                    n.e(506627),
                    n.e(443256),
                    n.e(340346),
                    n.e(888205),
                    n.e(373566),
                    n.e(744630),
                    n.e(815057),
                    n.e(702846),
                    n.e(991531),
                    n.e(818066),
                    n.e(666601),
                    n.e(521331),
                    n.e(269442),
                    n.e(762975),
                    n.e(101851),
                    n.e(327836),
                    n.e(925509),
                    n.e(523638),
                    n.e(864926),
                    n.e(450541),
                    n.e(647999),
                    n.e(465574),
                    n.e(679700),
                    n.e(195316),
                    n.e(220803),
                    n.e(195782),
                    n.e(659624),
                    n.e(646191),
                    n.e(262720),
                    n.e(454085),
                    n.e(483518),
                    n.e(185928),
                    n.e(531997),
                    n.e(809940),
                    n.e(649351),
                    n.e(798384),
                    n.e(787462),
                    n.e(986629),
                    n.e(943534),
                    n.e(124564),
                    n.e(918339),
                    n.e(313052),
                    n.e(639721),
                    n.e(419631),
                    n.e(956814),
                    n.e(82384),
                    n.e(903820),
                    n.e(876892),
                    n.e(334624),
                    n.e(420912),
                    n.e(819305),
                    n.e(816799),
                    n.e(492618),
                    n.e(983323),
                    n.e(37373),
                    n.e(892858),
                    n.e(311525),
                    n.e(864353),
                    n.e(671710),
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
                    n.e(89200),
                    n.e(493213),
                    n.e(660041),
                    n.e(211163),
                    n.e(993720),
                    n.e(654658),
                    n.e(995505),
                    n.e(823306),
                    n.e(434566),
                    n.e(445254),
                    n.e(406132),
                    n.e(809548),
                    n.e(543456),
                    n.e(96857),
                ]).then(n.bind(n, 230016));
                return (t) =>
                    (0, i.jsx)(e, { ...t, onClose: x.Z_, onInteraction: (0, V.s)("UserSettingsMenu", M.A.ACCOUNT) });
            });
    };
    audioOnInteractionHandler = (0, V.s)("AudioDeviceMenu", M.A.ACCOUNT);
    handleInputAudioContextMenu = (e, t) => {
        (this.dismissTooltips(),
            (0, x.L3)(e, async () => {
                let { default: e } = await Promise.all([n.e(360536), n.e(678827)]).then(n.bind(n, 385318));
                return () => {
                    let { enabledInputProfiles: n } = (0, iP.d)({ location: "Account" });
                    return (0, i.jsx)(P.f5, {
                        value: t,
                        children: (0, i.jsx)(e, {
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
                    (0, i.jsx)(P.f5, {
                        value: t,
                        children: (0, i.jsx)(e, {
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
        let { selfMute: e, speakingWhileMuted: t, occluded: n, deviceChangedTooltipType: i } = this.props,
            { hoveringOnMute: l } = this.state,
            r =
                void 0 === this.lastSpeakingWhileMutedNotificationTime ||
                performance.now() - this.lastSpeakingWhileMutedNotificationTime > r_;
        t
            ? !l &&
              e &&
              !n &&
              r &&
              null == i &&
              this.setState({ shouldShowSpeakingWhileMutedTooltip: !0 }, () => {
                  ((this.lastSpeakingWhileMutedNotificationTime = performance.now()),
                      this.speakingWhileMutedTooltipTimeout.start(rE, () =>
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
        if ((0, y.A)({ activities: t, status: r, applicationStream: n, voiceChannel: s }))
            return (0, i.jsxs)(O.A, {
                hoverText: a,
                forceHover: e,
                children: [
                    (0, i.jsx)(A.A, { children: nI.Ay.humanizeStatus(r) }),
                    (0, i.jsx)(T.A, {
                        user: l,
                        activities: t,
                        applicationStream: n,
                        voiceChannel: s,
                        textClassName: rv.XD,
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
                      (0, i.jsx)(A.A, { children: nI.Ay.humanizeStatus(r) }),
                      (0, i.jsx)(ea.A, { activity: o, emojiClassName: rv.Zg, className: rv.WO }),
                  ],
              })
            : null != r && r !== ei.clD.UNKNOWN && l.hasUniqueUsername()
              ? (0, i.jsx)(O.A, {
                    hoverText: a,
                    forceHover: e,
                    children: (0, i.jsx)(R, { text: nI.Ay.humanizeStatus(r) }),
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
                          className: rv.eW,
                          children: (0, i.jsx)(i$.A, {
                              className: a()({ [rv.e8]: null != e }),
                              children: (0, i.jsx)(eu.A, {
                                  userName: n,
                                  displayNameStyles: e,
                                  effectDisplayType: this.state.hovered ? eo.G.ANIMATED : eo.G.STATIC,
                                  loop: !0,
                                  inProfile: !0,
                              }),
                          }),
                      }),
                      (0, i.jsx)("div", {
                          className: rv.XP,
                          children: (0, i.jsx)(iQ.A, { children: this.renderStatus() }),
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
            : (0, i.jsx)(l_, {
                  guildId: this.props.selectedGuildId ?? null,
                  currentUser: n,
                  targetElementRef: this.avatarWithPopoutRef,
                  badgeDirectoryNuxPopoverVariant: t,
                  additionalDCs: l.avatar,
                  isOrbchievementsEnabled: r,
                  children: (0, i.jsx)(ry, {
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
                          className: a()(rv.kL, { [rv.UG]: null != n, [rv.bc]: !l, [rv.G5]: r }),
                          onMouseEnter: this.handleMouseEnter,
                          onMouseLeave: this.handleMouseLeave,
                          children: [
                              (0, i.jsx)(J.A, { nameplate: t, hovered: s, placement: Z.u.ACCOUNT }),
                              this.renderNameZone(e),
                              (0, i.jsx)(rS, {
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
function rS(e) {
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
            handleInputAudioContextMenu: h,
            handleOutputAudioContextMenu: g,
            handleOpenAccountSettings: A,
            handleOpenSettingsContextMenu: C,
            dismissibleContents: v,
            occluded: x,
            nameplate: E,
            accountContainerRef: _,
            deviceChangedTooltipType: b,
            dismissTooltips: y,
            speaking: T,
        } = e,
        I = (0, X.K)(E);
    function j() {
        let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return (0, i.jsx)(rC, {
            webBuildOverride: c,
            onClick: A,
            onContextMenu: C,
            dismissibleContents: [...v.settings, ...e],
            iconForeground: null != E ? rv.t4 : void 0,
            nameplate: E,
        });
    }
    return (0, i.jsxs)("div", {
        className: rv.Uo,
        style: I,
        children: [
            (0, i.jsx)(lz, {
                accountContainerRef: _,
                selfMute: n,
                serverMute: a,
                suppress: o,
                awaitingRemote: r,
                onMouseEnter: d,
                onMouseLeave: m,
                onClick: p,
                onContextMenu: h,
                iconForeground: null != E ? rv.t4 : void 0,
                nameplate: E,
                shouldShowSpeakingWhileMutedTooltip: u,
                shouldShowInputDeviceChangedTooltip: !u && "input" === b,
                dismissTooltips: y,
                speaking: T,
            }),
            (0, i.jsx)(lP, {
                selfDeaf: t,
                serverDeaf: s,
                onClick: f,
                onContextMenu: g,
                awaitingRemote: r,
                iconForeground: null != E ? rv.t4 : void 0,
                nameplate: E,
                shouldShowOutputDeviceChangedTooltip: "output" === b,
                dismissTooltips: y,
            }),
            null != S.hE
                ? (0, i.jsx)(l.Suspense, { fallback: j(), children: (0, i.jsx)(S.hE, { occluded: x, children: j }) })
                : j(),
        ],
    });
}
function rI(e) {
    let t = (0, c.bG)([iB.A], () => null != iB.A.getChannelId()),
        n = (0, eA.Py)(e),
        i = l.useRef(new m.Ep()),
        [r, a] = l.useState(!1);
    l.useEffect(() => {
        t &&
            n &&
            (a(!0),
            i.current.start(rb, () => {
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
function rj() {
    let e = (0, c.bG)([eD.default], () => eD.default.getCurrentUser()),
        t = (0, c.bG)([ed.default], () => ed.default.getId()),
        {
            activities: n,
            streaming: r,
            status: a,
        } = (0, c.cf)([ip.A], () => {
            let e = ip.A.getActivities();
            return {
                activities: e,
                streaming:
                    null !=
                    e.find((e) => {
                        let { type: t } = e;
                        return t === u.$.STREAMING;
                    }),
                status: ip.A.getStatus(),
            };
        }),
        s = (0, c.bG)([iD.A], () => iD.A.getAnyStreamForUser(t)),
        m = (0, _.A)({ userId: t }),
        f = (0, c.bG)([iN.A], () => iN.A.isUserPlayingSounds(t)),
        p = (0, c.bG)([iH.A], () => iH.A.getVoiceVolume(t)),
        h = nI.Ay.useUserTag(e, { decoration: "never" }),
        g = (0, c.bG)([iB.A, iw.A], () => {
            let e = iB.A.getChannelId();
            return null != e ? iw.A.getChannel(e) : null;
        }),
        { mute: A, selfMute: C, suppress: x } = (0, iL.A)(g),
        { selfDeaf: E, deaf: b } = (0, ik.A)(g),
        y = (0, c.bG)([L.A], () => ((0, D.kK)() ? L.A.getCurrentBuildOverride().overrides?.discord_web : null)),
        T = (0, c.bG)(
            [iF.Ay, iW.A],
            () => {
                var e;
                return (
                    iF.Ay.getSpeakingWhileMuted() &&
                    ((e = null != g ? iW.A.getVoiceStateForChannel(g.id) : null),
                    !(x || e?.mute) && (!g?.isGuildStageVoice() || (0, U.eY)(e) === U.zF.ON_STAGE))
                );
            },
            [g, x],
        ),
        S = (0, c.bG)([w.A], () => w.A.isFullscreenInContext()),
        I = (0, c.bG)([iG.A], () => iG.A.hasLayers()),
        j = (0, v.re)(v.DX) || I || iY.P.isDisallowPopupsSet() || S,
        N = (0, c.bG)([ec.default], () => null != ec.default.getAwaitingRemoteSessionInfo()),
        R = (0, c.bG)([iV.A], () => iV.A.getGuildId()),
        O = e?.avatarDecoration,
        G = (0, q.A)(O),
        F = nI.Ay.useName(e) ?? "",
        { analyticsLocations: B } = (0, P.Ay)(M.A.ACCOUNT),
        V = (0, $.r)({ user: e, guildId: void 0 }),
        { isQuestBarEmpty: Y } = (0, ij.c9)(),
        Q = (0, c.bG)([iR.A, eD.default, iU.A], () => {
            let e,
                t = iR.A.getSyncingWith(),
                n = iR.A.getActivity(),
                i = [];
            return (
                null != t ? (e = t.partyId) : null != n && null != n.party && null != n.party.id && (e = n.party.id),
                null != e &&
                    (i = o()(Array.from(iU.A.getParty(e) ?? []))
                        .map((e) => eD.default.getUser(e))
                        .filter(iu.Vq)
                        .value()),
                i.length > 1
            );
        }),
        X = { avatar: [], settings: [] },
        Z = (0, nk.Hy)({ location: "Account" }) && !j,
        J = eg.A.useIsEligible(),
        ee = eh.A.coachmarkDismissibleContent,
        ea = (function (e) {
            var t;
            let n = (0, c.bG)([ed.default], () => ed.default.getId()),
                i = null != n && em.default.age(n) >= ep.Cw,
                { enabled: l } = ((t = { location: e }), { enabled: ef.useConfig(t).enabled });
            return i && l;
        })("AccountCoachmark"),
        es = (function (e) {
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
        eo = (0, k.b)({ currentUserId: e?.id }),
        eu = (function (e) {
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
        })("AccountCoachmark");
    j ||
        (X.avatar.push(d.M.DISPLAY_NAME_STYLES_FLYWHEEL_COACHMARK),
        null != eo && X.avatar.push(d.M.BADGE_DIRECTORY_NUX_POPOVER),
        eu && X.avatar.push(d.M.BUILD_A_BEAR_RELAUNCH_COACHMARK),
        J && null != ee && X.settings.push(ee),
        ea && X.settings.push(d.M.GIFT_CARDS_HOLIDAY_MARKETING_COACHMARK),
        es && X.settings.push(d.M.CONSOLE_CONNECTION_COACHMARK),
        X.settings.push(d.M.PRIVATE_PROFILE_COACHMARK));
    let { shouldShowTooltip: eA, dismissTooltip: eC } = rI(lR.oh.AUDIO_INPUT),
        { shouldShowTooltip: ev, dismissTooltip: ex } = rI(lR.oh.AUDIO_OUTPUT),
        eE = l.useMemo(() => (eA ? "input" : ev ? "output" : void 0), [eA, ev]),
        e_ = l.useCallback(
            (e) => {
                switch (e) {
                    case "input":
                        eC();
                        break;
                    case "output":
                        ex();
                }
            },
            [eC, ex],
        );
    return (0, i.jsx)(P.f5, {
        value: B,
        children: (0, i.jsx)(rT, {
            currentUser: e,
            username: F,
            activities: n,
            applicationStream: s,
            voiceChannel: g,
            dismissibleContents: X,
            badgeDirectoryNuxPopoverVariant: eo,
            isOrbchievementsEnabled: Z,
            userTag: h,
            occluded: j,
            selfDeaf: E,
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
            deviceChangedTooltipType: eE,
            onDismissDeviceChangedTooltip: () => e_(eE),
        }),
    });
}
