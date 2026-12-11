l.d(t, { u: () => t6 });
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
    b = l(258576),
    A = l(146587),
    v = l(870771);
let C = v.HL;
function N(e) {
    let { user: t, applicationId: l, guildId: a } = e,
        C = (0, i.bG)([g.default], () => g.default.getId() === t.id, [t.id]),
        N = (0, d.h)(l) ?? null,
        w = N?.conjureProjectId ?? null,
        S = (0, j.A)(null, "ConjureProfileWidgetAttribution", !C && null != w),
        { creator: T, isSettled: y } = (0, x.A)(S ? N : null, null, S),
        k = (0, i.bG)(
            [h.Ay],
            () => {
                let e = S && null != w ? h.Ay.getProject(w) : null;
                return null != e && (0, h.H_)(e) ? e : null;
            },
            [S, w],
        ),
        R = s.useCallback(() => {
            null != T && ((0, u.M)(), (0, m.openUserProfileModal)({ userId: T.id, guildId: a }));
        }, [T, a]),
        P = s.useCallback(() => {
            null != k && ((0, u.M)(), (0, I.A)(k, a));
        }, [k, a]),
        _ = s.useCallback(() => {
            (0, u.H)(() => (0, p.A)(null));
        }, []);
    if (!S) return null;
    let L = null != T ? (0, n.jsx)(f.A, { creator: T, guildId: a, color: "text-subtle" }) : null;
    return (0, n.jsxs)("div", {
        className: v.qr,
        children: [
            (0, n.jsx)("div", {
                className: v.V2,
                children: (0, n.jsx)("div", {
                    className: v.xL,
                    children:
                        null == T
                            ? y
                                ? (0, n.jsx)(r.E, {
                                      variant: "body-sm/normal",
                                      color: "text-subtle",
                                      lineClamp: 1,
                                      children: A.intl.string(b.default.BUJbp3),
                                  })
                                : null
                            : T.id === t.id
                              ? (0, n.jsx)("div", { className: v.RM, children: L })
                              : (0, n.jsx)(o.D, { className: v.Dw, onClick: R, children: L }),
                }),
            }),
            (0, n.jsxs)("div", {
                className: v.o1,
                children: [
                    null != k
                        ? (0, n.jsx)(c.$, {
                              variant: "primary",
                              size: "sm",
                              text: A.intl.string(b.default.XWgAfc),
                              onClick: P,
                          })
                        : null,
                    (0, n.jsx)(E.A, { text: A.intl.string(b.default.ewjRj6), variant: "secondary", onClick: _ }),
                ],
            }),
        ],
    });
}
var w = l(633075),
    S = l(424595),
    T = l(289173),
    y = l(591410),
    k = l(503698),
    R = l.n(k),
    P = l(172218),
    _ = l(540185),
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
    K = l(202163),
    B = l(183555),
    W = l(735321),
    Y = l(851767);
function z(e) {
    return (0, i.bG)(
        [g.default, Y.A],
        () => (Y.A.getUserProfile(g.default.getId())?.widgets ?? []).some((t) => t.type === e),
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
    let { trackUserProfileEditAction: l } = (0, B.NJ)();
    return s.useCallback(() => {
        ((0, ec._V)(e),
            (0, W.mC)(e),
            Q.O.announce(A.intl.string(A.t.VCQXvr)),
            l({ action: "CLIP_UPLOAD_CANCELED", widgetEdited: _.x.CLIPS_GALLERY, gameId: t }));
    }, [t, l, e]);
}
function ex(e) {
    let { widgetClipId: t, gameId: l, className: i } = e,
        a = eg(t, l);
    return (0, n.jsx)(ee, {
        widgetClipId: t,
        label: A.intl.string(A.t["4z6ldH"]),
        icon: $.XSmallIcon,
        onClick: a,
        className: i,
    });
}
function ef(e) {
    let { widgetClipId: t, gameId: l, className: i } = e,
        a = eg(t, l),
        s = A.intl.string(A.t["4z6ldH"]);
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
    eb = l(404760),
    eA = l(936026);
function ev(e) {
    let { value: t, isPlaceholder: l = !1 } = e;
    return (0, n.jsx)(r.E, {
        variant: "body-sm/medium",
        color: "text-overlay-light",
        className: R()(eA.Qw, { [eA.qf]: l }),
        children: (0, n.jsx)(eI.A, { children: t }),
    });
}
function eC(e) {
    let { clipId: t, title: l, onEditingChange: i } = e,
        { trackUserProfileEditAction: a } = (0, B.NJ)(),
        r = s.useRef(null),
        [c, d] = s.useState(!1),
        [u, m] = s.useState(l),
        g = s.useCallback(
            (e) => {
                let n = e.trim();
                n !== l.trim() &&
                    ((0, W.mI)(t, n),
                    a({ action: "CLIP_TITLE_EDITED", widgetEdited: _.x.CLIPS_GALLERY, numCharacters: n.length }));
            },
            [t, l, a],
        ),
        x = A.intl.string(A.t["2gwc+H"]),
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
            className: R()(eb.kL, eb.oE, eA.ZZ),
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
                        className: R()(eA.$, eA.TG),
                        children: [
                            "" === l.trim()
                                ? (0, n.jsx)(ev, { value: x, isPlaceholder: !0 })
                                : (0, n.jsx)(ev, { value: l }),
                            (0, n.jsx)(ej.PencilIcon, { size: "xxs", color: "currentColor", className: eA.wz }),
                        ],
                    }),
                    placeholder: x,
                    label: A.intl.string(A.t.PDnM11),
                    maxLength: 200,
                }),
                c &&
                    "" !== u &&
                    (0, n.jsx)(o.D, {
                        className: eA.mt,
                        "aria-label": A.intl.string(A.t.VkKicb),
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
              className: eA.Vh,
              children: [
                  (0, n.jsx)("span", { className: eA.$, children: (0, n.jsx)(ev, { value: s }) }),
                  a &&
                      null != l &&
                      "" !== l &&
                      (0, n.jsx)(r.E, {
                          variant: "body-xs/medium",
                          color: "text-overlay-light",
                          className: eA.W$,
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
var eS = l(621466),
    eT = l(451395),
    ey = l(241326);
function ek(e, t) {
    let { trackUserProfileEditAction: l } = (0, B.NJ)();
    return s.useCallback(() => {
        ((0, W.mC)(e),
            Q.O.announce(A.intl.string(A.t.zyPNb3)),
            l({ action: "CLIP_REMOVED", widgetEdited: _.x.CLIPS_GALLERY, gameId: t }));
    }, [t, l, e]);
}
function eR(e) {
    let { widgetClipId: t, gameId: l, className: i } = e,
        a = ek(t, l);
    return (0, n.jsx)(ee, {
        widgetClipId: t,
        label: A.intl.string(A.t.ib6Mgx),
        icon: ey.TrashIcon,
        onClick: a,
        className: i,
    });
}
function eP(e) {
    let { widgetClipId: t, gameId: l } = e,
        i = ek(t, l),
        a = A.intl.string(A.t.ib6Mgx);
    return (0, n.jsx)(D.m, {
        text: a,
        ariaHidden: !0,
        children: (0, n.jsx)(O.K, {
            "aria-label": a,
            icon: ey.TrashIcon,
            size: "sm",
            variant: "overlay-secondary",
            onClick: i,
        }),
    });
}
var e_ = l(233002);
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
        { trackUserProfileEditAction: f } = (0, B.NJ)(),
        h = s.useRef(null),
        I = s.useCallback(
            (e, t) => {
                e !== t && ((0, W.N5)(e, t), f({ action: "CLIP_REORDERED", widgetEdited: _.x.CLIPS_GALLERY }));
            },
            [f],
        ),
        p = r && ("saved" === t.status || "pending" === t.status),
        j = p && c,
        E = R()(e_.n_, { [e_.Gf]: i }),
        b = (0, n.jsxs)(n.Fragment, {
            children: [
                (0, n.jsxs)(o.D, {
                    innerRef: m(t.key),
                    className: R()(e_.Vs, { [e_.wH]: i }),
                    "aria-pressed": i,
                    "aria-label": A.intl.formatToPlainString(A.t.zrtAwA, { clipNumber: l + 1 }),
                    onClick: () => a(t.key),
                    children: [
                        (0, n.jsx)(eh.A, { item: t, ringSize: "sm", className: e_.nC }),
                        (0, n.jsx)("svg", {
                            className: e_.hN,
                            "aria-hidden": !0,
                            children: (0, n.jsx)("rect", { className: e_.nI }),
                        }),
                        "uploading" !== t.status &&
                            (0, n.jsx)("div", {
                                className: e_.sY,
                                "aria-hidden": !0,
                                children: (0, n.jsx)("div", {
                                    className: e_.DD,
                                    children: (0, n.jsx)("div", {
                                        ref: i && !u ? d : void 0,
                                        className: R()(e_.pP, { [e_.yn]: u }),
                                    }),
                                }),
                            }),
                    ],
                }),
                j && (0, n.jsx)(eT.jV, { buttonRef: g(t.key), className: e_.BU }),
            ],
        });
    return (0, n.jsxs)("li", {
        ref: h,
        className: e_.NI,
        children: [
            p
                ? (0, n.jsx)(eT.mG, {
                      index: l,
                      itemId: t.key,
                      listType: _.x.CLIPS_GALLERY,
                      itemType: "WIDGET_CLIP",
                      itemPreviewProps: { item: t, getWidth: () => h.current?.offsetWidth },
                      "aria-label": A.intl.formatToPlainString(A.t.P9nKjJ, { positionNumber: l + 1 }),
                      onReorder: I,
                      onEnd: () => x(t.key),
                      canDrag: j,
                      className: e_.oE,
                      dropBeforeClassName: e_.A,
                      dropAfterClassName: e_.Ze,
                      draggingClassName: e_.Id,
                      children: b,
                  })
                : b,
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
            className: R()(e_.Xm, { [e_.Hu]: d }),
            style: { "--custom-clips-filmstrip-slots": 4 },
            onAnimationEnd: d
                ? function (e) {
                      ((0, eS.vq)(e.target) && e.target.classList.contains(e_.n_)) || u(!1);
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
        i = A.intl.formatToPlainString(A.t.gPRdVj, { clipName: t.name ?? t.applicationName }),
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
    eK = l(893007),
    eB = l(358618),
    eW = l(983851),
    eY = l(729475),
    ez = l(853390),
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
    let b = s.useCallback(
            (e) => {
                let l = t();
                null != l && ((l.currentTime = e), u(e));
            },
            [t],
        ),
        v = s.useCallback(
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
        w = A.intl.string(l ? A.t.ZcgDJX : A.t.RscU7I),
        S = A.intl.string(a ? A.t.YqAjXy : A.t.w4m945),
        T = A.intl.string(A.t.dcl9MQ);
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
            (0, n.jsx)(eK.A, {
                value: d,
                maxValue: Math.max(m, 1),
                disabled: 0 === m,
                onChange: b,
                hideTooltip: !0,
                "aria-label": A.intl.string(A.t["1c1np/"]),
                formatValue: (e) =>
                    A.intl.formatToPlainString(A.t.bnnNER, { elapsed: (0, ez.Ar)(e), duration: (0, ez.Ar)(m) }),
            }),
            (0, n.jsxs)("div", {
                className: eJ.pD,
                onMouseEnter: () => p(!0),
                onMouseLeave: () => p(!1),
                onFocus: () => E(!0),
                onBlur: N,
                children: [
                    (0, n.jsx)(O.K, {
                        "aria-label": S,
                        icon: a ? eB.VoiceXIcon : eW.VoiceNormalIcon,
                        size: "sm",
                        variant: "overlay-secondary",
                        onClick: C,
                    }),
                    (0, n.jsx)("div", {
                        className: R()(eJ.MQ, { [eJ.Jr]: I || j }),
                        children: (0, n.jsx)(eK.A, {
                            value: a ? 0 : Math.round(100 * x),
                            step: 10,
                            onChange: (e) => v(e / 100),
                            hideTooltip: !0,
                            "aria-label": A.intl.string(eq.default.XiLvuG),
                            formatValue: (e) => A.intl.formatToPlainString(eq.default["5L6uDs"], { percent: e }),
                        }),
                    }),
                ],
            }),
            (0, n.jsx)(D.m, {
                text: T,
                ariaHidden: !0,
                children: (0, n.jsx)(O.K, {
                    "aria-label": T,
                    icon: eY.FullscreenEnterIcon,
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
    e5 = l(207803),
    e2 = l(485745),
    e6 = l(308766);
function e7(e) {
    let { gameId: t, game: l, userId: i, className: a } = e,
        r = (0, e2.A)(),
        c = (0, e8.A)({
            location: "WidgetClipGameIcon",
            applicationId: t,
            source: e1.GameProfileSources.UserProfile,
            sourceUserId: i,
        }),
        d = s.useCallback(
            (e) => {
                if (r) {
                    (e.preventDefault(), e.stopPropagation(), (0, e5.VQ)());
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
                      "aria-label": A.intl.formatToPlainString(A.t["8QLQB+"], { gameName: u }),
                      onClick: d,
                      children: m,
                  }),
    });
}
var e3 = l(558285),
    e4 = l(608857),
    e9 = l(716112);
let te = [];
function tt(e) {
    let { onClick: t, isFull: l } = e,
        i = A.intl.string(A.t.rI0i0a);
    return (0, n.jsx)(D.m, {
        text: l ? A.intl.formatToPlainString(A.t["cO+v6F"], { maxClips: 4 }) : i,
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
function tl() {
    return (0, n.jsx)("div", {
        className: e9.p$,
        children: (0, n.jsx)(r.E, {
            variant: "body-xs/normal",
            color: "text-subtle",
            children: A.intl.format(A.t.FEcbkU, { maxClips: 4 }),
        }),
    });
}
function tn(e) {
    let t,
        r,
        c,
        { widget: d, user: u, allowEditing: m, disableInteraction: g, ...x } = e,
        [f, h] = s.useState(!1),
        [I, p] = s.useState(!1),
        [j, E] = s.useState(!0),
        b = (0, i.bG)([M.Ay], () => M.Ay.useReducedMotion),
        v = (0, P.K)(p, 0.5),
        [C, N] = s.useState(!1),
        [w, S] = s.useState(!1),
        T = s.useRef(void 0),
        y = (0, e4.A)(d),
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
        G = y.find((e) => e.key === D) ?? y[0],
        Y = (0, U.sw)(),
        { trackUserProfileAction: Q, trackUserProfileEditAction: $ } = (0, B.NJ)(),
        Z = m && !0 !== g,
        ee = 0 === y.length,
        eg = y.length >= 4,
        ex = Z && Y,
        eI = ex && !eg,
        ep = y.length > 1,
        [ej, eE] = s.useState(!ep);
    ep || ej || eE(!0);
    let eb = (0, i.yK)(
        [X.Ay],
        () =>
            eI
                ? (function (e) {
                      let t = new Set();
                      for (let l of Object.values(e)) null != l.applicationId && t.add(l.applicationId);
                      return [...t];
                  })(X.Ay.getClips())
                : te,
        [eI],
    );
    (0, V.x)(eb);
    let [eA] = s.useState(() => k.length >= 3),
        [ev, eC] = s.useState(!1),
        eN = z(d.type),
        eS = eI && !eN && eA && !ev && k.length > 0,
        eT = s.useCallback(() => {
            (eC(!0), $({ action: "DISMISS_SUGGESTED_CLIPS", widgetEdited: _.x.CLIPS_GALLERY }));
        }, [$]),
        ey = s.useCallback(
            (e) => {
                (O(e), S(!1), e !== G?.key && Q({ action: "SELECT_CLIP", widgetType: _.x.CLIPS_GALLERY }));
            },
            [G?.key, Q],
        ),
        ek = s.useMemo(() => (!0 === g ? [] : y.filter(e4.K)), [y, g]),
        eR = null != G ? ek.findIndex((e) => e.key === G.key) : -1,
        e_ = s.useCallback(() => {
            eR < 0 ||
                (Q({ action: "PRESS_PLAY_CLIP", widgetType: _.x.CLIPS_GALLERY }),
                (0, e3.A)({ clips: ek, startingIndex: eR }));
        }, [ek, eR, Q]),
        eL = s.useCallback(
            (e) => {
                e !== j &&
                    (E(e),
                    Q({ action: e ? "MUTE_CLIP_PREVIEW" : "UNMUTE_CLIP_PREVIEW", widgetType: _.x.CLIPS_GALLERY }));
            },
            [j, Q],
        ),
        eG = s.useRef(null),
        eM = s.useCallback((e) => {
            null != eG.current && (eG.current.style.transform = `scaleX(${e})`);
        }, []),
        eF = s.useCallback((e) => {
            (e?.style.removeProperty("transform"), (eG.current = e));
        }, []),
        eU = s.useCallback(() => {
            if (eR < 0) return;
            let e = ek[(eR + 1) % ek.length];
            null != e && O(e.key);
        }, [ek, eR]),
        eH = G?.status === "saved" || G?.status === "pending",
        eV = eH ? G.gameId : null,
        { gameId: eK, gameRecord: eB, isLoading: eW } = (0, K.Ay)(eV),
        eY = (0, i.bG)([a.A], () => null != eV && a.A.isFetchingApplication(eV), [eV]),
        ez = eH && null != G.title && "" !== G.title.trim(),
        eq = eH && (Z || ez || null != eB || (null != eK ? eW : eY)),
        eJ = eR >= 0,
        eQ = eR >= 0 && !b && I,
        e$ = (eQ || f) && !C && !w,
        e0 = s.useCallback(() => v.current?.querySelector("video"), [v]),
        e1 = s.useCallback(() => {
            e$ ? S(!0) : (S(!1), eQ || h(!0));
        }, [eQ, e$]),
        [e8, e5] = s.useState(!1),
        [e2, e6] = s.useState(!1),
        tn = s.useRef(void 0),
        ti = s.useRef(e$);
    s.useLayoutEffect(() => {
        ti.current = e$;
    }, [e$]);
    let ta = C || (e8 && !(e2 && e$)),
        [ts, tr] = s.useState(!1);
    s.useEffect(() => {
        if (!I || ts) return;
        let e = window.setTimeout(() => tr(!0), 300);
        return () => window.clearTimeout(e);
    }, [ts, I]);
    let to = G?.key,
        [tc, td] = s.useState(to),
        [tu, tm] = s.useState(to);
    (to !== tu && (tm(to), td(to)),
        s.useEffect(() => {
            if (!ts || null == to || tc !== to) return;
            let e = window.setTimeout(() => td(void 0), 2500);
            return () => window.clearTimeout(e);
        }, [ts, to, tc]));
    let tg = ta || (ts && null != to && tc === to),
        tx = s.useCallback(() => {
            (window.clearTimeout(tn.current), ti.current && (tn.current = window.setTimeout(() => e6(!0), 3e3)));
        }, []),
        tf = s.useCallback(() => {
            (e5(!0), e6(!1), tx());
        }, [tx]);
    s.useEffect(
        () => (e$ ? (tx(), () => window.clearTimeout(tn.current)) : void window.clearTimeout(tn.current)),
        [e$, tx],
    );
    let th = s.useCallback(() => {
            (e5(!0),
                e6(!1),
                tx(),
                eR < 0 ||
                    eQ ||
                    (T.current = window.setTimeout(() => {
                        (h(!0), Q({ action: "HOVER_PLAY_CLIP", widgetType: _.x.CLIPS_GALLERY }));
                    }, 150)));
        }, [eQ, eR, tx, Q]),
        tI = s.useCallback(() => {
            (e5(!1), e6(!1), window.clearTimeout(tn.current), window.clearTimeout(T.current), h(!1));
        }, []);
    (s.useEffect(() => () => window.clearTimeout(T.current), []),
        s.useEffect(() => {
            (0, H.v)();
        }, []));
    let tp = s.useCallback(
            (e, t) => {
                let l = (function (e, t) {
                    let l;
                    if (null == e.applicationId)
                        return ((0, et.P0)({ text: A.intl.string(A.t.xcLXWy), variant: "critical" }), null);
                    if (!(0, ed.A)(e, es.A.getGame(e.applicationId) ?? null, X.Ay.getSettings().showPovClipsInGallery))
                        return ((0, et.P0)({ text: A.intl.string(A.t.iufib1), variant: "critical" }), null);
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
                                    widgetEdited: _.x.CLIPS_GALLERY,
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
                                    (0, et.P0)({ text: A.intl.string(A.t.iufib1), variant: "critical" }),
                                    r({
                                        action: "exporting" === o ? "CLIP_EXPORT_FAILED" : "CLIP_UPLOAD_FAILED",
                                        widgetEdited: _.x.CLIPS_GALLERY,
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
        tj = s.useCallback((e) => tp(e, eu.IE.SUGGESTED), [tp]),
        tE = s.useCallback(() => {
            var e;
            ($({ action: "PRESS_ADD_CLIP", widgetEdited: _.x.CLIPS_GALLERY }),
                (e = (e) => tp(e, eu.IE.PICKER)),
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
        }, [tp, $]);
    return (0, n.jsx)(J.A, {
        userId: u.id,
        widget: d,
        allowEditing: m,
        disableInteraction: g,
        headerTitle: (0, W.L)(d),
        headerSubtitle: Z && !ee ? A.intl.format(A.t.pb2Was, { numClips: 4 }) : void 0,
        headerActionButtons: ex ? [(0, n.jsx)(tt, { onClick: tE, isFull: eg }, "clips-gallery-add-clip")] : void 0,
        trailingContent:
            eS &&
            (0, n.jsx)("div", {
                className: e9.$k,
                children: (0, n.jsx)(eX, { clips: k, onAddClip: tj, onDismiss: eT }),
            }),
        ...x,
        children:
            null != G
                ? (0, n.jsxs)("div", {
                      className: e9.nV,
                      children: [
                          (0, n.jsxs)("div", {
                              ref: v,
                              className: e9.aM,
                              onMouseEnter: th,
                              onMouseLeave: tI,
                              onPointerMove: tf,
                              onPointerDown: tf,
                              children: [
                                  (0, n.jsx)("div", {
                                      className: e9.PP,
                                      children: (0, n.jsx)(eh.A, {
                                          item: G,
                                          ringSize: "lg",
                                          isPlaying: e$,
                                          isMuted: j,
                                          modalKey: (0, q.n1)(u.id, x.guildId),
                                          onEnded: ek.length > 1 && !e8 ? eU : void 0,
                                          onProgress: eM,
                                          className: e9.VH,
                                      }),
                                  }),
                                  eR >= 0 &&
                                      !C &&
                                      (0, n.jsx)(o.D, {
                                          className: e9.Hf,
                                          "aria-label": A.intl.string(e$ ? A.t.ZcgDJX : A.t.RscU7I),
                                          onClick: e1,
                                          tabIndex: -1,
                                          "aria-hidden": !0,
                                      }),
                                  Z &&
                                      "uploading" === G.status &&
                                      (0, n.jsx)(ef, { widgetClipId: G.key, gameId: G.gameId, className: e9.MY }),
                                  eq &&
                                      (0, n.jsx)(eO.A, {
                                          placement: "top",
                                          backdropClassName: R()(e9.Aq, { [e9.oo]: !tg }),
                                          children: (0, n.jsxs)("div", {
                                              className: e9.mY,
                                              children: [
                                                  (0, n.jsxs)("div", {
                                                      className: R()(e9.nh, { [e9.pu]: !tg }),
                                                      children: [
                                                          null != eB &&
                                                              (0, n.jsx)(e7, {
                                                                  gameId: G.gameId,
                                                                  game: eB,
                                                                  userId: u.id,
                                                                  className: e9.AT,
                                                              }),
                                                          (0, n.jsx)(ew, {
                                                              clipId: G.key,
                                                              title: G.title,
                                                              gameName: eB?.name,
                                                              allowEditing: Z,
                                                              onEditingChange: N,
                                                          }),
                                                      ],
                                                  }),
                                                  Z &&
                                                      (0, n.jsx)("div", {
                                                          className: R()(e9.Nv, e9.ME, { [e9.Om]: ta && !C }),
                                                          children: (0, n.jsx)(eP, {
                                                              widgetClipId: G.key,
                                                              gameId: G.gameId,
                                                          }),
                                                      }),
                                              ],
                                          }),
                                      }),
                                  eJ &&
                                      (0, n.jsx)(eO.A, {
                                          className: R()(e9.ME, { [e9.Om]: ta }),
                                          children: (0, n.jsx)(eZ, {
                                              getVideo: e0,
                                              isPlaying: e$,
                                              onTogglePlaying: e1,
                                              isMuted: j,
                                              onMutedChange: eL,
                                              onFullscreen: e_,
                                          }),
                                      }),
                              ],
                          }),
                          ep &&
                              (0, n.jsx)(eD, {
                                  items: y,
                                  selectedKey: G.key,
                                  onSelect: ey,
                                  allowEditing: Z,
                                  progressBarRef: eF,
                                  isSelectedProgressFull: eR < 0,
                                  animatesEntrance: ej && !b,
                              }),
                      ],
                  })
                : (0, n.jsx)(tl, {}),
    });
}
var ti = l(896170),
    ta = l(265872),
    ts = l(305866),
    tr = l(873200),
    to = l(778747),
    tc = l(321108),
    td = l(106191),
    tu = l(404277),
    tm = l(939200),
    tg = l(813832),
    tx = l(67710);
function tf(e) {
    let { widgetType: t, widget: l, onAddGame: i, children: a, ...o } = e,
        c = s.useMemo(() => new Set(l.games.map((e) => e.gameId)), [l.games]),
        { trackUserProfileEditAction: d } = (0, B.NJ)(),
        [u, m] = s.useState(""),
        g = s.useRef(""),
        {
            options: x,
            matchSorterOptions: f,
            metadataByGameId: h,
            onSelect: I,
            endSession: p,
        } = (0, tm.R)({ surface: to.K.PROFILE_WIDGET, query: u }),
        j = u.trim().length > 0,
        { gameIds: E, onAddGame: b } = (0, tg.S)(t),
        v = (0, tc.A)(E),
        C = s.useCallback(
            (e) => {
                (I(e),
                    (0, W.ew)({ widgetType: t, game: { gameId: e } }),
                    Q.O.announce(A.intl.string(A.t.q0U3DE)),
                    d({ action: "GAME_ADDED", gameId: e, widgetEdited: t }),
                    E.includes(e) && b(e),
                    i?.());
            },
            [t, d, i, E, b, I],
        ),
        N = s.useMemo(() => {
            let e = new Map(
                x.map((e) => [
                    String(e.value),
                    { id: String(e.value), value: String(e.value), label: e.label, disabled: c.has(e.value) },
                ]),
            );
            if (j) return [...e.values()];
            let t = v
                    .filter((e) => !c.has(e.id) && (0, W.XX)(e))
                    .map((e) => ({ id: String(e.id), value: String(e.id), label: e.name, disabled: !1 })),
                l = new Set(t.map((e) => e.id)),
                n = [...e.values()].filter((e) => !l.has(e.id));
            return [...t, ...n];
        }, [x, c, v, j]),
        w = s.useMemo(() => {
            let e = new Map(h);
            for (let t of v) e.set(t.id, { icon: t.media?.icon, platformAvailability: t.platformAvailability });
            return e;
        }, [h, v]),
        S = s.useCallback(
            (e) => {
                let t = e.value,
                    l = null != t ? w.get(t) : void 0;
                return (0, n.jsxs)("div", {
                    className: tx.mN,
                    children: [
                        null != t &&
                            (0, n.jsx)(td.A, {
                                game: { id: t, icon: l?.icon },
                                iconClassName: tx.DG,
                                withBackground: !0,
                            }),
                        (0, n.jsx)(r.E, {
                            variant: "body-md/medium",
                            color: "currentColor",
                            lineClamp: 1,
                            className: tx.EF,
                            children: e.label,
                        }),
                        (0, n.jsx)(tu.A, { platforms: l?.platformAvailability }),
                    ],
                });
            },
            [w],
        ),
        T = s.useCallback((e) => e, []),
        y = s.useMemo(() => ({ ...f, threshold: ti.Ht.rankings.CONTAINS, keys: ["label"] }), [f]),
        k = s.useCallback((e) => (j || "" === e.trim() ? N.length : (0, ti.Ht)(N, e, y).length), [j, N, y]),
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
    return (0, n.jsx)(ta.Y, {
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
            return (0, n.jsx)(ts.l, {
                className: tx.C2,
                "aria-label": A.intl.string(A.t.uqw8wK),
                children: (0, n.jsxs)(tr.iS, {
                    selectionMode: "single",
                    value: null,
                    onSelectionChange: (e) => {
                        null != e && (C(e), t(), p());
                    },
                    options: N,
                    matchSorterOptions: y,
                    customMatchSorter: j ? T : void 0,
                    children: [
                        (0, n.jsx)(tr.a3, {
                            label: A.intl.string(A.t["5h0QOP"]),
                            hideLabel: !0,
                            placeholder: A.intl.string(A.t["5h0QOP"]),
                            autoFocus: !0,
                            onQueryChange: R,
                        }),
                        (0, n.jsx)(tr.X2, { maxVisibleItems: 7, renderListItem: S }),
                    ],
                }),
            });
        },
        children: (e) => a(e),
    });
}
function th(e) {
    let { disabled: t, ...l } = e,
        i = s.useRef(null);
    return (0, n.jsx)(tf, {
        targetElementRef: i,
        position: "bottom",
        align: "center",
        ...l,
        children: (e) =>
            (0, n.jsx)(D.m, {
                text: A.intl.string(A.t.PYyENc),
                asContainer: !0,
                ariaHidden: !0,
                children: (0, n.jsx)(O.K, {
                    buttonRef: i,
                    variant: "secondary",
                    size: "sm",
                    icon: G.PlusMediumIcon,
                    "aria-label": A.intl.string(A.t.PYyENc),
                    disabled: t,
                    ...e,
                }),
            }),
    });
}
function tI(e) {
    let t = s.useRef(null);
    return (0, n.jsx)(tf, {
        targetElementRef: t,
        position: "right",
        align: "top",
        ...e,
        children: (e) =>
            (0, n.jsx)(o.D, {
                innerRef: t,
                className: tx.cV,
                "aria-label": A.intl.string(A.t.PYyENc),
                ...e,
                children: (0, n.jsx)(eG.PlusLargeIcon, { color: "currentColor" }),
            }),
    });
}
var tp = l(61881);
let tj = s.createContext(null);
function tE(e) {
    let { widgetType: t, children: l } = e,
        a = (0, i.bG)([tp.A], () => {
            let e = tp.A.getPendingWidgets();
            if (null == e) return !1;
            let l = e.find((e) => e.type === t);
            if (null == l) return !1;
            let n = (0, W.cv)(t);
            return l.games.length > n;
        }),
        [r, o] = s.useState(a),
        c = s.useMemo(() => ({ expanded: r, setExpanded: o }), [r]);
    return (0, n.jsx)(tj.Provider, { value: c, children: l });
}
function tb() {
    let e = s.useContext(tj);
    if (null == e)
        throw Error("useGameWidgetExpandCollapse must be used within a GameWidgetExpandCollapseContextProvider");
    return e;
}
var tA = l(67438);
function tv(e) {
    let { widget: t } = e,
        l = (0, W.cv)(t.type),
        i = 1 === l,
        a = i ? A.intl.string(A.t["3FdPBT"]) : A.intl.format(A.t.W8K2GH, { maxGames: l });
    return (0, n.jsxs)("div", {
        className: i ? tA.O : tA.k,
        children: [
            i && (0, n.jsx)(tI, { widget: t, widgetType: t.type }),
            (0, n.jsx)(r.E, { variant: "body-xs/normal", color: "text-subtle", children: a }),
        ],
    });
}
var tC = l(683071),
    tN = l(312252);
function tw(e) {
    let { widgetType: t, gameCount: l } = e,
        i = (0, W.cv)(t);
    return l <= i
        ? null
        : (0, n.jsx)("div", {
              className: tN.l,
              children: (0, n.jsx)(tC.w, {
                  type: "warning",
                  message: A.intl.formatToPlainString(A.t.Rv3wYq, { maxGames: i }),
                  role: "alert",
              }),
          });
}
var tS = l(958479),
    tT = l(192),
    ty = l(954165);
function tk(e) {
    let { onClick: t, expanded: l } = e;
    return (0, n.jsx)(o.D, {
        onClick: t,
        className: ty.x,
        "aria-expanded": l,
        children: (0, n.jsx)(r.E, {
            variant: "body-sm/medium",
            color: "none",
            children: l ? A.intl.string(A.t["6MwJo/"]) : A.intl.string(A.t.lBeKY2),
        }),
    });
}
var tR = l(148420);
function tP(e) {
    let { games: t, user: l, widgetType: i, ...a } = e,
        { registerItemRef: s, manageFocusOnDelete: r } = (0, Z.r)();
    return (0, n.jsx)("ul", {
        className: tR.h,
        children: t.map((e, t) =>
            (0, n.jsx)(
                "li",
                {
                    children: (0, n.jsx)(tS.A, {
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
function t_(e) {
    let { widgetType: t, allowEditing: l, disableInteraction: i = !1, games: a } = e,
        { getManageButtonForWidget: s } = (0, tT.r)(),
        r = s(t),
        { expanded: o, setExpanded: c } = tb(),
        d = o ? a : a.slice(0, 2),
        u = a.length > 2,
        m = (0, n.jsxs)(n.Fragment, {
            children: [
                (0, n.jsx)(tP, { ...e, games: d }),
                u && (0, n.jsx)(tk, { expanded: o, onClick: () => c((e) => !e) }),
            ],
        });
    return l && !i
        ? (0, n.jsxs)(n.Fragment, {
              children: [
                  (0, n.jsx)(tw, { widgetType: t, gameCount: a.length }),
                  (0, n.jsx)(Z.B, { emptyListFallbackRef: r, children: m }),
              ],
          })
        : m;
}
function tL(e) {
    let { user: t, widget: l, guildId: i, channelId: a, allowEditing: s, disableInteraction: r, ...o } = e;
    return (0, n.jsx)(J.A, {
        userId: t.id,
        widget: l,
        allowEditing: s,
        disableInteraction: r,
        ...o,
        children:
            l.games.length > 0
                ? (0, n.jsx)(t_, {
                      user: t,
                      widgetType: l.type,
                      games: l.games,
                      guildId: i,
                      channelId: a,
                      allowEditing: s,
                      disableInteraction: r,
                  })
                : (0, n.jsx)(tv, { widget: l }),
    });
}
function tD(e) {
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
                ? (0, n.jsx)(tS.A, {
                      user: t,
                      widgetType: l.type,
                      game: c,
                      guildId: i,
                      channelId: a,
                      allowEditing: s,
                      disableInteraction: r,
                  })
                : (0, n.jsx)(tv, { widget: l }),
    });
}
var tO = l(793693);
function tG(e) {
    let { games: t, renderGame: l } = e;
    return (0, n.jsx)("ul", {
        className: tO.V,
        children: t.map((e, t) => (0, n.jsx)("li", { children: l(e, t) }, e.gameId)),
    });
}
var tM = l(675816),
    tF = l(201438),
    tU = l(10974),
    tX = l(858808),
    tH = l(365611),
    tV = l(900850);
function tK(e) {
    let { index: t, widgetType: l, game: i, coverImageUrl: a, iconImageUrl: r, gameName: o, children: c } = e,
        { manageFocusOnReorder: d } = (0, Z.r)(),
        u = s.useRef(null);
    return (0, n.jsx)(eT.mG, {
        index: t,
        itemId: i.gameId,
        listType: l,
        itemType: "GAME_COVER",
        itemPreviewProps: { imageSrc: a, iconSrc: r, gameName: o, getWidth: () => u.current?.offsetWidth },
        "aria-label": A.intl.formatToPlainString(A.t["0dR3gw"], { positionNumber: t + 1 }),
        onReorder: (e, t) => (0, W.Un)(l, e, t),
        onEnd: () => d(i.gameId),
        className: tV.kL,
        dropBeforeClassName: tV.A,
        dropAfterClassName: tV.Ze,
        draggingClassName: tV.Id,
        children: (0, n.jsx)("div", { ref: u, className: tV.An, children: c }),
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
        { coverImageUrl: d, iconImageUrl: u, gameName: m, isLoading: g } = (0, tF.A)(t.gameId),
        { registerDragHandleRef: x } = (0, Z.r)(),
        f = a && !s,
        { isDragging: h } = (0, tM.V)((e) => ({ isDragging: e.isDragging() }));
    function I() {
        return (0, n.jsxs)(n.Fragment, {
            children: [
                (0, n.jsx)(tU.A, {
                    imageSrc: d,
                    iconSrc: u,
                    gameName: m,
                    gameId: t.gameId,
                    userId: l,
                    disableInteraction: s,
                    className: (null == d && null == u) || s ? void 0 : tH.iL,
                    hideTooltip: h,
                    coverRef: c,
                }),
                f && (0, n.jsx)(eT.jV, { buttonRef: x(t.gameId), className: tV.BU }),
                f && (0, n.jsx)(tX.A, { game: t, widgetType: i, className: tV.vS, onRemove: () => o?.(t.gameId) }),
            ],
        });
    }
    return g
        ? (0, n.jsx)("div", { className: tH.mD })
        : f
          ? (0, n.jsx)(tK, {
                widgetType: i,
                index: r ?? 0,
                game: t,
                coverImageUrl: d,
                iconImageUrl: u,
                gameName: m,
                children: I(),
            })
          : (0, n.jsx)("div", { className: tV.kL, children: I() });
}
function tW(e) {
    let { games: t, userId: l, widgetType: i, allowEditing: a, disableInteraction: s } = e,
        { registerItemRef: r, manageFocusOnDelete: o } = (0, Z.r)();
    return (0, n.jsx)(tG, {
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
function tY(e) {
    let { widgetType: t, allowEditing: l, disableInteraction: i = !1, games: a } = e,
        { getManageButtonForWidget: s } = (0, tT.r)(),
        r = s(t),
        { expanded: o, setExpanded: c } = tb(),
        d = o ? a : a.slice(0, 8),
        u = a.length > 8,
        m = (0, n.jsxs)(n.Fragment, {
            children: [
                (0, n.jsx)(tW, { ...e, games: d }),
                u && (0, n.jsx)(tk, { expanded: o, onClick: () => c((e) => !e) }),
            ],
        });
    return l && !i
        ? (0, n.jsxs)(n.Fragment, {
              children: [
                  (0, n.jsx)(tw, { widgetType: t, gameCount: a.length }),
                  (0, n.jsx)(Z.B, { emptyListFallbackRef: r, children: m }),
              ],
          })
        : m;
}
function tz(e) {
    let { user: t, widget: l, guildId: i, channelId: a, allowEditing: s, disableInteraction: r, ...o } = e;
    return (0, n.jsx)(J.A, {
        userId: t.id,
        widget: l,
        allowEditing: s,
        disableInteraction: r,
        ...o,
        children:
            l.games.length > 0
                ? (0, n.jsx)(tY, {
                      userId: t.id,
                      widgetType: l.type,
                      games: l.games,
                      guildId: i,
                      channelId: a,
                      allowEditing: s,
                      disableInteraction: r,
                  })
                : (0, n.jsx)(tv, { widget: l }),
    });
}
function tq(e) {
    let { user: t, widget: l, guildId: i, channelId: a, allowEditing: s, disableInteraction: r, ...o } = e;
    return (0, n.jsx)(J.A, {
        userId: t.id,
        widget: l,
        allowEditing: s,
        disableInteraction: r,
        ...o,
        children:
            l.games.length > 0
                ? (0, n.jsx)(tY, {
                      userId: t.id,
                      widgetType: l.type,
                      games: l.games,
                      guildId: i,
                      channelId: a,
                      allowEditing: s,
                      disableInteraction: r,
                  })
                : (0, n.jsx)(tv, { widget: l }),
    });
}
var tJ = l(646514),
    tQ = l(875620);
function t$(e) {
    let { gameId: t, userId: l, onClick: a } = e,
        { coverImageUrl: s, iconImageUrl: r, gameName: c, isLoading: d } = (0, tF.A)(t),
        u = (0, i.bG)([tp.A], () => tp.A.suggestedFetchIsLoading),
        m = A.intl.formatToPlainString(A.t["3mb1s5"], { game: c });
    return d || u
        ? (0, n.jsx)("div", { className: tH.mD })
        : (0, n.jsx)(D.m, {
              text: m,
              ariaHidden: !0,
              children: (0, n.jsxs)(o.D, {
                  className: tQ.c9,
                  onClick: a,
                  "aria-label": m,
                  children: [
                      (0, n.jsx)(tU.A, {
                          className: tQ.Iv,
                          imageSrc: s,
                          iconSrc: r,
                          gameName: c,
                          gameId: t,
                          userId: l,
                          disableInteraction: !0,
                      }),
                      (0, n.jsx)(eG.PlusLargeIcon, { size: "md", className: tQ.Xv, color: tJ.A.colors.WHITE }),
                  ],
              }),
          });
}
function tZ(e) {
    let { userId: t, widgetType: l, ...i } = e,
        { games: a, onAddGame: r } = (0, tg.S)(l),
        { setExpanded: o } = tb(),
        { trackUserProfileEditAction: c } = (0, B.NJ)(),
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
            className: tQ.Vg,
            children: a.map((e) => {
                let { gameId: l } = e;
                return (0, n.jsx)("li", { children: (0, n.jsx)(t$, { onClick: () => d(l), userId: t, gameId: l }) }, l);
            }),
        }),
    });
}
var t0 = l(870961);
function t1(e) {
    let { widget: t, ...l } = e;
    switch (t.type) {
        case _.x.FAVORITE_GAMES:
            return (0, n.jsx)(tD, { widget: t, ...l });
        case _.x.CURRENT_GAMES:
            return (0, n.jsx)(tL, { widget: t, ...l });
        case _.x.WANT_TO_PLAY_GAMES:
            return (0, n.jsx)(tq, { widget: t, ...l });
        case _.x.PLAYED_GAMES:
            return (0, n.jsx)(tz, { widget: t, ...l });
        default:
            return null;
    }
}
function t8(e) {
    let { widget: t, user: l, allowEditing: i, disableInteraction: a, ...r } = e,
        { setExpanded: o } = tb(),
        { shouldShowSuggestions: c, handleDismissSuggestions: d } = (function (e) {
            let [t, l] = s.useState(!1),
                n = z(e.type),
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
    return (0, n.jsx)(t1, {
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
                          th,
                          { disabled: f, widgetType: t.type, widget: t, onAddGame: () => o(!0) },
                          `${t.type}-browse-games-popout`,
                      ),
                  ]
                : void 0,
        trailingContent: m && (0, n.jsx)(tZ, { userId: l.id, widgetType: t.type, onDismiss: d, className: t0.r }),
        ...r,
    });
}
function t5(e) {
    let { widget: t, ...l } = e;
    return (0, n.jsx)(tE, { widgetType: t.type, children: (0, n.jsx)(t8, { widget: t, ...l }) });
}
function t2(e) {
    let { widget: t, ...l } = e;
    return (0, i.bG)([a.A], () => a.A.getApplication(t.applicationId)?.conjureProjectId != null, [t.applicationId]) &&
        !0 !== l.disableInteraction
        ? (0, n.jsx)(y.A, {
              widget: t,
              ...l,
              className: C,
              trailingContent: (0, n.jsx)(N, {
                  user: l.user,
                  applicationId: t.applicationId,
                  guildId: l.guildId ?? null,
              }),
          })
        : (0, n.jsx)(y.A, { widget: t, ...l });
}
function t6(e) {
    let { widget: t, ...l } = e;
    return t instanceof w.R
        ? (0, n.jsx)(t2, { widget: t, ...l })
        : (0, T.fu)(t)
          ? (0, n.jsx)(t5, { widget: t, ...l })
          : t instanceof S.kM
            ? (0, n.jsx)(tn, { widget: t, ...l })
            : null;
}
