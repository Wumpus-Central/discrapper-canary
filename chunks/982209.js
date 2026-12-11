l.d(t, { u: () => t2 });
var n = l(477900),
    i = l(855986),
    a = l(587895),
    s = l(582128),
    r = l(834730),
    o = l(939249),
    d = l(43990),
    c = l(429913),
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
        N = (0, c.h)(l) ?? null,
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
                        ? (0, n.jsx)(d.$, {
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
    B = l(202163),
    K = l(183555),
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
    en = l(341923),
    ei = l(627894),
    ea = l(956050),
    es = l(132319),
    er = l(311043),
    eo = l(195880),
    ed = l(958805),
    ec = l(219222),
    eu = l(288366),
    em = l(518477),
    eg = l(696016);
function ex(e, t) {
    let { trackUserProfileEditAction: l } = (0, K.NJ)();
    return s.useCallback(() => {
        ((0, ec._V)(e),
            (0, W.mC)(e),
            Q.O.announce(A.intl.string(A.t.VCQXvr)),
            l({ action: "CLIP_UPLOAD_CANCELED", widgetEdited: _.x.CLIPS_GALLERY, gameId: t }));
    }, [t, l, e]);
}
function ef(e) {
    let { widgetClipId: t, gameId: l, className: i } = e,
        a = ex(t, l);
    return (0, n.jsx)(ee, {
        widgetClipId: t,
        label: A.intl.string(A.t["4z6ldH"]),
        icon: $.XSmallIcon,
        onClick: a,
        className: i,
    });
}
function eh(e) {
    let { widgetClipId: t, gameId: l, className: i } = e,
        a = ex(t, l),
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
var eI = l(741934),
    ep = l(3026),
    ej = l(34011),
    eE = l(22231),
    eb = l(404760),
    eA = l(936026);
function ev(e) {
    let { value: t, isPlaceholder: l = !1 } = e;
    return (0, n.jsx)(r.E, {
        variant: "body-sm/medium",
        color: "text-overlay-light",
        className: R()(eA.Qw, { [eA.qf]: l }),
        children: (0, n.jsx)(ep.A, { children: t }),
    });
}
function eC(e) {
    let { clipId: t, title: l, onEditingChange: i } = e,
        { trackUserProfileEditAction: a } = (0, K.NJ)(),
        r = s.useCallback(
            (e) => {
                let n = e.trim();
                n !== l.trim() &&
                    ((0, W.mI)(t, n),
                    a({ action: "CLIP_TITLE_EDITED", widgetEdited: _.x.CLIPS_GALLERY, numCharacters: n.length }));
            },
            [t, l, a],
        ),
        o = A.intl.string(A.t["2gwc+H"]);
    return (
        s.useEffect(() => (i(!1), () => i(!1)), [i]),
        (0, n.jsx)("div", {
            className: R()(eb.kL, eb.oE, eA.ZZ),
            children: (0, n.jsx)(ej.w, {
                value: l,
                onCommit: r,
                onFocus: () => i(!0),
                onBlur: () => i(!1),
                autoComplete: "off",
                defaultDirty: !0,
                hideLabel: !0,
                paddingBlock: "md",
                paddingInline: "sm",
                scrollIntoViewOnFocus: !0,
                preview: (0, n.jsxs)("span", {
                    className: R()(eA.$, eA.TG),
                    children: [
                        (0, n.jsx)(eE.PencilIcon, { size: "xxs", color: "currentColor", className: eA.wz }),
                        "" === l.trim()
                            ? (0, n.jsx)(ev, { value: o, isPlaceholder: !0 })
                            : (0, n.jsx)(ev, { value: l }),
                    ],
                }),
                placeholder: o,
                label: A.intl.string(A.t.PDnM11),
                maxLength: 200,
            }),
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
                          children: (0, n.jsx)(ep.A, { children: l }),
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
var eS = l(451395),
    eT = l(241326);
function ey(e, t) {
    let { trackUserProfileEditAction: l } = (0, K.NJ)();
    return s.useCallback(() => {
        ((0, W.mC)(e),
            Q.O.announce(A.intl.string(A.t.zyPNb3)),
            l({ action: "CLIP_REMOVED", widgetEdited: _.x.CLIPS_GALLERY, gameId: t }));
    }, [t, l, e]);
}
function ek(e) {
    let { widgetClipId: t, gameId: l, className: i } = e,
        a = ey(t, l);
    return (0, n.jsx)(ee, {
        widgetClipId: t,
        label: A.intl.string(A.t.ib6Mgx),
        icon: eT.TrashIcon,
        onClick: a,
        className: i,
    });
}
function eR(e) {
    let { widgetClipId: t, gameId: l } = e,
        i = ey(t, l),
        a = A.intl.string(A.t.ib6Mgx);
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
function e_(e) {
    let {
            item: t,
            index: l,
            isSelected: i,
            onSelect: a,
            allowEditing: r,
            canReorder: d,
            progressBarRef: c,
            isProgressFull: u,
        } = e,
        { registerItemRef: m, registerDragHandleRef: g, manageFocusOnReorder: x } = (0, Z.r)(),
        { trackUserProfileEditAction: f } = (0, K.NJ)(),
        h = s.useRef(null),
        I = s.useCallback(
            (e, t) => {
                e !== t && ((0, W.N5)(e, t), f({ action: "CLIP_REORDERED", widgetEdited: _.x.CLIPS_GALLERY }));
            },
            [f],
        ),
        p = r && ("saved" === t.status || "pending" === t.status),
        j = p && d,
        E = R()(eP.n_, { [eP.Gf]: i }),
        b = (0, n.jsxs)(n.Fragment, {
            children: [
                (0, n.jsxs)(o.D, {
                    innerRef: m(t.key),
                    className: R()(eP.Vs, { [eP.wH]: i }),
                    "aria-pressed": i,
                    "aria-label": A.intl.formatToPlainString(A.t.zrtAwA, { clipNumber: l + 1 }),
                    onClick: () => a(t.key),
                    children: [
                        (0, n.jsx)(eI.A, { item: t, ringSize: "sm", className: eP.nC }),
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
                                        ref: i && !u ? c : void 0,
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
                      listType: _.x.CLIPS_GALLERY,
                      itemType: "WIDGET_CLIP",
                      itemPreviewProps: { item: t, getWidth: () => h.current?.offsetWidth },
                      "aria-label": A.intl.formatToPlainString(A.t.P9nKjJ, { positionNumber: l + 1 }),
                      onReorder: I,
                      onEnd: () => x(t.key),
                      canDrag: j,
                      className: eP.oE,
                      dropBeforeClassName: eP.A,
                      dropAfterClassName: eP.Ze,
                      draggingClassName: eP.Id,
                      children: b,
                  })
                : b,
            r &&
                ("uploading" === t.status
                    ? (0, n.jsx)(ef, { widgetClipId: t.key, gameId: t.gameId, className: E })
                    : (0, n.jsx)(ek, { widgetClipId: t.key, gameId: t.gameId, className: E })),
        ],
    });
}
function eL(e) {
    let {
            items: t,
            selectedKey: l,
            onSelect: i,
            allowEditing: a = !1,
            animatesEntrance: r = !1,
            progressBarRef: o,
            isSelectedProgressFull: d = !1,
        } = e,
        [c, u] = s.useState(r),
        m = t.filter((e) => "uploading" !== e.status).length > 1,
        g = (0, n.jsx)("ul", {
            className: R()(eP.Xm, { [eP.Hu]: c }),
            style: { "--custom-clips-filmstrip-slots": 4 },
            onAnimationEnd: c ? () => u(!1) : void 0,
            children: t.map((e, t) =>
                (0, n.jsx)(
                    e_,
                    {
                        item: e,
                        index: t,
                        isSelected: e.key === l,
                        onSelect: i,
                        allowEditing: a,
                        canReorder: m,
                        progressBarRef: o,
                        isProgressFull: e.key === l && d,
                    },
                    e.key,
                ),
            ),
        });
    return a ? (0, n.jsx)(Z.B, { emptyListFallbackRef: null, children: g }) : g;
}
var eD = l(798108),
    eO = l(663341),
    eG = l(224360),
    eM = l(335978);
function eF(e) {
    let { clip: t, onAddClip: l } = e,
        i = A.intl.formatToPlainString(A.t.gPRdVj, { clipName: t.name ?? t.applicationName }),
        a = s.useCallback(() => l(t), [t, l]);
    return (0, n.jsx)(D.m, {
        text: i,
        ariaHidden: !0,
        children: (0, n.jsxs)(o.D, {
            className: eM.Vs,
            "aria-label": i,
            onClick: a,
            children: [
                (0, n.jsx)("img", { src: t.thumbnail, alt: "", className: eM.xn, loading: "lazy" }),
                (0, n.jsx)(eO.PlusLargeIcon, { size: "sm", color: "currentColor", className: eM.Xv }),
            ],
        }),
    });
}
function eU(e) {
    let { clips: t, onAddClip: l, ...i } = e;
    return (0, n.jsx)(eG.A, {
        ...i,
        children: (0, n.jsx)("ul", {
            className: eM.p_,
            children: t.map((e) =>
                (0, n.jsx)("li", { className: eM.NI, children: (0, n.jsx)(eF, { clip: e, onAddClip: l }) }, e.id),
            ),
        }),
    });
}
var eX = l(113494),
    eH = l(782134),
    eV = l(893007),
    eB = l(358618),
    eK = l(983851),
    eW = l(729475),
    eY = l(853390),
    ez = l(230972),
    eq = l(575943);
let eJ = ["timeupdate", "seeked", "durationchange"];
function eQ(e) {
    let t = Number.isFinite(e) && e > 0 ? Math.floor(e) : 0,
        l = Math.floor(t / 60);
    return `${l}:${(t % 60).toString().padStart(2, "0")}`;
}
function e$(e) {
    let { getVideo: t, isPlaying: l, onTogglePlaying: i, isMuted: a, onMutedChange: o, onFullscreen: d } = e,
        [c, u] = s.useState(0),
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
        for (let t of (l(), eJ)) e.addEventListener(t, l);
        return () => {
            for (let t of eJ) e.removeEventListener(t, l);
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
        className: eq.ne,
        children: [
            (0, n.jsx)(D.m, {
                text: w,
                ariaHidden: !0,
                children: (0, n.jsx)(O.K, {
                    "aria-label": w,
                    icon: l ? eX.PauseIcon : eH.PlayIcon,
                    size: "sm",
                    variant: "overlay-secondary",
                    onClick: i,
                }),
            }),
            (0, n.jsxs)(r.E, {
                variant: "body-xs/medium",
                color: "text-overlay-light",
                className: eq.kB,
                children: [eQ(c), " / ", eQ(m)],
            }),
            (0, n.jsx)(eV.A, {
                value: c,
                maxValue: Math.max(m, 1),
                disabled: 0 === m,
                onChange: b,
                hideTooltip: !0,
                "aria-label": A.intl.string(A.t["1c1np/"]),
                formatValue: (e) =>
                    A.intl.formatToPlainString(A.t.bnnNER, { elapsed: (0, eY.Ar)(e), duration: (0, eY.Ar)(m) }),
            }),
            (0, n.jsxs)("div", {
                className: eq.pD,
                onMouseEnter: () => p(!0),
                onMouseLeave: () => p(!1),
                onFocus: () => E(!0),
                onBlur: N,
                children: [
                    (0, n.jsx)(O.K, {
                        "aria-label": S,
                        icon: a ? eB.VoiceXIcon : eK.VoiceNormalIcon,
                        size: "sm",
                        variant: "overlay-secondary",
                        onClick: C,
                    }),
                    (0, n.jsx)("div", {
                        className: R()(eq.MQ, { [eq.Jr]: I || j }),
                        children: (0, n.jsx)(eV.A, {
                            value: a ? 0 : Math.round(100 * x),
                            step: 10,
                            onChange: (e) => v(e / 100),
                            hideTooltip: !0,
                            "aria-label": A.intl.string(ez.default.XiLvuG),
                            formatValue: (e) => A.intl.formatToPlainString(ez.default["5L6uDs"], { percent: e }),
                        }),
                    }),
                ],
            }),
            (0, n.jsx)(D.m, {
                text: T,
                ariaHidden: !0,
                children: (0, n.jsx)(O.K, {
                    "aria-label": T,
                    icon: eW.FullscreenEnterIcon,
                    size: "sm",
                    variant: "overlay-secondary",
                    onClick: d,
                }),
            }),
        ],
    });
}
var eZ = l(769015),
    e0 = l(409626),
    e1 = l(692969),
    e8 = l(207803),
    e5 = l(485745),
    e2 = l(308766);
function e6(e) {
    let { gameId: t, game: l, userId: i, className: a } = e,
        r = (0, e5.A)(),
        d = (0, e1.A)({
            location: "WidgetClipGameIcon",
            applicationId: t,
            source: e0.GameProfileSources.UserProfile,
            sourceUserId: i,
        }),
        c = s.useCallback(
            (e) => {
                if (r) {
                    (e.preventDefault(), e.stopPropagation(), (0, e8.VQ)());
                    return;
                }
                d?.(e);
            },
            [r, d],
        ),
        u = l.name,
        m = (0, n.jsx)(eZ.A, { game: l, size: eZ.M.SMALL, allowUnknownGameIcon: !1, className: e2.K });
    return (0, n.jsx)(D.m, {
        text: u,
        ariaHidden: !0,
        children:
            null == d
                ? (0, n.jsx)(D.m, {
                      text: u,
                      ariaHidden: !0,
                      children: (0, n.jsx)("div", { className: a, children: m }),
                  })
                : (0, n.jsx)(o.D, {
                      className: R()(e2.v, a),
                      "aria-label": A.intl.formatToPlainString(A.t["8QLQB+"], { gameName: u }),
                      onClick: c,
                      children: m,
                  }),
    });
}
var e3 = l(558285),
    e7 = l(608857),
    e9 = l(716112);
let e4 = [];
function te(e) {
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
function tt() {
    return (0, n.jsx)("div", {
        className: e9.p$,
        children: (0, n.jsx)(r.E, {
            variant: "body-xs/normal",
            color: "text-subtle",
            children: A.intl.format(A.t.FEcbkU, { maxClips: 4 }),
        }),
    });
}
function tl(e) {
    let t,
        r,
        d,
        { widget: c, user: u, allowEditing: m, disableInteraction: g, ...x } = e,
        [f, h] = s.useState(!1),
        [I, p] = s.useState(!1),
        [j, E] = s.useState(!0),
        b = (0, i.bG)([M.Ay], () => M.Ay.useReducedMotion),
        v = (0, P.K)(p, 0.5),
        [C, N] = s.useState(!1),
        [w, S] = s.useState(!1),
        T = s.useRef(void 0),
        y = (0, e7.A)(c),
        k =
            ((t = (0, i.yK)([X.Ay], () => Object.values(X.Ay.getClips()))),
            (r = (0, i.bG)([X.Ay], () => X.Ay.getSettings().showPovClipsInGallery)),
            (d = (0, i.yK)([er.A], () => t.map((e) => er.A.getGame(e.applicationId) ?? null), [t])),
            s.useMemo(() => {
                let e = new Set();
                for (let t of c.clips) null != t.localClipId && e.add(t.localClipId);
                return t
                    .filter((t, l) => !e.has(t.id) && !!(0, eu.A)(t, d[l] ?? null, r))
                    .sort((e, t) => {
                        let l = !0 === e.isFavorite;
                        return l !== (!0 === t.isFavorite) ? (l ? -1 : 1) : t.createdAt - e.createdAt;
                    })
                    .slice(0, 3);
            }, [t, d, r, c.clips])),
        [D, O] = s.useState(null),
        G = y.find((e) => e.key === D) ?? y[0],
        Y = (0, U.sw)(),
        { trackUserProfileAction: Q, trackUserProfileEditAction: $ } = (0, K.NJ)(),
        Z = m && !0 !== g,
        ee = 0 === y.length,
        ex = y.length >= 4,
        ef = Z && Y,
        ep = ef && !ex,
        ej = y.length > 1,
        [eE, eb] = s.useState(!ej);
    ej || eE || eb(!0);
    let eA = (0, i.yK)(
        [X.Ay],
        () =>
            ep
                ? (function (e) {
                      let t = new Set();
                      for (let l of Object.values(e)) null != l.applicationId && t.add(l.applicationId);
                      return [...t];
                  })(X.Ay.getClips())
                : e4,
        [ep],
    );
    (0, V.x)(eA);
    let [ev] = s.useState(() => k.length >= 3),
        [eC, eN] = s.useState(!1),
        eS = z(c.type),
        eT = ep && !eS && ev && !eC && k.length > 0,
        ey = s.useCallback(() => {
            (eN(!0), $({ action: "DISMISS_SUGGESTED_CLIPS", widgetEdited: _.x.CLIPS_GALLERY }));
        }, [$]),
        ek = s.useCallback(
            (e) => {
                (O(e), S(!1), e !== G?.key && Q({ action: "SELECT_CLIP", widgetType: _.x.CLIPS_GALLERY }));
            },
            [G?.key, Q],
        ),
        eP = s.useMemo(() => (!0 === g ? [] : y.filter(e7.K)), [y, g]),
        e_ = null != G ? eP.findIndex((e) => e.key === G.key) : -1,
        eO = s.useCallback(() => {
            e_ < 0 ||
                (Q({ action: "PRESS_PLAY_CLIP", widgetType: _.x.CLIPS_GALLERY }),
                (0, e3.A)({ clips: eP, startingIndex: e_ }));
        }, [eP, e_, Q]),
        eG = s.useCallback(
            (e) => {
                e !== j &&
                    (E(e),
                    Q({ action: e ? "MUTE_CLIP_PREVIEW" : "UNMUTE_CLIP_PREVIEW", widgetType: _.x.CLIPS_GALLERY }));
            },
            [j, Q],
        ),
        eM = s.useRef(null),
        eF = s.useCallback((e) => {
            null != eM.current && (eM.current.style.transform = `scaleX(${e})`);
        }, []),
        eX = s.useCallback((e) => {
            (e?.style.removeProperty("transform"), (eM.current = e));
        }, []),
        eH = s.useCallback(() => {
            if (e_ < 0) return;
            let e = eP[(e_ + 1) % eP.length];
            null != e && O(e.key);
        }, [eP, e_]),
        eV = G?.status === "saved" || G?.status === "pending",
        eB = eV ? G.gameId : null,
        { gameId: eK, gameRecord: eW, isLoading: eY } = (0, B.Ay)(eB),
        ez = (0, i.bG)([a.A], () => null != eB && a.A.isFetchingApplication(eB), [eB]),
        eq = eV && null != G.title && "" !== G.title.trim(),
        eJ = eV && (Z || eq || null != eW || (null != eK ? eY : ez)),
        eQ = e_ >= 0,
        eZ = e_ >= 0 && !b && I,
        e0 = (eZ || f) && !C && !w,
        e1 = s.useCallback(() => v.current?.querySelector("video"), [v]),
        e8 = s.useCallback(() => {
            e0 ? S(!0) : (S(!1), eZ || h(!0));
        }, [eZ, e0]),
        [e5, e2] = s.useState(!1),
        [tl, tn] = s.useState(!1),
        ti = s.useRef(void 0),
        ta = s.useRef(e0);
    s.useLayoutEffect(() => {
        ta.current = e0;
    }, [e0]);
    let ts = C || (e5 && !(tl && e0)),
        [tr, to] = s.useState(!1);
    s.useEffect(() => {
        if (!I || tr) return;
        let e = window.setTimeout(() => to(!0), 300);
        return () => window.clearTimeout(e);
    }, [tr, I]);
    let td = G?.key,
        [tc, tu] = s.useState(td),
        [tm, tg] = s.useState(td);
    (td !== tm && (tg(td), tu(td)),
        s.useEffect(() => {
            if (!tr || null == td || tc !== td) return;
            let e = window.setTimeout(() => tu(void 0), 2500);
            return () => window.clearTimeout(e);
        }, [tr, td, tc]));
    let tx = ts || (tr && null != td && tc === td),
        tf = s.useCallback(() => {
            (window.clearTimeout(ti.current), ta.current && (ti.current = window.setTimeout(() => tn(!0), 3e3)));
        }, []),
        th = s.useCallback(() => {
            (e2(!0), tn(!1), tf());
        }, [tf]);
    s.useEffect(
        () => (e0 ? (tf(), () => window.clearTimeout(ti.current)) : void window.clearTimeout(ti.current)),
        [e0, tf],
    );
    let tI = s.useCallback(() => {
            (e2(!0),
                tn(!1),
                tf(),
                e_ < 0 ||
                    eZ ||
                    (T.current = window.setTimeout(() => {
                        (h(!0), Q({ action: "HOVER_PLAY_CLIP", widgetType: _.x.CLIPS_GALLERY }));
                    }, 150)));
        }, [eZ, e_, tf, Q]),
        tp = s.useCallback(() => {
            (e2(!1), tn(!1), window.clearTimeout(ti.current), window.clearTimeout(T.current), h(!1));
        }, []);
    (s.useEffect(() => () => window.clearTimeout(T.current), []),
        s.useEffect(() => {
            (0, H.v)();
        }, []));
    let tj = s.useCallback(
            (e, t) => {
                let l = (function (e, t) {
                    let l;
                    if (null == e.applicationId)
                        return ((0, et.P0)({ text: A.intl.string(A.t.xcLXWy), variant: "critical" }), null);
                    if (!(0, eu.A)(e, er.A.getGame(e.applicationId) ?? null, X.Ay.getSettings().showPovClipsInGallery))
                        return ((0, et.P0)({ text: A.intl.string(A.t.iufib1), variant: "critical" }), null);
                    let n = (0, eo.m)();
                    if (
                        !(0, W.$C)({
                            status: "uploading",
                            id: n,
                            localClipId: e.id,
                            gameId: e.applicationId,
                            title: (0, es.l)(e),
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
                                let i = await (0, ei.VO)(e, { analyticsLocations: a, watermark: (0, en.s)() });
                                if (n.signal.aborted || !(0, W.iu)(t)) return;
                                ((o = "uploading"),
                                    (async function (e, t) {
                                        let l = URL.createObjectURL(t);
                                        try {
                                            let t = await (0, ea.m)(l, 0);
                                            (0, W.QN)(e, t);
                                        } catch (e) {
                                            eg.GU.warn(
                                                `Clips gallery widget thumbnail refresh failed; keeping placeholder: ${e}`,
                                            );
                                        } finally {
                                            URL.revokeObjectURL(l);
                                        }
                                    })(t, i).catch(() => {}));
                                let d = new File([i], "clip.mp4", { type: "video/mp4" }),
                                    c = await ed.A.uploadWidgetClip(d, {
                                        onProgress: (e) => (0, ec.Fj)(t, e),
                                        signal: n.signal,
                                    });
                                if (!(0, W.WX)(t, c)) return;
                                r({
                                    action: s === em.IE.PICKER ? "CLIP_ADDED_FROM_PICKER" : "CLIP_ADDED_FROM_SUGGESTED",
                                    widgetEdited: _.x.CLIPS_GALLERY,
                                    gameId: l,
                                });
                            } catch (i) {
                                if (n.signal.aborted) return;
                                ((0, W.mC)(t),
                                    eg.GU.error("Failed to upload a clip for the clips gallery widget", i, {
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
        tE = s.useCallback((e) => tj(e, em.IE.SUGGESTED), [tj]),
        tb = s.useCallback(() => {
            var e;
            ($({ action: "PRESS_ADD_CLIP", widgetEdited: _.x.CLIPS_GALLERY }),
                (e = (e) => tj(e, em.IE.PICKER)),
                (0, L.mM)(
                    async () => {
                        let { default: t } = await Promise.all([
                            l.e(277162),
                            l.e(685432),
                            l.e(224529),
                            l.e(19385),
                            l.e(718955),
                            l.e(94954),
                            l.e(289151),
                            l.e(553829),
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
                            l.e(538887),
                            l.e(32661),
                            l.e(696123),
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
                    { modalKey: eg.nm },
                ));
        }, [tj, $]);
    return (0, n.jsx)(J.A, {
        userId: u.id,
        widget: c,
        allowEditing: m,
        disableInteraction: g,
        headerTitle: (0, W.L)(c),
        headerSubtitle: Z && !ee ? A.intl.format(A.t.pb2Was, { numClips: 4 }) : void 0,
        headerActionButtons: ef ? [(0, n.jsx)(te, { onClick: tb, isFull: ex }, "clips-gallery-add-clip")] : void 0,
        trailingContent:
            eT &&
            (0, n.jsx)("div", {
                className: e9.$k,
                children: (0, n.jsx)(eU, { clips: k, onAddClip: tE, onDismiss: ey }),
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
                              onMouseEnter: tI,
                              onMouseLeave: tp,
                              onPointerMove: th,
                              onPointerDown: th,
                              children: [
                                  (0, n.jsx)("div", {
                                      className: e9.PP,
                                      children: (0, n.jsx)(eI.A, {
                                          item: G,
                                          ringSize: "lg",
                                          isPlaying: e0,
                                          isMuted: j,
                                          modalKey: (0, q.n1)(u.id, x.guildId),
                                          onEnded: eP.length > 1 && !e5 ? eH : void 0,
                                          onProgress: eF,
                                          className: e9.VH,
                                      }),
                                  }),
                                  e_ >= 0 &&
                                      !C &&
                                      (0, n.jsx)(o.D, {
                                          className: e9.Hf,
                                          "aria-label": A.intl.string(e0 ? A.t.ZcgDJX : A.t.RscU7I),
                                          onClick: e8,
                                          tabIndex: -1,
                                          "aria-hidden": !0,
                                      }),
                                  Z &&
                                      "uploading" === G.status &&
                                      (0, n.jsx)(eh, { widgetClipId: G.key, gameId: G.gameId, className: e9.MY }),
                                  eJ &&
                                      (0, n.jsx)(eD.A, {
                                          placement: "top",
                                          backdropClassName: R()(e9.Aq, { [e9.oo]: !tx }),
                                          children: (0, n.jsxs)("div", {
                                              className: e9.mY,
                                              children: [
                                                  (0, n.jsxs)("div", {
                                                      className: R()(e9.nh, { [e9.pu]: !tx }),
                                                      children: [
                                                          null != eW &&
                                                              (0, n.jsx)(e6, {
                                                                  gameId: G.gameId,
                                                                  game: eW,
                                                                  userId: u.id,
                                                                  className: e9.AT,
                                                              }),
                                                          (0, n.jsx)(ew, {
                                                              clipId: G.key,
                                                              title: G.title,
                                                              gameName: eW?.name,
                                                              allowEditing: Z,
                                                              onEditingChange: N,
                                                          }),
                                                      ],
                                                  }),
                                                  Z &&
                                                      (0, n.jsx)("div", {
                                                          className: R()(e9.Nv, e9.ME, { [e9.Om]: ts }),
                                                          children: (0, n.jsx)(eR, {
                                                              widgetClipId: G.key,
                                                              gameId: G.gameId,
                                                          }),
                                                      }),
                                              ],
                                          }),
                                      }),
                                  eQ &&
                                      (0, n.jsx)(eD.A, {
                                          className: R()(e9.ME, { [e9.Om]: ts }),
                                          children: (0, n.jsx)(e$, {
                                              getVideo: e1,
                                              isPlaying: e0,
                                              onTogglePlaying: e8,
                                              isMuted: j,
                                              onMutedChange: eG,
                                              onFullscreen: eO,
                                          }),
                                      }),
                              ],
                          }),
                          ej &&
                              (0, n.jsx)(eL, {
                                  items: y,
                                  selectedKey: G.key,
                                  onSelect: ek,
                                  allowEditing: Z,
                                  progressBarRef: eX,
                                  isSelectedProgressFull: e_ < 0,
                                  animatesEntrance: eE && !b,
                              }),
                      ],
                  })
                : (0, n.jsx)(tt, {}),
    });
}
var tn = l(896170),
    ti = l(265872),
    ta = l(305866),
    ts = l(873200),
    tr = l(778747),
    to = l(321108),
    td = l(106191),
    tc = l(404277),
    tu = l(939200),
    tm = l(813832),
    tg = l(67710);
function tx(e) {
    let { widgetType: t, widget: l, onAddGame: i, children: a, ...o } = e,
        d = s.useMemo(() => new Set(l.games.map((e) => e.gameId)), [l.games]),
        { trackUserProfileEditAction: c } = (0, K.NJ)(),
        [u, m] = s.useState(""),
        g = s.useRef(""),
        {
            options: x,
            matchSorterOptions: f,
            metadataByGameId: h,
            onSelect: I,
            endSession: p,
        } = (0, tu.R)({ surface: tr.K.PROFILE_WIDGET, query: u }),
        j = u.trim().length > 0,
        { gameIds: E, onAddGame: b } = (0, tm.S)(t),
        v = (0, to.A)(E),
        C = s.useCallback(
            (e) => {
                (I(e),
                    (0, W.ew)({ widgetType: t, game: { gameId: e } }),
                    Q.O.announce(A.intl.string(A.t.q0U3DE)),
                    c({ action: "GAME_ADDED", gameId: e, widgetEdited: t }),
                    E.includes(e) && b(e),
                    i?.());
            },
            [t, c, i, E, b, I],
        ),
        N = s.useMemo(() => {
            let e = new Map(
                x.map((e) => [
                    String(e.value),
                    { id: String(e.value), value: String(e.value), label: e.label, disabled: d.has(e.value) },
                ]),
            );
            if (j) return [...e.values()];
            let t = v
                    .filter((e) => !d.has(e.id) && (0, W.XX)(e))
                    .map((e) => ({ id: String(e.id), value: String(e.id), label: e.name, disabled: !1 })),
                l = new Set(t.map((e) => e.id)),
                n = [...e.values()].filter((e) => !l.has(e.id));
            return [...t, ...n];
        }, [x, d, v, j]),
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
                    className: tg.mN,
                    children: [
                        null != t &&
                            (0, n.jsx)(td.A, {
                                game: { id: t, icon: l?.icon },
                                iconClassName: tg.DG,
                                withBackground: !0,
                            }),
                        (0, n.jsx)(r.E, {
                            variant: "body-md/medium",
                            color: "currentColor",
                            lineClamp: 1,
                            className: tg.EF,
                            children: e.label,
                        }),
                        (0, n.jsx)(tc.A, { platforms: l?.platformAvailability }),
                    ],
                });
            },
            [w],
        ),
        T = s.useCallback((e) => e, []),
        y = s.useMemo(() => ({ ...f, threshold: tn.Ht.rankings.CONTAINS, keys: ["label"] }), [f]),
        k = s.useCallback((e) => (j || "" === e.trim() ? N.length : (0, tn.Ht)(N, e, y).length), [j, N, y]),
        R = s.useCallback(
            (e) => {
                let l = e.target.value;
                ("" === u.trim() &&
                    "" !== l.trim() &&
                    c({
                        action: "GAME_SEARCH_SESSION_STARTED",
                        widgetEdited: t,
                        numCharacters: l.trim().length,
                        numResults: k(l),
                    }),
                    m(l),
                    (g.current = l));
            },
            [u, c, t, k],
        );
    return (0, n.jsx)(ti.Y, {
        ...o,
        onRequestOpen: () => {
            (c({ action: "PRESS_ADD_GAME", widgetEdited: t }), m(""), (g.current = ""));
        },
        onRequestClose: () => {
            (p(),
                c({
                    action: "GAME_SEARCH_SESSION_ENDED",
                    widgetEdited: t,
                    numCharacters: g.current.trim().length,
                    numResults: k(g.current),
                }));
        },
        renderPopout: (e) => {
            let { closePopout: t } = e;
            return (0, n.jsx)(ta.l, {
                className: tg.C2,
                "aria-label": A.intl.string(A.t.uqw8wK),
                children: (0, n.jsxs)(ts.iS, {
                    selectionMode: "single",
                    value: null,
                    onSelectionChange: (e) => {
                        null != e && (C(e), t(), p());
                    },
                    options: N,
                    matchSorterOptions: y,
                    customMatchSorter: j ? T : void 0,
                    children: [
                        (0, n.jsx)(ts.a3, {
                            label: A.intl.string(A.t["5h0QOP"]),
                            hideLabel: !0,
                            placeholder: A.intl.string(A.t["5h0QOP"]),
                            autoFocus: !0,
                            onQueryChange: R,
                        }),
                        (0, n.jsx)(ts.X2, { maxVisibleItems: 7, renderListItem: S }),
                    ],
                }),
            });
        },
        children: (e) => a(e),
    });
}
function tf(e) {
    let { disabled: t, ...l } = e,
        i = s.useRef(null);
    return (0, n.jsx)(tx, {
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
function th(e) {
    let t = s.useRef(null);
    return (0, n.jsx)(tx, {
        targetElementRef: t,
        position: "right",
        align: "top",
        ...e,
        children: (e) =>
            (0, n.jsx)(o.D, {
                innerRef: t,
                className: tg.cV,
                "aria-label": A.intl.string(A.t.PYyENc),
                ...e,
                children: (0, n.jsx)(eO.PlusLargeIcon, { color: "currentColor" }),
            }),
    });
}
var tI = l(61881);
let tp = s.createContext(null);
function tj(e) {
    let { widgetType: t, children: l } = e,
        a = (0, i.bG)([tI.A], () => {
            let e = tI.A.getPendingWidgets();
            if (null == e) return !1;
            let l = e.find((e) => e.type === t);
            if (null == l) return !1;
            let n = (0, W.cv)(t);
            return l.games.length > n;
        }),
        [r, o] = s.useState(a),
        d = s.useMemo(() => ({ expanded: r, setExpanded: o }), [r]);
    return (0, n.jsx)(tp.Provider, { value: d, children: l });
}
function tE() {
    let e = s.useContext(tp);
    if (null == e)
        throw Error("useGameWidgetExpandCollapse must be used within a GameWidgetExpandCollapseContextProvider");
    return e;
}
var tb = l(67438);
function tA(e) {
    let { widget: t } = e,
        l = (0, W.cv)(t.type),
        i = 1 === l,
        a = i ? A.intl.string(A.t["3FdPBT"]) : A.intl.format(A.t.W8K2GH, { maxGames: l });
    return (0, n.jsxs)("div", {
        className: i ? tb.O : tb.k,
        children: [
            i && (0, n.jsx)(th, { widget: t, widgetType: t.type }),
            (0, n.jsx)(r.E, { variant: "body-xs/normal", color: "text-subtle", children: a }),
        ],
    });
}
var tv = l(683071),
    tC = l(312252);
function tN(e) {
    let { widgetType: t, gameCount: l } = e,
        i = (0, W.cv)(t);
    return l <= i
        ? null
        : (0, n.jsx)("div", {
              className: tC.l,
              children: (0, n.jsx)(tv.w, {
                  type: "warning",
                  message: A.intl.formatToPlainString(A.t.Rv3wYq, { maxGames: i }),
                  role: "alert",
              }),
          });
}
var tw = l(958479),
    tS = l(192),
    tT = l(954165);
function ty(e) {
    let { onClick: t, expanded: l } = e;
    return (0, n.jsx)(o.D, {
        onClick: t,
        className: tT.x,
        "aria-expanded": l,
        children: (0, n.jsx)(r.E, {
            variant: "body-sm/medium",
            color: "none",
            children: l ? A.intl.string(A.t["6MwJo/"]) : A.intl.string(A.t.lBeKY2),
        }),
    });
}
var tk = l(148420);
function tR(e) {
    let { games: t, user: l, widgetType: i, ...a } = e,
        { registerItemRef: s, manageFocusOnDelete: r } = (0, Z.r)();
    return (0, n.jsx)("ul", {
        className: tk.h,
        children: t.map((e, t) =>
            (0, n.jsx)(
                "li",
                {
                    children: (0, n.jsx)(tw.A, {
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
function tP(e) {
    let { widgetType: t, allowEditing: l, disableInteraction: i = !1, games: a } = e,
        { getManageButtonForWidget: s } = (0, tS.r)(),
        r = s(t),
        { expanded: o, setExpanded: d } = tE(),
        c = o ? a : a.slice(0, 2),
        u = a.length > 2,
        m = (0, n.jsxs)(n.Fragment, {
            children: [
                (0, n.jsx)(tR, { ...e, games: c }),
                u && (0, n.jsx)(ty, { expanded: o, onClick: () => d((e) => !e) }),
            ],
        });
    return l && !i
        ? (0, n.jsxs)(n.Fragment, {
              children: [
                  (0, n.jsx)(tN, { widgetType: t, gameCount: a.length }),
                  (0, n.jsx)(Z.B, { emptyListFallbackRef: r, children: m }),
              ],
          })
        : m;
}
function t_(e) {
    let { user: t, widget: l, guildId: i, channelId: a, allowEditing: s, disableInteraction: r, ...o } = e;
    return (0, n.jsx)(J.A, {
        userId: t.id,
        widget: l,
        allowEditing: s,
        disableInteraction: r,
        ...o,
        children:
            l.games.length > 0
                ? (0, n.jsx)(tP, {
                      user: t,
                      widgetType: l.type,
                      games: l.games,
                      guildId: i,
                      channelId: a,
                      allowEditing: s,
                      disableInteraction: r,
                  })
                : (0, n.jsx)(tA, { widget: l }),
    });
}
function tL(e) {
    let { user: t, widget: l, guildId: i, channelId: a, allowEditing: s, disableInteraction: r, ...o } = e,
        d = l.games[0];
    return (0, n.jsx)(J.A, {
        userId: t.id,
        widget: l,
        allowEditing: s,
        disableInteraction: r,
        ...o,
        children:
            null != d
                ? (0, n.jsx)(tw.A, {
                      user: t,
                      widgetType: l.type,
                      game: d,
                      guildId: i,
                      channelId: a,
                      allowEditing: s,
                      disableInteraction: r,
                  })
                : (0, n.jsx)(tA, { widget: l }),
    });
}
var tD = l(793693);
function tO(e) {
    let { games: t, renderGame: l } = e;
    return (0, n.jsx)("ul", {
        className: tD.V,
        children: t.map((e, t) => (0, n.jsx)("li", { children: l(e, t) }, e.gameId)),
    });
}
var tG = l(675816),
    tM = l(201438),
    tF = l(10974),
    tU = l(858808),
    tX = l(365611),
    tH = l(900850);
function tV(e) {
    let { index: t, widgetType: l, game: i, coverImageUrl: a, iconImageUrl: r, gameName: o, children: d } = e,
        { manageFocusOnReorder: c } = (0, Z.r)(),
        u = s.useRef(null);
    return (0, n.jsx)(eS.mG, {
        index: t,
        itemId: i.gameId,
        listType: l,
        itemType: "GAME_COVER",
        itemPreviewProps: { imageSrc: a, iconSrc: r, gameName: o, getWidth: () => u.current?.offsetWidth },
        "aria-label": A.intl.formatToPlainString(A.t["0dR3gw"], { positionNumber: t + 1 }),
        onReorder: (e, t) => (0, W.Un)(l, e, t),
        onEnd: () => c(i.gameId),
        className: tH.kL,
        dropBeforeClassName: tH.A,
        dropAfterClassName: tH.Ze,
        draggingClassName: tH.Id,
        children: (0, n.jsx)("div", { ref: u, className: tH.An, children: d }),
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
            coverRef: d,
        } = e,
        { coverImageUrl: c, iconImageUrl: u, gameName: m, isLoading: g } = (0, tM.A)(t.gameId),
        { registerDragHandleRef: x } = (0, Z.r)(),
        f = a && !s,
        { isDragging: h } = (0, tG.V)((e) => ({ isDragging: e.isDragging() }));
    function I() {
        return (0, n.jsxs)(n.Fragment, {
            children: [
                (0, n.jsx)(tF.A, {
                    imageSrc: c,
                    iconSrc: u,
                    gameName: m,
                    gameId: t.gameId,
                    userId: l,
                    disableInteraction: s,
                    className: (null == c && null == u) || s ? void 0 : tX.iL,
                    hideTooltip: h,
                    coverRef: d,
                }),
                f && (0, n.jsx)(eS.jV, { buttonRef: x(t.gameId), className: tH.BU }),
                f && (0, n.jsx)(tU.A, { game: t, widgetType: i, className: tH.vS, onRemove: () => o?.(t.gameId) }),
            ],
        });
    }
    return g
        ? (0, n.jsx)("div", { className: tX.mD })
        : f
          ? (0, n.jsx)(tV, {
                widgetType: i,
                index: r ?? 0,
                game: t,
                coverImageUrl: c,
                iconImageUrl: u,
                gameName: m,
                children: I(),
            })
          : (0, n.jsx)("div", { className: tH.kL, children: I() });
}
function tK(e) {
    let { games: t, userId: l, widgetType: i, allowEditing: a, disableInteraction: s } = e,
        { registerItemRef: r, manageFocusOnDelete: o } = (0, Z.r)();
    return (0, n.jsx)(tO, {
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
function tW(e) {
    let { widgetType: t, allowEditing: l, disableInteraction: i = !1, games: a } = e,
        { getManageButtonForWidget: s } = (0, tS.r)(),
        r = s(t),
        { expanded: o, setExpanded: d } = tE(),
        c = o ? a : a.slice(0, 8),
        u = a.length > 8,
        m = (0, n.jsxs)(n.Fragment, {
            children: [
                (0, n.jsx)(tK, { ...e, games: c }),
                u && (0, n.jsx)(ty, { expanded: o, onClick: () => d((e) => !e) }),
            ],
        });
    return l && !i
        ? (0, n.jsxs)(n.Fragment, {
              children: [
                  (0, n.jsx)(tN, { widgetType: t, gameCount: a.length }),
                  (0, n.jsx)(Z.B, { emptyListFallbackRef: r, children: m }),
              ],
          })
        : m;
}
function tY(e) {
    let { user: t, widget: l, guildId: i, channelId: a, allowEditing: s, disableInteraction: r, ...o } = e;
    return (0, n.jsx)(J.A, {
        userId: t.id,
        widget: l,
        allowEditing: s,
        disableInteraction: r,
        ...o,
        children:
            l.games.length > 0
                ? (0, n.jsx)(tW, {
                      userId: t.id,
                      widgetType: l.type,
                      games: l.games,
                      guildId: i,
                      channelId: a,
                      allowEditing: s,
                      disableInteraction: r,
                  })
                : (0, n.jsx)(tA, { widget: l }),
    });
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
                ? (0, n.jsx)(tW, {
                      userId: t.id,
                      widgetType: l.type,
                      games: l.games,
                      guildId: i,
                      channelId: a,
                      allowEditing: s,
                      disableInteraction: r,
                  })
                : (0, n.jsx)(tA, { widget: l }),
    });
}
var tq = l(646514),
    tJ = l(875620);
function tQ(e) {
    let { gameId: t, userId: l, onClick: a } = e,
        { coverImageUrl: s, iconImageUrl: r, gameName: d, isLoading: c } = (0, tM.A)(t),
        u = (0, i.bG)([tI.A], () => tI.A.suggestedFetchIsLoading),
        m = A.intl.formatToPlainString(A.t["3mb1s5"], { game: d });
    return c || u
        ? (0, n.jsx)("div", { className: tX.mD })
        : (0, n.jsx)(D.m, {
              text: m,
              ariaHidden: !0,
              children: (0, n.jsxs)(o.D, {
                  className: tJ.c9,
                  onClick: a,
                  "aria-label": m,
                  children: [
                      (0, n.jsx)(tF.A, {
                          className: tJ.Iv,
                          imageSrc: s,
                          iconSrc: r,
                          gameName: d,
                          gameId: t,
                          userId: l,
                          disableInteraction: !0,
                      }),
                      (0, n.jsx)(eO.PlusLargeIcon, { size: "md", className: tJ.Xv, color: tq.A.colors.WHITE }),
                  ],
              }),
          });
}
function t$(e) {
    let { userId: t, widgetType: l, ...i } = e,
        { games: a, onAddGame: r } = (0, tm.S)(l),
        { setExpanded: o } = tE(),
        { trackUserProfileEditAction: d } = (0, K.NJ)(),
        c = s.useCallback(
            (e) => {
                (r(e),
                    o(!0),
                    (0, W.ew)({ widgetType: l, game: { gameId: e } }),
                    d({ action: "GAME_ADDED", gameId: e, widgetEdited: l }));
            },
            [r, l, d, o],
        );
    return (0, n.jsx)(eG.A, {
        ...i,
        children: (0, n.jsx)("ul", {
            className: tJ.Vg,
            children: a.map((e) => {
                let { gameId: l } = e;
                return (0, n.jsx)("li", { children: (0, n.jsx)(tQ, { onClick: () => c(l), userId: t, gameId: l }) }, l);
            }),
        }),
    });
}
var tZ = l(870961);
function t0(e) {
    let { widget: t, ...l } = e;
    switch (t.type) {
        case _.x.FAVORITE_GAMES:
            return (0, n.jsx)(tL, { widget: t, ...l });
        case _.x.CURRENT_GAMES:
            return (0, n.jsx)(t_, { widget: t, ...l });
        case _.x.WANT_TO_PLAY_GAMES:
            return (0, n.jsx)(tz, { widget: t, ...l });
        case _.x.PLAYED_GAMES:
            return (0, n.jsx)(tY, { widget: t, ...l });
        default:
            return null;
    }
}
function t1(e) {
    let { widget: t, user: l, allowEditing: i, disableInteraction: a, ...r } = e,
        { setExpanded: o } = tE(),
        { shouldShowSuggestions: d, handleDismissSuggestions: c } = (function (e) {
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
        m = u && d,
        g = (0, W.L)(t),
        x = (0, W.FM)(t, { showEditingControls: u }),
        f = (0, W.uA)(t),
        h = 1 === (0, W.cv)(t.type);
    return (0, n.jsx)(t0, {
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
                          tf,
                          { disabled: f, widgetType: t.type, widget: t, onAddGame: () => o(!0) },
                          `${t.type}-browse-games-popout`,
                      ),
                  ]
                : void 0,
        trailingContent: m && (0, n.jsx)(t$, { userId: l.id, widgetType: t.type, onDismiss: c, className: tZ.r }),
        ...r,
    });
}
function t8(e) {
    let { widget: t, ...l } = e;
    return (0, n.jsx)(tj, { widgetType: t.type, children: (0, n.jsx)(t1, { widget: t, ...l }) });
}
function t5(e) {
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
function t2(e) {
    let { widget: t, ...l } = e;
    return t instanceof w.R
        ? (0, n.jsx)(t5, { widget: t, ...l })
        : (0, T.fu)(t)
          ? (0, n.jsx)(t8, { widget: t, ...l })
          : t instanceof S.kM
            ? (0, n.jsx)(tl, { widget: t, ...l })
            : null;
}
