l.d(t, { u: () => ln });
var n = l(477900),
    i = l(855986),
    a = l(587895),
    s = l(582128),
    r = l(834730),
    d = l(939249),
    c = l(43990),
    o = l(429913),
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
    v = l(146587),
    A = l(870771);
let C = A.HL;
function N(e) {
    let { user: t, applicationId: l, guildId: a } = e,
        C = (0, i.bG)([g.default], () => g.default.getId() === t.id, [t.id]),
        N = (0, o.h)(l) ?? null,
        y = N?.conjureProjectId ?? null,
        w = (0, j.A)(null, "ConjureProfileWidgetAttribution", !C && null != y),
        { creator: S, isSettled: T } = (0, x.A)(w ? N : null, null, w),
        k = (0, i.bG)(
            [h.Ay],
            () => {
                let e = w && null != y ? h.Ay.getProject(y) : null;
                return null != e && (0, h.H_)(e) ? e : null;
            },
            [w, y],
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
    if (!w) return null;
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
                                      children: v.intl.string(b.default.BUJbp3),
                                  })
                                : null
                            : S.id === t.id
                              ? (0, n.jsx)("div", { className: A.RM, children: L })
                              : (0, n.jsx)(d.D, { className: A.Dw, onClick: R, children: L }),
                }),
            }),
            (0, n.jsxs)("div", {
                className: A.o1,
                children: [
                    null != k
                        ? (0, n.jsx)(c.$, {
                              variant: "primary",
                              size: "sm",
                              text: v.intl.string(b.default.XWgAfc),
                              onClick: _,
                          })
                        : null,
                    (0, n.jsx)(E.A, { text: v.intl.string(b.default.ewjRj6), variant: "secondary", onClick: P }),
                ],
            }),
        ],
    });
}
var y = l(633075),
    w = l(424595),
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
    B = l(403362),
    K = l(183555),
    W = l(735321),
    Y = l(851767);
function q(e) {
    return (0, i.bG)(
        [g.default, Y.A],
        () => (Y.A.getUserProfile(g.default.getId())?.widgets ?? []).some((t) => t.type === e),
        [e],
    );
}
var J = l(403777),
    Q = l(40989),
    $ = l(765178),
    Z = l(789645),
    ee = l(823016);
function et(e) {
    let { widgetClipId: t, label: l, icon: i, onClick: a, className: s } = e,
        { manageFocusOnDelete: r } = (0, ee.r)();
    return (0, n.jsx)(D.m, {
        text: l,
        ariaHidden: !0,
        children: (0, n.jsx)(d.D, {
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
var el = l(858899),
    en = l(762555),
    ei = l(415132),
    ea = l(956050),
    es = l(132319),
    er = l(311043),
    ed = l(195880),
    ec = l(958805),
    eo = l(917148),
    eu = l(219222),
    em = l(288366),
    eg = l(518477),
    ex = l(696016);
l(600253);
var ef = l(636107);
function eh(e, t) {
    let { trackUserProfileEditAction: l } = (0, K.NJ)();
    return s.useCallback(() => {
        ((0, eu._V)(e),
            (0, W.mC)(e),
            $.O.announce(v.intl.string(ef.default.VCQXvr)),
            l({ action: "CLIP_UPLOAD_CANCELED", widgetEdited: P.x.CLIPS_GALLERY, gameId: t }));
    }, [t, l, e]);
}
function eI(e) {
    let { widgetClipId: t, gameId: l, className: i } = e,
        a = eh(t, l);
    return (0, n.jsx)(et, {
        widgetClipId: t,
        label: v.intl.string(ef.default["4z6ldH"]),
        icon: Z.XSmallIcon,
        onClick: a,
        className: i,
    });
}
function ep(e) {
    let { widgetClipId: t, gameId: l, className: i } = e,
        a = eh(t, l),
        s = v.intl.string(ef.default["4z6ldH"]);
    return (0, n.jsx)("div", {
        className: i,
        children: (0, n.jsx)(D.m, {
            text: s,
            ariaHidden: !0,
            children: (0, n.jsx)(O.K, {
                "aria-label": s,
                icon: Z.XSmallIcon,
                size: "sm",
                variant: "overlay-secondary",
                onClick: a,
            }),
        }),
    });
}
var ej = l(741934),
    eE = l(3026),
    eb = l(34011),
    ev = l(22231),
    eA = l(285796),
    eC = l(404760),
    eN = l(936026);
function ey(e) {
    let { value: t, isPlaceholder: l = !1 } = e;
    return (0, n.jsx)(r.E, {
        variant: "body-sm/medium",
        color: "text-overlay-light",
        className: R()(eN.Qw, { [eN.qf]: l }),
        children: (0, n.jsx)(eE.A, { children: t }),
    });
}
function ew(e) {
    let { clipId: t, title: l, onEditingChange: i } = e,
        { trackUserProfileEditAction: a } = (0, K.NJ)(),
        r = s.useRef(null),
        [c, o] = s.useState(!1),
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
        x = v.intl.string(ef.default["2gwc+H"]),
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
            className: R()(eC.kL, eC.oE, eN.ZZ),
            children: [
                (0, n.jsx)(eb.w, {
                    inputRef: r,
                    value: l,
                    onCommit: g,
                    onChange: m,
                    onFocus: () => {
                        (m(l), o(!0), i(!0), requestAnimationFrame(() => r.current?.select()));
                    },
                    onBlur: () => {
                        (o(!1), i(!1));
                    },
                    autoComplete: "off",
                    defaultDirty: !0,
                    hideLabel: !0,
                    size: "sm",
                    scrollIntoViewOnFocus: !0,
                    preview: (0, n.jsxs)("span", {
                        className: R()(eN.$, eN.TG),
                        children: [
                            "" === l.trim()
                                ? (0, n.jsx)(ey, { value: x, isPlaceholder: !0 })
                                : (0, n.jsx)(ey, { value: l }),
                            (0, n.jsx)(ev.PencilIcon, { size: "xxs", color: "currentColor", className: eN.wz }),
                        ],
                    }),
                    placeholder: x,
                    label: v.intl.string(ef.default.PDnM11),
                    maxLength: 200,
                }),
                c &&
                    "" !== u &&
                    (0, n.jsx)(d.D, {
                        className: eN.mt,
                        "aria-label": v.intl.string(v.t.VkKicb),
                        tabIndex: -1,
                        onMouseDown: (e) => e.preventDefault(),
                        onClick: f,
                        children: (0, n.jsx)(eA.CircleXIcon, { size: "xs", color: "currentColor", "aria-hidden": !0 }),
                    }),
            ],
        })
    );
}
function eS(e) {
    let { title: t, gameName: l } = e,
        i = t?.trim() ?? "",
        a = "" !== i,
        s = a ? i : l;
    return null == s || "" === s
        ? null
        : (0, n.jsxs)("span", {
              className: eN.Vh,
              children: [
                  (0, n.jsx)("span", { className: eN.$, children: (0, n.jsx)(ey, { value: s }) }),
                  a &&
                      null != l &&
                      "" !== l &&
                      (0, n.jsx)(r.E, {
                          variant: "body-xs/medium",
                          color: "text-overlay-light",
                          className: eN.W$,
                          children: (0, n.jsx)(eE.A, { children: l }),
                      }),
              ],
          });
}
function eT(e) {
    let { clipId: t, title: l, gameName: i, allowEditing: a, onEditingChange: s } = e;
    return a
        ? (0, n.jsx)(ew, { clipId: t, title: l ?? "", onEditingChange: s })
        : (0, n.jsx)(eS, { title: l, gameName: i });
}
var ek = l(621466),
    eR = l(451395),
    e_ = l(241326);
function eP(e, t) {
    let { trackUserProfileEditAction: l } = (0, K.NJ)();
    return s.useCallback(() => {
        ((0, W.mC)(e),
            $.O.announce(v.intl.string(ef.default.zyPNb3)),
            l({ action: "CLIP_REMOVED", widgetEdited: P.x.CLIPS_GALLERY, gameId: t }));
    }, [t, l, e]);
}
function eL(e) {
    let { widgetClipId: t, gameId: l, className: i } = e,
        a = eP(t, l);
    return (0, n.jsx)(et, {
        widgetClipId: t,
        label: v.intl.string(ef.default.ib6Mgx),
        icon: e_.TrashIcon,
        onClick: a,
        className: i,
    });
}
function eD(e) {
    let { widgetClipId: t, gameId: l } = e,
        i = eP(t, l),
        a = v.intl.string(ef.default.ib6Mgx);
    return (0, n.jsx)(D.m, {
        text: a,
        ariaHidden: !0,
        children: (0, n.jsx)(O.K, {
            "aria-label": a,
            icon: e_.TrashIcon,
            size: "sm",
            variant: "overlay-secondary",
            onClick: i,
        }),
    });
}
var eO = l(233002);
function eG(e) {
    let {
            item: t,
            index: l,
            isSelected: i,
            onSelect: a,
            allowEditing: r,
            canReorder: c,
            progressBarRef: o,
            isProgressFull: u,
        } = e,
        { registerItemRef: m, registerDragHandleRef: g, manageFocusOnReorder: x } = (0, ee.r)(),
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
        E = R()(eO.n_, { [eO.Gf]: i }),
        b = (0, n.jsxs)(n.Fragment, {
            children: [
                (0, n.jsxs)(d.D, {
                    innerRef: m(t.key),
                    className: R()(eO.Vs, { [eO.wH]: i }),
                    "aria-pressed": i,
                    "aria-label": v.intl.formatToPlainString(ef.default.zrtAwA, { clipNumber: l + 1 }),
                    onClick: () => a(t.key),
                    children: [
                        (0, n.jsx)(ej.A, { item: t, ringSize: "sm", className: eO.nC }),
                        (0, n.jsx)("svg", {
                            className: eO.hN,
                            "aria-hidden": !0,
                            children: (0, n.jsx)("rect", { className: eO.nI }),
                        }),
                        "uploading" !== t.status &&
                            (0, n.jsx)("div", {
                                className: eO.sY,
                                "aria-hidden": !0,
                                children: (0, n.jsx)("div", {
                                    className: eO.DD,
                                    children: (0, n.jsx)("div", {
                                        ref: i && !u ? o : void 0,
                                        className: R()(eO.pP, { [eO.yn]: u }),
                                    }),
                                }),
                            }),
                    ],
                }),
                j && (0, n.jsx)(eR.jV, { buttonRef: g(t.key), className: eO.BU }),
            ],
        });
    return (0, n.jsxs)("li", {
        ref: h,
        className: eO.NI,
        children: [
            p
                ? (0, n.jsx)(eR.mG, {
                      index: l,
                      itemId: t.key,
                      listType: P.x.CLIPS_GALLERY,
                      itemType: "WIDGET_CLIP",
                      itemPreviewProps: { item: t, getWidth: () => h.current?.offsetWidth },
                      "aria-label": v.intl.formatToPlainString(ef.default.P9nKjJ, { positionNumber: l + 1 }),
                      onReorder: I,
                      onEnd: () => x(t.key),
                      canDrag: j,
                      className: eO.oE,
                      dropBeforeClassName: eO.A,
                      dropAfterClassName: eO.Ze,
                      draggingClassName: eO.Id,
                      children: b,
                  })
                : b,
            r &&
                ("uploading" === t.status
                    ? (0, n.jsx)(eI, { widgetClipId: t.key, gameId: t.gameId, className: E })
                    : (0, n.jsx)(eL, { widgetClipId: t.key, gameId: t.gameId, className: E })),
        ],
    });
}
function eM(e) {
    let {
            items: t,
            selectedKey: l,
            onSelect: i,
            allowEditing: a = !1,
            animatesEntrance: r = !1,
            progressBarRef: d,
            isSelectedProgressFull: c = !1,
        } = e,
        [o, u] = s.useState(r),
        m = t.filter((e) => "uploading" !== e.status).length > 1,
        g = (0, n.jsx)("ul", {
            className: R()(eO.Xm, { [eO.Hu]: o }),
            style: { "--custom-clips-filmstrip-slots": 4 },
            onAnimationEnd: o
                ? function (e) {
                      ((0, ek.vq)(e.target) && e.target.classList.contains(eO.n_)) || u(!1);
                  }
                : void 0,
            children: t.map((e, t) =>
                (0, n.jsx)(
                    eG,
                    {
                        item: e,
                        index: t,
                        isSelected: e.key === l,
                        onSelect: i,
                        allowEditing: a,
                        canReorder: m,
                        progressBarRef: d,
                        isProgressFull: e.key === l && c,
                    },
                    e.key,
                ),
            ),
        });
    return a ? (0, n.jsx)(ee.B, { emptyListFallbackRef: null, children: g }) : g;
}
var eF = l(798108),
    eU = l(367974),
    eX = l(665039),
    eH = l(607470),
    eV = l(769015),
    ez = l(224360),
    eB = l(335978);
function eK(e) {
    let { clip: t, onAddClip: l } = e,
        i = v.intl.formatToPlainString(ef.default["XMBaa+"], { clipName: t.name ?? t.applicationName }),
        [a, r] = s.useState(!1),
        [c, o] = s.useState(!1),
        [u, m] = s.useState(!1),
        g = (0, eX.j)(t),
        x = s.useRef(null),
        f = (a || c) && null != g;
    !f && u && m(!1);
    let h = t.editMetadata?.start ?? 0,
        I = t.editMetadata?.end,
        { gameRecord: p } = (0, z.Ay)(t.applicationId);
    s.useEffect(() => {
        if (!f) return;
        let e = x.current;
        if (null != e)
            return () => {
                (0, eU.A)(e);
            };
    }, [f]);
    let j = s.useCallback(() => l(t), [t, l]),
        E = s.useCallback(() => r(!0), []),
        b = s.useCallback(() => r(!1), []),
        A = s.useCallback(() => o(!0), []),
        C = s.useCallback(() => o(!1), []),
        N = s.useCallback(
            async (e) => {
                let t = e.currentTarget;
                t.currentTime = h;
                try {
                    await t.play();
                } catch {}
            },
            [h],
        ),
        y = s.useCallback(
            async (e) => {
                null != I && e.currentTarget.currentTime >= I && (await N(e));
            },
            [I, N],
        ),
        w = s.useCallback(() => m(!0), []);
    return (0, n.jsx)(D.m, {
        text: i,
        ariaHidden: !0,
        children: (0, n.jsxs)(d.D, {
            className: eB.Vs,
            "aria-label": i,
            onClick: j,
            onFocus: A,
            onBlur: C,
            onMouseEnter: E,
            onMouseLeave: b,
            children: [
                (0, n.jsx)("img", { src: t.thumbnail, alt: "", className: eB.xn, loading: "lazy" }),
                f
                    ? (0, n.jsx)(eH.A, {
                          ref: x,
                          src: g,
                          className: u ? eB.qL : eB.Ki,
                          muted: !0,
                          playsInline: !0,
                          disablePictureInPicture: !0,
                          onLoadedMetadata: N,
                          onTimeUpdate: y,
                          onEnded: N,
                          onPlaying: w,
                      })
                    : null,
                null != p &&
                    (0, n.jsx)(eV.A, { game: p, size: eV.M.XSMALL, allowUnknownGameIcon: !1, className: eB.Gt }),
            ],
        }),
    });
}
function eW(e) {
    let { clips: t, onAddClip: l, ...i } = e;
    return (0, n.jsx)(ez.A, {
        heading: v.intl.string(ef.default["6l8pR5"]),
        ...i,
        children: (0, n.jsx)("ul", {
            className: eB.p_,
            children: t.map((e) =>
                (0, n.jsx)("li", { className: eB.NI, children: (0, n.jsx)(eK, { clip: e, onAddClip: l }) }, e.id),
            ),
        }),
    });
}
var eY = l(113494),
    eq = l(782134),
    eJ = l(893007),
    eQ = l(358618),
    e$ = l(983851),
    eZ = l(729475),
    e0 = l(853390),
    e1 = l(230972),
    e8 = l(575943);
let e5 = ["timeupdate", "seeked", "durationchange"];
function e6(e) {
    let t = Number.isFinite(e) && e > 0 ? Math.floor(e) : 0,
        l = Math.floor(t / 60);
    return `${l}:${(t % 60).toString().padStart(2, "0")}`;
}
function e2(e) {
    let { getVideo: t, isPlaying: l, onTogglePlaying: i, isMuted: a, onMutedChange: d, onFullscreen: c } = e,
        [o, u] = s.useState(0),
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
        for (let t of (l(), e5)) e.addEventListener(t, l);
        return () => {
            for (let t of e5) e.removeEventListener(t, l);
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
        A = s.useCallback(
            (e) => {
                (f(e), e > 0 && (h.current = e), d(0 === e));
            },
            [d],
        ),
        C = s.useCallback(() => {
            a ? (0 === x && f(h.current > 0 ? h.current : 1), d(!1)) : d(!0);
        }, [a, d, x]),
        N = s.useCallback((e) => {
            e.currentTarget.contains(e.relatedTarget) || E(!1);
        }, []),
        y = v.intl.string(l ? v.t.ZcgDJX : v.t.RscU7I),
        w = v.intl.string(a ? v.t.YqAjXy : v.t.w4m945),
        S = v.intl.string(v.t.dcl9MQ);
    return (0, n.jsxs)("div", {
        className: e8.ne,
        children: [
            (0, n.jsx)(D.m, {
                text: y,
                ariaHidden: !0,
                children: (0, n.jsx)(O.K, {
                    "aria-label": y,
                    icon: l ? eY.PauseIcon : eq.PlayIcon,
                    size: "sm",
                    variant: "overlay-secondary",
                    onClick: i,
                }),
            }),
            (0, n.jsxs)(r.E, {
                variant: "body-xs/medium",
                color: "text-overlay-light",
                className: e8.kB,
                children: [e6(o), " / ", e6(m)],
            }),
            (0, n.jsx)(eJ.A, {
                value: o,
                maxValue: Math.max(m, 1),
                disabled: 0 === m,
                onChange: b,
                hideTooltip: !0,
                "aria-label": v.intl.string(ef.default["1c1np/"]),
                formatValue: (e) =>
                    v.intl.formatToPlainString(v.t.bnnNER, { elapsed: (0, e0.Ar)(e), duration: (0, e0.Ar)(m) }),
            }),
            (0, n.jsxs)("div", {
                className: e8.pD,
                onMouseEnter: () => p(!0),
                onMouseLeave: () => p(!1),
                onFocus: () => E(!0),
                onBlur: N,
                children: [
                    (0, n.jsx)(O.K, {
                        "aria-label": w,
                        icon: a ? eQ.VoiceXIcon : e$.VoiceNormalIcon,
                        size: "sm",
                        variant: "overlay-secondary",
                        onClick: C,
                    }),
                    (0, n.jsx)("div", {
                        className: R()(e8.MQ, { [e8.Jr]: I || j }),
                        children: (0, n.jsx)(eJ.A, {
                            value: a ? 0 : Math.round(100 * x),
                            step: 10,
                            onChange: (e) => A(e / 100),
                            hideTooltip: !0,
                            "aria-label": v.intl.string(e1.default.XiLvuG),
                            formatValue: (e) => v.intl.formatToPlainString(e1.default["5L6uDs"], { percent: e }),
                        }),
                    }),
                ],
            }),
            (0, n.jsx)(D.m, {
                text: S,
                ariaHidden: !0,
                children: (0, n.jsx)(O.K, {
                    "aria-label": S,
                    icon: eZ.FullscreenEnterIcon,
                    size: "sm",
                    variant: "overlay-secondary",
                    onClick: c,
                }),
            }),
        ],
    });
}
var e3 = l(409626),
    e7 = l(692969),
    e4 = l(207803),
    e9 = l(485745),
    te = l(308766);
function tt(e) {
    let { gameId: t, game: l, userId: i, className: a } = e,
        r = (0, e9.A)(),
        c = (0, e7.A)({
            location: "WidgetClipGameIcon",
            applicationId: t,
            source: e3.GameProfileSources.UserProfile,
            sourceUserId: i,
        }),
        o = s.useCallback(
            (e) => {
                if (r) {
                    (e.preventDefault(), e.stopPropagation(), (0, e4.VQ)());
                    return;
                }
                c?.(e);
            },
            [r, c],
        ),
        u = l.name,
        m = (0, n.jsx)(eV.A, { game: l, size: eV.M.SMALL, allowUnknownGameIcon: !1, className: te.K });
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
                : (0, n.jsx)(d.D, {
                      className: R()(te.v, a),
                      "aria-label": v.intl.formatToPlainString(v.t["8QLQB+"], { gameName: u }),
                      onClick: o,
                      children: m,
                  }),
    });
}
var tl = l(558285),
    tn = l(608857),
    ti = l(818348),
    ta = l(716112);
let ts = [];
function tr(e) {
    let { canvas: t, className: l } = e,
        i = s.useRef(null);
    return (
        s.useLayoutEffect(() => (i.current?.appendChild(t), () => t.remove()), [t]),
        (0, n.jsx)("div", { ref: i, className: R()(ta.iU, l), "aria-hidden": !0 })
    );
}
function td(e) {
    let { onClick: t, isFull: l } = e,
        i = v.intl.string(ef.default.rI0i0a);
    return (0, n.jsx)(D.m, {
        text: l ? v.intl.formatToPlainString(ef.default["cO+v6F"], { maxClips: 4 }) : i,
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
function tc() {
    return (0, n.jsx)("div", {
        className: ta.p$,
        children: (0, n.jsx)(r.E, {
            variant: "body-xs/normal",
            color: "text-subtle",
            children: v.intl.format(ef.default.FEcbkU, { maxClips: 4 }),
        }),
    });
}
function to(e) {
    let t,
        r,
        c,
        { widget: o, user: u, allowEditing: m, disableInteraction: g, ...x } = e,
        [f, h] = s.useState(!1),
        [I, p] = s.useState(!1),
        [j, E] = s.useState(!0),
        b = (0, i.bG)([M.Ay], () => M.Ay.useReducedMotion),
        A = (0, _.K)(p, 0.5),
        [C, N] = s.useState(!1),
        [y, w] = s.useState(!1),
        S = s.useRef(void 0),
        T = (0, tn.Ay)(o),
        k =
            ((t = (0, i.yK)([X.Ay], () => Object.values(X.Ay.getClips()))),
            (r = (0, i.bG)([X.Ay], () => X.Ay.getSettings().showPovClipsInGallery)),
            (c = (0, i.yK)([er.A], () => t.map((e) => er.A.getGame(e.applicationId) ?? null), [t])),
            s.useMemo(() => {
                let e = new Set();
                for (let t of o.clips) null != t.localClipId && e.add(t.localClipId);
                return t
                    .filter((t, l) => !e.has(t.id) && !!(0, em.A)(t, c[l] ?? null, r))
                    .sort((e, t) => {
                        let l = !0 === e.isFavorite;
                        return l !== (!0 === t.isFavorite) ? (l ? -1 : 1) : t.createdAt - e.createdAt;
                    })
                    .slice(0, 3);
            }, [t, c, r, o.clips])),
        [D, O] = s.useState(null),
        G = T.find((e) => e.key === D) ?? T[0],
        Y = (0, U.sw)(),
        { trackUserProfileAction: $, trackUserProfileEditAction: Z } = (0, K.NJ)(),
        ee = m && !0 !== g,
        et = 0 === T.length,
        eh = T.length >= 4,
        eI = ee && Y,
        eE = eI && !eh,
        eb = T.length > 1,
        [ev, eA] = s.useState(!eb);
    eb || ev || eA(!0);
    let eC = (0, i.yK)(
        [X.Ay],
        () =>
            eE
                ? (function (e) {
                      let t = new Set();
                      for (let l of Object.values(e)) null != l.applicationId && t.add(l.applicationId);
                      return [...t];
                  })(X.Ay.getClips())
                : ts,
        [eE],
    );
    (0, V.x)(eC);
    let [eN, ey] = s.useState(() => k.length >= 3);
    !eN && k.length >= 3 && ey(!0);
    let [ew, eS] = s.useState(!1),
        ek = q(o.type),
        eR = eE && !ek && eN && !ew && k.length > 0,
        [e_, eP] = s.useState(k);
    k.length > 0 && k !== e_ && eP(k);
    let [eL, eO] = s.useState(eR),
        [eG, eU] = s.useState(!1);
    (eR !== eL && (eO(eR), eU(!eR && !b)),
        s.useEffect(() => {
            if (!eG) return;
            let e = window.setTimeout(() => eU(!1), 200);
            return () => window.clearTimeout(e);
        }, [eG]));
    let eX = s.useCallback(() => {
            (eS(!0), Z({ action: "DISMISS_SUGGESTED_CLIPS", widgetEdited: P.x.CLIPS_GALLERY }));
        }, [Z]),
        {
            outgoing: eH,
            outgoingFrame: eV,
            hasSwapped: ez,
            keepsGame: eB,
            captureFrame: eK,
        } = (function (e, t) {
            let [l, n] = s.useState(e),
                [i, a] = s.useState(null),
                [r, d] = s.useState(null),
                [c, o] = s.useState(!1),
                [u, m] = s.useState(!1);
            if (e !== l && (n(e), e?.key !== l?.key)) {
                let n = null != l && null != e && !t;
                (a(n ? l : null), n && o(!0), m(n && l.gameId === e.gameId));
            }
            s.useEffect(() => {
                if (null == i) return;
                let e = window.setTimeout(() => {
                    (a(null), d(null));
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
                        d(null != l ? { key: g, canvas: l } : null);
                    },
                    [g, t],
                ),
                f = null != i && r?.key === i.key ? r.canvas : null;
            return { outgoing: i, outgoingFrame: f, hasSwapped: c, keepsGame: u, captureFrame: x };
        })(G, b),
        eY = s.useCallback(() => eK(A.current?.querySelector("video")), [eK, A]),
        eq = s.useCallback(
            (e) => {
                (e !== G?.key && eY(),
                    O(e),
                    w(!1),
                    e !== G?.key && $({ action: "SELECT_CLIP", widgetType: P.x.CLIPS_GALLERY }));
            },
            [eY, G?.key, $],
        ),
        eJ = s.useMemo(() => (!0 === g ? [] : T.map(tn.s).filter(B.Vq)), [T, g]),
        eQ = null != G ? eJ.findIndex((e) => e.key === G.key) : -1,
        e$ = s.useCallback(() => {
            eQ < 0 ||
                ($({ action: "PRESS_PLAY_CLIP", widgetType: P.x.CLIPS_GALLERY }),
                (0, tl.A)({ clips: eJ, startingIndex: eQ }));
        }, [eJ, eQ, $]),
        eZ = s.useCallback(
            (e) => {
                e !== j &&
                    (E(e),
                    $({ action: e ? "MUTE_CLIP_PREVIEW" : "UNMUTE_CLIP_PREVIEW", widgetType: P.x.CLIPS_GALLERY }));
            },
            [j, $],
        ),
        e0 = s.useRef(null),
        e1 = s.useCallback((e) => {
            null != e0.current && (e0.current.style.transform = `scaleX(${e})`);
        }, []),
        e8 = s.useCallback((e) => {
            (e?.style.removeProperty("transform"), (e0.current = e));
        }, []),
        e5 = s.useCallback(() => {
            if (eQ < 0) return;
            let e = eJ[(eQ + 1) % eJ.length];
            null != e && (e.key !== G?.key && eY(), O(e.key));
        }, [eY, eJ, eQ, G?.key]),
        e6 = G?.status === "saved" || G?.status === "pending",
        e3 = e6 ? G.gameId : null,
        e7 = eH?.status === "saved" || eH?.status === "pending" ? eH : null,
        { gameRecord: e4 } = (0, z.Ay)(null != e7 ? e7.gameId : null),
        { gameId: e9, gameRecord: te, isLoading: to } = (0, z.Ay)(e3),
        tu = (0, i.bG)([a.A], () => null != e3 && a.A.isFetchingApplication(e3), [e3]),
        tm = e6 && null != G.title && "" !== G.title.trim(),
        tg = e6 && (ee || tm || null != te || (null != e9 ? to : tu)),
        tx = eQ >= 0,
        tf = eQ >= 0 && !b && I,
        th = (tf || f) && !C && !y,
        tI = s.useCallback(() => A.current?.querySelector("video"), [A]),
        tp = s.useCallback(() => {
            th ? w(!0) : (w(!1), tf || h(!0));
        }, [tf, th]),
        [tj, tE] = s.useState(!1),
        [tb, tv] = s.useState(!1),
        tA = s.useRef(void 0),
        tC = s.useRef(th);
    s.useLayoutEffect(() => {
        tC.current = th;
    }, [th]);
    let tN = C || (tj && !(tb && th)),
        [ty, tw] = s.useState(!1);
    s.useEffect(() => {
        if (!I || ty) return;
        let e = window.setTimeout(() => tw(!0), 300);
        return () => window.clearTimeout(e);
    }, [ty, I]);
    let tS = G?.key,
        [tT, tk] = s.useState(tS),
        [tR, t_] = s.useState(tS),
        [tP, tL] = s.useState(!0);
    (tS !== tR && (tL(tN || (ty && tT === tR)), t_(tS), tk(tS)),
        s.useEffect(() => {
            if (!ty || null == tS || tT !== tS) return;
            let e = window.setTimeout(() => tk(void 0), 2500);
            return () => window.clearTimeout(e);
        }, [ty, tS, tT]));
    let tD = tN || (ty && null != tS && tT === tS),
        tO = s.useCallback(() => {
            (window.clearTimeout(tA.current), tC.current && (tA.current = window.setTimeout(() => tv(!0), 3e3)));
        }, []),
        tG = s.useCallback(() => {
            (tE(!0), tv(!1), tO());
        }, [tO]);
    s.useEffect(
        () => (th ? (tO(), () => window.clearTimeout(tA.current)) : void window.clearTimeout(tA.current)),
        [th, tO],
    );
    let tM = s.useCallback(() => {
            (tE(!0), tv(!1), tO());
        }, [tO]),
        tF = tj && eQ >= 0 && !tf;
    s.useEffect(() => {
        if (tF)
            return (
                (S.current = window.setTimeout(() => {
                    (h(!0), $({ action: "HOVER_PLAY_CLIP", widgetType: P.x.CLIPS_GALLERY }));
                }, 150)),
                () => window.clearTimeout(S.current)
            );
    }, [tF, $]);
    let tU = s.useCallback(() => {
        (tE(!1), tv(!1), window.clearTimeout(tA.current), window.clearTimeout(S.current), h(!1));
    }, []);
    s.useEffect(() => {
        (0, H.v)();
    }, []);
    let tX = s.useCallback(
            (e, t) => {
                let l = (function (e, t) {
                    let l;
                    if (null == e.applicationId)
                        return ((0, el.P0)({ text: v.intl.string(ef.default.xcLXWy), variant: "critical" }), null);
                    if (!(0, em.A)(e, er.A.getGame(e.applicationId) ?? null, X.Ay.getSettings().showPovClipsInGallery))
                        return ((0, el.P0)({ text: v.intl.string(v.t.iufib1), variant: "critical" }), null);
                    let n = (0, ed.m)();
                    if (
                        !(0, W.$C)({
                            status: "uploading",
                            id: n,
                            localClipId: e.id,
                            gameId: e.applicationId,
                            title: (0, es.l)(e),
                            thumbnail: e.thumbnail,
                            clipEventsTimeline:
                                (l = (0, en.lz)(e)?.filter((e) => null != e.game) ?? []).length > 0
                                    ? l.slice(0, 100)
                                    : void 0,
                        })
                    )
                        return null;
                    let i = new AbortController();
                    return (
                        (0, eu.yf)(n, i),
                        (async function (e, t, l, n, i) {
                            let { analyticsLocations: a, source: s, trackEditAction: r } = i,
                                d = "exporting";
                            try {
                                let i = await (0, ei.VO)(e, { analyticsLocations: a, watermark: !1 });
                                if (n.signal.aborted || !(0, W.iu)(t)) return;
                                ((d = "uploading"),
                                    (async function (e, t) {
                                        let l = URL.createObjectURL(t);
                                        try {
                                            let t = await (0, ea.m)(l, 0);
                                            (0, W.QN)(e, t);
                                        } catch (e) {
                                            ex.GU.warn(
                                                `Clips gallery widget thumbnail refresh failed; keeping placeholder: ${e}`,
                                            );
                                        } finally {
                                            URL.revokeObjectURL(l);
                                        }
                                    })(t, i).catch(() => {}));
                                let c = new File([i], "clip.mp4", { type: "video/mp4" }),
                                    o = await ec.A.uploadWidgetClip(c, {
                                        onProgress: (e) => (0, eu.Fj)(t, e),
                                        signal: n.signal,
                                    }),
                                    u = URL.createObjectURL(i);
                                if (!(0, W.WX)(t, o, u)) return void URL.revokeObjectURL(u);
                                ((0, eo.G9)(u),
                                    r({
                                        action:
                                            s === eg.IE.PICKER ? "CLIP_ADDED_FROM_PICKER" : "CLIP_ADDED_FROM_SUGGESTED",
                                        widgetEdited: P.x.CLIPS_GALLERY,
                                        gameId: l,
                                    }));
                            } catch (i) {
                                if (n.signal.aborted) return;
                                ((0, W.mC)(t),
                                    ex.GU.error("Failed to upload a clip for the clips gallery widget", i, {
                                        stage: d,
                                        clipType: e.type,
                                        crop: e.editMetadata?.crop,
                                        trackTypes: e.tracks?.map((e) => e.type),
                                    }),
                                    (0, el.P0)({ text: v.intl.string(v.t.iufib1), variant: "critical" }),
                                    r({
                                        action: "exporting" === d ? "CLIP_EXPORT_FAILED" : "CLIP_UPLOAD_FAILED",
                                        widgetEdited: P.x.CLIPS_GALLERY,
                                        gameId: l,
                                    }));
                            } finally {
                                (0, eu.cG)(t);
                            }
                        })(e, n, e.applicationId, i, t),
                        n
                    );
                })(e, { analyticsLocations: [F.A.USER_PROFILE_MODAL_V2], source: t, trackEditAction: Z });
                null != l && O(l);
            },
            [Z],
        ),
        tH = s.useCallback((e) => tX(e, eg.IE.SUGGESTED), [tX]),
        tV = s.useCallback(() => {
            var e;
            (Z({ action: "PRESS_ADD_CLIP", widgetEdited: P.x.CLIPS_GALLERY }),
                (e = (e) => tX(e, eg.IE.PICKER)),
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
                            l.e(480436),
                            l.e(875842),
                            l.e(237834),
                            l.e(858337),
                            l.e(97210),
                            l.e(820683),
                            l.e(901922),
                            l.e(507406),
                            l.e(583518),
                            l.e(918024),
                            l.e(529570),
                            l.e(877745),
                            l.e(466147),
                            l.e(16954),
                            l.e(501962),
                            l.e(280559),
                            l.e(350681),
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
                            l.e(116731),
                            l.e(689160),
                            l.e(827037),
                            l.e(520342),
                            l.e(270933),
                            l.e(562434),
                        ]).then(l.bind(l, 219161));
                        return (l) => (0, n.jsx)(t, { ...l, onPick: e });
                    },
                    { modalKey: ex.nm },
                ));
        }, [tX, Z]);
    return (0, n.jsx)(Q.A, {
        userId: u.id,
        widget: o,
        allowEditing: m,
        disableInteraction: g,
        headerTitle: (0, W.L)(o),
        headerSubtitle: ee && !et ? v.intl.format(ef.default.pb2Was, { numClips: 4 }) : void 0,
        headerActionButtons: eI ? [(0, n.jsx)(td, { onClick: tV, isFull: eh }, "clips-gallery-add-clip")] : void 0,
        trailingContent:
            (eR || eG) &&
            (0, n.jsx)("div", {
                className: R()(ta.MF, { [ta.IT]: eG }),
                inert: eG,
                children: (0, n.jsx)("div", {
                    className: ta.HH,
                    children: (0, n.jsx)("div", {
                        className: ta.$k,
                        children: (0, n.jsx)(eW, { clips: e_, onAddClip: tH, onDismiss: eX }),
                    }),
                }),
            }),
        ...x,
        children:
            null != G
                ? (0, n.jsxs)("div", {
                      className: ta.nV,
                      children: [
                          (0, n.jsxs)("div", {
                              ref: A,
                              className: ta.aM,
                              onMouseEnter: tM,
                              onMouseLeave: tU,
                              onPointerMove: tG,
                              onPointerDown: tG,
                              children: [
                                  (0, n.jsxs)("div", {
                                      className: ta.PP,
                                      children: [
                                          (0, n.jsx)(ej.A, {
                                              item: G,
                                              ringSize: "lg",
                                              isPlaying: th,
                                              isMuted: j,
                                              modalKey: (0, J.n1)(u.id, x.guildId),
                                              onEnded: eJ.length > 1 && !tj ? e5 : void 0,
                                              onProgress: e1,
                                              className: ta.VH,
                                          }),
                                          null != eH &&
                                              (null != eV
                                                  ? (0, n.jsx)(
                                                        tr,
                                                        { canvas: eV, className: ta.zD },
                                                        `outgoing-${eH.key}`,
                                                    )
                                                  : (0, n.jsx)(
                                                        "div",
                                                        {
                                                            className: ta.zD,
                                                            "aria-hidden": !0,
                                                            children: (0, n.jsx)(ej.A, { item: eH, ringSize: "lg" }),
                                                        },
                                                        `outgoing-${eH.key}`,
                                                    )),
                                      ],
                                  }),
                                  eQ >= 0 &&
                                      !C &&
                                      (0, n.jsx)(d.D, {
                                          className: ta.Hf,
                                          "aria-label": v.intl.string(th ? v.t.ZcgDJX : v.t.RscU7I),
                                          onClick: tp,
                                          tabIndex: -1,
                                          "aria-hidden": !0,
                                      }),
                                  ee &&
                                      "uploading" === G.status &&
                                      (0, n.jsx)(ep, { widgetClipId: G.key, gameId: G.gameId, className: ta.MY }),
                                  tg &&
                                      (0, n.jsx)(eF.A, {
                                          placement: "top",
                                          backdropClassName: R()(ta.Aq, { [ta.oo]: !tD }),
                                          children: (0, n.jsxs)("div", {
                                              className: ta.mY,
                                              children: [
                                                  (0, n.jsxs)("div", {
                                                      className: ta.nh,
                                                      children: [
                                                          null != e7 &&
                                                              tP &&
                                                              (0, n.jsxs)(
                                                                  "div",
                                                                  {
                                                                      className: R()(ta.$, ta.RG),
                                                                      "aria-hidden": !0,
                                                                      inert: !0,
                                                                      children: [
                                                                          null != e4 &&
                                                                              (0, n.jsx)(tt, {
                                                                                  gameId: e7.gameId,
                                                                                  game: e4,
                                                                                  userId: u.id,
                                                                                  className: R()(ta.AT, {
                                                                                      [ta.lz]: eB,
                                                                                  }),
                                                                              }),
                                                                          (0, n.jsx)(eT, {
                                                                              clipId: e7.key,
                                                                              title: e7.title,
                                                                              gameName: e4?.name,
                                                                              allowEditing: ee,
                                                                              onEditingChange: ti.tE,
                                                                          }),
                                                                      ],
                                                                  },
                                                                  `outgoing-${e7.key}`,
                                                              ),
                                                          (0, n.jsxs)(
                                                              "div",
                                                              {
                                                                  className: R()(ta.$, { [ta.Wg]: ez, [ta.pu]: !tD }),
                                                                  children: [
                                                                      null != te &&
                                                                          (0, n.jsx)(tt, {
                                                                              gameId: G.gameId,
                                                                              game: te,
                                                                              userId: u.id,
                                                                              className: R()(ta.AT, { [ta.lz]: eB }),
                                                                          }),
                                                                      (0, n.jsx)(eT, {
                                                                          clipId: G.key,
                                                                          title: G.title,
                                                                          gameName: te?.name,
                                                                          allowEditing: ee,
                                                                          onEditingChange: N,
                                                                      }),
                                                                  ],
                                                              },
                                                              G.key,
                                                          ),
                                                      ],
                                                  }),
                                                  ee &&
                                                      (0, n.jsx)("div", {
                                                          className: R()(ta.Nv, ta.ME, { [ta.Om]: tN && !C }),
                                                          children: (0, n.jsx)(eD, {
                                                              widgetClipId: G.key,
                                                              gameId: G.gameId,
                                                          }),
                                                      }),
                                              ],
                                          }),
                                      }),
                                  tx &&
                                      (0, n.jsx)(eF.A, {
                                          className: R()(ta.ME, { [ta.Om]: tN }),
                                          children: (0, n.jsx)(e2, {
                                              getVideo: tI,
                                              isPlaying: th,
                                              onTogglePlaying: tp,
                                              isMuted: j,
                                              onMutedChange: eZ,
                                              onFullscreen: e$,
                                          }),
                                      }),
                              ],
                          }),
                          eb &&
                              (0, n.jsx)(eM, {
                                  items: T,
                                  selectedKey: G.key,
                                  onSelect: eq,
                                  allowEditing: ee,
                                  progressBarRef: e8,
                                  isSelectedProgressFull: eQ < 0,
                                  animatesEntrance: ev && !b,
                              }),
                      ],
                  })
                : (0, n.jsx)(tc, {}),
    });
}
var tu = l(896170),
    tm = l(265872),
    tg = l(305866),
    tx = l(873200),
    tf = l(663341),
    th = l(778747),
    tI = l(321108),
    tp = l(106191),
    tj = l(404277),
    tE = l(939200),
    tb = l(813832),
    tv = l(67710);
function tA(e) {
    let { widgetType: t, widget: l, onAddGame: i, children: a, ...d } = e,
        c = s.useMemo(() => new Set(l.games.map((e) => e.gameId)), [l.games]),
        { trackUserProfileEditAction: o } = (0, K.NJ)(),
        [u, m] = s.useState(""),
        g = s.useRef(""),
        {
            options: x,
            matchSorterOptions: f,
            metadataByGameId: h,
            onSelect: I,
            endSession: p,
        } = (0, tE.R)({ surface: th.K.PROFILE_WIDGET, query: u }),
        j = u.trim().length > 0,
        { gameIds: E, onAddGame: b } = (0, tb.S)(t),
        A = (0, tI.A)(E),
        C = s.useCallback(
            (e) => {
                (I(e),
                    (0, W.ew)({ widgetType: t, game: { gameId: e } }),
                    $.O.announce(v.intl.string(v.t.q0U3DE)),
                    o({ action: "GAME_ADDED", gameId: e, widgetEdited: t }),
                    E.includes(e) && b(e),
                    i?.());
            },
            [t, o, i, E, b, I],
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
        y = s.useMemo(() => {
            let e = new Map(h);
            for (let t of A) e.set(t.id, { icon: t.media?.icon, platformAvailability: t.platformAvailability });
            return e;
        }, [h, A]),
        w = s.useCallback(
            (e) => {
                let t = e.value,
                    l = null != t ? y.get(t) : void 0;
                return (0, n.jsxs)("div", {
                    className: tv.mN,
                    children: [
                        null != t &&
                            (0, n.jsx)(tp.A, {
                                game: { id: t, icon: l?.icon },
                                iconClassName: tv.DG,
                                withBackground: !0,
                            }),
                        (0, n.jsx)(r.E, {
                            variant: "body-md/medium",
                            color: "currentColor",
                            lineClamp: 1,
                            className: tv.EF,
                            children: e.label,
                        }),
                        (0, n.jsx)(tj.A, { platforms: l?.platformAvailability }),
                    ],
                });
            },
            [y],
        ),
        S = s.useCallback((e) => e, []),
        T = s.useMemo(() => ({ ...f, threshold: tu.Ht.rankings.CONTAINS, keys: ["label"] }), [f]),
        k = s.useCallback((e) => (j || "" === e.trim() ? N.length : (0, tu.Ht)(N, e, T).length), [j, N, T]),
        R = s.useCallback(
            (e) => {
                let l = e.target.value;
                ("" === u.trim() &&
                    "" !== l.trim() &&
                    o({
                        action: "GAME_SEARCH_SESSION_STARTED",
                        widgetEdited: t,
                        numCharacters: l.trim().length,
                        numResults: k(l),
                    }),
                    m(l),
                    (g.current = l));
            },
            [u, o, t, k],
        );
    return (0, n.jsx)(tm.Y, {
        ...d,
        onRequestOpen: () => {
            (o({ action: "PRESS_ADD_GAME", widgetEdited: t }), m(""), (g.current = ""));
        },
        onRequestClose: () => {
            (p(),
                o({
                    action: "GAME_SEARCH_SESSION_ENDED",
                    widgetEdited: t,
                    numCharacters: g.current.trim().length,
                    numResults: k(g.current),
                }));
        },
        renderPopout: (e) => {
            let { closePopout: t } = e;
            return (0, n.jsx)(tg.l, {
                className: tv.C2,
                "aria-label": v.intl.string(v.t.uqw8wK),
                children: (0, n.jsxs)(tx.iS, {
                    selectionMode: "single",
                    value: null,
                    onSelectionChange: (e) => {
                        null != e && (C(e), t(), p());
                    },
                    options: N,
                    matchSorterOptions: T,
                    customMatchSorter: j ? S : void 0,
                    children: [
                        (0, n.jsx)(tx.a3, {
                            label: v.intl.string(v.t["5h0QOP"]),
                            hideLabel: !0,
                            placeholder: v.intl.string(v.t["5h0QOP"]),
                            autoFocus: !0,
                            onQueryChange: R,
                        }),
                        (0, n.jsx)(tx.X2, { maxVisibleItems: 7, renderListItem: w }),
                    ],
                }),
            });
        },
        children: (e) => a(e),
    });
}
function tC(e) {
    let { disabled: t, ...l } = e,
        i = s.useRef(null);
    return (0, n.jsx)(tA, {
        targetElementRef: i,
        position: "bottom",
        align: "center",
        ...l,
        children: (e) =>
            (0, n.jsx)(D.m, {
                text: v.intl.string(v.t.PYyENc),
                asContainer: !0,
                ariaHidden: !0,
                children: (0, n.jsx)(O.K, {
                    buttonRef: i,
                    variant: "secondary",
                    size: "sm",
                    icon: G.PlusMediumIcon,
                    "aria-label": v.intl.string(v.t.PYyENc),
                    disabled: t,
                    ...e,
                }),
            }),
    });
}
function tN(e) {
    let t = s.useRef(null);
    return (0, n.jsx)(tA, {
        targetElementRef: t,
        position: "right",
        align: "top",
        ...e,
        children: (e) =>
            (0, n.jsx)(d.D, {
                innerRef: t,
                className: tv.cV,
                "aria-label": v.intl.string(v.t.PYyENc),
                ...e,
                children: (0, n.jsx)(tf.PlusLargeIcon, { color: "currentColor" }),
            }),
    });
}
var ty = l(61881);
let tw = s.createContext(null);
function tS(e) {
    let { widgetType: t, children: l } = e,
        a = (0, i.bG)([ty.A], () => {
            let e = ty.A.getPendingWidgets();
            if (null == e) return !1;
            let l = e.find((e) => e.type === t);
            if (null == l) return !1;
            let n = (0, W.cv)(t);
            return l.games.length > n;
        }),
        [r, d] = s.useState(a),
        c = s.useMemo(() => ({ expanded: r, setExpanded: d }), [r]);
    return (0, n.jsx)(tw.Provider, { value: c, children: l });
}
function tT() {
    let e = s.useContext(tw);
    if (null == e)
        throw Error("useGameWidgetExpandCollapse must be used within a GameWidgetExpandCollapseContextProvider");
    return e;
}
var tk = l(67438);
function tR(e) {
    let { widget: t } = e,
        l = (0, W.cv)(t.type),
        i = 1 === l,
        a = i ? v.intl.string(v.t["3FdPBT"]) : v.intl.format(v.t.W8K2GH, { maxGames: l });
    return (0, n.jsxs)("div", {
        className: i ? tk.O : tk.k,
        children: [
            i && (0, n.jsx)(tN, { widget: t, widgetType: t.type }),
            (0, n.jsx)(r.E, { variant: "body-xs/normal", color: "text-subtle", children: a }),
        ],
    });
}
var t_ = l(683071),
    tP = l(312252);
function tL(e) {
    let { widgetType: t, gameCount: l } = e,
        i = (0, W.cv)(t);
    return l <= i
        ? null
        : (0, n.jsx)("div", {
              className: tP.l,
              children: (0, n.jsx)(t_.w, {
                  type: "warning",
                  message: v.intl.formatToPlainString(v.t.Rv3wYq, { maxGames: i }),
                  role: "alert",
              }),
          });
}
var tD = l(958479),
    tO = l(192),
    tG = l(954165);
function tM(e) {
    let { onClick: t, expanded: l } = e;
    return (0, n.jsx)(d.D, {
        onClick: t,
        className: tG.x,
        "aria-expanded": l,
        children: (0, n.jsx)(r.E, {
            variant: "body-sm/medium",
            color: "none",
            children: l ? v.intl.string(v.t["6MwJo/"]) : v.intl.string(v.t.lBeKY2),
        }),
    });
}
var tF = l(148420);
function tU(e) {
    let { games: t, user: l, widgetType: i, ...a } = e,
        { registerItemRef: s, manageFocusOnDelete: r } = (0, ee.r)();
    return (0, n.jsx)("ul", {
        className: tF.h,
        children: t.map((e, t) =>
            (0, n.jsx)(
                "li",
                {
                    children: (0, n.jsx)(tD.A, {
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
function tX(e) {
    let { widgetType: t, allowEditing: l, disableInteraction: i = !1, games: a } = e,
        { getManageButtonForWidget: s } = (0, tO.r)(),
        r = s(t),
        { expanded: d, setExpanded: c } = tT(),
        o = d ? a : a.slice(0, 2),
        u = a.length > 2,
        m = (0, n.jsxs)(n.Fragment, {
            children: [
                (0, n.jsx)(tU, { ...e, games: o }),
                u && (0, n.jsx)(tM, { expanded: d, onClick: () => c((e) => !e) }),
            ],
        });
    return l && !i
        ? (0, n.jsxs)(n.Fragment, {
              children: [
                  (0, n.jsx)(tL, { widgetType: t, gameCount: a.length }),
                  (0, n.jsx)(ee.B, { emptyListFallbackRef: r, children: m }),
              ],
          })
        : m;
}
function tH(e) {
    let { user: t, widget: l, guildId: i, channelId: a, allowEditing: s, disableInteraction: r, ...d } = e;
    return (0, n.jsx)(Q.A, {
        userId: t.id,
        widget: l,
        allowEditing: s,
        disableInteraction: r,
        ...d,
        children:
            l.games.length > 0
                ? (0, n.jsx)(tX, {
                      user: t,
                      widgetType: l.type,
                      games: l.games,
                      guildId: i,
                      channelId: a,
                      allowEditing: s,
                      disableInteraction: r,
                  })
                : (0, n.jsx)(tR, { widget: l }),
    });
}
function tV(e) {
    let { user: t, widget: l, guildId: i, channelId: a, allowEditing: s, disableInteraction: r, ...d } = e,
        c = l.games[0];
    return (0, n.jsx)(Q.A, {
        userId: t.id,
        widget: l,
        allowEditing: s,
        disableInteraction: r,
        ...d,
        children:
            null != c
                ? (0, n.jsx)(tD.A, {
                      user: t,
                      widgetType: l.type,
                      game: c,
                      guildId: i,
                      channelId: a,
                      allowEditing: s,
                      disableInteraction: r,
                  })
                : (0, n.jsx)(tR, { widget: l }),
    });
}
var tz = l(793693);
function tB(e) {
    let { games: t, renderGame: l } = e;
    return (0, n.jsx)("ul", {
        className: tz.V,
        children: t.map((e, t) => (0, n.jsx)("li", { children: l(e, t) }, e.gameId)),
    });
}
var tK = l(675816),
    tW = l(201438),
    tY = l(788593),
    tq = l(858808),
    tJ = l(365611),
    tQ = l(900850);
function t$(e) {
    let { index: t, widgetType: l, game: i, coverImageUrl: a, iconImageUrl: r, gameName: d, children: c } = e,
        { manageFocusOnReorder: o } = (0, ee.r)(),
        u = s.useRef(null);
    return (0, n.jsx)(eR.mG, {
        index: t,
        itemId: i.gameId,
        listType: l,
        itemType: "GAME_COVER",
        itemPreviewProps: { imageSrc: a, iconSrc: r, gameName: d, getWidth: () => u.current?.offsetWidth },
        "aria-label": v.intl.formatToPlainString(v.t["0dR3gw"], { positionNumber: t + 1 }),
        onReorder: (e, t) => (0, W.Un)(l, e, t),
        onEnd: () => o(i.gameId),
        className: tQ.kL,
        dropBeforeClassName: tQ.A,
        dropAfterClassName: tQ.Ze,
        draggingClassName: tQ.Id,
        children: (0, n.jsx)("div", { ref: u, className: tQ.An, children: c }),
    });
}
function tZ(e) {
    let {
            game: t,
            userId: l,
            widgetType: i,
            allowEditing: a,
            disableInteraction: s = !1,
            index: r,
            onRemoveGame: d,
            coverRef: c,
        } = e,
        { coverImageUrl: o, iconImageUrl: u, gameName: m, isLoading: g } = (0, tW.A)(t.gameId),
        { registerDragHandleRef: x } = (0, ee.r)(),
        f = a && !s,
        { isDragging: h } = (0, tK.V)((e) => ({ isDragging: e.isDragging() }));
    function I() {
        return (0, n.jsxs)(n.Fragment, {
            children: [
                (0, n.jsx)(tY.A, {
                    imageSrc: o,
                    iconSrc: u,
                    gameName: m,
                    gameId: t.gameId,
                    userId: l,
                    disableInteraction: s,
                    className: (null == o && null == u) || s ? void 0 : tJ.iL,
                    hideTooltip: h,
                    coverRef: c,
                }),
                f && (0, n.jsx)(eR.jV, { buttonRef: x(t.gameId), className: tQ.BU }),
                f && (0, n.jsx)(tq.A, { game: t, widgetType: i, className: tQ.vS, onRemove: () => d?.(t.gameId) }),
            ],
        });
    }
    return g
        ? (0, n.jsx)("div", { className: tJ.mD })
        : f
          ? (0, n.jsx)(t$, {
                widgetType: i,
                index: r ?? 0,
                game: t,
                coverImageUrl: o,
                iconImageUrl: u,
                gameName: m,
                children: I(),
            })
          : (0, n.jsx)("div", { className: tQ.kL, children: I() });
}
function t0(e) {
    let { games: t, userId: l, widgetType: i, allowEditing: a, disableInteraction: s } = e,
        { registerItemRef: r, manageFocusOnDelete: d } = (0, ee.r)();
    return (0, n.jsx)(tB, {
        games: t,
        renderGame: (e, t) =>
            (0, n.jsx)(tZ, {
                index: t,
                game: e,
                userId: l,
                widgetType: i,
                allowEditing: a,
                disableInteraction: s,
                coverRef: r(e.gameId),
                onRemoveGame: d,
            }),
    });
}
function t1(e) {
    let { widgetType: t, allowEditing: l, disableInteraction: i = !1, games: a } = e,
        { getManageButtonForWidget: s } = (0, tO.r)(),
        r = s(t),
        { expanded: d, setExpanded: c } = tT(),
        o = d ? a : a.slice(0, 8),
        u = a.length > 8,
        m = (0, n.jsxs)(n.Fragment, {
            children: [
                (0, n.jsx)(t0, { ...e, games: o }),
                u && (0, n.jsx)(tM, { expanded: d, onClick: () => c((e) => !e) }),
            ],
        });
    return l && !i
        ? (0, n.jsxs)(n.Fragment, {
              children: [
                  (0, n.jsx)(tL, { widgetType: t, gameCount: a.length }),
                  (0, n.jsx)(ee.B, { emptyListFallbackRef: r, children: m }),
              ],
          })
        : m;
}
function t8(e) {
    let { user: t, widget: l, guildId: i, channelId: a, allowEditing: s, disableInteraction: r, ...d } = e;
    return (0, n.jsx)(Q.A, {
        userId: t.id,
        widget: l,
        allowEditing: s,
        disableInteraction: r,
        ...d,
        children:
            l.games.length > 0
                ? (0, n.jsx)(t1, {
                      userId: t.id,
                      widgetType: l.type,
                      games: l.games,
                      guildId: i,
                      channelId: a,
                      allowEditing: s,
                      disableInteraction: r,
                  })
                : (0, n.jsx)(tR, { widget: l }),
    });
}
function t5(e) {
    let { user: t, widget: l, guildId: i, channelId: a, allowEditing: s, disableInteraction: r, ...d } = e;
    return (0, n.jsx)(Q.A, {
        userId: t.id,
        widget: l,
        allowEditing: s,
        disableInteraction: r,
        ...d,
        children:
            l.games.length > 0
                ? (0, n.jsx)(t1, {
                      userId: t.id,
                      widgetType: l.type,
                      games: l.games,
                      guildId: i,
                      channelId: a,
                      allowEditing: s,
                      disableInteraction: r,
                  })
                : (0, n.jsx)(tR, { widget: l }),
    });
}
var t6 = l(646514),
    t2 = l(875620);
function t3(e) {
    let { gameId: t, userId: l, onClick: a } = e,
        { coverImageUrl: s, iconImageUrl: r, gameName: c, isLoading: o } = (0, tW.A)(t),
        u = (0, i.bG)([ty.A], () => ty.A.suggestedFetchIsLoading),
        m = v.intl.formatToPlainString(v.t["3mb1s5"], { game: c });
    return o || u
        ? (0, n.jsx)("div", { className: tJ.mD })
        : (0, n.jsx)(D.m, {
              text: m,
              ariaHidden: !0,
              children: (0, n.jsxs)(d.D, {
                  className: t2.c9,
                  onClick: a,
                  "aria-label": m,
                  children: [
                      (0, n.jsx)(tY.A, {
                          className: t2.Iv,
                          imageSrc: s,
                          iconSrc: r,
                          gameName: c,
                          gameId: t,
                          userId: l,
                          disableInteraction: !0,
                      }),
                      (0, n.jsx)(tf.PlusLargeIcon, { size: "md", className: t2.Xv, color: t6.A.colors.WHITE }),
                  ],
              }),
          });
}
function t7(e) {
    let { userId: t, widgetType: l, ...i } = e,
        { games: a, onAddGame: r } = (0, tb.S)(l),
        { setExpanded: d } = tT(),
        { trackUserProfileEditAction: c } = (0, K.NJ)(),
        o = s.useCallback(
            (e) => {
                (r(e),
                    d(!0),
                    (0, W.ew)({ widgetType: l, game: { gameId: e } }),
                    c({ action: "GAME_ADDED", gameId: e, widgetEdited: l }));
            },
            [r, l, c, d],
        );
    return (0, n.jsx)(ez.A, {
        ...i,
        children: (0, n.jsx)("ul", {
            className: t2.Vg,
            children: a.map((e) => {
                let { gameId: l } = e;
                return (0, n.jsx)("li", { children: (0, n.jsx)(t3, { onClick: () => o(l), userId: t, gameId: l }) }, l);
            }),
        }),
    });
}
var t4 = l(870961);
function t9(e) {
    let { widget: t, ...l } = e;
    switch (t.type) {
        case P.x.FAVORITE_GAMES:
            return (0, n.jsx)(tV, { widget: t, ...l });
        case P.x.CURRENT_GAMES:
            return (0, n.jsx)(tH, { widget: t, ...l });
        case P.x.WANT_TO_PLAY_GAMES:
            return (0, n.jsx)(t5, { widget: t, ...l });
        case P.x.PLAYED_GAMES:
            return (0, n.jsx)(t8, { widget: t, ...l });
        default:
            return null;
    }
}
function le(e) {
    let { widget: t, user: l, allowEditing: i, disableInteraction: a, ...r } = e,
        { setExpanded: d } = tT(),
        { shouldShowSuggestions: c, handleDismissSuggestions: o } = (function (e) {
            let [t, l] = s.useState(!1),
                n = q(e.type),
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
    return (0, n.jsx)(t9, {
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
                          tC,
                          { disabled: f, widgetType: t.type, widget: t, onAddGame: () => d(!0) },
                          `${t.type}-browse-games-popout`,
                      ),
                  ]
                : void 0,
        trailingContent: m && (0, n.jsx)(t7, { userId: l.id, widgetType: t.type, onDismiss: o, className: t4.r }),
        ...r,
    });
}
function lt(e) {
    let { widget: t, ...l } = e;
    return (0, n.jsx)(tS, { widgetType: t.type, children: (0, n.jsx)(le, { widget: t, ...l }) });
}
function ll(e) {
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
function ln(e) {
    let { widget: t, ...l } = e;
    return t instanceof y.R
        ? (0, n.jsx)(ll, { widget: t, ...l })
        : (0, S.fu)(t)
          ? (0, n.jsx)(lt, { widget: t, ...l })
          : t instanceof w.kM
            ? (0, n.jsx)(to, { widget: t, ...l })
            : null;
}
