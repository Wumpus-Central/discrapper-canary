(n.r(t), n.d(t, { default: () => tU, waitForCSSLoad: () => tL }));
var r = n(477900),
    i = n(582128),
    l = n(855986),
    s = n(684013),
    o = n(964486),
    a = n(573435),
    u = n(626584),
    d = n(293432),
    c = n(853757),
    h = n(83880),
    f = n(309010),
    g = n(531685),
    p = n(723702),
    m = n(9302),
    A = n(365971),
    y = n(41984),
    v = n(973196),
    E = n(870373);
n(321073);
var x = n(503698),
    w = n.n(x),
    b = n(192308),
    C = n(939249),
    N = n(825484),
    O = n(43990),
    _ = n(632015),
    D = n(952270),
    S = n(663417),
    I = n(138134),
    j = n(972213),
    T = n(328162),
    k = n(616667),
    R = n(442433),
    P = n(793574),
    L = n(688810),
    M = n(607470),
    G = n(880144),
    U = n(652896),
    K = n(830012),
    W = n(861862),
    B = n(887287),
    F = n(616356),
    V = n(24898),
    H = n(753181),
    Y = n(310685),
    z = n(774136),
    J = n(466754);
function $() {
    let e = (0, l.bG)([F.A, H.A, V.Ay, B.A, W.default], () => {
            let e = F.A.getCurrentUserActiveStream();
            if (null == e) return null;
            let t = (0, U._z)(e),
                n = V.Ay.getGoLiveSource(),
                r = null != n ? n.desktopSource?.id : H.A.getStreamSourceId(t),
                i = n?.desktopSource?.sourcePid ?? H.A.getStreamPid(t);
            if (null == r || !r.startsWith("window:") || null == i || i <= 0 || B.A.getTargetPID() !== i) return null;
            let l = B.A.getFocusedWindowHandle();
            return (null == l || (0, K.A)(r, l)) &&
                W.default.isOverlayOOPEnabledForPid(i) &&
                W.default.getTrackedGameByPid(i)?.state === y.AR.OVERLAY_RENDERING
                ? t
                : null;
        }),
        t = (0, Y.TC)(null == e ? null : (0, U.Iy)(e).channelId, "StreamDrawingOverlay"),
        n = (0, l.bG)([J.A], () => null != e && J.A.isStreamDrawingAllowed(e), [e]);
    return t && n && null != e ? (0, r.jsx)(z.A, { streamKey: e, dimensions: null, overlay: !0 }, e) : null;
}
var X = n(734057),
    Q = n(71393),
    q = n(532624),
    Z = n(373954),
    ee = n(188567),
    et = n(350535),
    en = n(589051),
    er = n(223251),
    ei = n(834730),
    el = n(257581);
function es(e) {
    let { onClick: t, keybind: n, className: i, IconComponent: l, "data-testid": s } = e;
    return (0, r.jsxs)("div", {
        className: w()(el.UD, i),
        "data-testid": s,
        children: [
            (0, r.jsx)(C.D, {
                className: el.x6,
                onClick: t,
                "aria-hidden": !0,
                children: (0, r.jsx)(l, { size: "md", color: "currentColor", "aria-hidden": !0 }),
            }),
            null != n
                ? (0, r.jsx)(ei.E, {
                      className: el.P,
                      "aria-hidden": !0,
                      variant: "footnote/semibold",
                      color: "interactive-text-default",
                      children: n,
                  })
                : null,
        ],
    });
}
var eo = n(554146),
    ea = n(534514),
    eu = n(352255),
    ed = n(782603),
    ec = n(428689),
    eh = n(7807),
    ef = n(263775),
    eg = n(49999),
    ep = n(792996),
    em = n(831931);
function eA(e) {
    let { locked: t } = e,
        [n, l] = (0, ef.kn)(t ? [] : [eo.M.OVERLAY_OOP_WELCOME_BACKGROUND_NUX], { bypassAutoDismiss: !0 });
    return (i.useEffect(() => {
        if (!t && n === eo.M.OVERLAY_OOP_WELCOME_BACKGROUND_NUX)
            return () => {
                n === eo.M.OVERLAY_OOP_WELCOME_BACKGROUND_NUX && l(eg.i.AUTO_DISMISS);
            };
    }, [t, l, n]),
    t || n !== eo.M.OVERLAY_OOP_WELCOME_BACKGROUND_NUX)
        ? null
        : (0, r.jsx)("div", {
              className: em.A,
              children: (0, r.jsxs)("div", {
                  className: em.rs,
                  children: [
                      (0, r.jsxs)("div", {
                          className: em.vJ,
                          children: [
                              (0, r.jsx)(ea.D, {
                                  variant: "heading-xl/medium",
                                  color: "text-strong",
                                  children: ep.intl.string(ep.t.jzjJQg),
                              }),
                              (0, r.jsx)(ei.E, {
                                  variant: "body-md/normal",
                                  color: "text-muted",
                                  children: ep.intl.string(ep.t["5dOfxb"]),
                              }),
                          ],
                      }),
                      (0, r.jsxs)("div", {
                          className: em.S1,
                          children: [
                              (0, r.jsxs)("div", {
                                  className: em.bS,
                                  children: [
                                      (0, r.jsx)(eu.WidgetsPlusIcon, {}),
                                      (0, r.jsx)(ei.E, {
                                          variant: "body-md/medium",
                                          color: "interactive-text-default",
                                          children: ep.intl.string(ep.t.S6VRyK),
                                      }),
                                  ],
                              }),
                              (0, r.jsxs)("div", {
                                  className: em.bS,
                                  children: [
                                      (0, r.jsx)(ed.BellIcon, {}),
                                      (0, r.jsx)(ei.E, {
                                          variant: "body-md/medium",
                                          color: "interactive-text-default",
                                          children: ep.intl.string(ep.t.xq8CKY),
                                      }),
                                  ],
                              }),
                              (0, r.jsxs)("div", {
                                  className: em.bS,
                                  children: [
                                      (0, r.jsx)(ec.VideoIcon, {}),
                                      (0, r.jsx)(ei.E, {
                                          variant: "body-md/medium",
                                          color: "interactive-text-default",
                                          children: ep.intl.string(ep.t.GwpRe0),
                                      }),
                                  ],
                              }),
                              (0, r.jsxs)("div", {
                                  className: em.bS,
                                  children: [
                                      (0, r.jsx)(eh.SoundboardIcon, {}),
                                      (0, r.jsx)(ei.E, {
                                          variant: "body-md/medium",
                                          color: "interactive-text-default",
                                          children: ep.intl.string(ep.t.VUoC5F),
                                      }),
                                  ],
                              }),
                          ],
                      }),
                  ],
              }),
          });
}
var ey = n(232554),
    ev = n(351906),
    eE = n(243612),
    ex = n(391973),
    ew = n(881957),
    eb = n(5463),
    eC = n(129537),
    eN = n(127242),
    eO = n(968898),
    e_ = n(481484),
    eD = n(545807),
    eS = n(652215),
    eI = n(313855),
    ej = n(645280);
let eT = [],
    ek = i.memo(function (e) {
        let {
                widget: t,
                renderWidget: n,
                renderTitle: s,
                renderButtons: a,
                resizeValidation: u,
                containerRenderGate: d,
                inGameVisibility: c,
                className: f,
                dragContainerClassName: p,
            } = e,
            m = (0, l.bG)([h.A], () => h.A.getWidgetConfig(t.type), [t.type]),
            v = (0, eO.RE)(t.id, 7e3),
            x = (0, e_.A)(),
            [b, C] = i.useState(() => d?.stores ?? eT);
        (0, o.Ay)(() => {
            C(d?.stores ?? eT);
        });
        let N = (0, l.bG)(b, () => d?.shouldRender({ widget: t, locked: x }) ?? !0, [d, x, t]),
            [O] = i.useState(() => c?.stores ?? eT),
            _ = (0, l.bG)(O, () => c?.isShownInGame(t) ?? t.pinned, [c, t]),
            D = (0, eD.A)(),
            S = (0, l.bG)([g.A], () => g.A.windowSize((0, A.Q2)(D))),
            I = i.useCallback((e, t, n, r, i) => {
                let l = g.A.windowSize((0, A.Q2)((0, eD.b)())),
                    s = (0, eb.NO)(n, l),
                    o = (0, eb.R9)(r, l);
                ((0, ex.uD)(t), (0, ex.Ju)({ widgetId: t, anchor: s, size: o }));
                let a = e === eC.P.MOVE,
                    u = (0, eb.Ly)(n, l.width, l.height, i.width, i.height);
                (0, E.g)(eS.HAw.OVERLAY_LAYOUT_UPDATED, {
                    was_resized: !a,
                    was_dragged: a,
                    widget_type: h.A.getWidgetType(t),
                    window_width: l.width,
                    window_height: l.height,
                    widget_width: i.width,
                    widget_height: i.height,
                    widget_left: u.left,
                    widget_top: u.top,
                });
            }, []),
            j = i.useCallback((e) => {
                (0, ex.uD)(e);
            }, []),
            { id: T, zIndex: k, size: R, anchor: P, minSize: L } = t,
            M = i.useMemo(() => (0, eb.fd)(R, S), [R, S]),
            G = (0, eb.Nv)(P, S),
            { resizeX: U, resizeY: K, dragAnywhere: W, constrainAutoSizeToExplicitResizeEvents: B } = m ?? {},
            F = !x,
            V = _ || !x,
            H = i.useMemo(() => ({ minX: 0, minY: 0, maxX: S.width, maxY: S.height }), [S]),
            Y = i.useCallback(
                (e) => n({ ...e, widget: t, dragging: null != e.dragOperation, className: f }),
                [t, n, f],
            ),
            z = null != m && m.layoutPolicy !== ew.X.DEBUG,
            J = i.useCallback(
                (e) =>
                    null != s || null != a || z
                        ? (0, r.jsxs)("div", {
                              className: w()(ej.vJ, v && ej.vw),
                              children: [
                                  s?.(t),
                                  a?.(t, e),
                                  z
                                      ? (0, r.jsx)(eO.hM, {
                                            label: ep.intl.string(eI.default.uF5NtC),
                                            onClick: () => (0, ex.sx)([t.id], !0),
                                        })
                                      : null,
                              ],
                          })
                        : null,
                [t, s, v, a, z],
            ),
            $ = (0, l.bG)([eN.A], () => eN.A.hasRenderDebugMode(y.x7.WidgetAreas)),
            X = i.useMemo(() => {
                if (null != u) return (e) => u({ ...e, widget: t });
            }, [u, t]);
        return N
            ? (0, r.jsx)(eC.A, {
                  className: w()({ [ej.Yz]: $, [ej.xu]: $ && !_, [ej.E]: $ && _ }, p),
                  id: T,
                  size: M,
                  anchor: G,
                  container: H,
                  minSize: L ?? { width: 0, height: 0 },
                  hidden: !V,
                  locked: x,
                  resizeX: U ?? !1,
                  resizeY: K ?? !1,
                  style: { zIndex: k },
                  dragAnywhere: W ?? !1,
                  constrainAutoSizeToExplicitResizeEvents: B ?? !1,
                  active: F,
                  onUpdate: I,
                  onClick: j,
                  targetWindow: D,
                  forceShowExtras: v,
                  renderExtras: J,
                  resizeValidation: X,
                  children: Y,
              })
            : null;
    });
var eR = n(415173),
    eP = n(644434);
function eL(e) {
    return e.widget.id;
}
function eM(e, t, n, i) {
    return n === ey.wL.YEETED ? null : (0, r.jsx)(ek, { ...t, transitionState: n, cleanUp: i }, e);
}
let eG = [];
function eU() {
    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : h.A,
        t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ev.A,
        n = e.getLayout(eP.GJ);
    if (null == n) return eG;
    let r = [];
    for (let i of n.widgets) {
        let n = e.getWidget(i);
        if (null == n || n.hidden) continue;
        let l = eR.A[n.type];
        null != l &&
            (null == l.predicate || l.predicate()) &&
            (t.isOverlayWidgetDisabled(n.type) || r.push({ widget: n, ...l }));
    }
    return r;
}
let eK = i.memo(function (e) {
    let { className: t } = e,
        n = (0, eD.A)(),
        s = (0, l.bG)([g.A], () => g.A.windowSize((0, A.Q2)(n))),
        o = (0, l.bG)([h.A, ev.A], () => eU(h.A, ev.A), [], eE.VC),
        a = i.useCallback((e) => (0, r.jsx)("div", { className: t, style: s, children: e }), [t, s]);
    return (0, r.jsx)(ey.F, { items: o, renderItem: eM, getItemKey: eL, wrapChildren: a });
});
var eW = n(222506);
let eB = new Set(["shift", "ctrl", "control", "alt", "meta", "os"]);
function eF(e) {
    let { keyCode: t, shiftKey: n, metaKey: r, altKey: i, ctrlKey: l } = e;
    return { keyCode: t, shiftKey: n, metaKey: r, altKey: i, ctrlKey: l };
}
function eV(e, t) {
    return (
        e.keyCode === t.keyCode &&
        e.shiftKey === t.shiftKey &&
        e.metaKey === t.metaKey &&
        e.altKey === t.altKey &&
        e.ctrlKey === t.ctrlKey
    );
}
var eH = n(302614),
    eY = n(592598),
    ez = n(237984),
    eJ = n(394072),
    e$ = n(667419),
    eX = n(528772),
    eQ = n(944775),
    eq = n(177303),
    eZ = n(427603),
    e0 = n(980504),
    e1 = n(355870);
let e2 = i.memo(function () {
    let [e, t] = (0, l.yK)([eX.A], () => [eX.A.enabled, eX.A.keepOpen]),
        n = (0, l.bG)([f.Ay], () => f.Ay.getVoiceChannelId()),
        i = (0, l.bG)([X.A], () => X.A.getChannel(n), [n]),
        s = i?.getGuildId();
    return e && null != i
        ? (0, r.jsx)(eH.A, {
              className: e1.k,
              children: (0, r.jsx)(eq.A, {
                  width: e0.ed.width,
                  height: e0.ed.height,
                  guildId: s,
                  channel: i,
                  keepOpen: t,
                  onClose: function () {
                      let e = (0, eZ.A)();
                      null != e && (0, eQ.Lk)(e);
                  },
                  analyticsSource: "overlay",
              }),
          })
        : null;
});
var e3 = n(934058),
    e8 = n(190488),
    e5 = n(630398),
    e4 = n(233470),
    e6 = n(743082),
    e7 = n(897720),
    e9 = n(312130),
    te = n(856988),
    tt = n(155037),
    tn = n(73153),
    tr = n(46653);
let ti = { users: {} };
class tl extends l.Ay.DeviceSettingsStore {
    static displayName = "ConjureServerOverlayWidgetNoticeStore";
    static persistKey = "ConjureServerOverlayWidgetNoticeStore";
    initialize(e) {
        (this.waitFor(tr.default), (ti = { users: e?.users ?? {} }));
    }
    isDismissed(e) {
        let t = tr.default.getId();
        return null != t && (ti.users[t]?.includes(e) ?? !1);
    }
    getUserAgnosticState() {
        return ti;
    }
}
let ts = new tl(tn.h, {
    CONJURE_SERVER_OVERLAY_WIDGET_NOTICE_DISMISS: function (e) {
        let { applicationId: t } = e,
            n = tr.default.getId();
        if (null == n) return !1;
        let r = ti.users[n] ?? [];
        if (r.includes(t)) return !1;
        ti = { users: { ...ti.users, [n]: [...r, t].slice(-200) } };
    },
});
var to = n(331322),
    ta = n(255324);
let tu = Array.from(new Set(Object.values(eR.A).flatMap((e) => e?.containerRenderGate?.stores ?? []))),
    td = [h.A, ev.A, ...tu];
function tc(e) {
    let { onBrowse: t } = e;
    return (0, l.bG)(td, () =>
        eU(h.A, ev.A).every((e) => {
            let { widget: t, containerRenderGate: n } = e;
            return n?.shouldRender({ widget: t, locked: !1 }) === !1;
        }),
    )
        ? (0, r.jsx)(eH.A, {
              className: ta.p$,
              children: (0, r.jsxs)(to.B, {
                  align: "center",
                  gap: 12,
                  "data-testid": "overlay-widgets-empty-state",
                  children: [
                      (0, r.jsx)(_.WidgetsIcon, { size: "lg", color: "currentColor" }),
                      (0, r.jsxs)(to.B, {
                          align: "center",
                          gap: 4,
                          children: [
                              (0, r.jsx)(ea.D, {
                                  variant: "heading-lg/semibold",
                                  color: "text-strong",
                                  children: ep.intl.string(eI.default.Fgbxdv),
                              }),
                              (0, r.jsx)(ei.E, {
                                  variant: "body-md/normal",
                                  color: "text-muted",
                                  children: ep.intl.string(eI.default.Flw3aW),
                              }),
                          ],
                      }),
                      (0, r.jsx)(O.$, {
                          variant: "overlay-primary",
                          icon: _.WidgetsIcon,
                          text: ep.intl.string(eI.default["Qk/rJB"]),
                          onClick: t,
                      }),
                  ],
              }),
          })
        : null;
}
var th = n(776162),
    tf = n(672396),
    tg = n(558606);
let tp = !p.isPlatformEmbedded && !1,
    tm = tp
        ? (0, r.jsx)(M.A, {
              src: "https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExNzdpcnRrYXdrNzVuNjZ3NXpmeTJvNGl4Z2N4OXBsamx5aXphdHhxaCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9dg/OPg2B0FPBL94H12uM0/giphy480p.mp4",
              className: tg.pN,
              autoPlay: !0,
              loop: !0,
              muted: !0,
          })
        : null;
function tA(e) {
    e.preventDefault();
}
function ty(e) {
    (0, R.L3)(
        e,
        async () => {
            let { default: e } = await n.e(386437).then(n.bind(n, 171300));
            return (t) => (0, r.jsx)(e, { ...t, layoutId: eP.GJ, version: 4 });
        },
        { context: eS.BRT.OVERLAY },
    );
}
let tv = i.memo(function (e) {
        let { keybind: t, onClick: n, locked: i, widgetsPanelOpen: l, onToggleWidgetsPanel: s } = e;
        return (0, r.jsx)(C.D, {
            "data-testid": "overlay-background",
            "data-locked": i,
            className: w()(tg.LK, { [tg.Zo]: !i, [tg.vZ]: i }),
            onMouseDown: (e) => {
                let { currentTarget: t, target: r, button: i } = e;
                i === eS.hE4.PRIMARY && t === r && n();
            },
            onContextMenu: ty,
            children: i
                ? null
                : (0, r.jsxs)(eH.A, {
                      className: tg.BE,
                      children: [
                          (0, r.jsxs)(N.e, {
                              size: "sm",
                              children: [
                                  (0, r.jsx)(O.$, {
                                      "data-testid": "overlay-widgets-browse-button",
                                      variant: l ? "overlay-primary" : "overlay-secondary",
                                      icon: _.WidgetsIcon,
                                      text: ep.intl.string(eI.default["Qk/rJB"]),
                                      "aria-expanded": l,
                                      onClick: s,
                                  }),
                                  (0, r.jsx)(O.$, {
                                      "data-testid": "overlay-widgets-hide-all-button",
                                      variant: "overlay-secondary",
                                      icon: D.EyeSlashIcon,
                                      text: ep.intl.string(eI.default.MpBSOt),
                                      onClick: e$.ff,
                                  }),
                                  (0, r.jsx)(O.$, {
                                      "data-testid": "overlay-widgets-reset-button",
                                      variant: "overlay-secondary",
                                      icon: S.RefreshIcon,
                                      text: ep.intl.string(ep.t["hW+EMu"]),
                                      onClick: e$.eL,
                                  }),
                              ],
                          }),
                          (0, r.jsx)(es, {
                              "data-testid": "overlay-report-button",
                              onClick: () => (0, ez.b)(P.A.OVERLAY, eS.BRT.OVERLAY),
                              IconComponent: I.FlagIcon,
                          }),
                          (0, r.jsx)(es, {
                              "data-testid": "overlay-close-button",
                              keybind: t,
                              onClick: n,
                              IconComponent: j.XLargeIcon,
                          }),
                      ],
                  }),
        });
    }),
    tE = i.memo(function (e) {
        let { locked: t, focused: n } = e;
        return t && n
            ? (0, r.jsx)(eH.A, {
                  className: tg.BE,
                  children: (0, r.jsx)(es, {
                      "data-testid": "overlay-unlock-button",
                      onClick: () => s.A.setInputLocked(!1, B.A.getTargetPID()),
                      IconComponent: T.LockUnlockedIcon,
                  }),
              })
            : null;
    });
function tx() {
    s.A.setInputLocked(!0, B.A.getTargetPID());
}
function tw(e) {
    let t = eW.A.isInputLocked(B.A.getTargetPID());
    ("alt" !== e.key.toLowerCase() ||
        t ||
        ("keyup" === e.type.toLowerCase()
            ? ee._.dispatch(eS.jej.OVERLAY_V3_SHOW_WIDGETS, { show: !0 })
            : "keydown" === e.type.toLowerCase() && ee._.dispatch(eS.jej.OVERLAY_V3_SHOW_WIDGETS, { show: !1 })),
        (function (e, t) {
            if (t || "keydown" !== e.type.toLowerCase()) return;
            let n = e.key.toLowerCase();
            ("escape" === n || "esc" === n) && s.A.setInputLocked(!0, B.A.getTargetPID());
        })(e, t),
        (tp || (0, eJ.SE)()) &&
            (function (e) {
                if ("keydown" !== e.type.toLowerCase() || e.repeat) return !1;
                let t = q.Ay.getOverlayKeybind();
                return (
                    !!t.enabled &&
                    0 !== t.shortcut.length &&
                    (0, et.pi)(t.shortcut).some(
                        (t) =>
                            0 !== t.keyCode &&
                            t.keyCode === e.keyCode &&
                            t.shiftKey === e.shiftKey &&
                            t.metaKey === e.metaKey &&
                            t.altKey === e.altKey &&
                            t.ctrlKey === e.ctrlKey,
                    )
                );
            })(e) &&
            (e.preventDefault(), e.stopPropagation(), s.A.setInputLocked(!t, B.A.getTargetPID())));
}
let tb = i.memo(function () {
        return (0, l.bG)([eN.A], () => eN.A.hasRenderDebugMode(y.x7.WindowContainer))
            ? (0, r.jsx)("div", { className: tg.N1 })
            : null;
    }),
    tC = i.memo(function () {
        let e = (0, eD.A)(),
            t = (0, l.bG)([B.A], () => B.A.getTargetPID()),
            n = (0, l.bG)([eW.A], () => eW.A.isInputLocked(t), [t]),
            s = (0, l.bG)([B.A], () => B.A.isFocused(t), [t]),
            o = (0, l.bG)(
                [q.Ay],
                () => (null != q.Ay.getOverlayKeybind() ? (0, et.dI)(q.Ay.getOverlayKeybind()?.shortcut, !0) : "???"),
                [],
            );
        i.useEffect(() => {
            if ((ee._.dispatch(eS.jej.OVERLAY_V3_SHOW_WIDGETS, { show: !0 }), n))
                return (
                    (0, b.K3)("popout"),
                    e.addEventListener("contextmenu", tA, !1),
                    () => {
                        e.removeEventListener("contextmenu", tA, !1);
                    }
                );
            e.removeEventListener("contextmenu", tA, !1);
        }, [n, e]);
        let [a, u] = i.useState(!1);
        n && a && u(!1);
        let d = i.useCallback(() => u((e) => !e), []),
            c = i.useCallback(() => u(!0), []),
            h = i.useCallback(() => u(!1), []);
        return (0, r.jsxs)(r.Fragment, {
            children: [
                (0, r.jsx)(tv, { locked: n, keybind: o, onClick: tx, widgetsPanelOpen: a, onToggleWidgetsPanel: d }),
                (0, r.jsx)(eK, { className: w()({ [tg.ZK]: n, [tg.al]: !n }) }),
                n || a ? null : (0, r.jsx)(tc, { onBrowse: c }),
                !n && a ? (0, r.jsx)(th.Ay, { onClose: h }) : null,
                (tp || (0, eJ.SE)()) && (0, r.jsx)(tE, { locked: n, focused: s }),
                (0, r.jsx)(eA, { locked: n }),
                (0, r.jsx)($, {}),
            ],
        });
    });
function tN() {
    var e, t;
    let n,
        a,
        u,
        d,
        c,
        p,
        m,
        y,
        v,
        E,
        x,
        w,
        b,
        C,
        N,
        O,
        _,
        D,
        S,
        I,
        j,
        T,
        R,
        M,
        U,
        K = (0, eD.A)(),
        H = (0, l.bG)([Z.default], () => Z.default.incompatibleApp),
        Y = (0, l.bG)(
            [g.A],
            () => {
                let e = (0, A.Q2)(K),
                    t = g.A.windowSize(e);
                return t.height < 360 || t.width < 640;
            },
            [K],
        ),
        { analyticsLocations: z } = (0, L.Ay)(P.A.OVERLAY);
    return (
        (n = (0, eD.A)()),
        (a = (0, l.bG)([B.A], () => B.A.getTargetPID(), [])),
        (u = (0, l.bG)(
            [q.Ay],
            () => {
                let e = q.Ay.getOverlayKeybind();
                return null != e ? e.shortcut : [];
            },
            [],
        )),
        (d = (0, l.bG)([eW.A], () => eW.A.isInputLocked(a), [a])),
        (c = (0, l.bG)(
            [g.A],
            () => {
                let e = (0, A.Q2)(n);
                return g.A.isVisible(e) && g.A.isFocused(e);
            },
            [n],
        )),
        (p = i.useRef([])),
        (m = i.useMemo(() => (0, et.pi)(u).map((e) => eF(e)), [u])),
        (y = i.useMemo(() => u.length > 0, [u])),
        (v = !d && y && c),
        i.useEffect(() => {
            p.current = [];
        }, [d, m]),
        i.useEffect(() => {
            if (!v) {
                p.current = [];
                return;
            }
            function e(e) {
                let t = eF(e),
                    n = p.current,
                    r = n.some((e) => eV(e, t)),
                    i = (function (e) {
                        let t = e.key.toLowerCase();
                        for (let e of eB) if (t.includes(e)) return !0;
                        return !1;
                    })(e);
                (r || i || n.push(t),
                    0 !== m.length &&
                        n.length === m.length &&
                        m.every((e) => n.some((t) => eV(e, t))) &&
                        (e.preventDefault(), e.stopPropagation()));
            }
            function t(e) {
                let t = eF(e),
                    n = p.current,
                    r = n.findIndex((e) => eV(e, t));
                r > -1 && n.splice(r, 1);
            }
            return (
                n.addEventListener("keydown", e, !0),
                n.addEventListener("keyup", t, !0),
                () => {
                    (n.removeEventListener("keydown", e, !0), n.removeEventListener("keyup", t, !0));
                }
            );
        }, [v, m, n]),
        (0, o.Ay)(() => {
            (0, en.E)();
        }),
        (E = (0, eD.A)()),
        (e = () => {
            (s.A.overlayReady(B.A.getTargetPID()),
                E.addEventListener("keydown", tw, !0),
                E.addEventListener("keyup", tw));
        }),
        (t = () => {
            (E.removeEventListener("keydown", tw, !0), E.removeEventListener("keyup", tw));
        }),
        (x = i.useRef({ mount: e, unmount: t })),
        i.useEffect(() => {
            x.current = { mount: e, unmount: t };
        }),
        i.useEffect(
            () => (
                x.current.mount(),
                () => {
                    x.current.unmount();
                }
            ),
            [],
        ),
        (w = i.useRef(null)),
        (0, o.Ay)(() => {
            let e = (0, eE.qv)(),
                t = f.Ay.getVoiceChannelId(),
                n = X.A.getChannel(t),
                r = null != n ? Q.A.getGuild(n.guild_id) : null,
                i = null != F.A.getCurrentUserActiveStream(),
                l = null != t,
                o = (0, G.A)(V.Ay) && !i && null != e,
                a = l && null != r && null != t,
                u = B.A.getTargetPID();
            if (W.default.hasChangedRenderMode(u)) return;
            let d = eY.A.isNotificationDisabled(tf.KS.WelcomeNudge),
                c = eY.A.isNotificationDisabled(tf.KS.GoLiveNudge),
                h = eY.A.isNotificationDisabled(tf.KS.ActivityInvite),
                g = [];
            (!d &&
                (g.push({ type: tf.Jr.WELCOME }),
                !c &&
                    (o && a
                        ? g.push({ type: tf.Jr.GO_LIVE_VOICE, game: e, voiceChannelId: t, voiceGuild: r })
                        : o && g.push({ type: tf.Jr.GO_LIVE_NON_VOICE, game: e })),
                h || g.push({ type: tf.Jr.CONTENT_INVENTORY, entries: [] })),
                null != w.current && clearTimeout(w.current),
                (w.current = setTimeout(() => {
                    s.A.overlayMounted(...g);
                }, 1e3)));
        }),
        (0, o.l0)(() => {
            null != w.current && (clearTimeout(w.current), (w.current = null));
        }),
        ((b = (0, e9.H)()),
        i.useEffect(() => {
            b && (0, e4.listMyProjects)();
        }, [b]),
        (0, e5.A)({ refetchOnMount: !1 }),
        (C = (0, e_.A)()),
        (N = (0, l.yK)([e3.A, ts, Q.A], () =>
            e3.A.getServerProjects().filter((e) => {
                let t = e.application_id;
                return (
                    null != e.guild_id &&
                    null != Q.A.getGuild(e.guild_id) &&
                    !e3.A.isServerProjectEnabled(t) &&
                    !ts.isDismissed(t)
                );
            }),
        )),
        (O = i.useRef(new Set())),
        i.useEffect(() => {
            if (C) return void O.current.clear();
            for (let e of N) {
                if (O.current.size >= 3) return;
                let t = e.application_id;
                O.current.has(t) ||
                    (O.current.add(t), tn.h.dispatch({ type: "CONJURE_SERVER_OVERLAY_WIDGET_NOTIFY", project: e }));
            }
        }, [C, N]),
        (_ = (0, l.bG)([e3.A], () => e3.A.hasOwnedFetchSucceeded())),
        (D = (0, l.bG)([e3.A], () => e3.A.hasServerFetchSucceeded())),
        (S = (0, l.bG)([e3.A], () => e3.A.getProjects())),
        (I = i.useMemo(() => (b ? S : S.filter(e8.j)), [b, S])),
        (j = b && _),
        (T = (0, l.bG)([h.A], () => null != h.A.getLayout(eP.GJ))),
        (R = i.useMemo(() => I.filter((e) => !(0, e8.j)(e)), [I])),
        i.useEffect(() => {
            for (let e of R) (0, e6.fD)(e.id);
        }, [R]),
        (M = (0, e_.A)()),
        i.useEffect(() => {
            M || (0, e6.mw)(R.map((e) => e.id));
        }, [M, R]),
        (U = (0, l.yK)([h.A], () => h.A.getWidgetsByTypeAndLayout(eS.uss.CONJURE, eP.GJ))),
        i.useEffect(() => {
            if ((!j && !D) || !T) return;
            let e = h.A.getWidgetDefaultSettings(eS.uss.CONJURE);
            if (null == e) return;
            let t = (0, te.c3)({
                layoutId: eP.GJ,
                listed: I,
                existing: U,
                layoutSize: g.A.windowSize((0, A.Q2)((0, eD.b)())),
                defaultSettings: e,
                removable: { owned: j, server: D },
            });
            if (!(0, te.P$)(t)) {
                for (let e of t.deleteWidgetIds) (0, ex.uv)(e);
                for (let { widgetId: e, meta: n } of t.metaUpdates) (0, ex.cC)(e, { ...n });
                for (let { widgetId: e, minSize: n } of t.minSizeUpdates) (0, ex.Ju)({ widgetId: e, minSize: n });
                if ((t.create.length > 0 && (0, ex.uF)(t.create), t.deleteWidgetIds.length > 0)) {
                    let e = new Set();
                    for (let t of h.A.getWidgetsByTypeAndLayout(eS.uss.CONJURE, eP.GJ))
                        (0, e7.Du)(t) && e.add(t.meta.applicationId);
                    (0, tt.A)(e);
                }
            }
        }, [j, D, T, I, U]),
        Y || H)
            ? null
            : (0, r.jsx)(L.f5, {
                  value: z,
                  children: (0, r.jsxs)("div", {
                      id: "overlay-container",
                      className: tg.Lw,
                      children: [
                          tm,
                          (0, r.jsx)(tC, {}),
                          (0, r.jsx)(e2, {}),
                          (0, r.jsx)(er.A, {}),
                          (0, r.jsx)(k.N, { appContext: eS.BRT.OVERLAY }),
                          (0, r.jsx)(tb, {}),
                      ],
                  }),
              })
    );
}
var tO = n(661886),
    t_ = n(682763);
function tD(e, t) {
    tO.A.getPopoutInitializationStages()[e] !== t &&
        tn.h.dispatch({ type: "OVERLAY_OOP_POPOUT_INITIALIZATION_STAGE_CHANGED", update: { [e]: t } });
}
n(96175);
var tS = n(366032),
    tI = n(232922),
    tj = n(253400),
    tT = n(777334);
let tk = new u.A("AppOverlay");
(n(847181), n(921955));
let tR = !p.isPlatformEmbedded && !1,
    tP = new u.A("AppOverlay");
function tL(e, t) {
    return new Promise((n, r) => {
        let i = Date.now();
        t.current = setInterval(() => {
            if (
                (function () {
                    let t = Array.from(e.document.querySelectorAll('link[rel="stylesheet"]')),
                        n = e.document.styleSheets,
                        r = new Map();
                    for (let e of n) null != e.href && r.set(e.href, e);
                    for (let e of t) {
                        if (null == e.href) continue;
                        let t = r.get(e.href);
                        if (null == t) return !1;
                        try {
                            if (0 === t.cssRules.length) return !1;
                        } catch (e) {}
                    }
                    return !0;
                })()
            ) {
                (n(), clearInterval(t.current));
                return;
            }
            Date.now() - i > 12e4 && (r(Error("Timed out waiting for CSS to load")), clearInterval(t.current));
        }, 200);
    });
}
function tM() {
    s.A.setFocusedPID(m.DEV_PID, null);
}
function tG() {
    s.A.setFocusedPID(null, null);
}
let tU = i.memo(function (e) {
    let t,
        { withTitleBar: n, windowKey: u } = e;
    ((t = (0, l.bG)([d.A], () => d.A.getWindow(u))),
        (0, o.Ay)(() => {
            if (null == t) return;
            let e = tR || (0, eJ.SE)();
            return (
                e &&
                    (t.document.hasFocus() && s.A.setFocusedPID(m.DEV_PID, null),
                    t.addEventListener("focus", tM),
                    t.addEventListener("blur", tG)),
                () => {
                    e && (t.removeEventListener("focus", tM), t.removeEventListener("blur", tG));
                }
            );
        }));
    let x = (function (e, t) {
            let n,
                r,
                a = (0, l.bG)(
                    [tO.A],
                    () => !!(!p.isPlatformEmbedded || (0, eJ.SE)()) || tO.A.isWindowHandleInitialized(),
                ),
                u = (0, l.bG)([d.A], () => d.A.getWindow(e)),
                c = (0, l.bG)([B.A], () => B.A.getFocusedPID()),
                m = i.useMemo(() => !!(!p.isPlatformEmbedded || (0, eJ.SE)()) || (null != c && -1 !== c), [c]),
                [v, x] = i.useState(!1),
                w = i.useRef(!1),
                b = i.useCallback(() => {
                    let e = B.A.getTargetPID(),
                        n = null != f.Ay.getVoiceChannelId();
                    ((0, E.g)(eS.HAw.OVERLAY_INITIALIZED, {
                        voice_widget_connected: n,
                        text_widget_connected: B.A.isPinned(eS.uss.TEXT),
                        overlay_render_method: y.Ue[W.default.getOverlayMethod(e)],
                        unpinned_widget_types: h.A.getAllUnpinnedPinnedWidgets(t),
                    }),
                        (0, t_.Fd)());
                }, [t]),
                C = i.useRef(!1),
                N = i.useRef(null),
                O = i.useCallback(
                    async (e, t) => {
                        try {
                            if ((await tL(e, N), C.current)) return;
                            tD("cssLoaded", !0);
                        } catch (e) {
                            (tP.error("Timed out waiting for CSS to load", e),
                                s.A.setOverlayCrashed(B.A.getTargetPID(), e),
                                tD("errorMessage", "CSS failed load"));
                            return;
                        }
                        try {
                            if (
                                (await (async function (e, t) {
                                    let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1e3,
                                        r = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 3;
                                    if (p.isPlatformEmbedded) {
                                        try {
                                            await tj.Ay.isAlwaysOnTop(t);
                                        } catch (e) {
                                            (tk.error("Window does not exist while trying to show inactive", e),
                                                (0, tT.pj)(e, y.Ue.OutOfProcess));
                                        }
                                        if (r > 0)
                                            try {
                                                await (0, tI.A)(
                                                    async () => {
                                                        if (!(await tj.Ay.waitForIPCReady(n, e)))
                                                            throw Error("IPC not ready");
                                                        tj.Ay.showInactive(t);
                                                    },
                                                    {
                                                        maxAttempts: Math.ceil(r),
                                                        delayMs: (e) => (n / 2) * 2 ** e,
                                                        isRetryable: (e) => {
                                                            let t = e?.message;
                                                            return "string" == typeof t && t.includes("IPC");
                                                        },
                                                        onRetry: (e, t) => {
                                                            let { delayMs: n } = t;
                                                            return tk.error(
                                                                `Failed to show inactive, retrying in ${n}ms`,
                                                                e,
                                                            );
                                                        },
                                                    },
                                                );
                                            } catch (e) {
                                                throw ((0, tT.pj)(e, y.Ue.OutOfProcess), e);
                                            }
                                    }
                                })(e, t),
                                C.current)
                            )
                                return;
                            (0, t_.Mq)();
                        } catch (e) {
                            (s.A.setOverlayCrashed(B.A.getTargetPID(), e), tD("errorMessage", "showInactive failed"));
                            return;
                        }
                        (await new Promise((t) => {
                            e.setTimeout(() => t(), 100);
                        }),
                            C.current || (x(!0), b()));
                    },
                    [b],
                ),
                _ = i.useRef(!1);
            return (
                i.useEffect(() => {
                    if (!w.current && (tD("hasUseEffectFired", !0), tD("trackedPidFocused", m), a)) {
                        if (null == u) return void tD("errorMessage", "No targetOverlayWindow");
                        if (!m) {
                            _.current ||
                                (s.A.updateOverlayState(
                                    B.A.getTargetPID(),
                                    y.AR.WAITING_FOR_PID_FOCUS,
                                    "AppOverlay - not focused",
                                ),
                                (_.current = !0));
                            return;
                        }
                        ((w.current = !0), tD("reactInitializationStarted", !0), O(u, e));
                    }
                }, [O, m, e, u, a]),
                (0, o.l0)(() => {
                    (clearInterval(N.current), (C.current = !0));
                }),
                (n = (0, l.bG)([g.A], () => g.A.windowSize(null != u ? (0, A.Q2)(u) : void 0))),
                (r = (0, l.bG)([B.A], () => B.A.getFocusedWindowHandle())),
                i.useEffect(() => {
                    let e, t;
                    if (null != u && v && u.innerHeight === n.height && u.innerWidth === n.width)
                        return (
                            (e = u.requestAnimationFrame(() => {
                                e = u.requestAnimationFrame(() => {
                                    (u.clearTimeout(t), s.A.overlayUIFocusedPid(c ?? -1, r));
                                });
                            })),
                            (t = u.setTimeout(() => {
                                (u.cancelAnimationFrame(e), s.A.overlayUIFocusedPid(c ?? -1, r));
                            }, 500)),
                            () => {
                                (u.cancelAnimationFrame(e), u.clearTimeout(t));
                            }
                        );
                }, [v, u, c, r, n]),
                v
            );
        })(u, eP.GJ),
        w = (0, l.bG)([B.A], () => B.A.getFocusedPID()),
        b = (0, l.bG)([eW.A], () => eW.A.isInputLocked(w), [w]),
        C = (0, l.bG)([W.default, B.A], () =>
            (0, tS.S)(B.A.getNativeLimitedInteraction(), W.default.getOverlayMethod(B.A.getTargetPID())),
        );
    return x
        ? (0, r.jsx)(v.p, {
              disabled: C,
              children: (0, r.jsxs)(c.A, {
                  themeOverride: eS.NJ8.ONYX,
                  appContext: eS.BRT.OVERLAY,
                  withTitleBar: n,
                  windowKey: u,
                  title: "Discord Overlay",
                  hideModals: b,
                  children: [(0, r.jsx)(tN, {}), (0, r.jsx)(a.Al, {})],
              }),
          })
        : null;
});
