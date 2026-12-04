(n.r(t), n.d(t, { default: () => tR, waitForCSSLoad: () => tk }));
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
    m = n(723702),
    p = n(9302),
    A = n(365971),
    y = n(41984),
    v = n(973196),
    x = n(870373);
n(321073);
var w = n(503698),
    E = n.n(w),
    b = n(192308),
    C = n(939249),
    N = n(825484),
    O = n(43990),
    _ = n(632015),
    D = n(952270),
    I = n(663417),
    S = n(138134),
    j = n(972213),
    k = n(328162),
    T = n(616667),
    P = n(442433),
    R = n(793574),
    L = n(688810),
    M = n(607470),
    G = n(880144),
    U = n(652896),
    K = n(830012),
    B = n(861862),
    W = n(887287),
    F = n(616356),
    H = n(24898),
    V = n(753181),
    Y = n(310685),
    z = n(774136),
    J = n(466754);
function $() {
    let e = (0, l.bG)([F.A, V.A, H.Ay, W.A, B.default], () => {
            let e = F.A.getCurrentUserActiveStream();
            if (null == e) return null;
            let t = (0, U._z)(e),
                n = H.Ay.getGoLiveSource(),
                r = null != n ? n.desktopSource?.id : V.A.getStreamSourceId(t),
                i = n?.desktopSource?.sourcePid ?? V.A.getStreamPid(t);
            if (null == r || !r.startsWith("window:") || null == i || i <= 0 || W.A.getTargetPID() !== i) return null;
            let l = W.A.getFocusedWindowHandle();
            return (null == l || (0, K.A)(r, l)) &&
                B.default.isOverlayOOPEnabledForPid(i) &&
                B.default.getTrackedGameByPid(i)?.state === y.AR.OVERLAY_RENDERING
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
        className: E()(el.UD, i),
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
    em = n(792996),
    ep = n(831931);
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
              className: ep.A,
              children: (0, r.jsxs)("div", {
                  className: ep.rs,
                  children: [
                      (0, r.jsxs)("div", {
                          className: ep.vJ,
                          children: [
                              (0, r.jsx)(ea.D, {
                                  variant: "heading-xl/medium",
                                  color: "text-strong",
                                  children: em.intl.string(em.t.jzjJQg),
                              }),
                              (0, r.jsx)(ei.E, {
                                  variant: "body-md/normal",
                                  color: "text-muted",
                                  children: em.intl.string(em.t["5dOfxb"]),
                              }),
                          ],
                      }),
                      (0, r.jsxs)("div", {
                          className: ep.S1,
                          children: [
                              (0, r.jsxs)("div", {
                                  className: ep.bS,
                                  children: [
                                      (0, r.jsx)(eu.WidgetsPlusIcon, {}),
                                      (0, r.jsx)(ei.E, {
                                          variant: "body-md/medium",
                                          color: "interactive-text-default",
                                          children: em.intl.string(em.t.S6VRyK),
                                      }),
                                  ],
                              }),
                              (0, r.jsxs)("div", {
                                  className: ep.bS,
                                  children: [
                                      (0, r.jsx)(ed.BellIcon, {}),
                                      (0, r.jsx)(ei.E, {
                                          variant: "body-md/medium",
                                          color: "interactive-text-default",
                                          children: em.intl.string(em.t.xq8CKY),
                                      }),
                                  ],
                              }),
                              (0, r.jsxs)("div", {
                                  className: ep.bS,
                                  children: [
                                      (0, r.jsx)(ec.VideoIcon, {}),
                                      (0, r.jsx)(ei.E, {
                                          variant: "body-md/medium",
                                          color: "interactive-text-default",
                                          children: em.intl.string(em.t.GwpRe0),
                                      }),
                                  ],
                              }),
                              (0, r.jsxs)("div", {
                                  className: ep.bS,
                                  children: [
                                      (0, r.jsx)(eh.SoundboardIcon, {}),
                                      (0, r.jsx)(ei.E, {
                                          variant: "body-md/medium",
                                          color: "interactive-text-default",
                                          children: em.intl.string(em.t.VUoC5F),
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
    ex = n(243612),
    ew = n(391973),
    eE = n(881957),
    eb = n(5463),
    eC = n(129537),
    eN = n(127242),
    eO = n(968898),
    e_ = n(481484),
    eD = n(545807),
    eI = n(652215),
    eS = n(313855),
    ej = n(645280);
let ek = [],
    eT = i.memo(function (e) {
        let {
                widget: t,
                renderWidget: n,
                renderTitle: s,
                renderButtons: a,
                resizeValidation: u,
                containerRenderGate: d,
                inGameVisibility: c,
                className: f,
                dragContainerClassName: m,
            } = e,
            p = (0, l.bG)([h.A], () => h.A.getWidgetConfig(t.type), [t.type]),
            v = (0, eO.RE)(t.id, 7e3),
            w = (0, e_.A)(),
            [b, C] = i.useState(() => d?.stores ?? ek);
        (0, o.Ay)(() => {
            C(d?.stores ?? ek);
        });
        let N = (0, l.bG)(b, () => d?.shouldRender({ widget: t, locked: w }) ?? !0, [d, w, t]),
            [O] = i.useState(() => c?.stores ?? ek),
            _ = (0, l.bG)(O, () => c?.isShownInGame(t) ?? t.pinned, [c, t]),
            D = (0, eD.A)(),
            I = (0, l.bG)([g.A], () => g.A.windowSize((0, A.Q2)(D))),
            S = i.useCallback((e, t, n, r, i) => {
                let l = g.A.windowSize((0, A.Q2)((0, eD.b)())),
                    s = (0, eb.NO)(n, l),
                    o = (0, eb.R9)(r, l);
                ((0, ew.uD)(t), (0, ew.Ju)({ widgetId: t, anchor: s, size: o }));
                let a = e === eC.P.MOVE,
                    u = (0, eb.Ly)(n, l.width, l.height, i.width, i.height);
                (0, x.g)(eI.HAw.OVERLAY_LAYOUT_UPDATED, {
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
                (0, ew.uD)(e);
            }, []),
            { id: k, zIndex: T, size: P, anchor: R, minSize: L } = t,
            M = i.useMemo(() => (0, eb.fd)(P, I), [P, I]),
            G = (0, eb.Nv)(R, I),
            { resizeX: U, resizeY: K, dragAnywhere: B, constrainAutoSizeToExplicitResizeEvents: W } = p ?? {},
            F = !w,
            H = _ || !w,
            V = i.useMemo(() => ({ minX: 0, minY: 0, maxX: I.width, maxY: I.height }), [I]),
            Y = i.useCallback(
                (e) => n({ ...e, widget: t, dragging: null != e.dragOperation, className: f }),
                [t, n, f],
            ),
            z = null != p && p.layoutPolicy !== eE.X.DEBUG,
            J = i.useCallback(
                (e) =>
                    null != s || null != a || z
                        ? (0, r.jsxs)("div", {
                              className: E()(ej.vJ, v && ej.vw),
                              children: [
                                  s?.(t),
                                  a?.(t, e),
                                  z
                                      ? (0, r.jsx)(eO.hM, {
                                            label: em.intl.string(eS.default.uF5NtC),
                                            onClick: () => (0, ew.sx)([t.id], !0),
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
                  className: E()({ [ej.Yz]: $, [ej.xu]: $ && !_, [ej.E]: $ && _ }, m),
                  id: k,
                  size: M,
                  anchor: G,
                  container: V,
                  minSize: L ?? { width: 0, height: 0 },
                  hidden: !H,
                  locked: w,
                  resizeX: U ?? !1,
                  resizeY: K ?? !1,
                  style: { zIndex: T },
                  dragAnywhere: B ?? !1,
                  constrainAutoSizeToExplicitResizeEvents: W ?? !1,
                  active: F,
                  onUpdate: S,
                  onClick: j,
                  targetWindow: D,
                  forceShowExtras: v,
                  renderExtras: J,
                  resizeValidation: X,
                  children: Y,
              })
            : null;
    });
var eP = n(415173),
    eR = n(644434);
function eL(e) {
    return e.widget.id;
}
function eM(e, t, n, i) {
    return n === ey.wL.YEETED ? null : (0, r.jsx)(eT, { ...t, transitionState: n, cleanUp: i }, e);
}
let eG = [];
function eU() {
    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : h.A,
        t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ev.A,
        n = e.getLayout(eR.GJ);
    if (null == n) return eG;
    let r = [];
    for (let i of n.widgets) {
        let n = e.getWidget(i);
        if (null == n || n.hidden) continue;
        let l = eP.A[n.type];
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
        o = (0, l.bG)([h.A, ev.A], () => eU(h.A, ev.A), [], ex.VC),
        a = i.useCallback((e) => (0, r.jsx)("div", { className: t, style: s, children: e }), [t, s]);
    return (0, r.jsx)(ey.F, { items: o, renderItem: eM, getItemKey: eL, wrapChildren: a });
});
var eB = n(222506);
let eW = new Set(["shift", "ctrl", "control", "alt", "meta", "os"]);
function eF(e) {
    let { keyCode: t, shiftKey: n, metaKey: r, altKey: i, ctrlKey: l } = e;
    return { keyCode: t, shiftKey: n, metaKey: r, altKey: i, ctrlKey: l };
}
function eH(e, t) {
    return (
        e.keyCode === t.keyCode &&
        e.shiftKey === t.shiftKey &&
        e.metaKey === t.metaKey &&
        e.altKey === t.altKey &&
        e.ctrlKey === t.ctrlKey
    );
}
var eV = n(302614),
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
        ? (0, r.jsx)(eV.A, {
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
    tn = n(331322),
    tr = n(255324);
let ti = Array.from(new Set(Object.values(eP.A).flatMap((e) => e?.containerRenderGate?.stores ?? []))),
    tl = [h.A, ev.A, ...ti];
function ts(e) {
    let { onBrowse: t } = e;
    return (0, l.bG)(tl, () =>
        eU(h.A, ev.A).every((e) => {
            let { widget: t, containerRenderGate: n } = e;
            return n?.shouldRender({ widget: t, locked: !1 }) === !1;
        }),
    )
        ? (0, r.jsx)(eV.A, {
              className: tr.p$,
              children: (0, r.jsxs)(tn.B, {
                  align: "center",
                  gap: 12,
                  "data-testid": "overlay-widgets-empty-state",
                  children: [
                      (0, r.jsx)(_.WidgetsIcon, { size: "lg", color: "currentColor" }),
                      (0, r.jsxs)(tn.B, {
                          align: "center",
                          gap: 4,
                          children: [
                              (0, r.jsx)(ea.D, {
                                  variant: "heading-lg/semibold",
                                  color: "text-strong",
                                  children: em.intl.string(eS.default.Fgbxdv),
                              }),
                              (0, r.jsx)(ei.E, {
                                  variant: "body-md/normal",
                                  color: "text-muted",
                                  children: em.intl.string(eS.default.Flw3aW),
                              }),
                          ],
                      }),
                      (0, r.jsx)(O.$, {
                          variant: "overlay-primary",
                          icon: _.WidgetsIcon,
                          text: em.intl.string(eS.default["Qk/rJB"]),
                          onClick: t,
                      }),
                  ],
              }),
          })
        : null;
}
var to = n(36620),
    ta = n(672396),
    tu = n(558606);
let td = !m.isPlatformEmbedded && !1,
    tc = td
        ? (0, r.jsx)(M.A, {
              src: "https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExNzdpcnRrYXdrNzVuNjZ3NXpmeTJvNGl4Z2N4OXBsamx5aXphdHhxaCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9dg/OPg2B0FPBL94H12uM0/giphy480p.mp4",
              className: tu.pN,
              autoPlay: !0,
              loop: !0,
              muted: !0,
          })
        : null;
function th(e) {
    e.preventDefault();
}
function tf(e) {
    (0, P.L3)(
        e,
        async () => {
            let { default: e } = await n.e(386437).then(n.bind(n, 171300));
            return (t) => (0, r.jsx)(e, { ...t, layoutId: eR.GJ, version: 4 });
        },
        { context: eI.BRT.OVERLAY },
    );
}
let tg = i.memo(function (e) {
        let { keybind: t, onClick: n, locked: i, widgetsPanelOpen: l, onToggleWidgetsPanel: s } = e;
        return (0, r.jsx)(C.D, {
            "data-testid": "overlay-background",
            "data-locked": i,
            className: E()(tu.LK, { [tu.Zo]: !i, [tu.vZ]: i }),
            onMouseDown: (e) => {
                let { currentTarget: t, target: r, button: i } = e;
                i === eI.hE4.PRIMARY && t === r && n();
            },
            onContextMenu: tf,
            children: i
                ? null
                : (0, r.jsxs)(eV.A, {
                      className: tu.BE,
                      children: [
                          (0, r.jsxs)(N.e, {
                              size: "sm",
                              children: [
                                  (0, r.jsx)(O.$, {
                                      "data-testid": "overlay-widgets-browse-button",
                                      variant: l ? "overlay-primary" : "overlay-secondary",
                                      icon: _.WidgetsIcon,
                                      text: em.intl.string(eS.default["Qk/rJB"]),
                                      "aria-expanded": l,
                                      onClick: s,
                                  }),
                                  (0, r.jsx)(O.$, {
                                      "data-testid": "overlay-widgets-hide-all-button",
                                      variant: "overlay-secondary",
                                      icon: D.EyeSlashIcon,
                                      text: em.intl.string(eS.default.MpBSOt),
                                      onClick: e$.ff,
                                  }),
                                  (0, r.jsx)(O.$, {
                                      "data-testid": "overlay-widgets-reset-button",
                                      variant: "overlay-secondary",
                                      icon: I.RefreshIcon,
                                      text: em.intl.string(em.t["hW+EMu"]),
                                      onClick: e$.eL,
                                  }),
                              ],
                          }),
                          (0, r.jsx)(es, {
                              "data-testid": "overlay-report-button",
                              onClick: () => (0, ez.b)(R.A.OVERLAY, eI.BRT.OVERLAY),
                              IconComponent: S.FlagIcon,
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
    tm = i.memo(function (e) {
        let { locked: t, focused: n } = e;
        return t && n
            ? (0, r.jsx)(eV.A, {
                  className: tu.BE,
                  children: (0, r.jsx)(es, {
                      "data-testid": "overlay-unlock-button",
                      onClick: () => s.A.setInputLocked(!1, W.A.getTargetPID()),
                      IconComponent: k.LockUnlockedIcon,
                  }),
              })
            : null;
    });
function tp() {
    s.A.setInputLocked(!0, W.A.getTargetPID());
}
function tA(e) {
    let t = eB.A.isInputLocked(W.A.getTargetPID());
    ("alt" !== e.key.toLowerCase() ||
        t ||
        ("keyup" === e.type.toLowerCase()
            ? ee._.dispatch(eI.jej.OVERLAY_V3_SHOW_WIDGETS, { show: !0 })
            : "keydown" === e.type.toLowerCase() && ee._.dispatch(eI.jej.OVERLAY_V3_SHOW_WIDGETS, { show: !1 })),
        (function (e, t) {
            if (t || "keydown" !== e.type.toLowerCase()) return;
            let n = e.key.toLowerCase();
            ("escape" === n || "esc" === n) && s.A.setInputLocked(!0, W.A.getTargetPID());
        })(e, t),
        (td || (0, eJ.SE)()) &&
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
            (e.preventDefault(), e.stopPropagation(), s.A.setInputLocked(!t, W.A.getTargetPID())));
}
let ty = i.memo(function () {
        return (0, l.bG)([eN.A], () => eN.A.hasRenderDebugMode(y.x7.WindowContainer))
            ? (0, r.jsx)("div", { className: tu.N1 })
            : null;
    }),
    tv = i.memo(function () {
        let e = (0, eD.A)(),
            t = (0, l.bG)([W.A], () => W.A.getTargetPID()),
            n = (0, l.bG)([eB.A], () => eB.A.isInputLocked(t), [t]),
            s = (0, l.bG)([W.A], () => W.A.isFocused(t), [t]),
            o = (0, l.bG)(
                [q.Ay],
                () => (null != q.Ay.getOverlayKeybind() ? (0, et.dI)(q.Ay.getOverlayKeybind()?.shortcut, !0) : "???"),
                [],
            );
        i.useEffect(() => {
            if ((ee._.dispatch(eI.jej.OVERLAY_V3_SHOW_WIDGETS, { show: !0 }), n))
                return (
                    (0, b.K3)("popout"),
                    e.addEventListener("contextmenu", th, !1),
                    () => {
                        e.removeEventListener("contextmenu", th, !1);
                    }
                );
            e.removeEventListener("contextmenu", th, !1);
        }, [n, e]);
        let [a, u] = i.useState(!1);
        n && a && u(!1);
        let d = i.useCallback(() => u((e) => !e), []),
            c = i.useCallback(() => u(!0), []),
            h = i.useCallback(() => u(!1), []);
        return (0, r.jsxs)(r.Fragment, {
            children: [
                (0, r.jsx)(tg, { locked: n, keybind: o, onClick: tp, widgetsPanelOpen: a, onToggleWidgetsPanel: d }),
                (0, r.jsx)(eK, { className: E()({ [tu.ZK]: n, [tu.al]: !n }) }),
                n || a ? null : (0, r.jsx)(ts, { onBrowse: c }),
                !n && a ? (0, r.jsx)(to.Ay, { onClose: h }) : null,
                (td || (0, eJ.SE)()) && (0, r.jsx)(tm, { locked: n, focused: s }),
                (0, r.jsx)(eA, { locked: n }),
                (0, r.jsx)($, {}),
            ],
        });
    });
function tx() {
    var e, t;
    let n,
        a,
        u,
        d,
        c,
        m,
        p,
        y,
        v,
        x,
        w,
        E,
        b,
        C,
        N,
        O,
        _,
        D,
        I,
        S,
        j,
        k,
        P = (0, eD.A)(),
        M = (0, l.bG)([Z.default], () => Z.default.incompatibleApp),
        U = (0, l.bG)(
            [g.A],
            () => {
                let e = (0, A.Q2)(P),
                    t = g.A.windowSize(e);
                return t.height < 360 || t.width < 640;
            },
            [P],
        ),
        { analyticsLocations: K } = (0, L.Ay)(R.A.OVERLAY);
    return (
        (n = (0, eD.A)()),
        (a = (0, l.bG)([W.A], () => W.A.getTargetPID(), [])),
        (u = (0, l.bG)(
            [q.Ay],
            () => {
                let e = q.Ay.getOverlayKeybind();
                return null != e ? e.shortcut : [];
            },
            [],
        )),
        (d = (0, l.bG)([eB.A], () => eB.A.isInputLocked(a), [a])),
        (c = (0, l.bG)(
            [g.A],
            () => {
                let e = (0, A.Q2)(n);
                return g.A.isVisible(e) && g.A.isFocused(e);
            },
            [n],
        )),
        (m = i.useRef([])),
        (p = i.useMemo(() => (0, et.pi)(u).map((e) => eF(e)), [u])),
        (y = i.useMemo(() => u.length > 0, [u])),
        (v = !d && y && c),
        i.useEffect(() => {
            m.current = [];
        }, [d, p]),
        i.useEffect(() => {
            if (!v) {
                m.current = [];
                return;
            }
            function e(e) {
                let t = eF(e),
                    n = m.current,
                    r = n.some((e) => eH(e, t)),
                    i = (function (e) {
                        let t = e.key.toLowerCase();
                        for (let e of eW) if (t.includes(e)) return !0;
                        return !1;
                    })(e);
                (r || i || n.push(t),
                    0 !== p.length &&
                        n.length === p.length &&
                        p.every((e) => n.some((t) => eH(e, t))) &&
                        (e.preventDefault(), e.stopPropagation()));
            }
            function t(e) {
                let t = eF(e),
                    n = m.current,
                    r = n.findIndex((e) => eH(e, t));
                r > -1 && n.splice(r, 1);
            }
            return (
                n.addEventListener("keydown", e, !0),
                n.addEventListener("keyup", t, !0),
                () => {
                    (n.removeEventListener("keydown", e, !0), n.removeEventListener("keyup", t, !0));
                }
            );
        }, [v, p, n]),
        (0, o.Ay)(() => {
            (0, en.E)();
        }),
        (x = (0, eD.A)()),
        (e = () => {
            (s.A.overlayReady(W.A.getTargetPID()),
                x.addEventListener("keydown", tA, !0),
                x.addEventListener("keyup", tA));
        }),
        (t = () => {
            (x.removeEventListener("keydown", tA, !0), x.removeEventListener("keyup", tA));
        }),
        (w = i.useRef({ mount: e, unmount: t })),
        i.useEffect(() => {
            w.current = { mount: e, unmount: t };
        }),
        i.useEffect(
            () => (
                w.current.mount(),
                () => {
                    w.current.unmount();
                }
            ),
            [],
        ),
        (E = i.useRef(null)),
        (0, o.Ay)(() => {
            let e = (0, ex.qv)(),
                t = f.Ay.getVoiceChannelId(),
                n = X.A.getChannel(t),
                r = null != n ? Q.A.getGuild(n.guild_id) : null,
                i = null != F.A.getCurrentUserActiveStream(),
                l = null != t,
                o = (0, G.A)(H.Ay) && !i && null != e,
                a = l && null != r && null != t,
                u = W.A.getTargetPID();
            if (B.default.hasChangedRenderMode(u)) return;
            let d = eY.A.isNotificationDisabled(ta.KS.WelcomeNudge),
                c = eY.A.isNotificationDisabled(ta.KS.GoLiveNudge),
                h = eY.A.isNotificationDisabled(ta.KS.ActivityInvite),
                g = [];
            (!d &&
                (g.push({ type: ta.Jr.WELCOME }),
                !c &&
                    (o && a
                        ? g.push({ type: ta.Jr.GO_LIVE_VOICE, game: e, voiceChannelId: t, voiceGuild: r })
                        : o && g.push({ type: ta.Jr.GO_LIVE_NON_VOICE, game: e })),
                h || g.push({ type: ta.Jr.CONTENT_INVENTORY, entries: [] })),
                null != E.current && clearTimeout(E.current),
                (E.current = setTimeout(() => {
                    s.A.overlayMounted(...g);
                }, 1e3)));
        }),
        (0, o.l0)(() => {
            null != E.current && (clearTimeout(E.current), (E.current = null));
        }),
        ((b = (0, e9.H)()),
        i.useEffect(() => {
            b && (0, e4.listMyProjects)();
        }, [b]),
        (0, e5.A)({ enabledOnly: !0 }),
        (C = (0, l.bG)([e3.A], () => e3.A.hasOwnedFetchSucceeded())),
        (N = (0, l.bG)([e3.A], () => e3.A.hasServerFetchSucceeded())),
        (O = (0, l.bG)([e3.A], () => e3.A.getProjects())),
        (_ = i.useMemo(() => (b ? O : O.filter(e8.j)), [b, O])),
        (D = b && C),
        (I = (0, l.bG)([h.A], () => null != h.A.getLayout(eR.GJ))),
        (S = i.useMemo(() => _.filter((e) => !(0, e8.j)(e)), [_])),
        i.useEffect(() => {
            for (let e of S) (0, e6.fD)(e.id);
        }, [S]),
        (j = (0, e_.A)()),
        i.useEffect(() => {
            j || (0, e6.mw)(S.map((e) => e.id));
        }, [j, S]),
        (k = (0, l.yK)([h.A], () => h.A.getWidgetsByTypeAndLayout(eI.uss.CONJURE, eR.GJ))),
        i.useEffect(() => {
            if ((!D && !N) || !I) return;
            let e = h.A.getWidgetDefaultSettings(eI.uss.CONJURE);
            if (null == e) return;
            let t = (0, te.c3)({
                layoutId: eR.GJ,
                listed: _,
                existing: k,
                layoutSize: g.A.windowSize((0, A.Q2)((0, eD.b)())),
                defaultSettings: e,
                removable: { owned: D, server: N },
            });
            if (!(0, te.P$)(t)) {
                for (let e of t.deleteWidgetIds) (0, ew.uv)(e);
                for (let { widgetId: e, meta: n } of t.metaUpdates) (0, ew.cC)(e, { ...n });
                for (let { widgetId: e, minSize: n } of t.minSizeUpdates) (0, ew.Ju)({ widgetId: e, minSize: n });
                if ((t.create.length > 0 && (0, ew.uF)(t.create), t.deleteWidgetIds.length > 0)) {
                    let e = new Set();
                    for (let t of h.A.getWidgetsByTypeAndLayout(eI.uss.CONJURE, eR.GJ))
                        (0, e7.Du)(t) && e.add(t.meta.applicationId);
                    (0, tt.A)(e);
                }
            }
        }, [D, N, I, _, k]),
        U || M)
            ? null
            : (0, r.jsx)(L.f5, {
                  value: K,
                  children: (0, r.jsxs)("div", {
                      id: "overlay-container",
                      className: tu.Lw,
                      children: [
                          tc,
                          (0, r.jsx)(tv, {}),
                          (0, r.jsx)(e2, {}),
                          (0, r.jsx)(er.A, {}),
                          (0, r.jsx)(T.N, { appContext: eI.BRT.OVERLAY }),
                          (0, r.jsx)(ty, {}),
                      ],
                  }),
              })
    );
}
var tw = n(661886),
    tE = n(682763),
    tb = n(73153);
function tC(e, t) {
    tw.A.getPopoutInitializationStages()[e] !== t &&
        tb.h.dispatch({ type: "OVERLAY_OOP_POPOUT_INITIALIZATION_STAGE_CHANGED", update: { [e]: t } });
}
n(96175);
var tN = n(366032),
    tO = n(232922),
    t_ = n(253400),
    tD = n(777334);
let tI = new u.A("AppOverlay");
(n(348639), n(921955));
let tS = !m.isPlatformEmbedded && !1,
    tj = new u.A("AppOverlay");
function tk(e, t) {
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
function tT() {
    s.A.setFocusedPID(p.DEV_PID, null);
}
function tP() {
    s.A.setFocusedPID(null, null);
}
let tR = i.memo(function (e) {
    let t,
        { withTitleBar: n, windowKey: u } = e;
    ((t = (0, l.bG)([d.A], () => d.A.getWindow(u))),
        (0, o.Ay)(() => {
            if (null == t) return;
            let e = tS || (0, eJ.SE)();
            return (
                e &&
                    (t.document.hasFocus() && s.A.setFocusedPID(p.DEV_PID, null),
                    t.addEventListener("focus", tT),
                    t.addEventListener("blur", tP)),
                () => {
                    e && (t.removeEventListener("focus", tT), t.removeEventListener("blur", tP));
                }
            );
        }));
    let w = (function (e, t) {
            let n,
                r,
                a = (0, l.bG)(
                    [tw.A],
                    () => !!(!m.isPlatformEmbedded || (0, eJ.SE)()) || tw.A.isWindowHandleInitialized(),
                ),
                u = (0, l.bG)([d.A], () => d.A.getWindow(e)),
                c = (0, l.bG)([W.A], () => W.A.getFocusedPID()),
                p = i.useMemo(() => !!(!m.isPlatformEmbedded || (0, eJ.SE)()) || (null != c && -1 !== c), [c]),
                [v, w] = i.useState(!1),
                E = i.useRef(!1),
                b = i.useCallback(() => {
                    let e = W.A.getTargetPID(),
                        n = null != f.Ay.getVoiceChannelId();
                    ((0, x.g)(eI.HAw.OVERLAY_INITIALIZED, {
                        voice_widget_connected: n,
                        text_widget_connected: W.A.isPinned(eI.uss.TEXT),
                        overlay_render_method: y.Ue[B.default.getOverlayMethod(e)],
                        unpinned_widget_types: h.A.getAllUnpinnedPinnedWidgets(t),
                    }),
                        (0, tE.Fd)());
                }, [t]),
                C = i.useRef(!1),
                N = i.useRef(null),
                O = i.useCallback(
                    async (e, t) => {
                        try {
                            if ((await tk(e, N), C.current)) return;
                            tC("cssLoaded", !0);
                        } catch (e) {
                            (tj.error("Timed out waiting for CSS to load", e),
                                s.A.setOverlayCrashed(W.A.getTargetPID(), e),
                                tC("errorMessage", "CSS failed load"));
                            return;
                        }
                        try {
                            if (
                                (await (async function (e, t) {
                                    let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1e3,
                                        r = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 3;
                                    if (m.isPlatformEmbedded) {
                                        try {
                                            await t_.Ay.isAlwaysOnTop(t);
                                        } catch (e) {
                                            (tI.error("Window does not exist while trying to show inactive", e),
                                                (0, tD.pj)(e, y.Ue.OutOfProcess));
                                        }
                                        if (r > 0)
                                            try {
                                                await (0, tO.A)(
                                                    async () => {
                                                        if (!(await t_.Ay.waitForIPCReady(n, e)))
                                                            throw Error("IPC not ready");
                                                        t_.Ay.showInactive(t);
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
                                                            return tI.error(
                                                                `Failed to show inactive, retrying in ${n}ms`,
                                                                e,
                                                            );
                                                        },
                                                    },
                                                );
                                            } catch (e) {
                                                throw ((0, tD.pj)(e, y.Ue.OutOfProcess), e);
                                            }
                                    }
                                })(e, t),
                                C.current)
                            )
                                return;
                            (0, tE.Mq)();
                        } catch (e) {
                            (s.A.setOverlayCrashed(W.A.getTargetPID(), e), tC("errorMessage", "showInactive failed"));
                            return;
                        }
                        (await new Promise((t) => {
                            e.setTimeout(() => t(), 100);
                        }),
                            C.current || (w(!0), b()));
                    },
                    [b],
                ),
                _ = i.useRef(!1);
            return (
                i.useEffect(() => {
                    if (!E.current && (tC("hasUseEffectFired", !0), tC("trackedPidFocused", p), a)) {
                        if (null == u) return void tC("errorMessage", "No targetOverlayWindow");
                        if (!p) {
                            _.current ||
                                (s.A.updateOverlayState(
                                    W.A.getTargetPID(),
                                    y.AR.WAITING_FOR_PID_FOCUS,
                                    "AppOverlay - not focused",
                                ),
                                (_.current = !0));
                            return;
                        }
                        ((E.current = !0), tC("reactInitializationStarted", !0), O(u, e));
                    }
                }, [O, p, e, u, a]),
                (0, o.l0)(() => {
                    (clearInterval(N.current), (C.current = !0));
                }),
                (n = (0, l.bG)([g.A], () => g.A.windowSize(null != u ? (0, A.Q2)(u) : void 0))),
                (r = (0, l.bG)([W.A], () => W.A.getFocusedWindowHandle())),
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
        })(u, eR.GJ),
        E = (0, l.bG)([W.A], () => W.A.getFocusedPID()),
        b = (0, l.bG)([eB.A], () => eB.A.isInputLocked(E), [E]),
        C = (0, l.bG)([B.default, W.A], () =>
            (0, tN.S)(W.A.getNativeLimitedInteraction(), B.default.getOverlayMethod(W.A.getTargetPID())),
        );
    return w
        ? (0, r.jsx)(v.p, {
              disabled: C,
              children: (0, r.jsxs)(c.A, {
                  themeOverride: eI.NJ8.ONYX,
                  appContext: eI.BRT.OVERLAY,
                  withTitleBar: n,
                  windowKey: u,
                  title: "Discord Overlay",
                  hideModals: b,
                  children: [(0, r.jsx)(tx, {}), (0, r.jsx)(a.Al, {})],
              }),
          })
        : null;
});
