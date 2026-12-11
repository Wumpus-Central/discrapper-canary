l.d(t, { u: () => t3 });
var n = l(477900),
    i = l(855986),
    a = l(587895),
    s = l(582128),
    r = l(834730),
    o = l(939249),
    c = l(43990),
    d = l(429913),
    u = l(38145),
    m = l(100663),
    g = l(46653),
    x = l(416733),
    f = l(881116),
    h = l(260498),
    I = l(95264),
    p = l(872587),
    j = l(325137),
    E = l(964349),
    v = l(258576),
    b = l(146587),
    A = l(870771);
let C = A.HL;
function N(e) {
    let { user: t, applicationId: l, guildId: a } = e,
        C = (0, i.bG)([g.default], () => g.default.getId() === t.id, [t.id]),
        N = (0, d.h)(l) ?? null,
        w = N?.conjureProjectId ?? null,
        y = (0, j.A)(null, "ConjureProfileWidgetAttribution", !C && null != w),
        { creator: S, isSettled: T } = (0, x.A)(y ? N : null, null, y),
        k = (0, i.bG)(
            [h.Ay],
            () => {
                let e = y && null != w ? h.Ay.getProject(w) : null;
                return null != e && (0, h.H_)(e) ? e : null;
            },
            [y, w],
        ),
        R = s.useCallback(() => {
            null != S && ((0, u.M)(), (0, m.openUserProfileModal)({ userId: S.id, guildId: a }));
        }, [S, a]),
        _ = s.useCallback(() => {
            null != k && ((0, u.M)(), (0, I.A)(k, a));
        }, [k, a]),
        P = s.useCallback(() => {
            (0, u.H)(() => (0, p.A)(null));
        }, []);
    if (!y) return null;
    let L = null != S ? (0, n.jsx)(f.A, { creator: S, guildId: a, color: "text-subtle" }) : null;
    return (0, n.jsxs)("div", {
        className: A.qr,
        children: [
            (0, n.jsx)("div", {
                className: A.V2,
                children: (0, n.jsx)("div", {
                    className: A.xL,
                    children:
                        null == S
                            ? T
                                ? (0, n.jsx)(r.E, {
                                      variant: "body-sm/normal",
                                      color: "text-subtle",
                                      lineClamp: 1,
                                      children: b.intl.string(v.default.BUJbp3),
                                  })
                                : null
                            : S.id === t.id
                              ? (0, n.jsx)("div", { className: A.RM, children: L })
                              : (0, n.jsx)(o.D, { className: A.Dw, onClick: R, children: L }),
                }),
            }),
            (0, n.jsxs)("div", {
                className: A.o1,
                children: [
                    null != k
                        ? (0, n.jsx)(c.$, {
                              variant: "primary",
                              size: "sm",
                              text: b.intl.string(v.default.XWgAfc),
                              onClick: _,
                          })
                        : null,
                    (0, n.jsx)(E.A, { text: b.intl.string(v.default.ewjRj6), variant: "secondary", onClick: P }),
                ],
            }),
        ],
    });
}
var w = l(633075),
    y = l(424595),
    S = l(289173),
    T = l(591410),
    k = l(503698),
    R = l.n(k),
    _ = l(172218),
    P = l(540185),
    L = l(192308),
    D = l(866665),
    O = l(408278),
    G = l(499373),
    M = l(775602),
    F = l(793574),
    U = l(734066),
    X = l(419490),
    H = l(682176),
    V = l(454908),
    z = l(202163),
    K = l(183555),
    W = l(735321),
    B = l(851767);
function Y(e) {
    return (0, i.bG)(
        [g.default, B.A],
        () => (B.A.getUserProfile(g.default.getId())?.widgets ?? []).some((t) => t.type === e),
        [e],
    );
}
var q = l(403777),
    J = l(40989),
    Q = l(765178),
    $ = l(789645),
    Z = l(823016);
function ee(e) {
    let { widgetClipId: t, label: l, icon: i, onClick: a, className: s } = e,
        { manageFocusOnDelete: r } = (0, Z.r)();
    return (0, n.jsx)(D.m, {
        text: l,
        ariaHidden: !0,
        children: (0, n.jsx)(o.D, {
            className: s,
            "aria-label": l,
            onClick: function () {
                (r(t), a());
            },
            children: (0, n.jsx)(i, { size: "xxs", color: "currentColor" }),
        }),
    });
}
(l(323874), l(14289), l(35956));
var et = l(858899),
    el = l(762555),
    en = l(627894),
    ei = l(956050),
    ea = l(132319),
    es = l(311043),
    er = l(195880),
    eo = l(958805),
    ec = l(219222),
    ed = l(288366),
    eu = l(518477),
    em = l(696016);
function eg(e, t) {
    let { trackUserProfileEditAction: l } = (0, K.NJ)();
    return s.useCallback(() => {
        ((0, ec._V)(e),
            (0, W.mC)(e),
            Q.O.announce(b.intl.string(b.t.VCQXvr)),
            l({ action: "CLIP_UPLOAD_CANCELED", widgetEdited: P.x.CLIPS_GALLERY, gameId: t }));
    }, [t, l, e]);
}
function ex(e) {
    let { widgetClipId: t, gameId: l, className: i } = e,
        a = eg(t, l);
    return (0, n.jsx)(ee, {
        widgetClipId: t,
        label: b.intl.string(b.t["4z6ldH"]),
        icon: $.XSmallIcon,
        onClick: a,
        className: i,
    });
}
function ef(e) {
    let { widgetClipId: t, gameId: l, className: i } = e,
        a = eg(t, l),
        s = b.intl.string(b.t["4z6ldH"]);
    return (0, n.jsx)("div", {
        className: i,
        children: (0, n.jsx)(D.m, {
            text: s,
            ariaHidden: !0,
            children: (0, n.jsx)(O.K, {
                "aria-label": s,
                icon: $.XSmallIcon,
                size: "sm",
                variant: "overlay-secondary",
                onClick: a,
            }),
        }),
    });
}
l(600253);
var eh = l(741934),
    eI = l(3026),
    ep = l(34011),
    ej = l(22231),
    eE = l(285796),
    ev = l(404760),
    eb = l(936026);
function eA(e) {
    let { value: t, isPlaceholder: l = !1 } = e;
    return (0, n.jsx)(r.E, {
        variant: "body-sm/medium",
        color: "text-overlay-light",
        className: R()(eb.Qw, { [eb.qf]: l }),
        children: (0, n.jsx)(eI.A, { children: t }),
    });
}
function eC(e) {
    let { clipId: t, title: l, onEditingChange: i } = e,
        { trackUserProfileEditAction: a } = (0, K.NJ)(),
        r = s.useRef(null),
        [c, d] = s.useState(!1),
        [u, m] = s.useState(l),
        g = s.useCallback(
            (e) => {
                let n = e.trim();
                n !== l.trim() &&
                    ((0, W.mI)(t, n),
                    a({ action: "CLIP_TITLE_EDITED", widgetEdited: P.x.CLIPS_GALLERY, numCharacters: n.length }));
            },
            [t, l, a],
        ),
        x = b.intl.string(b.t["2gwc+H"]),
        f = s.useCallback(() => {
            let e = r.current;
            null != e &&
                (Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set?.call(e, ""),
                e.dispatchEvent(new Event("input", { bubbles: !0 })),
                e.focus());
        }, []);
    return (
        s.useEffect(() => (i(!1), () => i(!1)), [i]),
        (0, n.jsxs)("div", {
            className: R()(ev.kL, ev.oE, eb.ZZ),
            children: [
                (0, n.jsx)(ep.w, {
                    inputRef: r,
                    value: l,
                    onCommit: g,
                    onChange: m,
                    onFocus: () => {
                        (m(l), d(!0), i(!0), requestAnimationFrame(() => r.current?.select()));
                    },
                    onBlur: () => {
                        (d(!1), i(!1));
                    },
                    autoComplete: "off",
                    defaultDirty: !0,
                    hideLabel: !0,
                    size: "sm",
                    scrollIntoViewOnFocus: !0,
                    preview: (0, n.jsxs)("span", {
                        className: R()(eb.$, eb.TG),
                        children: [
                            "" === l.trim()
                                ? (0, n.jsx)(eA, { value: x, isPlaceholder: !0 })
                                : (0, n.jsx)(eA, { value: l }),
                            (0, n.jsx)(ej.PencilIcon, { size: "xxs", color: "currentColor", className: eb.wz }),
                        ],
                    }),
                    placeholder: x,
                    label: b.intl.string(b.t.PDnM11),
                    maxLength: 200,
                }),
                c &&
                    "" !== u &&
                    (0, n.jsx)(o.D, {
                        className: eb.mt,
                        "aria-label": b.intl.string(b.t.VkKicb),
                        tabIndex: -1,
                        onMouseDown: (e) => e.preventDefault(),
                        onClick: f,
                        children: (0, n.jsx)(eE.CircleXIcon, { size: "xs", color: "currentColor", "aria-hidden": !0 }),
                    }),
            ],
        })
    );
}
function eN(e) {
    let { title: t, gameName: l } = e,
        i = t?.trim() ?? "",
        a = "" !== i,
        s = a ? i : l;
    return null == s || "" === s
        ? null
        : (0, n.jsxs)("span", {
              className: eb.Vh,
              children: [
                  (0, n.jsx)("span", { className: eb.$, children: (0, n.jsx)(eA, { value: s }) }),
                  a &&
                      null != l &&
                      "" !== l &&
                      (0, n.jsx)(r.E, {
                          variant: "body-xs/medium",
                          color: "text-overlay-light",
                          className: eb.W$,
                          children: (0, n.jsx)(eI.A, { children: l }),
                      }),
              ],
          });
}
function ew(e) {
    let { clipId: t, title: l, gameName: i, allowEditing: a, onEditingChange: s } = e;
    return a
        ? (0, n.jsx)(eC, { clipId: t, title: l ?? "", onEditingChange: s })
        : (0, n.jsx)(eN, { title: l, gameName: i });
}
var ey = l(621466),
    eS = l(451395),
    eT = l(241326);
function ek(e, t) {
    let { trackUserProfileEditAction: l } = (0, K.NJ)();
    return s.useCallback(() => {
        ((0, W.mC)(e),
            Q.O.announce(b.intl.string(b.t.zyPNb3)),
            l({ action: "CLIP_REMOVED", widgetEdited: P.x.CLIPS_GALLERY, gameId: t }));
    }, [t, l, e]);
}
function eR(e) {
    let { widgetClipId: t, gameId: l, className: i } = e,
        a = ek(t, l);
    return (0, n.jsx)(ee, {
        widgetClipId: t,
        label: b.intl.string(b.t.ib6Mgx),
        icon: eT.TrashIcon,
        onClick: a,
        className: i,
    });
}
function e_(e) {
    let { widgetClipId: t, gameId: l } = e,
        i = ek(t, l),
        a = b.intl.string(b.t.ib6Mgx);
    return (0, n.jsx)(D.m, {
        text: a,
        ariaHidden: !0,
        children: (0, n.jsx)(O.K, {
            "aria-label": a,
            icon: eT.TrashIcon,
            size: "sm",
            variant: "overlay-secondary",
            onClick: i,
        }),
    });
}
var eP = l(233002);
function eL(e) {
    let {
            item: t,
            index: l,
            isSelected: i,
            onSelect: a,
            allowEditing: r,
            canReorder: c,
            progressBarRef: d,
            isProgressFull: u,
        } = e,
        { registerItemRef: m, registerDragHandleRef: g, manageFocusOnReorder: x } = (0, Z.r)(),
        { trackUserProfileEditAction: f } = (0, K.NJ)(),
        h = s.useRef(null),
        I = s.useCallback(
            (e, t) => {
                e !== t && ((0, W.N5)(e, t), f({ action: "CLIP_REORDERED", widgetEdited: P.x.CLIPS_GALLERY }));
            },
            [f],
        ),
        p = r && ("saved" === t.status || "pending" === t.status),
        j = p && c,
        E = R()(eP.n_, { [eP.Gf]: i }),
        v = (0, n.jsxs)(n.Fragment, {
            children: [
                (0, n.jsxs)(o.D, {
                    innerRef: m(t.key),
                    className: R()(eP.Vs, { [eP.wH]: i }),
                    "aria-pressed": i,
                    "aria-label": b.intl.formatToPlainString(b.t.zrtAwA, { clipNumber: l + 1 }),
                    onClick: () => a(t.key),
                    children: [
                        (0, n.jsx)(eh.A, { item: t, ringSize: "sm", className: eP.nC }),
                        (0, n.jsx)("svg", {
                            className: eP.hN,
                            "aria-hidden": !0,
                            children: (0, n.jsx)("rect", { className: eP.nI }),
                        }),
                        "uploading" !== t.status &&
                            (0, n.jsx)("div", {
                                className: eP.sY,
                                "aria-hidden": !0,
                                children: (0, n.jsx)("div", {
                                    className: eP.DD,
                                    children: (0, n.jsx)("div", {
                                        ref: i && !u ? d : void 0,
                                        className: R()(eP.pP, { [eP.yn]: u }),
                                    }),
                                }),
                            }),
                    ],
                }),
                j && (0, n.jsx)(eS.jV, { buttonRef: g(t.key), className: eP.BU }),
            ],
        });
    return (0, n.jsxs)("li", {
        ref: h,
        className: eP.NI,
        children: [
            p
                ? (0, n.jsx)(eS.mG, {
                      index: l,
                      itemId: t.key,
                      listType: P.x.CLIPS_GALLERY,
                      itemType: "WIDGET_CLIP",
                      itemPreviewProps: { item: t, getWidth: () => h.current?.offsetWidth },
                      "aria-label": b.intl.formatToPlainString(b.t.P9nKjJ, { positionNumber: l + 1 }),
                      onReorder: I,
                      onEnd: () => x(t.key),
                      canDrag: j,
                      className: eP.oE,
                      dropBeforeClassName: eP.A,
                      dropAfterClassName: eP.Ze,
                      draggingClassName: eP.Id,
                      children: v,
                  })
                : v,
            r &&
                ("uploading" === t.status
                    ? (0, n.jsx)(ex, { widgetClipId: t.key, gameId: t.gameId, className: E })
                    : (0, n.jsx)(eR, { widgetClipId: t.key, gameId: t.gameId, className: E })),
        ],
    });
}
function eD(e) {
    let {
            items: t,
            selectedKey: l,
            onSelect: i,
            allowEditing: a = !1,
            animatesEntrance: r = !1,
            progressBarRef: o,
            isSelectedProgressFull: c = !1,
        } = e,
        [d, u] = s.useState(r),
        m = t.filter((e) => "uploading" !== e.status).length > 1,
        g = (0, n.jsx)("ul", {
            className: R()(eP.Xm, { [eP.Hu]: d }),
            style: { "--custom-clips-filmstrip-slots": 4 },
            onAnimationEnd: d
                ? function (e) {
                      ((0, ey.vq)(e.target) && e.target.classList.contains(eP.n_)) || u(!1);
                  }
                : void 0,
            children: t.map((e, t) =>
                (0, n.jsx)(
                    eL,
                    {
                        item: e,
                        index: t,
                        isSelected: e.key === l,
                        onSelect: i,
                        allowEditing: a,
                        canReorder: m,
                        progressBarRef: o,
                        isProgressFull: e.key === l && c,
                    },
                    e.key,
                ),
            ),
        });
    return a ? (0, n.jsx)(Z.B, { emptyListFallbackRef: null, children: g }) : g;
}
var eO = l(798108),
    eG = l(663341),
    eM = l(224360),
    eF = l(335978);
function eU(e) {
    let { clip: t, onAddClip: l } = e,
        i = b.intl.formatToPlainString(b.t.gPRdVj, { clipName: t.name ?? t.applicationName }),
        a = s.useCallback(() => l(t), [t, l]);
    return (0, n.jsx)(D.m, {
        text: i,
        ariaHidden: !0,
        children: (0, n.jsxs)(o.D, {
            className: eF.Vs,
            "aria-label": i,
            onClick: a,
            children: [
                (0, n.jsx)("img", { src: t.thumbnail, alt: "", className: eF.xn, loading: "lazy" }),
                (0, n.jsx)(eG.PlusLargeIcon, { size: "sm", color: "currentColor", className: eF.Xv }),
            ],
        }),
    });
}
function eX(e) {
    let { clips: t, onAddClip: l, ...i } = e;
    return (0, n.jsx)(eM.A, {
        ...i,
        children: (0, n.jsx)("ul", {
            className: eF.p_,
            children: t.map((e) =>
                (0, n.jsx)("li", { className: eF.NI, children: (0, n.jsx)(eU, { clip: e, onAddClip: l }) }, e.id),
            ),
        }),
    });
}
var eH = l(113494),
    eV = l(782134),
    ez = l(893007),
    eK = l(358618),
    eW = l(983851),
    eB = l(729475),
    eY = l(853390),
    eq = l(230972),
    eJ = l(575943);
let eQ = ["timeupdate", "seeked", "durationchange"];
function e$(e) {
    let t = Number.isFinite(e) && e > 0 ? Math.floor(e) : 0,
        l = Math.floor(t / 60);
    return `${l}:${(t % 60).toString().padStart(2, "0")}`;
}
function eZ(e) {
    let { getVideo: t, isPlaying: l, onTogglePlaying: i, isMuted: a, onMutedChange: o, onFullscreen: c } = e,
        [d, u] = s.useState(0),
        [m, g] = s.useState(0),
        [x, f] = s.useState(1),
        h = s.useRef(1),
        [I, p] = s.useState(!1),
        [j, E] = s.useState(!1);
    (s.useEffect(() => {
        let e = t();
        if (null == e) return;
        let l = () => {
            (u(e.currentTime), g(Number.isFinite(e.duration) && e.duration > 0 ? e.duration : 0));
        };
        for (let t of (l(), eQ)) e.addEventListener(t, l);
        return () => {
            for (let t of eQ) e.removeEventListener(t, l);
        };
    }, [t]),
        s.useEffect(() => {
            let e = t();
            null != e && (e.volume = x);
        }, [t, x]));
    let v = s.useCallback(
            (e) => {
                let l = t();
                null != l && ((l.currentTime = e), u(e));
            },
            [t],
        ),
        A = s.useCallback(
            (e) => {
                (f(e), e > 0 && (h.current = e), o(0 === e));
            },
            [o],
        ),
        C = s.useCallback(() => {
            a ? (0 === x && f(h.current > 0 ? h.current : 1), o(!1)) : o(!0);
        }, [a, o, x]),
        N = s.useCallback((e) => {
            e.currentTarget.contains(e.relatedTarget) || E(!1);
        }, []),
        w = b.intl.string(l ? b.t.ZcgDJX : b.t.RscU7I),
        y = b.intl.string(a ? b.t.YqAjXy : b.t.w4m945),
        S = b.intl.string(b.t.dcl9MQ);
    return (0, n.jsxs)("div", {
        className: eJ.ne,
        children: [
            (0, n.jsx)(D.m, {
                text: w,
                ariaHidden: !0,
                children: (0, n.jsx)(O.K, {
                    "aria-label": w,
                    icon: l ? eH.PauseIcon : eV.PlayIcon,
                    size: "sm",
                    variant: "overlay-secondary",
                    onClick: i,
                }),
            }),
            (0, n.jsxs)(r.E, {
                variant: "body-xs/medium",
                color: "text-overlay-light",
                className: eJ.kB,
                children: [e$(d), " / ", e$(m)],
            }),
            (0, n.jsx)(ez.A, {
                value: d,
                maxValue: Math.max(m, 1),
                disabled: 0 === m,
                onChange: v,
                hideTooltip: !0,
                "aria-label": b.intl.string(b.t["1c1np/"]),
                formatValue: (e) =>
                    b.intl.formatToPlainString(b.t.bnnNER, { elapsed: (0, eY.Ar)(e), duration: (0, eY.Ar)(m) }),
            }),
            (0, n.jsxs)("div", {
                className: eJ.pD,
                onMouseEnter: () => p(!0),
                onMouseLeave: () => p(!1),
                onFocus: () => E(!0),
                onBlur: N,
                children: [
                    (0, n.jsx)(O.K, {
                        "aria-label": y,
                        icon: a ? eK.VoiceXIcon : eW.VoiceNormalIcon,
                        size: "sm",
                        variant: "overlay-secondary",
                        onClick: C,
                    }),
                    (0, n.jsx)("div", {
                        className: R()(eJ.MQ, { [eJ.Jr]: I || j }),
                        children: (0, n.jsx)(ez.A, {
                            value: a ? 0 : Math.round(100 * x),
                            step: 10,
                            onChange: (e) => A(e / 100),
                            hideTooltip: !0,
                            "aria-label": b.intl.string(eq.default.XiLvuG),
                            formatValue: (e) => b.intl.formatToPlainString(eq.default["5L6uDs"], { percent: e }),
                        }),
                    }),
                ],
            }),
            (0, n.jsx)(D.m, {
                text: S,
                ariaHidden: !0,
                children: (0, n.jsx)(O.K, {
                    "aria-label": S,
                    icon: eB.FullscreenEnterIcon,
                    size: "sm",
                    variant: "overlay-secondary",
                    onClick: c,
                }),
            }),
        ],
    });
}
var e0 = l(769015),
    e1 = l(409626),
    e8 = l(692969),
    e2 = l(207803),
    e5 = l(485745),
    e6 = l(308766);
function e7(e) {
    let { gameId: t, game: l, userId: i, className: a } = e,
        r = (0, e5.A)(),
        c = (0, e8.A)({
            location: "WidgetClipGameIcon",
            applicationId: t,
            source: e1.GameProfileSources.UserProfile,
            sourceUserId: i,
        }),
        d = s.useCallback(
            (e) => {
                if (r) {
                    (e.preventDefault(), e.stopPropagation(), (0, e2.VQ)());
                    return;
                }
                c?.(e);
            },
            [r, c],
        ),
        u = l.name,
        m = (0, n.jsx)(e0.A, { game: l, size: e0.M.SMALL, allowUnknownGameIcon: !1, className: e6.K });
    return (0, n.jsx)(D.m, {
        text: u,
        ariaHidden: !0,
        children:
            null == c
                ? (0, n.jsx)(D.m, {
                      text: u,
                      ariaHidden: !0,
                      children: (0, n.jsx)("div", { className: a, children: m }),
                  })
                : (0, n.jsx)(o.D, {
                      className: R()(e6.v, a),
                      "aria-label": b.intl.formatToPlainString(b.t["8QLQB+"], { gameName: u }),
                      onClick: d,
                      children: m,
                  }),
    });
}
var e3 = l(558285),
    e4 = l(608857),
    e9 = l(818348),
    te = l(716112);
let tt = [];
function tl(e) {
    let { canvas: t, className: l } = e,
        i = s.useRef(null);
    return (
        s.useLayoutEffect(() => (i.current?.appendChild(t), () => t.remove()), [t]),
        (0, n.jsx)("div", { ref: i, className: R()(te.iU, l), "aria-hidden": !0 })
    );
}
function tn(e) {
    let { onClick: t, isFull: l } = e,
        i = b.intl.string(b.t.rI0i0a);
    return (0, n.jsx)(D.m, {
        text: l ? b.intl.formatToPlainString(b.t["cO+v6F"], { maxClips: 4 }) : i,
        asContainer: !0,
        ariaHidden: !l,
        children: (0, n.jsx)(O.K, {
            variant: "secondary",
            size: "sm",
            icon: G.PlusMediumIcon,
            "aria-label": i,
            disabled: l,
            onClick: t,
        }),
    });
}
function ti() {
    return (0, n.jsx)("div", {
        className: te.p$,
        children: (0, n.jsx)(r.E, {
            variant: "body-xs/normal",
            color: "text-subtle",
            children: b.intl.format(b.t.FEcbkU, { maxClips: 4 }),
        }),
    });
}
function ta(e) {
    let t,
        r,
        c,
        { widget: d, user: u, allowEditing: m, disableInteraction: g, ...x } = e,
        [f, h] = s.useState(!1),
        [I, p] = s.useState(!1),
        [j, E] = s.useState(!0),
        v = (0, i.bG)([M.Ay], () => M.Ay.useReducedMotion),
        A = (0, _.K)(p, 0.5),
        [C, N] = s.useState(!1),
        [w, y] = s.useState(!1),
        S = s.useRef(void 0),
        T = (0, e4.A)(d),
        k =
            ((t = (0, i.yK)([X.Ay], () => Object.values(X.Ay.getClips()))),
            (r = (0, i.bG)([X.Ay], () => X.Ay.getSettings().showPovClipsInGallery)),
            (c = (0, i.yK)([es.A], () => t.map((e) => es.A.getGame(e.applicationId) ?? null), [t])),
            s.useMemo(() => {
                let e = new Set();
                for (let t of d.clips) null != t.localClipId && e.add(t.localClipId);
                return t
                    .filter((t, l) => !e.has(t.id) && !!(0, ed.A)(t, c[l] ?? null, r))
                    .sort((e, t) => {
                        let l = !0 === e.isFavorite;
                        return l !== (!0 === t.isFavorite) ? (l ? -1 : 1) : t.createdAt - e.createdAt;
                    })
                    .slice(0, 3);
            }, [t, c, r, d.clips])),
        [D, O] = s.useState(null),
        G = T.find((e) => e.key === D) ?? T[0],
        B = (0, U.sw)(),
        { trackUserProfileAction: Q, trackUserProfileEditAction: $ } = (0, K.NJ)(),
        Z = m && !0 !== g,
        ee = 0 === T.length,
        eg = T.length >= 4,
        ex = Z && B,
        eI = ex && !eg,
        ep = T.length > 1,
        [ej, eE] = s.useState(!ep);
    ep || ej || eE(!0);
    let ev = (0, i.yK)(
        [X.Ay],
        () =>
            eI
                ? (function (e) {
                      let t = new Set();
                      for (let l of Object.values(e)) null != l.applicationId && t.add(l.applicationId);
                      return [...t];
                  })(X.Ay.getClips())
                : tt,
        [eI],
    );
    (0, V.x)(ev);
    let [eb] = s.useState(() => k.length >= 3),
        [eA, eC] = s.useState(!1),
        eN = Y(d.type),
        ey = eI && !eN && eb && !eA && k.length > 0,
        [eS, eT] = s.useState(k);
    k.length > 0 && k !== eS && eT(k);
    let [ek, eR] = s.useState(ey),
        [eP, eL] = s.useState(!1);
    (ey !== ek && (eR(ey), eL(!ey && !v)),
        s.useEffect(() => {
            if (!eP) return;
            let e = window.setTimeout(() => eL(!1), 200);
            return () => window.clearTimeout(e);
        }, [eP]));
    let eG = s.useCallback(() => {
            (eC(!0), $({ action: "DISMISS_SUGGESTED_CLIPS", widgetEdited: P.x.CLIPS_GALLERY }));
        }, [$]),
        {
            outgoing: eM,
            outgoingFrame: eF,
            hasSwapped: eU,
            keepsGame: eH,
            captureFrame: eV,
        } = (function (e, t) {
            let [l, n] = s.useState(e),
                [i, a] = s.useState(null),
                [r, o] = s.useState(null),
                [c, d] = s.useState(!1),
                [u, m] = s.useState(!1);
            if (e !== l && (n(e), e?.key !== l?.key)) {
                let n = null != l && null != e && !t;
                (a(n ? l : null), n && d(!0), m(n && l.gameId === e.gameId));
            }
            s.useEffect(() => {
                if (null == i) return;
                let e = window.setTimeout(() => {
                    (a(null), o(null));
                }, 300);
                return () => window.clearTimeout(e);
            }, [i]);
            let g = e?.key,
                x = s.useCallback(
                    (e) => {
                        if (t || null == g) return;
                        let l =
                            null != e
                                ? (function (e) {
                                      if (e.readyState < HTMLMediaElement.HAVE_CURRENT_DATA || 0 === e.videoWidth)
                                          return null;
                                      let t = document.createElement("canvas");
                                      ((t.width = e.videoWidth), (t.height = e.videoHeight));
                                      let l = t.getContext("2d");
                                      return null == l ? null : (l.drawImage(e, 0, 0), t);
                                  })(e)
                                : null;
                        o(null != l ? { key: g, canvas: l } : null);
                    },
                    [g, t],
                ),
                f = null != i && r?.key === i.key ? r.canvas : null;
            return { outgoing: i, outgoingFrame: f, hasSwapped: c, keepsGame: u, captureFrame: x };
        })(G, v),
        ez = s.useCallback(() => eV(A.current?.querySelector("video")), [eV, A]),
        eK = s.useCallback(
            (e) => {
                (e !== G?.key && ez(),
                    O(e),
                    y(!1),
                    e !== G?.key && Q({ action: "SELECT_CLIP", widgetType: P.x.CLIPS_GALLERY }));
            },
            [ez, G?.key, Q],
        ),
        eW = s.useMemo(() => (!0 === g ? [] : T.filter(e4.K)), [T, g]),
        eB = null != G ? eW.findIndex((e) => e.key === G.key) : -1,
        eY = s.useCallback(() => {
            eB < 0 ||
                (Q({ action: "PRESS_PLAY_CLIP", widgetType: P.x.CLIPS_GALLERY }),
                (0, e3.A)({ clips: eW, startingIndex: eB }));
        }, [eW, eB, Q]),
        eq = s.useCallback(
            (e) => {
                e !== j &&
                    (E(e),
                    Q({ action: e ? "MUTE_CLIP_PREVIEW" : "UNMUTE_CLIP_PREVIEW", widgetType: P.x.CLIPS_GALLERY }));
            },
            [j, Q],
        ),
        eJ = s.useRef(null),
        eQ = s.useCallback((e) => {
            null != eJ.current && (eJ.current.style.transform = `scaleX(${e})`);
        }, []),
        e$ = s.useCallback((e) => {
            (e?.style.removeProperty("transform"), (eJ.current = e));
        }, []),
        e0 = s.useCallback(() => {
            if (eB < 0) return;
            let e = eW[(eB + 1) % eW.length];
            null != e && (e.key !== G?.key && ez(), O(e.key));
        }, [ez, eW, eB, G?.key]),
        e1 = G?.status === "saved" || G?.status === "pending",
        e8 = e1 ? G.gameId : null,
        e2 = eM?.status === "saved" || eM?.status === "pending" ? eM : null,
        { gameRecord: e5 } = (0, z.Ay)(null != e2 ? e2.gameId : null),
        { gameId: e6, gameRecord: ta, isLoading: ts } = (0, z.Ay)(e8),
        tr = (0, i.bG)([a.A], () => null != e8 && a.A.isFetchingApplication(e8), [e8]),
        to = e1 && null != G.title && "" !== G.title.trim(),
        tc = e1 && (Z || to || null != ta || (null != e6 ? ts : tr)),
        td = eB >= 0,
        tu = eB >= 0 && !v && I,
        tm = (tu || f) && !C && !w,
        tg = s.useCallback(() => A.current?.querySelector("video"), [A]),
        tx = s.useCallback(() => {
            tm ? y(!0) : (y(!1), tu || h(!0));
        }, [tu, tm]),
        [tf, th] = s.useState(!1),
        [tI, tp] = s.useState(!1),
        tj = s.useRef(void 0),
        tE = s.useRef(tm);
    s.useLayoutEffect(() => {
        tE.current = tm;
    }, [tm]);
    let tv = C || (tf && !(tI && tm)),
        [tb, tA] = s.useState(!1);
    s.useEffect(() => {
        if (!I || tb) return;
        let e = window.setTimeout(() => tA(!0), 300);
        return () => window.clearTimeout(e);
    }, [tb, I]);
    let tC = G?.key,
        [tN, tw] = s.useState(tC),
        [ty, tS] = s.useState(tC),
        [tT, tk] = s.useState(!0);
    (tC !== ty && (tk(tv || (tb && tN === ty)), tS(tC), tw(tC)),
        s.useEffect(() => {
            if (!tb || null == tC || tN !== tC) return;
            let e = window.setTimeout(() => tw(void 0), 2500);
            return () => window.clearTimeout(e);
        }, [tb, tC, tN]));
    let tR = tv || (tb && null != tC && tN === tC),
        t_ = s.useCallback(() => {
            (window.clearTimeout(tj.current), tE.current && (tj.current = window.setTimeout(() => tp(!0), 3e3)));
        }, []),
        tP = s.useCallback(() => {
            (th(!0), tp(!1), t_());
        }, [t_]);
    s.useEffect(
        () => (tm ? (t_(), () => window.clearTimeout(tj.current)) : void window.clearTimeout(tj.current)),
        [tm, t_],
    );
    let tL = s.useCallback(() => {
            (th(!0),
                tp(!1),
                t_(),
                eB < 0 ||
                    tu ||
                    (S.current = window.setTimeout(() => {
                        (h(!0), Q({ action: "HOVER_PLAY_CLIP", widgetType: P.x.CLIPS_GALLERY }));
                    }, 150)));
        }, [tu, eB, t_, Q]),
        tD = s.useCallback(() => {
            (th(!1), tp(!1), window.clearTimeout(tj.current), window.clearTimeout(S.current), h(!1));
        }, []);
    (s.useEffect(() => () => window.clearTimeout(S.current), []),
        s.useEffect(() => {
            (0, H.v)();
        }, []));
    let tO = s.useCallback(
            (e, t) => {
                let l = (function (e, t) {
                    let l;
                    if (null == e.applicationId)
                        return ((0, et.P0)({ text: b.intl.string(b.t.xcLXWy), variant: "critical" }), null);
                    if (!(0, ed.A)(e, es.A.getGame(e.applicationId) ?? null, X.Ay.getSettings().showPovClipsInGallery))
                        return ((0, et.P0)({ text: b.intl.string(b.t.iufib1), variant: "critical" }), null);
                    let n = (0, er.m)();
                    if (
                        !(0, W.$C)({
                            status: "uploading",
                            id: n,
                            localClipId: e.id,
                            gameId: e.applicationId,
                            title: (0, ea.l)(e),
                            thumbnail: e.thumbnail,
                            clipEventsTimeline:
                                (l = (0, el.lz)(e)?.filter((e) => null != e.game) ?? []).length > 0
                                    ? l.slice(0, 100)
                                    : void 0,
                        })
                    )
                        return null;
                    let i = new AbortController();
                    return (
                        (0, ec.yf)(n, i),
                        (async function (e, t, l, n, i) {
                            let { analyticsLocations: a, source: s, trackEditAction: r } = i,
                                o = "exporting";
                            try {
                                let i = await (0, en.VO)(e, { analyticsLocations: a, watermark: !1 });
                                if (n.signal.aborted || !(0, W.iu)(t)) return;
                                ((o = "uploading"),
                                    (async function (e, t) {
                                        let l = URL.createObjectURL(t);
                                        try {
                                            let t = await (0, ei.m)(l, 0);
                                            (0, W.QN)(e, t);
                                        } catch (e) {
                                            em.GU.warn(
                                                `Clips gallery widget thumbnail refresh failed; keeping placeholder: ${e}`,
                                            );
                                        } finally {
                                            URL.revokeObjectURL(l);
                                        }
                                    })(t, i).catch(() => {}));
                                let c = new File([i], "clip.mp4", { type: "video/mp4" }),
                                    d = await eo.A.uploadWidgetClip(c, {
                                        onProgress: (e) => (0, ec.Fj)(t, e),
                                        signal: n.signal,
                                    });
                                if (!(0, W.WX)(t, d)) return;
                                r({
                                    action: s === eu.IE.PICKER ? "CLIP_ADDED_FROM_PICKER" : "CLIP_ADDED_FROM_SUGGESTED",
                                    widgetEdited: P.x.CLIPS_GALLERY,
                                    gameId: l,
                                });
                            } catch (i) {
                                if (n.signal.aborted) return;
                                ((0, W.mC)(t),
                                    em.GU.error("Failed to upload a clip for the clips gallery widget", i, {
                                        stage: o,
                                        clipType: e.type,
                                        crop: e.editMetadata?.crop,
                                        trackTypes: e.tracks?.map((e) => e.type),
                                    }),
                                    (0, et.P0)({ text: b.intl.string(b.t.iufib1), variant: "critical" }),
                                    r({
                                        action: "exporting" === o ? "CLIP_EXPORT_FAILED" : "CLIP_UPLOAD_FAILED",
                                        widgetEdited: P.x.CLIPS_GALLERY,
                                        gameId: l,
                                    }));
                            } finally {
                                (0, ec.cG)(t);
                            }
                        })(e, n, e.applicationId, i, t),
                        n
                    );
                })(e, { analyticsLocations: [F.A.USER_PROFILE_MODAL_V2], source: t, trackEditAction: $ });
                null != l && O(l);
            },
            [$],
        ),
        tG = s.useCallback((e) => tO(e, eu.IE.SUGGESTED), [tO]),
        tM = s.useCallback(() => {
            var e;
            ($({ action: "PRESS_ADD_CLIP", widgetEdited: P.x.CLIPS_GALLERY }),
                (e = (e) => tO(e, eu.IE.PICKER)),
                (0, L.mM)(
                    async () => {
                        let { default: t } = await Promise.all([
                            l.e(409495),
                            l.e(685432),
                            l.e(224529),
                            l.e(19385),
                            l.e(718955),
                            l.e(685611),
                            l.e(738642),
                            l.e(925044),
                            l.e(684439),
                            l.e(865257),
                            l.e(228767),
                            l.e(323079),
                            l.e(906887),
                            l.e(351598),
                            l.e(818499),
                            l.e(225084),
                            l.e(970846),
                            l.e(795807),
                            l.e(838090),
                            l.e(203930),
                            l.e(599201),
                            l.e(317225),
                            l.e(124060),
                            l.e(146566),
                            l.e(32661),
                            l.e(696123),
                            l.e(538887),
                            l.e(371482),
                            l.e(237834),
                            l.e(875842),
                            l.e(480436),
                            l.e(858337),
                            l.e(97210),
                            l.e(820683),
                            l.e(901922),
                            l.e(583518),
                            l.e(918024),
                            l.e(529570),
                            l.e(507406),
                            l.e(877745),
                            l.e(466147),
                            l.e(16954),
                            l.e(501962),
                            l.e(350681),
                            l.e(280559),
                            l.e(156132),
                            l.e(974049),
                            l.e(237715),
                            l.e(895008),
                            l.e(231782),
                            l.e(377683),
                            l.e(698101),
                            l.e(746623),
                            l.e(306270),
                            l.e(159776),
                            l.e(626750),
                            l.e(689160),
                            l.e(827037),
                            l.e(520342),
                            l.e(270933),
                            l.e(562434),
                        ]).then(l.bind(l, 219161));
                        return (l) => (0, n.jsx)(t, { ...l, onPick: e });
                    },
                    { modalKey: em.nm },
                ));
        }, [tO, $]);
    return (0, n.jsx)(J.A, {
        userId: u.id,
        widget: d,
        allowEditing: m,
        disableInteraction: g,
        headerTitle: (0, W.L)(d),
        headerSubtitle: Z && !ee ? b.intl.format(b.t.pb2Was, { numClips: 4 }) : void 0,
        headerActionButtons: ex ? [(0, n.jsx)(tn, { onClick: tM, isFull: eg }, "clips-gallery-add-clip")] : void 0,
        trailingContent:
            (ey || eP) &&
            (0, n.jsx)("div", {
                className: R()(te.MF, { [te.IT]: eP }),
                inert: eP,
                children: (0, n.jsx)("div", {
                    className: te.HH,
                    children: (0, n.jsx)("div", {
                        className: te.$k,
                        children: (0, n.jsx)(eX, { clips: eS, onAddClip: tG, onDismiss: eG }),
                    }),
                }),
            }),
        ...x,
        children:
            null != G
                ? (0, n.jsxs)("div", {
                      className: te.nV,
                      children: [
                          (0, n.jsxs)("div", {
                              ref: A,
                              className: te.aM,
                              onMouseEnter: tL,
                              onMouseLeave: tD,
                              onPointerMove: tP,
                              onPointerDown: tP,
                              children: [
                                  (0, n.jsxs)("div", {
                                      className: te.PP,
                                      children: [
                                          (0, n.jsx)(eh.A, {
                                              item: G,
                                              ringSize: "lg",
                                              isPlaying: tm,
                                              isMuted: j,
                                              modalKey: (0, q.n1)(u.id, x.guildId),
                                              onEnded: eW.length > 1 && !tf ? e0 : void 0,
                                              onProgress: eQ,
                                              className: te.VH,
                                          }),
                                          null != eM &&
                                              (null != eF
                                                  ? (0, n.jsx)(
                                                        tl,
                                                        { canvas: eF, className: te.zD },
                                                        `outgoing-${eM.key}`,
                                                    )
                                                  : (0, n.jsx)(
                                                        "div",
                                                        {
                                                            className: te.zD,
                                                            "aria-hidden": !0,
                                                            children: (0, n.jsx)(eh.A, { item: eM, ringSize: "lg" }),
                                                        },
                                                        `outgoing-${eM.key}`,
                                                    )),
                                      ],
                                  }),
                                  eB >= 0 &&
                                      !C &&
                                      (0, n.jsx)(o.D, {
                                          className: te.Hf,
                                          "aria-label": b.intl.string(tm ? b.t.ZcgDJX : b.t.RscU7I),
                                          onClick: tx,
                                          tabIndex: -1,
                                          "aria-hidden": !0,
                                      }),
                                  Z &&
                                      "uploading" === G.status &&
                                      (0, n.jsx)(ef, { widgetClipId: G.key, gameId: G.gameId, className: te.MY }),
                                  tc &&
                                      (0, n.jsx)(eO.A, {
                                          placement: "top",
                                          backdropClassName: R()(te.Aq, { [te.oo]: !tR }),
                                          children: (0, n.jsxs)("div", {
                                              className: te.mY,
                                              children: [
                                                  (0, n.jsxs)("div", {
                                                      className: te.nh,
                                                      children: [
                                                          null != e2 &&
                                                              tT &&
                                                              (0, n.jsxs)(
                                                                  "div",
                                                                  {
                                                                      className: R()(te.$, te.RG),
                                                                      "aria-hidden": !0,
                                                                      inert: !0,
                                                                      children: [
                                                                          null != e5 &&
                                                                              (0, n.jsx)(e7, {
                                                                                  gameId: e2.gameId,
                                                                                  game: e5,
                                                                                  userId: u.id,
                                                                                  className: R()(te.AT, {
                                                                                      [te.lz]: eH,
                                                                                  }),
                                                                              }),
                                                                          (0, n.jsx)(ew, {
                                                                              clipId: e2.key,
                                                                              title: e2.title,
                                                                              gameName: e5?.name,
                                                                              allowEditing: Z,
                                                                              onEditingChange: e9.tE,
                                                                          }),
                                                                      ],
                                                                  },
                                                                  `outgoing-${e2.key}`,
                                                              ),
                                                          (0, n.jsxs)(
                                                              "div",
                                                              {
                                                                  className: R()(te.$, { [te.Wg]: eU, [te.pu]: !tR }),
                                                                  children: [
                                                                      null != ta &&
                                                                          (0, n.jsx)(e7, {
                                                                              gameId: G.gameId,
                                                                              game: ta,
                                                                              userId: u.id,
                                                                              className: R()(te.AT, { [te.lz]: eH }),
                                                                          }),
                                                                      (0, n.jsx)(ew, {
                                                                          clipId: G.key,
                                                                          title: G.title,
                                                                          gameName: ta?.name,
                                                                          allowEditing: Z,
                                                                          onEditingChange: N,
                                                                      }),
                                                                  ],
                                                              },
                                                              G.key,
                                                          ),
                                                      ],
                                                  }),
                                                  Z &&
                                                      (0, n.jsx)("div", {
                                                          className: R()(te.Nv, te.ME, { [te.Om]: tv && !C }),
                                                          children: (0, n.jsx)(e_, {
                                                              widgetClipId: G.key,
                                                              gameId: G.gameId,
                                                          }),
                                                      }),
                                              ],
                                          }),
                                      }),
                                  td &&
                                      (0, n.jsx)(eO.A, {
                                          className: R()(te.ME, { [te.Om]: tv }),
                                          children: (0, n.jsx)(eZ, {
                                              getVideo: tg,
                                              isPlaying: tm,
                                              onTogglePlaying: tx,
                                              isMuted: j,
                                              onMutedChange: eq,
                                              onFullscreen: eY,
                                          }),
                                      }),
                              ],
                          }),
                          ep &&
                              (0, n.jsx)(eD, {
                                  items: T,
                                  selectedKey: G.key,
                                  onSelect: eK,
                                  allowEditing: Z,
                                  progressBarRef: e$,
                                  isSelectedProgressFull: eB < 0,
                                  animatesEntrance: ej && !v,
                              }),
                      ],
                  })
                : (0, n.jsx)(ti, {}),
    });
}
var ts = l(896170),
    tr = l(265872),
    to = l(305866),
    tc = l(873200),
    td = l(778747),
    tu = l(321108),
    tm = l(106191),
    tg = l(404277),
    tx = l(939200),
    tf = l(813832),
    th = l(67710);
function tI(e) {
    let { widgetType: t, widget: l, onAddGame: i, children: a, ...o } = e,
        c = s.useMemo(() => new Set(l.games.map((e) => e.gameId)), [l.games]),
        { trackUserProfileEditAction: d } = (0, K.NJ)(),
        [u, m] = s.useState(""),
        g = s.useRef(""),
        {
            options: x,
            matchSorterOptions: f,
            metadataByGameId: h,
            onSelect: I,
            endSession: p,
        } = (0, tx.R)({ surface: td.K.PROFILE_WIDGET, query: u }),
        j = u.trim().length > 0,
        { gameIds: E, onAddGame: v } = (0, tf.S)(t),
        A = (0, tu.A)(E),
        C = s.useCallback(
            (e) => {
                (I(e),
                    (0, W.ew)({ widgetType: t, game: { gameId: e } }),
                    Q.O.announce(b.intl.string(b.t.q0U3DE)),
                    d({ action: "GAME_ADDED", gameId: e, widgetEdited: t }),
                    E.includes(e) && v(e),
                    i?.());
            },
            [t, d, i, E, v, I],
        ),
        N = s.useMemo(() => {
            let e = new Map(
                x.map((e) => [
                    String(e.value),
                    { id: String(e.value), value: String(e.value), label: e.label, disabled: c.has(e.value) },
                ]),
            );
            if (j) return [...e.values()];
            let t = A.filter((e) => !c.has(e.id) && (0, W.XX)(e)).map((e) => ({
                    id: String(e.id),
                    value: String(e.id),
                    label: e.name,
                    disabled: !1,
                })),
                l = new Set(t.map((e) => e.id)),
                n = [...e.values()].filter((e) => !l.has(e.id));
            return [...t, ...n];
        }, [x, c, A, j]),
        w = s.useMemo(() => {
            let e = new Map(h);
            for (let t of A) e.set(t.id, { icon: t.media?.icon, platformAvailability: t.platformAvailability });
            return e;
        }, [h, A]),
        y = s.useCallback(
            (e) => {
                let t = e.value,
                    l = null != t ? w.get(t) : void 0;
                return (0, n.jsxs)("div", {
                    className: th.mN,
                    children: [
                        null != t &&
                            (0, n.jsx)(tm.A, {
                                game: { id: t, icon: l?.icon },
                                iconClassName: th.DG,
                                withBackground: !0,
                            }),
                        (0, n.jsx)(r.E, {
                            variant: "body-md/medium",
                            color: "currentColor",
                            lineClamp: 1,
                            className: th.EF,
                            children: e.label,
                        }),
                        (0, n.jsx)(tg.A, { platforms: l?.platformAvailability }),
                    ],
                });
            },
            [w],
        ),
        S = s.useCallback((e) => e, []),
        T = s.useMemo(() => ({ ...f, threshold: ts.Ht.rankings.CONTAINS, keys: ["label"] }), [f]),
        k = s.useCallback((e) => (j || "" === e.trim() ? N.length : (0, ts.Ht)(N, e, T).length), [j, N, T]),
        R = s.useCallback(
            (e) => {
                let l = e.target.value;
                ("" === u.trim() &&
                    "" !== l.trim() &&
                    d({
                        action: "GAME_SEARCH_SESSION_STARTED",
                        widgetEdited: t,
                        numCharacters: l.trim().length,
                        numResults: k(l),
                    }),
                    m(l),
                    (g.current = l));
            },
            [u, d, t, k],
        );
    return (0, n.jsx)(tr.Y, {
        ...o,
        onRequestOpen: () => {
            (d({ action: "PRESS_ADD_GAME", widgetEdited: t }), m(""), (g.current = ""));
        },
        onRequestClose: () => {
            (p(),
                d({
                    action: "GAME_SEARCH_SESSION_ENDED",
                    widgetEdited: t,
                    numCharacters: g.current.trim().length,
                    numResults: k(g.current),
                }));
        },
        renderPopout: (e) => {
            let { closePopout: t } = e;
            return (0, n.jsx)(to.l, {
                className: th.C2,
                "aria-label": b.intl.string(b.t.uqw8wK),
                children: (0, n.jsxs)(tc.iS, {
                    selectionMode: "single",
                    value: null,
                    onSelectionChange: (e) => {
                        null != e && (C(e), t(), p());
                    },
                    options: N,
                    matchSorterOptions: T,
                    customMatchSorter: j ? S : void 0,
                    children: [
                        (0, n.jsx)(tc.a3, {
                            label: b.intl.string(b.t["5h0QOP"]),
                            hideLabel: !0,
                            placeholder: b.intl.string(b.t["5h0QOP"]),
                            autoFocus: !0,
                            onQueryChange: R,
                        }),
                        (0, n.jsx)(tc.X2, { maxVisibleItems: 7, renderListItem: y }),
                    ],
                }),
            });
        },
        children: (e) => a(e),
    });
}
function tp(e) {
    let { disabled: t, ...l } = e,
        i = s.useRef(null);
    return (0, n.jsx)(tI, {
        targetElementRef: i,
        position: "bottom",
        align: "center",
        ...l,
        children: (e) =>
            (0, n.jsx)(D.m, {
                text: b.intl.string(b.t.PYyENc),
                asContainer: !0,
                ariaHidden: !0,
                children: (0, n.jsx)(O.K, {
                    buttonRef: i,
                    variant: "secondary",
                    size: "sm",
                    icon: G.PlusMediumIcon,
                    "aria-label": b.intl.string(b.t.PYyENc),
                    disabled: t,
                    ...e,
                }),
            }),
    });
}
function tj(e) {
    let t = s.useRef(null);
    return (0, n.jsx)(tI, {
        targetElementRef: t,
        position: "right",
        align: "top",
        ...e,
        children: (e) =>
            (0, n.jsx)(o.D, {
                innerRef: t,
                className: th.cV,
                "aria-label": b.intl.string(b.t.PYyENc),
                ...e,
                children: (0, n.jsx)(eG.PlusLargeIcon, { color: "currentColor" }),
            }),
    });
}
var tE = l(61881);
let tv = s.createContext(null);
function tb(e) {
    let { widgetType: t, children: l } = e,
        a = (0, i.bG)([tE.A], () => {
            let e = tE.A.getPendingWidgets();
            if (null == e) return !1;
            let l = e.find((e) => e.type === t);
            if (null == l) return !1;
            let n = (0, W.cv)(t);
            return l.games.length > n;
        }),
        [r, o] = s.useState(a),
        c = s.useMemo(() => ({ expanded: r, setExpanded: o }), [r]);
    return (0, n.jsx)(tv.Provider, { value: c, children: l });
}
function tA() {
    let e = s.useContext(tv);
    if (null == e)
        throw Error("useGameWidgetExpandCollapse must be used within a GameWidgetExpandCollapseContextProvider");
    return e;
}
var tC = l(67438);
function tN(e) {
    let { widget: t } = e,
        l = (0, W.cv)(t.type),
        i = 1 === l,
        a = i ? b.intl.string(b.t["3FdPBT"]) : b.intl.format(b.t.W8K2GH, { maxGames: l });
    return (0, n.jsxs)("div", {
        className: i ? tC.O : tC.k,
        children: [
            i && (0, n.jsx)(tj, { widget: t, widgetType: t.type }),
            (0, n.jsx)(r.E, { variant: "body-xs/normal", color: "text-subtle", children: a }),
        ],
    });
}
var tw = l(683071),
    ty = l(312252);
function tS(e) {
    let { widgetType: t, gameCount: l } = e,
        i = (0, W.cv)(t);
    return l <= i
        ? null
        : (0, n.jsx)("div", {
              className: ty.l,
              children: (0, n.jsx)(tw.w, {
                  type: "warning",
                  message: b.intl.formatToPlainString(b.t.Rv3wYq, { maxGames: i }),
                  role: "alert",
              }),
          });
}
var tT = l(958479),
    tk = l(192),
    tR = l(954165);
function t_(e) {
    let { onClick: t, expanded: l } = e;
    return (0, n.jsx)(o.D, {
        onClick: t,
        className: tR.x,
        "aria-expanded": l,
        children: (0, n.jsx)(r.E, {
            variant: "body-sm/medium",
            color: "none",
            children: l ? b.intl.string(b.t["6MwJo/"]) : b.intl.string(b.t.lBeKY2),
        }),
    });
}
var tP = l(148420);
function tL(e) {
    let { games: t, user: l, widgetType: i, ...a } = e,
        { registerItemRef: s, manageFocusOnDelete: r } = (0, Z.r)();
    return (0, n.jsx)("ul", {
        className: tP.h,
        children: t.map((e, t) =>
            (0, n.jsx)(
                "li",
                {
                    children: (0, n.jsx)(tT.A, {
                        index: t,
                        user: l,
                        game: e,
                        widgetType: i,
                        coverRef: s(e.gameId),
                        onRemoveGame: r,
                        ...a,
                    }),
                },
                e.gameId,
            ),
        ),
    });
}
function tD(e) {
    let { widgetType: t, allowEditing: l, disableInteraction: i = !1, games: a } = e,
        { getManageButtonForWidget: s } = (0, tk.r)(),
        r = s(t),
        { expanded: o, setExpanded: c } = tA(),
        d = o ? a : a.slice(0, 2),
        u = a.length > 2,
        m = (0, n.jsxs)(n.Fragment, {
            children: [
                (0, n.jsx)(tL, { ...e, games: d }),
                u && (0, n.jsx)(t_, { expanded: o, onClick: () => c((e) => !e) }),
            ],
        });
    return l && !i
        ? (0, n.jsxs)(n.Fragment, {
              children: [
                  (0, n.jsx)(tS, { widgetType: t, gameCount: a.length }),
                  (0, n.jsx)(Z.B, { emptyListFallbackRef: r, children: m }),
              ],
          })
        : m;
}
function tO(e) {
    let { user: t, widget: l, guildId: i, channelId: a, allowEditing: s, disableInteraction: r, ...o } = e;
    return (0, n.jsx)(J.A, {
        userId: t.id,
        widget: l,
        allowEditing: s,
        disableInteraction: r,
        ...o,
        children:
            l.games.length > 0
                ? (0, n.jsx)(tD, {
                      user: t,
                      widgetType: l.type,
                      games: l.games,
                      guildId: i,
                      channelId: a,
                      allowEditing: s,
                      disableInteraction: r,
                  })
                : (0, n.jsx)(tN, { widget: l }),
    });
}
function tG(e) {
    let { user: t, widget: l, guildId: i, channelId: a, allowEditing: s, disableInteraction: r, ...o } = e,
        c = l.games[0];
    return (0, n.jsx)(J.A, {
        userId: t.id,
        widget: l,
        allowEditing: s,
        disableInteraction: r,
        ...o,
        children:
            null != c
                ? (0, n.jsx)(tT.A, {
                      user: t,
                      widgetType: l.type,
                      game: c,
                      guildId: i,
                      channelId: a,
                      allowEditing: s,
                      disableInteraction: r,
                  })
                : (0, n.jsx)(tN, { widget: l }),
    });
}
var tM = l(793693);
function tF(e) {
    let { games: t, renderGame: l } = e;
    return (0, n.jsx)("ul", {
        className: tM.V,
        children: t.map((e, t) => (0, n.jsx)("li", { children: l(e, t) }, e.gameId)),
    });
}
var tU = l(675816),
    tX = l(201438),
    tH = l(10974),
    tV = l(858808),
    tz = l(365611),
    tK = l(900850);
function tW(e) {
    let { index: t, widgetType: l, game: i, coverImageUrl: a, iconImageUrl: r, gameName: o, children: c } = e,
        { manageFocusOnReorder: d } = (0, Z.r)(),
        u = s.useRef(null);
    return (0, n.jsx)(eS.mG, {
        index: t,
        itemId: i.gameId,
        listType: l,
        itemType: "GAME_COVER",
        itemPreviewProps: { imageSrc: a, iconSrc: r, gameName: o, getWidth: () => u.current?.offsetWidth },
        "aria-label": b.intl.formatToPlainString(b.t["0dR3gw"], { positionNumber: t + 1 }),
        onReorder: (e, t) => (0, W.Un)(l, e, t),
        onEnd: () => d(i.gameId),
        className: tK.kL,
        dropBeforeClassName: tK.A,
        dropAfterClassName: tK.Ze,
        draggingClassName: tK.Id,
        children: (0, n.jsx)("div", { ref: u, className: tK.An, children: c }),
    });
}
function tB(e) {
    let {
            game: t,
            userId: l,
            widgetType: i,
            allowEditing: a,
            disableInteraction: s = !1,
            index: r,
            onRemoveGame: o,
            coverRef: c,
        } = e,
        { coverImageUrl: d, iconImageUrl: u, gameName: m, isLoading: g } = (0, tX.A)(t.gameId),
        { registerDragHandleRef: x } = (0, Z.r)(),
        f = a && !s,
        { isDragging: h } = (0, tU.V)((e) => ({ isDragging: e.isDragging() }));
    function I() {
        return (0, n.jsxs)(n.Fragment, {
            children: [
                (0, n.jsx)(tH.A, {
                    imageSrc: d,
                    iconSrc: u,
                    gameName: m,
                    gameId: t.gameId,
                    userId: l,
                    disableInteraction: s,
                    className: (null == d && null == u) || s ? void 0 : tz.iL,
                    hideTooltip: h,
                    coverRef: c,
                }),
                f && (0, n.jsx)(eS.jV, { buttonRef: x(t.gameId), className: tK.BU }),
                f && (0, n.jsx)(tV.A, { game: t, widgetType: i, className: tK.vS, onRemove: () => o?.(t.gameId) }),
            ],
        });
    }
    return g
        ? (0, n.jsx)("div", { className: tz.mD })
        : f
          ? (0, n.jsx)(tW, {
                widgetType: i,
                index: r ?? 0,
                game: t,
                coverImageUrl: d,
                iconImageUrl: u,
                gameName: m,
                children: I(),
            })
          : (0, n.jsx)("div", { className: tK.kL, children: I() });
}
function tY(e) {
    let { games: t, userId: l, widgetType: i, allowEditing: a, disableInteraction: s } = e,
        { registerItemRef: r, manageFocusOnDelete: o } = (0, Z.r)();
    return (0, n.jsx)(tF, {
        games: t,
        renderGame: (e, t) =>
            (0, n.jsx)(tB, {
                index: t,
                game: e,
                userId: l,
                widgetType: i,
                allowEditing: a,
                disableInteraction: s,
                coverRef: r(e.gameId),
                onRemoveGame: o,
            }),
    });
}
function tq(e) {
    let { widgetType: t, allowEditing: l, disableInteraction: i = !1, games: a } = e,
        { getManageButtonForWidget: s } = (0, tk.r)(),
        r = s(t),
        { expanded: o, setExpanded: c } = tA(),
        d = o ? a : a.slice(0, 8),
        u = a.length > 8,
        m = (0, n.jsxs)(n.Fragment, {
            children: [
                (0, n.jsx)(tY, { ...e, games: d }),
                u && (0, n.jsx)(t_, { expanded: o, onClick: () => c((e) => !e) }),
            ],
        });
    return l && !i
        ? (0, n.jsxs)(n.Fragment, {
              children: [
                  (0, n.jsx)(tS, { widgetType: t, gameCount: a.length }),
                  (0, n.jsx)(Z.B, { emptyListFallbackRef: r, children: m }),
              ],
          })
        : m;
}
function tJ(e) {
    let { user: t, widget: l, guildId: i, channelId: a, allowEditing: s, disableInteraction: r, ...o } = e;
    return (0, n.jsx)(J.A, {
        userId: t.id,
        widget: l,
        allowEditing: s,
        disableInteraction: r,
        ...o,
        children:
            l.games.length > 0
                ? (0, n.jsx)(tq, {
                      userId: t.id,
                      widgetType: l.type,
                      games: l.games,
                      guildId: i,
                      channelId: a,
                      allowEditing: s,
                      disableInteraction: r,
                  })
                : (0, n.jsx)(tN, { widget: l }),
    });
}
function tQ(e) {
    let { user: t, widget: l, guildId: i, channelId: a, allowEditing: s, disableInteraction: r, ...o } = e;
    return (0, n.jsx)(J.A, {
        userId: t.id,
        widget: l,
        allowEditing: s,
        disableInteraction: r,
        ...o,
        children:
            l.games.length > 0
                ? (0, n.jsx)(tq, {
                      userId: t.id,
                      widgetType: l.type,
                      games: l.games,
                      guildId: i,
                      channelId: a,
                      allowEditing: s,
                      disableInteraction: r,
                  })
                : (0, n.jsx)(tN, { widget: l }),
    });
}
var t$ = l(646514),
    tZ = l(875620);
function t0(e) {
    let { gameId: t, userId: l, onClick: a } = e,
        { coverImageUrl: s, iconImageUrl: r, gameName: c, isLoading: d } = (0, tX.A)(t),
        u = (0, i.bG)([tE.A], () => tE.A.suggestedFetchIsLoading),
        m = b.intl.formatToPlainString(b.t["3mb1s5"], { game: c });
    return d || u
        ? (0, n.jsx)("div", { className: tz.mD })
        : (0, n.jsx)(D.m, {
              text: m,
              ariaHidden: !0,
              children: (0, n.jsxs)(o.D, {
                  className: tZ.c9,
                  onClick: a,
                  "aria-label": m,
                  children: [
                      (0, n.jsx)(tH.A, {
                          className: tZ.Iv,
                          imageSrc: s,
                          iconSrc: r,
                          gameName: c,
                          gameId: t,
                          userId: l,
                          disableInteraction: !0,
                      }),
                      (0, n.jsx)(eG.PlusLargeIcon, { size: "md", className: tZ.Xv, color: t$.A.colors.WHITE }),
                  ],
              }),
          });
}
function t1(e) {
    let { userId: t, widgetType: l, ...i } = e,
        { games: a, onAddGame: r } = (0, tf.S)(l),
        { setExpanded: o } = tA(),
        { trackUserProfileEditAction: c } = (0, K.NJ)(),
        d = s.useCallback(
            (e) => {
                (r(e),
                    o(!0),
                    (0, W.ew)({ widgetType: l, game: { gameId: e } }),
                    c({ action: "GAME_ADDED", gameId: e, widgetEdited: l }));
            },
            [r, l, c, o],
        );
    return (0, n.jsx)(eM.A, {
        ...i,
        children: (0, n.jsx)("ul", {
            className: tZ.Vg,
            children: a.map((e) => {
                let { gameId: l } = e;
                return (0, n.jsx)("li", { children: (0, n.jsx)(t0, { onClick: () => d(l), userId: t, gameId: l }) }, l);
            }),
        }),
    });
}
var t8 = l(870961);
function t2(e) {
    let { widget: t, ...l } = e;
    switch (t.type) {
        case P.x.FAVORITE_GAMES:
            return (0, n.jsx)(tG, { widget: t, ...l });
        case P.x.CURRENT_GAMES:
            return (0, n.jsx)(tO, { widget: t, ...l });
        case P.x.WANT_TO_PLAY_GAMES:
            return (0, n.jsx)(tQ, { widget: t, ...l });
        case P.x.PLAYED_GAMES:
            return (0, n.jsx)(tJ, { widget: t, ...l });
        default:
            return null;
    }
}
function t5(e) {
    let { widget: t, user: l, allowEditing: i, disableInteraction: a, ...r } = e,
        { setExpanded: o } = tA(),
        { shouldShowSuggestions: c, handleDismissSuggestions: d } = (function (e) {
            let [t, l] = s.useState(!1),
                n = Y(e.type),
                i = (0, W.uA)(e);
            return {
                shouldShowSuggestions: !n && !t && !i,
                handleDismissSuggestions: s.useCallback(() => {
                    l(!0);
                }, []),
            };
        })(t),
        u = i && !a,
        m = u && c,
        g = (0, W.L)(t),
        x = (0, W.FM)(t, { showEditingControls: u }),
        f = (0, W.uA)(t),
        h = 1 === (0, W.cv)(t.type);
    return (0, n.jsx)(t2, {
        widget: t,
        user: l,
        allowEditing: i,
        disableInteraction: a,
        headerTitle: g,
        headerSubtitle: x,
        headerActionButtons:
            u && !h
                ? [
                      (0, n.jsx)(
                          tp,
                          { disabled: f, widgetType: t.type, widget: t, onAddGame: () => o(!0) },
                          `${t.type}-browse-games-popout`,
                      ),
                  ]
                : void 0,
        trailingContent: m && (0, n.jsx)(t1, { userId: l.id, widgetType: t.type, onDismiss: d, className: t8.r }),
        ...r,
    });
}
function t6(e) {
    let { widget: t, ...l } = e;
    return (0, n.jsx)(tb, { widgetType: t.type, children: (0, n.jsx)(t5, { widget: t, ...l }) });
}
function t7(e) {
    let { widget: t, ...l } = e;
    return (0, i.bG)([a.A], () => a.A.getApplication(t.applicationId)?.conjureProjectId != null, [t.applicationId]) &&
        !0 !== l.disableInteraction
        ? (0, n.jsx)(T.A, {
              widget: t,
              ...l,
              className: C,
              trailingContent: (0, n.jsx)(N, {
                  user: l.user,
                  applicationId: t.applicationId,
                  guildId: l.guildId ?? null,
              }),
          })
        : (0, n.jsx)(T.A, { widget: t, ...l });
}
function t3(e) {
    let { widget: t, ...l } = e;
    return t instanceof w.R
        ? (0, n.jsx)(t7, { widget: t, ...l })
        : (0, S.fu)(t)
          ? (0, n.jsx)(t6, { widget: t, ...l })
          : t instanceof y.kM
            ? (0, n.jsx)(ta, { widget: t, ...l })
            : null;
}
