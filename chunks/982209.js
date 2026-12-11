l.d(t, { u: () => t7 });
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
    en = l(341923),
    ei = l(627894),
    ea = l(956050),
    es = l(132319),
    er = l(311043),
    eo = l(195880),
    ec = l(958805),
    ed = l(219222),
    eu = l(288366),
    em = l(518477),
    eg = l(696016);
function ex(e, t) {
    let { trackUserProfileEditAction: l } = (0, B.NJ)();
    return s.useCallback(() => {
        ((0, ed._V)(e),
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
    eb = l(285796),
    eA = l(404760),
    ev = l(936026);
function eC(e) {
    let { value: t, isPlaceholder: l = !1 } = e;
    return (0, n.jsx)(r.E, {
        variant: "body-sm/medium",
        color: "text-overlay-light",
        className: R()(ev.Qw, { [ev.qf]: l }),
        children: (0, n.jsx)(ep.A, { children: t }),
    });
}
function eN(e) {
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
            className: R()(eA.kL, eA.oE, ev.ZZ),
            children: [
                (0, n.jsx)(ej.w, {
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
                        className: R()(ev.$, ev.TG),
                        children: [
                            "" === l.trim()
                                ? (0, n.jsx)(eC, { value: x, isPlaceholder: !0 })
                                : (0, n.jsx)(eC, { value: l }),
                            (0, n.jsx)(eE.PencilIcon, { size: "xxs", color: "currentColor", className: ev.wz }),
                        ],
                    }),
                    placeholder: x,
                    label: A.intl.string(A.t.PDnM11),
                    maxLength: 200,
                }),
                c &&
                    "" !== u &&
                    (0, n.jsx)(o.D, {
                        className: ev.mt,
                        "aria-label": A.intl.string(A.t.VkKicb),
                        tabIndex: -1,
                        onMouseDown: (e) => e.preventDefault(),
                        onClick: f,
                        children: (0, n.jsx)(eb.CircleXIcon, { size: "xs", color: "currentColor", "aria-hidden": !0 }),
                    }),
            ],
        })
    );
}
function ew(e) {
    let { title: t, gameName: l } = e,
        i = t?.trim() ?? "",
        a = "" !== i,
        s = a ? i : l;
    return null == s || "" === s
        ? null
        : (0, n.jsxs)("span", {
              className: ev.Vh,
              children: [
                  (0, n.jsx)("span", { className: ev.$, children: (0, n.jsx)(eC, { value: s }) }),
                  a &&
                      null != l &&
                      "" !== l &&
                      (0, n.jsx)(r.E, {
                          variant: "body-xs/medium",
                          color: "text-overlay-light",
                          className: ev.W$,
                          children: (0, n.jsx)(ep.A, { children: l }),
                      }),
              ],
          });
}
function eS(e) {
    let { clipId: t, title: l, gameName: i, allowEditing: a, onEditingChange: s } = e;
    return a
        ? (0, n.jsx)(eN, { clipId: t, title: l ?? "", onEditingChange: s })
        : (0, n.jsx)(ew, { title: l, gameName: i });
}
var eT = l(621466),
    ey = l(451395),
    ek = l(241326);
function eR(e, t) {
    let { trackUserProfileEditAction: l } = (0, B.NJ)();
    return s.useCallback(() => {
        ((0, W.mC)(e),
            Q.O.announce(A.intl.string(A.t.zyPNb3)),
            l({ action: "CLIP_REMOVED", widgetEdited: _.x.CLIPS_GALLERY, gameId: t }));
    }, [t, l, e]);
}
function eP(e) {
    let { widgetClipId: t, gameId: l, className: i } = e,
        a = eR(t, l);
    return (0, n.jsx)(ee, {
        widgetClipId: t,
        label: A.intl.string(A.t.ib6Mgx),
        icon: ek.TrashIcon,
        onClick: a,
        className: i,
    });
}
function e_(e) {
    let { widgetClipId: t, gameId: l } = e,
        i = eR(t, l),
        a = A.intl.string(A.t.ib6Mgx);
    return (0, n.jsx)(D.m, {
        text: a,
        ariaHidden: !0,
        children: (0, n.jsx)(O.K, {
            "aria-label": a,
            icon: ek.TrashIcon,
            size: "sm",
            variant: "overlay-secondary",
            onClick: i,
        }),
    });
}
var eL = l(233002);
function eD(e) {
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
        E = R()(eL.n_, { [eL.Gf]: i }),
        b = (0, n.jsxs)(n.Fragment, {
            children: [
                (0, n.jsxs)(o.D, {
                    innerRef: m(t.key),
                    className: R()(eL.Vs, { [eL.wH]: i }),
                    "aria-pressed": i,
                    "aria-label": A.intl.formatToPlainString(A.t.zrtAwA, { clipNumber: l + 1 }),
                    onClick: () => a(t.key),
                    children: [
                        (0, n.jsx)(eI.A, { item: t, ringSize: "sm", className: eL.nC }),
                        (0, n.jsx)("svg", {
                            className: eL.hN,
                            "aria-hidden": !0,
                            children: (0, n.jsx)("rect", { className: eL.nI }),
                        }),
                        "uploading" !== t.status &&
                            (0, n.jsx)("div", {
                                className: eL.sY,
                                "aria-hidden": !0,
                                children: (0, n.jsx)("div", {
                                    className: eL.DD,
                                    children: (0, n.jsx)("div", {
                                        ref: i && !u ? d : void 0,
                                        className: R()(eL.pP, { [eL.yn]: u }),
                                    }),
                                }),
                            }),
                    ],
                }),
                j && (0, n.jsx)(ey.jV, { buttonRef: g(t.key), className: eL.BU }),
            ],
        });
    return (0, n.jsxs)("li", {
        ref: h,
        className: eL.NI,
        children: [
            p
                ? (0, n.jsx)(ey.mG, {
                      index: l,
                      itemId: t.key,
                      listType: _.x.CLIPS_GALLERY,
                      itemType: "WIDGET_CLIP",
                      itemPreviewProps: { item: t, getWidth: () => h.current?.offsetWidth },
                      "aria-label": A.intl.formatToPlainString(A.t.P9nKjJ, { positionNumber: l + 1 }),
                      onReorder: I,
                      onEnd: () => x(t.key),
                      canDrag: j,
                      className: eL.oE,
                      dropBeforeClassName: eL.A,
                      dropAfterClassName: eL.Ze,
                      draggingClassName: eL.Id,
                      children: b,
                  })
                : b,
            r &&
                ("uploading" === t.status
                    ? (0, n.jsx)(ef, { widgetClipId: t.key, gameId: t.gameId, className: E })
                    : (0, n.jsx)(eP, { widgetClipId: t.key, gameId: t.gameId, className: E })),
        ],
    });
}
function eO(e) {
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
            className: R()(eL.Xm, { [eL.Hu]: d }),
            style: { "--custom-clips-filmstrip-slots": 4 },
            onAnimationEnd: d
                ? function (e) {
                      ((0, eT.vq)(e.target) && e.target.classList.contains(eL.n_)) || u(!1);
                  }
                : void 0,
            children: t.map((e, t) =>
                (0, n.jsx)(
                    eD,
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
var eG = l(798108),
    eM = l(663341),
    eF = l(224360),
    eU = l(335978);
function eX(e) {
    let { clip: t, onAddClip: l } = e,
        i = A.intl.formatToPlainString(A.t.gPRdVj, { clipName: t.name ?? t.applicationName }),
        a = s.useCallback(() => l(t), [t, l]);
    return (0, n.jsx)(D.m, {
        text: i,
        ariaHidden: !0,
        children: (0, n.jsxs)(o.D, {
            className: eU.Vs,
            "aria-label": i,
            onClick: a,
            children: [
                (0, n.jsx)("img", { src: t.thumbnail, alt: "", className: eU.xn, loading: "lazy" }),
                (0, n.jsx)(eM.PlusLargeIcon, { size: "sm", color: "currentColor", className: eU.Xv }),
            ],
        }),
    });
}
function eH(e) {
    let { clips: t, onAddClip: l, ...i } = e;
    return (0, n.jsx)(eF.A, {
        ...i,
        children: (0, n.jsx)("ul", {
            className: eU.p_,
            children: t.map((e) =>
                (0, n.jsx)("li", { className: eU.NI, children: (0, n.jsx)(eX, { clip: e, onAddClip: l }) }, e.id),
            ),
        }),
    });
}
var eV = l(113494),
    eK = l(782134),
    eB = l(893007),
    eW = l(358618),
    eY = l(983851),
    ez = l(729475),
    eq = l(853390),
    eJ = l(230972),
    eQ = l(575943);
let e$ = ["timeupdate", "seeked", "durationchange"];
function eZ(e) {
    let t = Number.isFinite(e) && e > 0 ? Math.floor(e) : 0,
        l = Math.floor(t / 60);
    return `${l}:${(t % 60).toString().padStart(2, "0")}`;
}
function e0(e) {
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
        for (let t of (l(), e$)) e.addEventListener(t, l);
        return () => {
            for (let t of e$) e.removeEventListener(t, l);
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
        className: eQ.ne,
        children: [
            (0, n.jsx)(D.m, {
                text: w,
                ariaHidden: !0,
                children: (0, n.jsx)(O.K, {
                    "aria-label": w,
                    icon: l ? eV.PauseIcon : eK.PlayIcon,
                    size: "sm",
                    variant: "overlay-secondary",
                    onClick: i,
                }),
            }),
            (0, n.jsxs)(r.E, {
                variant: "body-xs/medium",
                color: "text-overlay-light",
                className: eQ.kB,
                children: [eZ(d), " / ", eZ(m)],
            }),
            (0, n.jsx)(eB.A, {
                value: d,
                maxValue: Math.max(m, 1),
                disabled: 0 === m,
                onChange: b,
                hideTooltip: !0,
                "aria-label": A.intl.string(A.t["1c1np/"]),
                formatValue: (e) =>
                    A.intl.formatToPlainString(A.t.bnnNER, { elapsed: (0, eq.Ar)(e), duration: (0, eq.Ar)(m) }),
            }),
            (0, n.jsxs)("div", {
                className: eQ.pD,
                onMouseEnter: () => p(!0),
                onMouseLeave: () => p(!1),
                onFocus: () => E(!0),
                onBlur: N,
                children: [
                    (0, n.jsx)(O.K, {
                        "aria-label": S,
                        icon: a ? eW.VoiceXIcon : eY.VoiceNormalIcon,
                        size: "sm",
                        variant: "overlay-secondary",
                        onClick: C,
                    }),
                    (0, n.jsx)("div", {
                        className: R()(eQ.MQ, { [eQ.Jr]: I || j }),
                        children: (0, n.jsx)(eB.A, {
                            value: a ? 0 : Math.round(100 * x),
                            step: 10,
                            onChange: (e) => v(e / 100),
                            hideTooltip: !0,
                            "aria-label": A.intl.string(eJ.default.XiLvuG),
                            formatValue: (e) => A.intl.formatToPlainString(eJ.default["5L6uDs"], { percent: e }),
                        }),
                    }),
                ],
            }),
            (0, n.jsx)(D.m, {
                text: T,
                ariaHidden: !0,
                children: (0, n.jsx)(O.K, {
                    "aria-label": T,
                    icon: ez.FullscreenEnterIcon,
                    size: "sm",
                    variant: "overlay-secondary",
                    onClick: c,
                }),
            }),
        ],
    });
}
var e1 = l(769015),
    e8 = l(409626),
    e2 = l(692969),
    e5 = l(207803),
    e6 = l(485745),
    e7 = l(308766);
function e3(e) {
    let { gameId: t, game: l, userId: i, className: a } = e,
        r = (0, e6.A)(),
        c = (0, e2.A)({
            location: "WidgetClipGameIcon",
            applicationId: t,
            source: e8.GameProfileSources.UserProfile,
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
        m = (0, n.jsx)(e1.A, { game: l, size: e1.M.SMALL, allowUnknownGameIcon: !1, className: e7.K });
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
                      className: R()(e7.v, a),
                      "aria-label": A.intl.formatToPlainString(A.t["8QLQB+"], { gameName: u }),
                      onClick: d,
                      children: m,
                  }),
    });
}
var e9 = l(558285),
    e4 = l(608857),
    te = l(716112);
let tt = [];
function tl(e) {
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
function tn() {
    return (0, n.jsx)("div", {
        className: te.p$,
        children: (0, n.jsx)(r.E, {
            variant: "body-xs/normal",
            color: "text-subtle",
            children: A.intl.format(A.t.FEcbkU, { maxClips: 4 }),
        }),
    });
}
function ti(e) {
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
            (c = (0, i.yK)([er.A], () => t.map((e) => er.A.getGame(e.applicationId) ?? null), [t])),
            s.useMemo(() => {
                let e = new Set();
                for (let t of d.clips) null != t.localClipId && e.add(t.localClipId);
                return t
                    .filter((t, l) => !e.has(t.id) && !!(0, eu.A)(t, c[l] ?? null, r))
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
                : tt,
        [ep],
    );
    (0, V.x)(eA);
    let [ev] = s.useState(() => k.length >= 3),
        [eC, eN] = s.useState(!1),
        ew = z(d.type),
        eT = ep && !ew && ev && !eC && k.length > 0,
        ey = s.useCallback(() => {
            (eN(!0), $({ action: "DISMISS_SUGGESTED_CLIPS", widgetEdited: _.x.CLIPS_GALLERY }));
        }, [$]),
        ek = s.useCallback(
            (e) => {
                (O(e), S(!1), e !== G?.key && Q({ action: "SELECT_CLIP", widgetType: _.x.CLIPS_GALLERY }));
            },
            [G?.key, Q],
        ),
        eR = s.useMemo(() => (!0 === g ? [] : y.filter(e4.K)), [y, g]),
        eP = null != G ? eR.findIndex((e) => e.key === G.key) : -1,
        eL = s.useCallback(() => {
            eP < 0 ||
                (Q({ action: "PRESS_PLAY_CLIP", widgetType: _.x.CLIPS_GALLERY }),
                (0, e9.A)({ clips: eR, startingIndex: eP }));
        }, [eR, eP, Q]),
        eD = s.useCallback(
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
        eU = s.useCallback((e) => {
            (e?.style.removeProperty("transform"), (eM.current = e));
        }, []),
        eX = s.useCallback(() => {
            if (eP < 0) return;
            let e = eR[(eP + 1) % eR.length];
            null != e && O(e.key);
        }, [eR, eP]),
        eV = G?.status === "saved" || G?.status === "pending",
        eK = eV ? G.gameId : null,
        { gameId: eB, gameRecord: eW, isLoading: eY } = (0, K.Ay)(eK),
        ez = (0, i.bG)([a.A], () => null != eK && a.A.isFetchingApplication(eK), [eK]),
        eq = eV && null != G.title && "" !== G.title.trim(),
        eJ = eV && (Z || eq || null != eW || (null != eB ? eY : ez)),
        eQ = eP >= 0,
        e$ = eP >= 0 && !b && I,
        eZ = (e$ || f) && !C && !w,
        e1 = s.useCallback(() => v.current?.querySelector("video"), [v]),
        e8 = s.useCallback(() => {
            eZ ? S(!0) : (S(!1), e$ || h(!0));
        }, [e$, eZ]),
        [e2, e5] = s.useState(!1),
        [e6, e7] = s.useState(!1),
        ti = s.useRef(void 0),
        ta = s.useRef(eZ);
    s.useLayoutEffect(() => {
        ta.current = eZ;
    }, [eZ]);
    let ts = C || (e2 && !(e6 && eZ)),
        [tr, to] = s.useState(!1);
    s.useEffect(() => {
        if (!I || tr) return;
        let e = window.setTimeout(() => to(!0), 300);
        return () => window.clearTimeout(e);
    }, [tr, I]);
    let tc = G?.key,
        [td, tu] = s.useState(tc),
        [tm, tg] = s.useState(tc);
    (tc !== tm && (tg(tc), tu(tc)),
        s.useEffect(() => {
            if (!tr || null == tc || td !== tc) return;
            let e = window.setTimeout(() => tu(void 0), 2500);
            return () => window.clearTimeout(e);
        }, [tr, tc, td]));
    let tx = ts || (tr && null != tc && td === tc),
        tf = s.useCallback(() => {
            (window.clearTimeout(ti.current), ta.current && (ti.current = window.setTimeout(() => e7(!0), 3e3)));
        }, []),
        th = s.useCallback(() => {
            (e5(!0), e7(!1), tf());
        }, [tf]);
    s.useEffect(
        () => (eZ ? (tf(), () => window.clearTimeout(ti.current)) : void window.clearTimeout(ti.current)),
        [eZ, tf],
    );
    let tI = s.useCallback(() => {
            (e5(!0),
                e7(!1),
                tf(),
                eP < 0 ||
                    e$ ||
                    (T.current = window.setTimeout(() => {
                        (h(!0), Q({ action: "HOVER_PLAY_CLIP", widgetType: _.x.CLIPS_GALLERY }));
                    }, 150)));
        }, [e$, eP, tf, Q]),
        tp = s.useCallback(() => {
            (e5(!1), e7(!1), window.clearTimeout(ti.current), window.clearTimeout(T.current), h(!1));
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
                        (0, ed.yf)(n, i),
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
                                let c = new File([i], "clip.mp4", { type: "video/mp4" }),
                                    d = await ec.A.uploadWidgetClip(c, {
                                        onProgress: (e) => (0, ed.Fj)(t, e),
                                        signal: n.signal,
                                    });
                                if (!(0, W.WX)(t, d)) return;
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
                                (0, ed.cG)(t);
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
        widget: d,
        allowEditing: m,
        disableInteraction: g,
        headerTitle: (0, W.L)(d),
        headerSubtitle: Z && !ee ? A.intl.format(A.t.pb2Was, { numClips: 4 }) : void 0,
        headerActionButtons: ef ? [(0, n.jsx)(tl, { onClick: tb, isFull: ex }, "clips-gallery-add-clip")] : void 0,
        trailingContent:
            eT &&
            (0, n.jsx)("div", {
                className: te.$k,
                children: (0, n.jsx)(eH, { clips: k, onAddClip: tE, onDismiss: ey }),
            }),
        ...x,
        children:
            null != G
                ? (0, n.jsxs)("div", {
                      className: te.nV,
                      children: [
                          (0, n.jsxs)("div", {
                              ref: v,
                              className: te.aM,
                              onMouseEnter: tI,
                              onMouseLeave: tp,
                              onPointerMove: th,
                              onPointerDown: th,
                              children: [
                                  (0, n.jsx)("div", {
                                      className: te.PP,
                                      children: (0, n.jsx)(eI.A, {
                                          item: G,
                                          ringSize: "lg",
                                          isPlaying: eZ,
                                          isMuted: j,
                                          modalKey: (0, q.n1)(u.id, x.guildId),
                                          onEnded: eR.length > 1 && !e2 ? eX : void 0,
                                          onProgress: eF,
                                          className: te.VH,
                                      }),
                                  }),
                                  eP >= 0 &&
                                      !C &&
                                      (0, n.jsx)(o.D, {
                                          className: te.Hf,
                                          "aria-label": A.intl.string(eZ ? A.t.ZcgDJX : A.t.RscU7I),
                                          onClick: e8,
                                          tabIndex: -1,
                                          "aria-hidden": !0,
                                      }),
                                  Z &&
                                      "uploading" === G.status &&
                                      (0, n.jsx)(eh, { widgetClipId: G.key, gameId: G.gameId, className: te.MY }),
                                  eJ &&
                                      (0, n.jsx)(eG.A, {
                                          placement: "top",
                                          backdropClassName: R()(te.Aq, { [te.oo]: !tx }),
                                          children: (0, n.jsxs)("div", {
                                              className: te.mY,
                                              children: [
                                                  (0, n.jsxs)("div", {
                                                      className: R()(te.nh, { [te.pu]: !tx }),
                                                      children: [
                                                          null != eW &&
                                                              (0, n.jsx)(e3, {
                                                                  gameId: G.gameId,
                                                                  game: eW,
                                                                  userId: u.id,
                                                                  className: te.AT,
                                                              }),
                                                          (0, n.jsx)(eS, {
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
                                                          className: R()(te.Nv, te.ME, { [te.Om]: ts && !C }),
                                                          children: (0, n.jsx)(e_, {
                                                              widgetClipId: G.key,
                                                              gameId: G.gameId,
                                                          }),
                                                      }),
                                              ],
                                          }),
                                      }),
                                  eQ &&
                                      (0, n.jsx)(eG.A, {
                                          className: R()(te.ME, { [te.Om]: ts }),
                                          children: (0, n.jsx)(e0, {
                                              getVideo: e1,
                                              isPlaying: eZ,
                                              onTogglePlaying: e8,
                                              isMuted: j,
                                              onMutedChange: eD,
                                              onFullscreen: eL,
                                          }),
                                      }),
                              ],
                          }),
                          ej &&
                              (0, n.jsx)(eO, {
                                  items: y,
                                  selectedKey: G.key,
                                  onSelect: ek,
                                  allowEditing: Z,
                                  progressBarRef: eU,
                                  isSelectedProgressFull: eP < 0,
                                  animatesEntrance: eE && !b,
                              }),
                      ],
                  })
                : (0, n.jsx)(tn, {}),
    });
}
var ta = l(896170),
    ts = l(265872),
    tr = l(305866),
    to = l(873200),
    tc = l(778747),
    td = l(321108),
    tu = l(106191),
    tm = l(404277),
    tg = l(939200),
    tx = l(813832),
    tf = l(67710);
function th(e) {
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
        } = (0, tg.R)({ surface: tc.K.PROFILE_WIDGET, query: u }),
        j = u.trim().length > 0,
        { gameIds: E, onAddGame: b } = (0, tx.S)(t),
        v = (0, td.A)(E),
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
                    className: tf.mN,
                    children: [
                        null != t &&
                            (0, n.jsx)(tu.A, {
                                game: { id: t, icon: l?.icon },
                                iconClassName: tf.DG,
                                withBackground: !0,
                            }),
                        (0, n.jsx)(r.E, {
                            variant: "body-md/medium",
                            color: "currentColor",
                            lineClamp: 1,
                            className: tf.EF,
                            children: e.label,
                        }),
                        (0, n.jsx)(tm.A, { platforms: l?.platformAvailability }),
                    ],
                });
            },
            [w],
        ),
        T = s.useCallback((e) => e, []),
        y = s.useMemo(() => ({ ...f, threshold: ta.Ht.rankings.CONTAINS, keys: ["label"] }), [f]),
        k = s.useCallback((e) => (j || "" === e.trim() ? N.length : (0, ta.Ht)(N, e, y).length), [j, N, y]),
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
    return (0, n.jsx)(ts.Y, {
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
            return (0, n.jsx)(tr.l, {
                className: tf.C2,
                "aria-label": A.intl.string(A.t.uqw8wK),
                children: (0, n.jsxs)(to.iS, {
                    selectionMode: "single",
                    value: null,
                    onSelectionChange: (e) => {
                        null != e && (C(e), t(), p());
                    },
                    options: N,
                    matchSorterOptions: y,
                    customMatchSorter: j ? T : void 0,
                    children: [
                        (0, n.jsx)(to.a3, {
                            label: A.intl.string(A.t["5h0QOP"]),
                            hideLabel: !0,
                            placeholder: A.intl.string(A.t["5h0QOP"]),
                            autoFocus: !0,
                            onQueryChange: R,
                        }),
                        (0, n.jsx)(to.X2, { maxVisibleItems: 7, renderListItem: S }),
                    ],
                }),
            });
        },
        children: (e) => a(e),
    });
}
function tI(e) {
    let { disabled: t, ...l } = e,
        i = s.useRef(null);
    return (0, n.jsx)(th, {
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
function tp(e) {
    let t = s.useRef(null);
    return (0, n.jsx)(th, {
        targetElementRef: t,
        position: "right",
        align: "top",
        ...e,
        children: (e) =>
            (0, n.jsx)(o.D, {
                innerRef: t,
                className: tf.cV,
                "aria-label": A.intl.string(A.t.PYyENc),
                ...e,
                children: (0, n.jsx)(eM.PlusLargeIcon, { color: "currentColor" }),
            }),
    });
}
var tj = l(61881);
let tE = s.createContext(null);
function tb(e) {
    let { widgetType: t, children: l } = e,
        a = (0, i.bG)([tj.A], () => {
            let e = tj.A.getPendingWidgets();
            if (null == e) return !1;
            let l = e.find((e) => e.type === t);
            if (null == l) return !1;
            let n = (0, W.cv)(t);
            return l.games.length > n;
        }),
        [r, o] = s.useState(a),
        c = s.useMemo(() => ({ expanded: r, setExpanded: o }), [r]);
    return (0, n.jsx)(tE.Provider, { value: c, children: l });
}
function tA() {
    let e = s.useContext(tE);
    if (null == e)
        throw Error("useGameWidgetExpandCollapse must be used within a GameWidgetExpandCollapseContextProvider");
    return e;
}
var tv = l(67438);
function tC(e) {
    let { widget: t } = e,
        l = (0, W.cv)(t.type),
        i = 1 === l,
        a = i ? A.intl.string(A.t["3FdPBT"]) : A.intl.format(A.t.W8K2GH, { maxGames: l });
    return (0, n.jsxs)("div", {
        className: i ? tv.O : tv.k,
        children: [
            i && (0, n.jsx)(tp, { widget: t, widgetType: t.type }),
            (0, n.jsx)(r.E, { variant: "body-xs/normal", color: "text-subtle", children: a }),
        ],
    });
}
var tN = l(683071),
    tw = l(312252);
function tS(e) {
    let { widgetType: t, gameCount: l } = e,
        i = (0, W.cv)(t);
    return l <= i
        ? null
        : (0, n.jsx)("div", {
              className: tw.l,
              children: (0, n.jsx)(tN.w, {
                  type: "warning",
                  message: A.intl.formatToPlainString(A.t.Rv3wYq, { maxGames: i }),
                  role: "alert",
              }),
          });
}
var tT = l(958479),
    ty = l(192),
    tk = l(954165);
function tR(e) {
    let { onClick: t, expanded: l } = e;
    return (0, n.jsx)(o.D, {
        onClick: t,
        className: tk.x,
        "aria-expanded": l,
        children: (0, n.jsx)(r.E, {
            variant: "body-sm/medium",
            color: "none",
            children: l ? A.intl.string(A.t["6MwJo/"]) : A.intl.string(A.t.lBeKY2),
        }),
    });
}
var tP = l(148420);
function t_(e) {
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
function tL(e) {
    let { widgetType: t, allowEditing: l, disableInteraction: i = !1, games: a } = e,
        { getManageButtonForWidget: s } = (0, ty.r)(),
        r = s(t),
        { expanded: o, setExpanded: c } = tA(),
        d = o ? a : a.slice(0, 2),
        u = a.length > 2,
        m = (0, n.jsxs)(n.Fragment, {
            children: [
                (0, n.jsx)(t_, { ...e, games: d }),
                u && (0, n.jsx)(tR, { expanded: o, onClick: () => c((e) => !e) }),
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
function tD(e) {
    let { user: t, widget: l, guildId: i, channelId: a, allowEditing: s, disableInteraction: r, ...o } = e;
    return (0, n.jsx)(J.A, {
        userId: t.id,
        widget: l,
        allowEditing: s,
        disableInteraction: r,
        ...o,
        children:
            l.games.length > 0
                ? (0, n.jsx)(tL, {
                      user: t,
                      widgetType: l.type,
                      games: l.games,
                      guildId: i,
                      channelId: a,
                      allowEditing: s,
                      disableInteraction: r,
                  })
                : (0, n.jsx)(tC, { widget: l }),
    });
}
function tO(e) {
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
                : (0, n.jsx)(tC, { widget: l }),
    });
}
var tG = l(793693);
function tM(e) {
    let { games: t, renderGame: l } = e;
    return (0, n.jsx)("ul", {
        className: tG.V,
        children: t.map((e, t) => (0, n.jsx)("li", { children: l(e, t) }, e.gameId)),
    });
}
var tF = l(675816),
    tU = l(201438),
    tX = l(10974),
    tH = l(858808),
    tV = l(365611),
    tK = l(900850);
function tB(e) {
    let { index: t, widgetType: l, game: i, coverImageUrl: a, iconImageUrl: r, gameName: o, children: c } = e,
        { manageFocusOnReorder: d } = (0, Z.r)(),
        u = s.useRef(null);
    return (0, n.jsx)(ey.mG, {
        index: t,
        itemId: i.gameId,
        listType: l,
        itemType: "GAME_COVER",
        itemPreviewProps: { imageSrc: a, iconSrc: r, gameName: o, getWidth: () => u.current?.offsetWidth },
        "aria-label": A.intl.formatToPlainString(A.t["0dR3gw"], { positionNumber: t + 1 }),
        onReorder: (e, t) => (0, W.Un)(l, e, t),
        onEnd: () => d(i.gameId),
        className: tK.kL,
        dropBeforeClassName: tK.A,
        dropAfterClassName: tK.Ze,
        draggingClassName: tK.Id,
        children: (0, n.jsx)("div", { ref: u, className: tK.An, children: c }),
    });
}
function tW(e) {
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
        { coverImageUrl: d, iconImageUrl: u, gameName: m, isLoading: g } = (0, tU.A)(t.gameId),
        { registerDragHandleRef: x } = (0, Z.r)(),
        f = a && !s,
        { isDragging: h } = (0, tF.V)((e) => ({ isDragging: e.isDragging() }));
    function I() {
        return (0, n.jsxs)(n.Fragment, {
            children: [
                (0, n.jsx)(tX.A, {
                    imageSrc: d,
                    iconSrc: u,
                    gameName: m,
                    gameId: t.gameId,
                    userId: l,
                    disableInteraction: s,
                    className: (null == d && null == u) || s ? void 0 : tV.iL,
                    hideTooltip: h,
                    coverRef: c,
                }),
                f && (0, n.jsx)(ey.jV, { buttonRef: x(t.gameId), className: tK.BU }),
                f && (0, n.jsx)(tH.A, { game: t, widgetType: i, className: tK.vS, onRemove: () => o?.(t.gameId) }),
            ],
        });
    }
    return g
        ? (0, n.jsx)("div", { className: tV.mD })
        : f
          ? (0, n.jsx)(tB, {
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
    return (0, n.jsx)(tM, {
        games: t,
        renderGame: (e, t) =>
            (0, n.jsx)(tW, {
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
function tz(e) {
    let { widgetType: t, allowEditing: l, disableInteraction: i = !1, games: a } = e,
        { getManageButtonForWidget: s } = (0, ty.r)(),
        r = s(t),
        { expanded: o, setExpanded: c } = tA(),
        d = o ? a : a.slice(0, 8),
        u = a.length > 8,
        m = (0, n.jsxs)(n.Fragment, {
            children: [
                (0, n.jsx)(tY, { ...e, games: d }),
                u && (0, n.jsx)(tR, { expanded: o, onClick: () => c((e) => !e) }),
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
                ? (0, n.jsx)(tz, {
                      userId: t.id,
                      widgetType: l.type,
                      games: l.games,
                      guildId: i,
                      channelId: a,
                      allowEditing: s,
                      disableInteraction: r,
                  })
                : (0, n.jsx)(tC, { widget: l }),
    });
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
                ? (0, n.jsx)(tz, {
                      userId: t.id,
                      widgetType: l.type,
                      games: l.games,
                      guildId: i,
                      channelId: a,
                      allowEditing: s,
                      disableInteraction: r,
                  })
                : (0, n.jsx)(tC, { widget: l }),
    });
}
var tQ = l(646514),
    t$ = l(875620);
function tZ(e) {
    let { gameId: t, userId: l, onClick: a } = e,
        { coverImageUrl: s, iconImageUrl: r, gameName: c, isLoading: d } = (0, tU.A)(t),
        u = (0, i.bG)([tj.A], () => tj.A.suggestedFetchIsLoading),
        m = A.intl.formatToPlainString(A.t["3mb1s5"], { game: c });
    return d || u
        ? (0, n.jsx)("div", { className: tV.mD })
        : (0, n.jsx)(D.m, {
              text: m,
              ariaHidden: !0,
              children: (0, n.jsxs)(o.D, {
                  className: t$.c9,
                  onClick: a,
                  "aria-label": m,
                  children: [
                      (0, n.jsx)(tX.A, {
                          className: t$.Iv,
                          imageSrc: s,
                          iconSrc: r,
                          gameName: c,
                          gameId: t,
                          userId: l,
                          disableInteraction: !0,
                      }),
                      (0, n.jsx)(eM.PlusLargeIcon, { size: "md", className: t$.Xv, color: tQ.A.colors.WHITE }),
                  ],
              }),
          });
}
function t0(e) {
    let { userId: t, widgetType: l, ...i } = e,
        { games: a, onAddGame: r } = (0, tx.S)(l),
        { setExpanded: o } = tA(),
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
    return (0, n.jsx)(eF.A, {
        ...i,
        children: (0, n.jsx)("ul", {
            className: t$.Vg,
            children: a.map((e) => {
                let { gameId: l } = e;
                return (0, n.jsx)("li", { children: (0, n.jsx)(tZ, { onClick: () => d(l), userId: t, gameId: l }) }, l);
            }),
        }),
    });
}
var t1 = l(870961);
function t8(e) {
    let { widget: t, ...l } = e;
    switch (t.type) {
        case _.x.FAVORITE_GAMES:
            return (0, n.jsx)(tO, { widget: t, ...l });
        case _.x.CURRENT_GAMES:
            return (0, n.jsx)(tD, { widget: t, ...l });
        case _.x.WANT_TO_PLAY_GAMES:
            return (0, n.jsx)(tJ, { widget: t, ...l });
        case _.x.PLAYED_GAMES:
            return (0, n.jsx)(tq, { widget: t, ...l });
        default:
            return null;
    }
}
function t2(e) {
    let { widget: t, user: l, allowEditing: i, disableInteraction: a, ...r } = e,
        { setExpanded: o } = tA(),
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
    return (0, n.jsx)(t8, {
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
                          tI,
                          { disabled: f, widgetType: t.type, widget: t, onAddGame: () => o(!0) },
                          `${t.type}-browse-games-popout`,
                      ),
                  ]
                : void 0,
        trailingContent: m && (0, n.jsx)(t0, { userId: l.id, widgetType: t.type, onDismiss: d, className: t1.r }),
        ...r,
    });
}
function t5(e) {
    let { widget: t, ...l } = e;
    return (0, n.jsx)(tb, { widgetType: t.type, children: (0, n.jsx)(t2, { widget: t, ...l }) });
}
function t6(e) {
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
function t7(e) {
    let { widget: t, ...l } = e;
    return t instanceof w.R
        ? (0, n.jsx)(t6, { widget: t, ...l })
        : (0, T.fu)(t)
          ? (0, n.jsx)(t5, { widget: t, ...l })
          : t instanceof S.kM
            ? (0, n.jsx)(ti, { widget: t, ...l })
            : null;
}
