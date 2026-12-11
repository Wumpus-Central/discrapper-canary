l.d(t, { u: () => ll });
var n = l(477900),
    i = l(855986),
    a = l(587895),
    s = l(582128),
    r = l(834730),
    c = l(939249),
    o = l(43990),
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
    v = l(146587),
    A = l(870771);
let C = A.HL;
function N(e) {
    let { user: t, applicationId: l, guildId: a } = e,
        C = (0, i.bG)([g.default], () => g.default.getId() === t.id, [t.id]),
        N = (0, d.h)(l) ?? null,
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
                              : (0, n.jsx)(c.D, { className: A.Dw, onClick: R, children: L }),
                }),
            }),
            (0, n.jsxs)("div", {
                className: A.o1,
                children: [
                    null != k
                        ? (0, n.jsx)(o.$, {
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
        children: (0, n.jsx)(c.D, {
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
    ei = l(627894),
    ea = l(956050),
    es = l(132319),
    er = l(311043),
    ec = l(195880),
    eo = l(958805),
    ed = l(917148),
    eu = l(219222),
    em = l(288366),
    eg = l(518477),
    ex = l(696016);
function ef(e, t) {
    let { trackUserProfileEditAction: l } = (0, K.NJ)();
    return s.useCallback(() => {
        ((0, eu._V)(e),
            (0, W.mC)(e),
            $.O.announce(v.intl.string(v.t.VCQXvr)),
            l({ action: "CLIP_UPLOAD_CANCELED", widgetEdited: P.x.CLIPS_GALLERY, gameId: t }));
    }, [t, l, e]);
}
function eh(e) {
    let { widgetClipId: t, gameId: l, className: i } = e,
        a = ef(t, l);
    return (0, n.jsx)(et, {
        widgetClipId: t,
        label: v.intl.string(v.t["4z6ldH"]),
        icon: Z.XSmallIcon,
        onClick: a,
        className: i,
    });
}
function eI(e) {
    let { widgetClipId: t, gameId: l, className: i } = e,
        a = ef(t, l),
        s = v.intl.string(v.t["4z6ldH"]);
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
l(600253);
var ep = l(741934),
    ej = l(3026),
    eE = l(34011),
    eb = l(22231),
    ev = l(285796),
    eA = l(404760),
    eC = l(936026);
function eN(e) {
    let { value: t, isPlaceholder: l = !1 } = e;
    return (0, n.jsx)(r.E, {
        variant: "body-sm/medium",
        color: "text-overlay-light",
        className: R()(eC.Qw, { [eC.qf]: l }),
        children: (0, n.jsx)(ej.A, { children: t }),
    });
}
function ey(e) {
    let { clipId: t, title: l, onEditingChange: i } = e,
        { trackUserProfileEditAction: a } = (0, K.NJ)(),
        r = s.useRef(null),
        [o, d] = s.useState(!1),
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
        x = v.intl.string(v.t["2gwc+H"]),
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
            className: R()(eA.kL, eA.oE, eC.ZZ),
            children: [
                (0, n.jsx)(eE.w, {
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
                        className: R()(eC.$, eC.TG),
                        children: [
                            "" === l.trim()
                                ? (0, n.jsx)(eN, { value: x, isPlaceholder: !0 })
                                : (0, n.jsx)(eN, { value: l }),
                            (0, n.jsx)(eb.PencilIcon, { size: "xxs", color: "currentColor", className: eC.wz }),
                        ],
                    }),
                    placeholder: x,
                    label: v.intl.string(v.t.PDnM11),
                    maxLength: 200,
                }),
                o &&
                    "" !== u &&
                    (0, n.jsx)(c.D, {
                        className: eC.mt,
                        "aria-label": v.intl.string(v.t.VkKicb),
                        tabIndex: -1,
                        onMouseDown: (e) => e.preventDefault(),
                        onClick: f,
                        children: (0, n.jsx)(ev.CircleXIcon, { size: "xs", color: "currentColor", "aria-hidden": !0 }),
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
              className: eC.Vh,
              children: [
                  (0, n.jsx)("span", { className: eC.$, children: (0, n.jsx)(eN, { value: s }) }),
                  a &&
                      null != l &&
                      "" !== l &&
                      (0, n.jsx)(r.E, {
                          variant: "body-xs/medium",
                          color: "text-overlay-light",
                          className: eC.W$,
                          children: (0, n.jsx)(ej.A, { children: l }),
                      }),
              ],
          });
}
function eS(e) {
    let { clipId: t, title: l, gameName: i, allowEditing: a, onEditingChange: s } = e;
    return a
        ? (0, n.jsx)(ey, { clipId: t, title: l ?? "", onEditingChange: s })
        : (0, n.jsx)(ew, { title: l, gameName: i });
}
var eT = l(621466),
    ek = l(451395),
    eR = l(241326);
function e_(e, t) {
    let { trackUserProfileEditAction: l } = (0, K.NJ)();
    return s.useCallback(() => {
        ((0, W.mC)(e),
            $.O.announce(v.intl.string(v.t.zyPNb3)),
            l({ action: "CLIP_REMOVED", widgetEdited: P.x.CLIPS_GALLERY, gameId: t }));
    }, [t, l, e]);
}
function eP(e) {
    let { widgetClipId: t, gameId: l, className: i } = e,
        a = e_(t, l);
    return (0, n.jsx)(et, {
        widgetClipId: t,
        label: v.intl.string(v.t.ib6Mgx),
        icon: eR.TrashIcon,
        onClick: a,
        className: i,
    });
}
function eL(e) {
    let { widgetClipId: t, gameId: l } = e,
        i = e_(t, l),
        a = v.intl.string(v.t.ib6Mgx);
    return (0, n.jsx)(D.m, {
        text: a,
        ariaHidden: !0,
        children: (0, n.jsx)(O.K, {
            "aria-label": a,
            icon: eR.TrashIcon,
            size: "sm",
            variant: "overlay-secondary",
            onClick: i,
        }),
    });
}
var eD = l(233002);
function eO(e) {
    let {
            item: t,
            index: l,
            isSelected: i,
            onSelect: a,
            allowEditing: r,
            canReorder: o,
            progressBarRef: d,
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
        j = p && o,
        E = R()(eD.n_, { [eD.Gf]: i }),
        b = (0, n.jsxs)(n.Fragment, {
            children: [
                (0, n.jsxs)(c.D, {
                    innerRef: m(t.key),
                    className: R()(eD.Vs, { [eD.wH]: i }),
                    "aria-pressed": i,
                    "aria-label": v.intl.formatToPlainString(v.t.zrtAwA, { clipNumber: l + 1 }),
                    onClick: () => a(t.key),
                    children: [
                        (0, n.jsx)(ep.A, { item: t, ringSize: "sm", className: eD.nC }),
                        (0, n.jsx)("svg", {
                            className: eD.hN,
                            "aria-hidden": !0,
                            children: (0, n.jsx)("rect", { className: eD.nI }),
                        }),
                        "uploading" !== t.status &&
                            (0, n.jsx)("div", {
                                className: eD.sY,
                                "aria-hidden": !0,
                                children: (0, n.jsx)("div", {
                                    className: eD.DD,
                                    children: (0, n.jsx)("div", {
                                        ref: i && !u ? d : void 0,
                                        className: R()(eD.pP, { [eD.yn]: u }),
                                    }),
                                }),
                            }),
                    ],
                }),
                j && (0, n.jsx)(ek.jV, { buttonRef: g(t.key), className: eD.BU }),
            ],
        });
    return (0, n.jsxs)("li", {
        ref: h,
        className: eD.NI,
        children: [
            p
                ? (0, n.jsx)(ek.mG, {
                      index: l,
                      itemId: t.key,
                      listType: P.x.CLIPS_GALLERY,
                      itemType: "WIDGET_CLIP",
                      itemPreviewProps: { item: t, getWidth: () => h.current?.offsetWidth },
                      "aria-label": v.intl.formatToPlainString(v.t.P9nKjJ, { positionNumber: l + 1 }),
                      onReorder: I,
                      onEnd: () => x(t.key),
                      canDrag: j,
                      className: eD.oE,
                      dropBeforeClassName: eD.A,
                      dropAfterClassName: eD.Ze,
                      draggingClassName: eD.Id,
                      children: b,
                  })
                : b,
            r &&
                ("uploading" === t.status
                    ? (0, n.jsx)(eh, { widgetClipId: t.key, gameId: t.gameId, className: E })
                    : (0, n.jsx)(eP, { widgetClipId: t.key, gameId: t.gameId, className: E })),
        ],
    });
}
function eG(e) {
    let {
            items: t,
            selectedKey: l,
            onSelect: i,
            allowEditing: a = !1,
            animatesEntrance: r = !1,
            progressBarRef: c,
            isSelectedProgressFull: o = !1,
        } = e,
        [d, u] = s.useState(r),
        m = t.filter((e) => "uploading" !== e.status).length > 1,
        g = (0, n.jsx)("ul", {
            className: R()(eD.Xm, { [eD.Hu]: d }),
            style: { "--custom-clips-filmstrip-slots": 4 },
            onAnimationEnd: d
                ? function (e) {
                      ((0, eT.vq)(e.target) && e.target.classList.contains(eD.n_)) || u(!1);
                  }
                : void 0,
            children: t.map((e, t) =>
                (0, n.jsx)(
                    eO,
                    {
                        item: e,
                        index: t,
                        isSelected: e.key === l,
                        onSelect: i,
                        allowEditing: a,
                        canReorder: m,
                        progressBarRef: c,
                        isProgressFull: e.key === l && o,
                    },
                    e.key,
                ),
            ),
        });
    return a ? (0, n.jsx)(ee.B, { emptyListFallbackRef: null, children: g }) : g;
}
var eM = l(798108),
    eF = l(367974),
    eU = l(665039),
    eX = l(607470),
    eH = l(769015),
    eV = l(224360),
    ez = l(335978);
function eB(e) {
    let { clip: t, onAddClip: l } = e,
        i = v.intl.formatToPlainString(v.t["XMBaa+"], { clipName: t.name ?? t.applicationName }),
        [a, r] = s.useState(!1),
        [o, d] = s.useState(!1),
        [u, m] = s.useState(!1),
        g = (0, eU.j)(t),
        x = s.useRef(null),
        f = (a || o) && null != g;
    !f && u && m(!1);
    let h = t.editMetadata?.start ?? 0,
        I = t.editMetadata?.end,
        { gameRecord: p } = (0, z.Ay)(t.applicationId);
    s.useEffect(() => {
        if (!f) return;
        let e = x.current;
        if (null != e)
            return () => {
                (0, eF.A)(e);
            };
    }, [f]);
    let j = s.useCallback(() => l(t), [t, l]),
        E = s.useCallback(() => r(!0), []),
        b = s.useCallback(() => r(!1), []),
        A = s.useCallback(() => d(!0), []),
        C = s.useCallback(() => d(!1), []),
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
        children: (0, n.jsxs)(c.D, {
            className: ez.Vs,
            "aria-label": i,
            onClick: j,
            onFocus: A,
            onBlur: C,
            onMouseEnter: E,
            onMouseLeave: b,
            children: [
                (0, n.jsx)("img", { src: t.thumbnail, alt: "", className: ez.xn, loading: "lazy" }),
                f
                    ? (0, n.jsx)(eX.A, {
                          ref: x,
                          src: g,
                          className: u ? ez.qL : ez.Ki,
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
                    (0, n.jsx)(eH.A, { game: p, size: eH.M.XSMALL, allowUnknownGameIcon: !1, className: ez.Gt }),
            ],
        }),
    });
}
function eK(e) {
    let { clips: t, onAddClip: l, ...i } = e;
    return (0, n.jsx)(eV.A, {
        heading: v.intl.string(v.t["6l8pR5"]),
        ...i,
        children: (0, n.jsx)("ul", {
            className: ez.p_,
            children: t.map((e) =>
                (0, n.jsx)("li", { className: ez.NI, children: (0, n.jsx)(eB, { clip: e, onAddClip: l }) }, e.id),
            ),
        }),
    });
}
var eW = l(113494),
    eY = l(782134),
    eq = l(893007),
    eJ = l(358618),
    eQ = l(983851),
    e$ = l(729475),
    eZ = l(853390),
    e0 = l(230972),
    e1 = l(575943);
let e8 = ["timeupdate", "seeked", "durationchange"];
function e6(e) {
    let t = Number.isFinite(e) && e > 0 ? Math.floor(e) : 0,
        l = Math.floor(t / 60);
    return `${l}:${(t % 60).toString().padStart(2, "0")}`;
}
function e2(e) {
    let { getVideo: t, isPlaying: l, onTogglePlaying: i, isMuted: a, onMutedChange: c, onFullscreen: o } = e,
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
        for (let t of (l(), e8)) e.addEventListener(t, l);
        return () => {
            for (let t of e8) e.removeEventListener(t, l);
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
                (f(e), e > 0 && (h.current = e), c(0 === e));
            },
            [c],
        ),
        C = s.useCallback(() => {
            a ? (0 === x && f(h.current > 0 ? h.current : 1), c(!1)) : c(!0);
        }, [a, c, x]),
        N = s.useCallback((e) => {
            e.currentTarget.contains(e.relatedTarget) || E(!1);
        }, []),
        y = v.intl.string(l ? v.t.ZcgDJX : v.t.RscU7I),
        w = v.intl.string(a ? v.t.YqAjXy : v.t.w4m945),
        S = v.intl.string(v.t.dcl9MQ);
    return (0, n.jsxs)("div", {
        className: e1.ne,
        children: [
            (0, n.jsx)(D.m, {
                text: y,
                ariaHidden: !0,
                children: (0, n.jsx)(O.K, {
                    "aria-label": y,
                    icon: l ? eW.PauseIcon : eY.PlayIcon,
                    size: "sm",
                    variant: "overlay-secondary",
                    onClick: i,
                }),
            }),
            (0, n.jsxs)(r.E, {
                variant: "body-xs/medium",
                color: "text-overlay-light",
                className: e1.kB,
                children: [e6(d), " / ", e6(m)],
            }),
            (0, n.jsx)(eq.A, {
                value: d,
                maxValue: Math.max(m, 1),
                disabled: 0 === m,
                onChange: b,
                hideTooltip: !0,
                "aria-label": v.intl.string(v.t["1c1np/"]),
                formatValue: (e) =>
                    v.intl.formatToPlainString(v.t.bnnNER, { elapsed: (0, eZ.Ar)(e), duration: (0, eZ.Ar)(m) }),
            }),
            (0, n.jsxs)("div", {
                className: e1.pD,
                onMouseEnter: () => p(!0),
                onMouseLeave: () => p(!1),
                onFocus: () => E(!0),
                onBlur: N,
                children: [
                    (0, n.jsx)(O.K, {
                        "aria-label": w,
                        icon: a ? eJ.VoiceXIcon : eQ.VoiceNormalIcon,
                        size: "sm",
                        variant: "overlay-secondary",
                        onClick: C,
                    }),
                    (0, n.jsx)("div", {
                        className: R()(e1.MQ, { [e1.Jr]: I || j }),
                        children: (0, n.jsx)(eq.A, {
                            value: a ? 0 : Math.round(100 * x),
                            step: 10,
                            onChange: (e) => A(e / 100),
                            hideTooltip: !0,
                            "aria-label": v.intl.string(e0.default.XiLvuG),
                            formatValue: (e) => v.intl.formatToPlainString(e0.default["5L6uDs"], { percent: e }),
                        }),
                    }),
                ],
            }),
            (0, n.jsx)(D.m, {
                text: S,
                ariaHidden: !0,
                children: (0, n.jsx)(O.K, {
                    "aria-label": S,
                    icon: e$.FullscreenEnterIcon,
                    size: "sm",
                    variant: "overlay-secondary",
                    onClick: o,
                }),
            }),
        ],
    });
}
var e5 = l(409626),
    e3 = l(692969),
    e7 = l(207803),
    e4 = l(485745),
    e9 = l(308766);
function te(e) {
    let { gameId: t, game: l, userId: i, className: a } = e,
        r = (0, e4.A)(),
        o = (0, e3.A)({
            location: "WidgetClipGameIcon",
            applicationId: t,
            source: e5.GameProfileSources.UserProfile,
            sourceUserId: i,
        }),
        d = s.useCallback(
            (e) => {
                if (r) {
                    (e.preventDefault(), e.stopPropagation(), (0, e7.VQ)());
                    return;
                }
                o?.(e);
            },
            [r, o],
        ),
        u = l.name,
        m = (0, n.jsx)(eH.A, { game: l, size: eH.M.SMALL, allowUnknownGameIcon: !1, className: e9.K });
    return (0, n.jsx)(D.m, {
        text: u,
        ariaHidden: !0,
        children:
            null == o
                ? (0, n.jsx)(D.m, {
                      text: u,
                      ariaHidden: !0,
                      children: (0, n.jsx)("div", { className: a, children: m }),
                  })
                : (0, n.jsx)(c.D, {
                      className: R()(e9.v, a),
                      "aria-label": v.intl.formatToPlainString(v.t["8QLQB+"], { gameName: u }),
                      onClick: d,
                      children: m,
                  }),
    });
}
var tt = l(558285),
    tl = l(608857),
    tn = l(818348),
    ti = l(716112);
let ta = [];
function ts(e) {
    let { canvas: t, className: l } = e,
        i = s.useRef(null);
    return (
        s.useLayoutEffect(() => (i.current?.appendChild(t), () => t.remove()), [t]),
        (0, n.jsx)("div", { ref: i, className: R()(ti.iU, l), "aria-hidden": !0 })
    );
}
function tr(e) {
    let { onClick: t, isFull: l } = e,
        i = v.intl.string(v.t.rI0i0a);
    return (0, n.jsx)(D.m, {
        text: l ? v.intl.formatToPlainString(v.t["cO+v6F"], { maxClips: 4 }) : i,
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
        className: ti.p$,
        children: (0, n.jsx)(r.E, {
            variant: "body-xs/normal",
            color: "text-subtle",
            children: v.intl.format(v.t.FEcbkU, { maxClips: 4 }),
        }),
    });
}
function to(e) {
    let t,
        r,
        o,
        { widget: d, user: u, allowEditing: m, disableInteraction: g, ...x } = e,
        [f, h] = s.useState(!1),
        [I, p] = s.useState(!1),
        [j, E] = s.useState(!0),
        b = (0, i.bG)([M.Ay], () => M.Ay.useReducedMotion),
        A = (0, _.K)(p, 0.5),
        [C, N] = s.useState(!1),
        [y, w] = s.useState(!1),
        S = s.useRef(void 0),
        T = (0, tl.Ay)(d),
        k =
            ((t = (0, i.yK)([X.Ay], () => Object.values(X.Ay.getClips()))),
            (r = (0, i.bG)([X.Ay], () => X.Ay.getSettings().showPovClipsInGallery)),
            (o = (0, i.yK)([er.A], () => t.map((e) => er.A.getGame(e.applicationId) ?? null), [t])),
            s.useMemo(() => {
                let e = new Set();
                for (let t of d.clips) null != t.localClipId && e.add(t.localClipId);
                return t
                    .filter((t, l) => !e.has(t.id) && !!(0, em.A)(t, o[l] ?? null, r))
                    .sort((e, t) => {
                        let l = !0 === e.isFavorite;
                        return l !== (!0 === t.isFavorite) ? (l ? -1 : 1) : t.createdAt - e.createdAt;
                    })
                    .slice(0, 3);
            }, [t, o, r, d.clips])),
        [D, O] = s.useState(null),
        G = T.find((e) => e.key === D) ?? T[0],
        Y = (0, U.sw)(),
        { trackUserProfileAction: $, trackUserProfileEditAction: Z } = (0, K.NJ)(),
        ee = m && !0 !== g,
        et = 0 === T.length,
        ef = T.length >= 4,
        eh = ee && Y,
        ej = eh && !ef,
        eE = T.length > 1,
        [eb, ev] = s.useState(!eE);
    eE || eb || ev(!0);
    let eA = (0, i.yK)(
        [X.Ay],
        () =>
            ej
                ? (function (e) {
                      let t = new Set();
                      for (let l of Object.values(e)) null != l.applicationId && t.add(l.applicationId);
                      return [...t];
                  })(X.Ay.getClips())
                : ta,
        [ej],
    );
    (0, V.x)(eA);
    let [eC, eN] = s.useState(() => k.length >= 3);
    !eC && k.length >= 3 && eN(!0);
    let [ey, ew] = s.useState(!1),
        eT = q(d.type),
        ek = ej && !eT && eC && !ey && k.length > 0,
        [eR, e_] = s.useState(k);
    k.length > 0 && k !== eR && e_(k);
    let [eP, eD] = s.useState(ek),
        [eO, eF] = s.useState(!1);
    (ek !== eP && (eD(ek), eF(!ek && !b)),
        s.useEffect(() => {
            if (!eO) return;
            let e = window.setTimeout(() => eF(!1), 200);
            return () => window.clearTimeout(e);
        }, [eO]));
    let eU = s.useCallback(() => {
            (ew(!0), Z({ action: "DISMISS_SUGGESTED_CLIPS", widgetEdited: P.x.CLIPS_GALLERY }));
        }, [Z]),
        {
            outgoing: eX,
            outgoingFrame: eH,
            hasSwapped: eV,
            keepsGame: ez,
            captureFrame: eB,
        } = (function (e, t) {
            let [l, n] = s.useState(e),
                [i, a] = s.useState(null),
                [r, c] = s.useState(null),
                [o, d] = s.useState(!1),
                [u, m] = s.useState(!1);
            if (e !== l && (n(e), e?.key !== l?.key)) {
                let n = null != l && null != e && !t;
                (a(n ? l : null), n && d(!0), m(n && l.gameId === e.gameId));
            }
            s.useEffect(() => {
                if (null == i) return;
                let e = window.setTimeout(() => {
                    (a(null), c(null));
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
                        c(null != l ? { key: g, canvas: l } : null);
                    },
                    [g, t],
                ),
                f = null != i && r?.key === i.key ? r.canvas : null;
            return { outgoing: i, outgoingFrame: f, hasSwapped: o, keepsGame: u, captureFrame: x };
        })(G, b),
        eW = s.useCallback(() => eB(A.current?.querySelector("video")), [eB, A]),
        eY = s.useCallback(
            (e) => {
                (e !== G?.key && eW(),
                    O(e),
                    w(!1),
                    e !== G?.key && $({ action: "SELECT_CLIP", widgetType: P.x.CLIPS_GALLERY }));
            },
            [eW, G?.key, $],
        ),
        eq = s.useMemo(() => (!0 === g ? [] : T.map(tl.s).filter(B.Vq)), [T, g]),
        eJ = null != G ? eq.findIndex((e) => e.key === G.key) : -1,
        eQ = s.useCallback(() => {
            eJ < 0 ||
                ($({ action: "PRESS_PLAY_CLIP", widgetType: P.x.CLIPS_GALLERY }),
                (0, tt.A)({ clips: eq, startingIndex: eJ }));
        }, [eq, eJ, $]),
        e$ = s.useCallback(
            (e) => {
                e !== j &&
                    (E(e),
                    $({ action: e ? "MUTE_CLIP_PREVIEW" : "UNMUTE_CLIP_PREVIEW", widgetType: P.x.CLIPS_GALLERY }));
            },
            [j, $],
        ),
        eZ = s.useRef(null),
        e0 = s.useCallback((e) => {
            null != eZ.current && (eZ.current.style.transform = `scaleX(${e})`);
        }, []),
        e1 = s.useCallback((e) => {
            (e?.style.removeProperty("transform"), (eZ.current = e));
        }, []),
        e8 = s.useCallback(() => {
            if (eJ < 0) return;
            let e = eq[(eJ + 1) % eq.length];
            null != e && (e.key !== G?.key && eW(), O(e.key));
        }, [eW, eq, eJ, G?.key]),
        e6 = G?.status === "saved" || G?.status === "pending",
        e5 = e6 ? G.gameId : null,
        e3 = eX?.status === "saved" || eX?.status === "pending" ? eX : null,
        { gameRecord: e7 } = (0, z.Ay)(null != e3 ? e3.gameId : null),
        { gameId: e4, gameRecord: e9, isLoading: to } = (0, z.Ay)(e5),
        td = (0, i.bG)([a.A], () => null != e5 && a.A.isFetchingApplication(e5), [e5]),
        tu = e6 && null != G.title && "" !== G.title.trim(),
        tm = e6 && (ee || tu || null != e9 || (null != e4 ? to : td)),
        tg = eJ >= 0,
        tx = eJ >= 0 && !b && I,
        tf = (tx || f) && !C && !y,
        th = s.useCallback(() => A.current?.querySelector("video"), [A]),
        tI = s.useCallback(() => {
            tf ? w(!0) : (w(!1), tx || h(!0));
        }, [tx, tf]),
        [tp, tj] = s.useState(!1),
        [tE, tb] = s.useState(!1),
        tv = s.useRef(void 0),
        tA = s.useRef(tf);
    s.useLayoutEffect(() => {
        tA.current = tf;
    }, [tf]);
    let tC = C || (tp && !(tE && tf)),
        [tN, ty] = s.useState(!1);
    s.useEffect(() => {
        if (!I || tN) return;
        let e = window.setTimeout(() => ty(!0), 300);
        return () => window.clearTimeout(e);
    }, [tN, I]);
    let tw = G?.key,
        [tS, tT] = s.useState(tw),
        [tk, tR] = s.useState(tw),
        [t_, tP] = s.useState(!0);
    (tw !== tk && (tP(tC || (tN && tS === tk)), tR(tw), tT(tw)),
        s.useEffect(() => {
            if (!tN || null == tw || tS !== tw) return;
            let e = window.setTimeout(() => tT(void 0), 2500);
            return () => window.clearTimeout(e);
        }, [tN, tw, tS]));
    let tL = tC || (tN && null != tw && tS === tw),
        tD = s.useCallback(() => {
            (window.clearTimeout(tv.current), tA.current && (tv.current = window.setTimeout(() => tb(!0), 3e3)));
        }, []),
        tO = s.useCallback(() => {
            (tj(!0), tb(!1), tD());
        }, [tD]);
    s.useEffect(
        () => (tf ? (tD(), () => window.clearTimeout(tv.current)) : void window.clearTimeout(tv.current)),
        [tf, tD],
    );
    let tG = s.useCallback(() => {
            (tj(!0), tb(!1), tD());
        }, [tD]),
        tM = tp && eJ >= 0 && !tx;
    s.useEffect(() => {
        if (tM)
            return (
                (S.current = window.setTimeout(() => {
                    (h(!0), $({ action: "HOVER_PLAY_CLIP", widgetType: P.x.CLIPS_GALLERY }));
                }, 150)),
                () => window.clearTimeout(S.current)
            );
    }, [tM, $]);
    let tF = s.useCallback(() => {
        (tj(!1), tb(!1), window.clearTimeout(tv.current), window.clearTimeout(S.current), h(!1));
    }, []);
    s.useEffect(() => {
        (0, H.v)();
    }, []);
    let tU = s.useCallback(
            (e, t) => {
                let l = (function (e, t) {
                    let l;
                    if (null == e.applicationId)
                        return ((0, el.P0)({ text: v.intl.string(v.t.xcLXWy), variant: "critical" }), null);
                    if (!(0, em.A)(e, er.A.getGame(e.applicationId) ?? null, X.Ay.getSettings().showPovClipsInGallery))
                        return ((0, el.P0)({ text: v.intl.string(v.t.iufib1), variant: "critical" }), null);
                    let n = (0, ec.m)();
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
                                c = "exporting";
                            try {
                                let i = await (0, ei.VO)(e, { analyticsLocations: a, watermark: !1 });
                                if (n.signal.aborted || !(0, W.iu)(t)) return;
                                ((c = "uploading"),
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
                                let o = new File([i], "clip.mp4", { type: "video/mp4" }),
                                    d = await eo.A.uploadWidgetClip(o, {
                                        onProgress: (e) => (0, eu.Fj)(t, e),
                                        signal: n.signal,
                                    }),
                                    u = URL.createObjectURL(i);
                                if (!(0, W.WX)(t, d, u)) return void URL.revokeObjectURL(u);
                                ((0, ed.G9)(u),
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
                                        stage: c,
                                        clipType: e.type,
                                        crop: e.editMetadata?.crop,
                                        trackTypes: e.tracks?.map((e) => e.type),
                                    }),
                                    (0, el.P0)({ text: v.intl.string(v.t.iufib1), variant: "critical" }),
                                    r({
                                        action: "exporting" === c ? "CLIP_EXPORT_FAILED" : "CLIP_UPLOAD_FAILED",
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
        tX = s.useCallback((e) => tU(e, eg.IE.SUGGESTED), [tU]),
        tH = s.useCallback(() => {
            var e;
            (Z({ action: "PRESS_ADD_CLIP", widgetEdited: P.x.CLIPS_GALLERY }),
                (e = (e) => tU(e, eg.IE.PICKER)),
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
        }, [tU, Z]);
    return (0, n.jsx)(Q.A, {
        userId: u.id,
        widget: d,
        allowEditing: m,
        disableInteraction: g,
        headerTitle: (0, W.L)(d),
        headerSubtitle: ee && !et ? v.intl.format(v.t.pb2Was, { numClips: 4 }) : void 0,
        headerActionButtons: eh ? [(0, n.jsx)(tr, { onClick: tH, isFull: ef }, "clips-gallery-add-clip")] : void 0,
        trailingContent:
            (ek || eO) &&
            (0, n.jsx)("div", {
                className: R()(ti.MF, { [ti.IT]: eO }),
                inert: eO,
                children: (0, n.jsx)("div", {
                    className: ti.HH,
                    children: (0, n.jsx)("div", {
                        className: ti.$k,
                        children: (0, n.jsx)(eK, { clips: eR, onAddClip: tX, onDismiss: eU }),
                    }),
                }),
            }),
        ...x,
        children:
            null != G
                ? (0, n.jsxs)("div", {
                      className: ti.nV,
                      children: [
                          (0, n.jsxs)("div", {
                              ref: A,
                              className: ti.aM,
                              onMouseEnter: tG,
                              onMouseLeave: tF,
                              onPointerMove: tO,
                              onPointerDown: tO,
                              children: [
                                  (0, n.jsxs)("div", {
                                      className: ti.PP,
                                      children: [
                                          (0, n.jsx)(ep.A, {
                                              item: G,
                                              ringSize: "lg",
                                              isPlaying: tf,
                                              isMuted: j,
                                              modalKey: (0, J.n1)(u.id, x.guildId),
                                              onEnded: eq.length > 1 && !tp ? e8 : void 0,
                                              onProgress: e0,
                                              className: ti.VH,
                                          }),
                                          null != eX &&
                                              (null != eH
                                                  ? (0, n.jsx)(
                                                        ts,
                                                        { canvas: eH, className: ti.zD },
                                                        `outgoing-${eX.key}`,
                                                    )
                                                  : (0, n.jsx)(
                                                        "div",
                                                        {
                                                            className: ti.zD,
                                                            "aria-hidden": !0,
                                                            children: (0, n.jsx)(ep.A, { item: eX, ringSize: "lg" }),
                                                        },
                                                        `outgoing-${eX.key}`,
                                                    )),
                                      ],
                                  }),
                                  eJ >= 0 &&
                                      !C &&
                                      (0, n.jsx)(c.D, {
                                          className: ti.Hf,
                                          "aria-label": v.intl.string(tf ? v.t.ZcgDJX : v.t.RscU7I),
                                          onClick: tI,
                                          tabIndex: -1,
                                          "aria-hidden": !0,
                                      }),
                                  ee &&
                                      "uploading" === G.status &&
                                      (0, n.jsx)(eI, { widgetClipId: G.key, gameId: G.gameId, className: ti.MY }),
                                  tm &&
                                      (0, n.jsx)(eM.A, {
                                          placement: "top",
                                          backdropClassName: R()(ti.Aq, { [ti.oo]: !tL }),
                                          children: (0, n.jsxs)("div", {
                                              className: ti.mY,
                                              children: [
                                                  (0, n.jsxs)("div", {
                                                      className: ti.nh,
                                                      children: [
                                                          null != e3 &&
                                                              t_ &&
                                                              (0, n.jsxs)(
                                                                  "div",
                                                                  {
                                                                      className: R()(ti.$, ti.RG),
                                                                      "aria-hidden": !0,
                                                                      inert: !0,
                                                                      children: [
                                                                          null != e7 &&
                                                                              (0, n.jsx)(te, {
                                                                                  gameId: e3.gameId,
                                                                                  game: e7,
                                                                                  userId: u.id,
                                                                                  className: R()(ti.AT, {
                                                                                      [ti.lz]: ez,
                                                                                  }),
                                                                              }),
                                                                          (0, n.jsx)(eS, {
                                                                              clipId: e3.key,
                                                                              title: e3.title,
                                                                              gameName: e7?.name,
                                                                              allowEditing: ee,
                                                                              onEditingChange: tn.tE,
                                                                          }),
                                                                      ],
                                                                  },
                                                                  `outgoing-${e3.key}`,
                                                              ),
                                                          (0, n.jsxs)(
                                                              "div",
                                                              {
                                                                  className: R()(ti.$, { [ti.Wg]: eV, [ti.pu]: !tL }),
                                                                  children: [
                                                                      null != e9 &&
                                                                          (0, n.jsx)(te, {
                                                                              gameId: G.gameId,
                                                                              game: e9,
                                                                              userId: u.id,
                                                                              className: R()(ti.AT, { [ti.lz]: ez }),
                                                                          }),
                                                                      (0, n.jsx)(eS, {
                                                                          clipId: G.key,
                                                                          title: G.title,
                                                                          gameName: e9?.name,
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
                                                          className: R()(ti.Nv, ti.ME, { [ti.Om]: tC && !C }),
                                                          children: (0, n.jsx)(eL, {
                                                              widgetClipId: G.key,
                                                              gameId: G.gameId,
                                                          }),
                                                      }),
                                              ],
                                          }),
                                      }),
                                  tg &&
                                      (0, n.jsx)(eM.A, {
                                          className: R()(ti.ME, { [ti.Om]: tC }),
                                          children: (0, n.jsx)(e2, {
                                              getVideo: th,
                                              isPlaying: tf,
                                              onTogglePlaying: tI,
                                              isMuted: j,
                                              onMutedChange: e$,
                                              onFullscreen: eQ,
                                          }),
                                      }),
                              ],
                          }),
                          eE &&
                              (0, n.jsx)(eG, {
                                  items: T,
                                  selectedKey: G.key,
                                  onSelect: eY,
                                  allowEditing: ee,
                                  progressBarRef: e1,
                                  isSelectedProgressFull: eJ < 0,
                                  animatesEntrance: eb && !b,
                              }),
                      ],
                  })
                : (0, n.jsx)(tc, {}),
    });
}
var td = l(896170),
    tu = l(265872),
    tm = l(305866),
    tg = l(873200),
    tx = l(663341),
    tf = l(778747),
    th = l(321108),
    tI = l(106191),
    tp = l(404277),
    tj = l(939200),
    tE = l(813832),
    tb = l(67710);
function tv(e) {
    let { widgetType: t, widget: l, onAddGame: i, children: a, ...c } = e,
        o = s.useMemo(() => new Set(l.games.map((e) => e.gameId)), [l.games]),
        { trackUserProfileEditAction: d } = (0, K.NJ)(),
        [u, m] = s.useState(""),
        g = s.useRef(""),
        {
            options: x,
            matchSorterOptions: f,
            metadataByGameId: h,
            onSelect: I,
            endSession: p,
        } = (0, tj.R)({ surface: tf.K.PROFILE_WIDGET, query: u }),
        j = u.trim().length > 0,
        { gameIds: E, onAddGame: b } = (0, tE.S)(t),
        A = (0, th.A)(E),
        C = s.useCallback(
            (e) => {
                (I(e),
                    (0, W.ew)({ widgetType: t, game: { gameId: e } }),
                    $.O.announce(v.intl.string(v.t.q0U3DE)),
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
                    { id: String(e.value), value: String(e.value), label: e.label, disabled: o.has(e.value) },
                ]),
            );
            if (j) return [...e.values()];
            let t = A.filter((e) => !o.has(e.id) && (0, W.XX)(e)).map((e) => ({
                    id: String(e.id),
                    value: String(e.id),
                    label: e.name,
                    disabled: !1,
                })),
                l = new Set(t.map((e) => e.id)),
                n = [...e.values()].filter((e) => !l.has(e.id));
            return [...t, ...n];
        }, [x, o, A, j]),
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
                    className: tb.mN,
                    children: [
                        null != t &&
                            (0, n.jsx)(tI.A, {
                                game: { id: t, icon: l?.icon },
                                iconClassName: tb.DG,
                                withBackground: !0,
                            }),
                        (0, n.jsx)(r.E, {
                            variant: "body-md/medium",
                            color: "currentColor",
                            lineClamp: 1,
                            className: tb.EF,
                            children: e.label,
                        }),
                        (0, n.jsx)(tp.A, { platforms: l?.platformAvailability }),
                    ],
                });
            },
            [y],
        ),
        S = s.useCallback((e) => e, []),
        T = s.useMemo(() => ({ ...f, threshold: td.Ht.rankings.CONTAINS, keys: ["label"] }), [f]),
        k = s.useCallback((e) => (j || "" === e.trim() ? N.length : (0, td.Ht)(N, e, T).length), [j, N, T]),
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
    return (0, n.jsx)(tu.Y, {
        ...c,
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
            return (0, n.jsx)(tm.l, {
                className: tb.C2,
                "aria-label": v.intl.string(v.t.uqw8wK),
                children: (0, n.jsxs)(tg.iS, {
                    selectionMode: "single",
                    value: null,
                    onSelectionChange: (e) => {
                        null != e && (C(e), t(), p());
                    },
                    options: N,
                    matchSorterOptions: T,
                    customMatchSorter: j ? S : void 0,
                    children: [
                        (0, n.jsx)(tg.a3, {
                            label: v.intl.string(v.t["5h0QOP"]),
                            hideLabel: !0,
                            placeholder: v.intl.string(v.t["5h0QOP"]),
                            autoFocus: !0,
                            onQueryChange: R,
                        }),
                        (0, n.jsx)(tg.X2, { maxVisibleItems: 7, renderListItem: w }),
                    ],
                }),
            });
        },
        children: (e) => a(e),
    });
}
function tA(e) {
    let { disabled: t, ...l } = e,
        i = s.useRef(null);
    return (0, n.jsx)(tv, {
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
function tC(e) {
    let t = s.useRef(null);
    return (0, n.jsx)(tv, {
        targetElementRef: t,
        position: "right",
        align: "top",
        ...e,
        children: (e) =>
            (0, n.jsx)(c.D, {
                innerRef: t,
                className: tb.cV,
                "aria-label": v.intl.string(v.t.PYyENc),
                ...e,
                children: (0, n.jsx)(tx.PlusLargeIcon, { color: "currentColor" }),
            }),
    });
}
var tN = l(61881);
let ty = s.createContext(null);
function tw(e) {
    let { widgetType: t, children: l } = e,
        a = (0, i.bG)([tN.A], () => {
            let e = tN.A.getPendingWidgets();
            if (null == e) return !1;
            let l = e.find((e) => e.type === t);
            if (null == l) return !1;
            let n = (0, W.cv)(t);
            return l.games.length > n;
        }),
        [r, c] = s.useState(a),
        o = s.useMemo(() => ({ expanded: r, setExpanded: c }), [r]);
    return (0, n.jsx)(ty.Provider, { value: o, children: l });
}
function tS() {
    let e = s.useContext(ty);
    if (null == e)
        throw Error("useGameWidgetExpandCollapse must be used within a GameWidgetExpandCollapseContextProvider");
    return e;
}
var tT = l(67438);
function tk(e) {
    let { widget: t } = e,
        l = (0, W.cv)(t.type),
        i = 1 === l,
        a = i ? v.intl.string(v.t["3FdPBT"]) : v.intl.format(v.t.W8K2GH, { maxGames: l });
    return (0, n.jsxs)("div", {
        className: i ? tT.O : tT.k,
        children: [
            i && (0, n.jsx)(tC, { widget: t, widgetType: t.type }),
            (0, n.jsx)(r.E, { variant: "body-xs/normal", color: "text-subtle", children: a }),
        ],
    });
}
var tR = l(683071),
    t_ = l(312252);
function tP(e) {
    let { widgetType: t, gameCount: l } = e,
        i = (0, W.cv)(t);
    return l <= i
        ? null
        : (0, n.jsx)("div", {
              className: t_.l,
              children: (0, n.jsx)(tR.w, {
                  type: "warning",
                  message: v.intl.formatToPlainString(v.t.Rv3wYq, { maxGames: i }),
                  role: "alert",
              }),
          });
}
var tL = l(958479),
    tD = l(192),
    tO = l(954165);
function tG(e) {
    let { onClick: t, expanded: l } = e;
    return (0, n.jsx)(c.D, {
        onClick: t,
        className: tO.x,
        "aria-expanded": l,
        children: (0, n.jsx)(r.E, {
            variant: "body-sm/medium",
            color: "none",
            children: l ? v.intl.string(v.t["6MwJo/"]) : v.intl.string(v.t.lBeKY2),
        }),
    });
}
var tM = l(148420);
function tF(e) {
    let { games: t, user: l, widgetType: i, ...a } = e,
        { registerItemRef: s, manageFocusOnDelete: r } = (0, ee.r)();
    return (0, n.jsx)("ul", {
        className: tM.h,
        children: t.map((e, t) =>
            (0, n.jsx)(
                "li",
                {
                    children: (0, n.jsx)(tL.A, {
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
function tU(e) {
    let { widgetType: t, allowEditing: l, disableInteraction: i = !1, games: a } = e,
        { getManageButtonForWidget: s } = (0, tD.r)(),
        r = s(t),
        { expanded: c, setExpanded: o } = tS(),
        d = c ? a : a.slice(0, 2),
        u = a.length > 2,
        m = (0, n.jsxs)(n.Fragment, {
            children: [
                (0, n.jsx)(tF, { ...e, games: d }),
                u && (0, n.jsx)(tG, { expanded: c, onClick: () => o((e) => !e) }),
            ],
        });
    return l && !i
        ? (0, n.jsxs)(n.Fragment, {
              children: [
                  (0, n.jsx)(tP, { widgetType: t, gameCount: a.length }),
                  (0, n.jsx)(ee.B, { emptyListFallbackRef: r, children: m }),
              ],
          })
        : m;
}
function tX(e) {
    let { user: t, widget: l, guildId: i, channelId: a, allowEditing: s, disableInteraction: r, ...c } = e;
    return (0, n.jsx)(Q.A, {
        userId: t.id,
        widget: l,
        allowEditing: s,
        disableInteraction: r,
        ...c,
        children:
            l.games.length > 0
                ? (0, n.jsx)(tU, {
                      user: t,
                      widgetType: l.type,
                      games: l.games,
                      guildId: i,
                      channelId: a,
                      allowEditing: s,
                      disableInteraction: r,
                  })
                : (0, n.jsx)(tk, { widget: l }),
    });
}
function tH(e) {
    let { user: t, widget: l, guildId: i, channelId: a, allowEditing: s, disableInteraction: r, ...c } = e,
        o = l.games[0];
    return (0, n.jsx)(Q.A, {
        userId: t.id,
        widget: l,
        allowEditing: s,
        disableInteraction: r,
        ...c,
        children:
            null != o
                ? (0, n.jsx)(tL.A, {
                      user: t,
                      widgetType: l.type,
                      game: o,
                      guildId: i,
                      channelId: a,
                      allowEditing: s,
                      disableInteraction: r,
                  })
                : (0, n.jsx)(tk, { widget: l }),
    });
}
var tV = l(793693);
function tz(e) {
    let { games: t, renderGame: l } = e;
    return (0, n.jsx)("ul", {
        className: tV.V,
        children: t.map((e, t) => (0, n.jsx)("li", { children: l(e, t) }, e.gameId)),
    });
}
var tB = l(675816),
    tK = l(201438),
    tW = l(10974),
    tY = l(858808),
    tq = l(365611),
    tJ = l(900850);
function tQ(e) {
    let { index: t, widgetType: l, game: i, coverImageUrl: a, iconImageUrl: r, gameName: c, children: o } = e,
        { manageFocusOnReorder: d } = (0, ee.r)(),
        u = s.useRef(null);
    return (0, n.jsx)(ek.mG, {
        index: t,
        itemId: i.gameId,
        listType: l,
        itemType: "GAME_COVER",
        itemPreviewProps: { imageSrc: a, iconSrc: r, gameName: c, getWidth: () => u.current?.offsetWidth },
        "aria-label": v.intl.formatToPlainString(v.t["0dR3gw"], { positionNumber: t + 1 }),
        onReorder: (e, t) => (0, W.Un)(l, e, t),
        onEnd: () => d(i.gameId),
        className: tJ.kL,
        dropBeforeClassName: tJ.A,
        dropAfterClassName: tJ.Ze,
        draggingClassName: tJ.Id,
        children: (0, n.jsx)("div", { ref: u, className: tJ.An, children: o }),
    });
}
function t$(e) {
    let {
            game: t,
            userId: l,
            widgetType: i,
            allowEditing: a,
            disableInteraction: s = !1,
            index: r,
            onRemoveGame: c,
            coverRef: o,
        } = e,
        { coverImageUrl: d, iconImageUrl: u, gameName: m, isLoading: g } = (0, tK.A)(t.gameId),
        { registerDragHandleRef: x } = (0, ee.r)(),
        f = a && !s,
        { isDragging: h } = (0, tB.V)((e) => ({ isDragging: e.isDragging() }));
    function I() {
        return (0, n.jsxs)(n.Fragment, {
            children: [
                (0, n.jsx)(tW.A, {
                    imageSrc: d,
                    iconSrc: u,
                    gameName: m,
                    gameId: t.gameId,
                    userId: l,
                    disableInteraction: s,
                    className: (null == d && null == u) || s ? void 0 : tq.iL,
                    hideTooltip: h,
                    coverRef: o,
                }),
                f && (0, n.jsx)(ek.jV, { buttonRef: x(t.gameId), className: tJ.BU }),
                f && (0, n.jsx)(tY.A, { game: t, widgetType: i, className: tJ.vS, onRemove: () => c?.(t.gameId) }),
            ],
        });
    }
    return g
        ? (0, n.jsx)("div", { className: tq.mD })
        : f
          ? (0, n.jsx)(tQ, {
                widgetType: i,
                index: r ?? 0,
                game: t,
                coverImageUrl: d,
                iconImageUrl: u,
                gameName: m,
                children: I(),
            })
          : (0, n.jsx)("div", { className: tJ.kL, children: I() });
}
function tZ(e) {
    let { games: t, userId: l, widgetType: i, allowEditing: a, disableInteraction: s } = e,
        { registerItemRef: r, manageFocusOnDelete: c } = (0, ee.r)();
    return (0, n.jsx)(tz, {
        games: t,
        renderGame: (e, t) =>
            (0, n.jsx)(t$, {
                index: t,
                game: e,
                userId: l,
                widgetType: i,
                allowEditing: a,
                disableInteraction: s,
                coverRef: r(e.gameId),
                onRemoveGame: c,
            }),
    });
}
function t0(e) {
    let { widgetType: t, allowEditing: l, disableInteraction: i = !1, games: a } = e,
        { getManageButtonForWidget: s } = (0, tD.r)(),
        r = s(t),
        { expanded: c, setExpanded: o } = tS(),
        d = c ? a : a.slice(0, 8),
        u = a.length > 8,
        m = (0, n.jsxs)(n.Fragment, {
            children: [
                (0, n.jsx)(tZ, { ...e, games: d }),
                u && (0, n.jsx)(tG, { expanded: c, onClick: () => o((e) => !e) }),
            ],
        });
    return l && !i
        ? (0, n.jsxs)(n.Fragment, {
              children: [
                  (0, n.jsx)(tP, { widgetType: t, gameCount: a.length }),
                  (0, n.jsx)(ee.B, { emptyListFallbackRef: r, children: m }),
              ],
          })
        : m;
}
function t1(e) {
    let { user: t, widget: l, guildId: i, channelId: a, allowEditing: s, disableInteraction: r, ...c } = e;
    return (0, n.jsx)(Q.A, {
        userId: t.id,
        widget: l,
        allowEditing: s,
        disableInteraction: r,
        ...c,
        children:
            l.games.length > 0
                ? (0, n.jsx)(t0, {
                      userId: t.id,
                      widgetType: l.type,
                      games: l.games,
                      guildId: i,
                      channelId: a,
                      allowEditing: s,
                      disableInteraction: r,
                  })
                : (0, n.jsx)(tk, { widget: l }),
    });
}
function t8(e) {
    let { user: t, widget: l, guildId: i, channelId: a, allowEditing: s, disableInteraction: r, ...c } = e;
    return (0, n.jsx)(Q.A, {
        userId: t.id,
        widget: l,
        allowEditing: s,
        disableInteraction: r,
        ...c,
        children:
            l.games.length > 0
                ? (0, n.jsx)(t0, {
                      userId: t.id,
                      widgetType: l.type,
                      games: l.games,
                      guildId: i,
                      channelId: a,
                      allowEditing: s,
                      disableInteraction: r,
                  })
                : (0, n.jsx)(tk, { widget: l }),
    });
}
var t6 = l(646514),
    t2 = l(875620);
function t5(e) {
    let { gameId: t, userId: l, onClick: a } = e,
        { coverImageUrl: s, iconImageUrl: r, gameName: o, isLoading: d } = (0, tK.A)(t),
        u = (0, i.bG)([tN.A], () => tN.A.suggestedFetchIsLoading),
        m = v.intl.formatToPlainString(v.t["3mb1s5"], { game: o });
    return d || u
        ? (0, n.jsx)("div", { className: tq.mD })
        : (0, n.jsx)(D.m, {
              text: m,
              ariaHidden: !0,
              children: (0, n.jsxs)(c.D, {
                  className: t2.c9,
                  onClick: a,
                  "aria-label": m,
                  children: [
                      (0, n.jsx)(tW.A, {
                          className: t2.Iv,
                          imageSrc: s,
                          iconSrc: r,
                          gameName: o,
                          gameId: t,
                          userId: l,
                          disableInteraction: !0,
                      }),
                      (0, n.jsx)(tx.PlusLargeIcon, { size: "md", className: t2.Xv, color: t6.A.colors.WHITE }),
                  ],
              }),
          });
}
function t3(e) {
    let { userId: t, widgetType: l, ...i } = e,
        { games: a, onAddGame: r } = (0, tE.S)(l),
        { setExpanded: c } = tS(),
        { trackUserProfileEditAction: o } = (0, K.NJ)(),
        d = s.useCallback(
            (e) => {
                (r(e),
                    c(!0),
                    (0, W.ew)({ widgetType: l, game: { gameId: e } }),
                    o({ action: "GAME_ADDED", gameId: e, widgetEdited: l }));
            },
            [r, l, o, c],
        );
    return (0, n.jsx)(eV.A, {
        ...i,
        children: (0, n.jsx)("ul", {
            className: t2.Vg,
            children: a.map((e) => {
                let { gameId: l } = e;
                return (0, n.jsx)("li", { children: (0, n.jsx)(t5, { onClick: () => d(l), userId: t, gameId: l }) }, l);
            }),
        }),
    });
}
var t7 = l(870961);
function t4(e) {
    let { widget: t, ...l } = e;
    switch (t.type) {
        case P.x.FAVORITE_GAMES:
            return (0, n.jsx)(tH, { widget: t, ...l });
        case P.x.CURRENT_GAMES:
            return (0, n.jsx)(tX, { widget: t, ...l });
        case P.x.WANT_TO_PLAY_GAMES:
            return (0, n.jsx)(t8, { widget: t, ...l });
        case P.x.PLAYED_GAMES:
            return (0, n.jsx)(t1, { widget: t, ...l });
        default:
            return null;
    }
}
function t9(e) {
    let { widget: t, user: l, allowEditing: i, disableInteraction: a, ...r } = e,
        { setExpanded: c } = tS(),
        { shouldShowSuggestions: o, handleDismissSuggestions: d } = (function (e) {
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
        m = u && o,
        g = (0, W.L)(t),
        x = (0, W.FM)(t, { showEditingControls: u }),
        f = (0, W.uA)(t),
        h = 1 === (0, W.cv)(t.type);
    return (0, n.jsx)(t4, {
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
                          tA,
                          { disabled: f, widgetType: t.type, widget: t, onAddGame: () => c(!0) },
                          `${t.type}-browse-games-popout`,
                      ),
                  ]
                : void 0,
        trailingContent: m && (0, n.jsx)(t3, { userId: l.id, widgetType: t.type, onDismiss: d, className: t7.r }),
        ...r,
    });
}
function le(e) {
    let { widget: t, ...l } = e;
    return (0, n.jsx)(tw, { widgetType: t.type, children: (0, n.jsx)(t9, { widget: t, ...l }) });
}
function lt(e) {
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
function ll(e) {
    let { widget: t, ...l } = e;
    return t instanceof y.R
        ? (0, n.jsx)(lt, { widget: t, ...l })
        : (0, S.fu)(t)
          ? (0, n.jsx)(le, { widget: t, ...l })
          : t instanceof w.kM
            ? (0, n.jsx)(to, { widget: t, ...l })
            : null;
}
