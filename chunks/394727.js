l.d(t, { u: () => le });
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
    K = l(202163),
    z = l(183555),
    B = l(735321),
    W = l(851767);
function Y(e) {
    return (0, i.bG)(
        [g.default, W.A],
        () => (W.A.getUserProfile(g.default.getId())?.widgets ?? []).some((t) => t.type === e),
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
var et = l(858899),
    el = l(762555),
    en = l(627894),
    ei = l(956050),
    ea = l(132319),
    es = l(311043),
    er = l(195880),
    ec = l(958805),
    eo = l(219222),
    ed = l(288366),
    eu = l(518477),
    em = l(696016);
function eg(e, t) {
    let { trackUserProfileEditAction: l } = (0, z.NJ)();
    return s.useCallback(() => {
        ((0, eo._V)(e),
            (0, B.mC)(e),
            Q.O.announce(v.intl.string(v.t.VCQXvr)),
            l({ action: "CLIP_UPLOAD_CANCELED", widgetEdited: P.x.CLIPS_GALLERY, gameId: t }));
    }, [t, l, e]);
}
function ex(e) {
    let { widgetClipId: t, gameId: l, className: i } = e,
        a = eg(t, l);
    return (0, n.jsx)(ee, {
        widgetClipId: t,
        label: v.intl.string(v.t["4z6ldH"]),
        icon: $.XSmallIcon,
        onClick: a,
        className: i,
    });
}
function ef(e) {
    let { widgetClipId: t, gameId: l, className: i } = e,
        a = eg(t, l),
        s = v.intl.string(v.t["4z6ldH"]);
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
    ev = l(936026);
function eA(e) {
    let { value: t, isPlaceholder: l = !1 } = e;
    return (0, n.jsx)(r.E, {
        variant: "body-sm/medium",
        color: "text-overlay-light",
        className: R()(ev.Qw, { [ev.qf]: l }),
        children: (0, n.jsx)(eI.A, { children: t }),
    });
}
function eC(e) {
    let { clipId: t, title: l, onEditingChange: i } = e,
        { trackUserProfileEditAction: a } = (0, z.NJ)(),
        r = s.useRef(null),
        [o, d] = s.useState(!1),
        [u, m] = s.useState(l),
        g = s.useCallback(
            (e) => {
                let n = e.trim();
                n !== l.trim() &&
                    ((0, B.mI)(t, n),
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
            className: R()(eb.kL, eb.oE, ev.ZZ),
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
                        className: R()(ev.$, ev.TG),
                        children: [
                            "" === l.trim()
                                ? (0, n.jsx)(eA, { value: x, isPlaceholder: !0 })
                                : (0, n.jsx)(eA, { value: l }),
                            (0, n.jsx)(ej.PencilIcon, { size: "xxs", color: "currentColor", className: ev.wz }),
                        ],
                    }),
                    placeholder: x,
                    label: v.intl.string(v.t.PDnM11),
                    maxLength: 200,
                }),
                o &&
                    "" !== u &&
                    (0, n.jsx)(c.D, {
                        className: ev.mt,
                        "aria-label": v.intl.string(v.t.VkKicb),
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
              className: ev.Vh,
              children: [
                  (0, n.jsx)("span", { className: ev.$, children: (0, n.jsx)(eA, { value: s }) }),
                  a &&
                      null != l &&
                      "" !== l &&
                      (0, n.jsx)(r.E, {
                          variant: "body-xs/medium",
                          color: "text-overlay-light",
                          className: ev.W$,
                          children: (0, n.jsx)(eI.A, { children: l }),
                      }),
              ],
          });
}
function ey(e) {
    let { clipId: t, title: l, gameName: i, allowEditing: a, onEditingChange: s } = e;
    return a
        ? (0, n.jsx)(eC, { clipId: t, title: l ?? "", onEditingChange: s })
        : (0, n.jsx)(eN, { title: l, gameName: i });
}
var ew = l(621466),
    eS = l(451395),
    eT = l(241326);
function ek(e, t) {
    let { trackUserProfileEditAction: l } = (0, z.NJ)();
    return s.useCallback(() => {
        ((0, B.mC)(e),
            Q.O.announce(v.intl.string(v.t.zyPNb3)),
            l({ action: "CLIP_REMOVED", widgetEdited: P.x.CLIPS_GALLERY, gameId: t }));
    }, [t, l, e]);
}
function eR(e) {
    let { widgetClipId: t, gameId: l, className: i } = e,
        a = ek(t, l);
    return (0, n.jsx)(ee, {
        widgetClipId: t,
        label: v.intl.string(v.t.ib6Mgx),
        icon: eT.TrashIcon,
        onClick: a,
        className: i,
    });
}
function e_(e) {
    let { widgetClipId: t, gameId: l } = e,
        i = ek(t, l),
        a = v.intl.string(v.t.ib6Mgx);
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
            canReorder: o,
            progressBarRef: d,
            isProgressFull: u,
        } = e,
        { registerItemRef: m, registerDragHandleRef: g, manageFocusOnReorder: x } = (0, Z.r)(),
        { trackUserProfileEditAction: f } = (0, z.NJ)(),
        h = s.useRef(null),
        I = s.useCallback(
            (e, t) => {
                e !== t && ((0, B.N5)(e, t), f({ action: "CLIP_REORDERED", widgetEdited: P.x.CLIPS_GALLERY }));
            },
            [f],
        ),
        p = r && ("saved" === t.status || "pending" === t.status),
        j = p && o,
        E = R()(eP.n_, { [eP.Gf]: i }),
        b = (0, n.jsxs)(n.Fragment, {
            children: [
                (0, n.jsxs)(c.D, {
                    innerRef: m(t.key),
                    className: R()(eP.Vs, { [eP.wH]: i }),
                    "aria-pressed": i,
                    "aria-label": v.intl.formatToPlainString(v.t.zrtAwA, { clipNumber: l + 1 }),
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
                      "aria-label": v.intl.formatToPlainString(v.t.P9nKjJ, { positionNumber: l + 1 }),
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
            progressBarRef: c,
            isSelectedProgressFull: o = !1,
        } = e,
        [d, u] = s.useState(r),
        m = t.filter((e) => "uploading" !== e.status).length > 1,
        g = (0, n.jsx)("ul", {
            className: R()(eP.Xm, { [eP.Hu]: d }),
            style: { "--custom-clips-filmstrip-slots": 4 },
            onAnimationEnd: d
                ? function (e) {
                      ((0, ew.vq)(e.target) && e.target.classList.contains(eP.n_)) || u(!1);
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
                        progressBarRef: c,
                        isProgressFull: e.key === l && o,
                    },
                    e.key,
                ),
            ),
        });
    return a ? (0, n.jsx)(Z.B, { emptyListFallbackRef: null, children: g }) : g;
}
var eO = l(798108),
    eG = l(367974),
    eM = l(665039),
    eF = l(607470),
    eU = l(769015),
    eX = l(224360),
    eH = l(335978);
function eV(e) {
    let { clip: t, onAddClip: l } = e,
        i = v.intl.formatToPlainString(v.t["XMBaa+"], { clipName: t.name ?? t.applicationName }),
        [a, r] = s.useState(!1),
        [o, d] = s.useState(!1),
        [u, m] = s.useState(!1),
        g = (0, eM.j)(t),
        x = s.useRef(null),
        f = (a || o) && null != g;
    !f && u && m(!1);
    let h = t.editMetadata?.start ?? 0,
        I = t.editMetadata?.end,
        { gameRecord: p } = (0, K.Ay)(t.applicationId);
    s.useEffect(() => {
        if (!f) return;
        let e = x.current;
        if (null != e)
            return () => {
                (0, eG.A)(e);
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
            className: eH.Vs,
            "aria-label": i,
            onClick: j,
            onFocus: A,
            onBlur: C,
            onMouseEnter: E,
            onMouseLeave: b,
            children: [
                (0, n.jsx)("img", { src: t.thumbnail, alt: "", className: eH.xn, loading: "lazy" }),
                f
                    ? (0, n.jsx)(eF.A, {
                          ref: x,
                          src: g,
                          className: u ? eH.qL : eH.Ki,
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
                    (0, n.jsx)(eU.A, { game: p, size: eU.M.XSMALL, allowUnknownGameIcon: !1, className: eH.Gt }),
            ],
        }),
    });
}
function eK(e) {
    let { clips: t, onAddClip: l, ...i } = e;
    return (0, n.jsx)(eX.A, {
        heading: v.intl.string(v.t["6l8pR5"]),
        ...i,
        children: (0, n.jsx)("ul", {
            className: eH.p_,
            children: t.map((e) =>
                (0, n.jsx)("li", { className: eH.NI, children: (0, n.jsx)(eV, { clip: e, onAddClip: l }) }, e.id),
            ),
        }),
    });
}
var ez = l(113494),
    eB = l(782134),
    eW = l(893007),
    eY = l(358618),
    eq = l(983851),
    eJ = l(729475),
    eQ = l(853390),
    e$ = l(230972),
    eZ = l(575943);
let e0 = ["timeupdate", "seeked", "durationchange"];
function e1(e) {
    let t = Number.isFinite(e) && e > 0 ? Math.floor(e) : 0,
        l = Math.floor(t / 60);
    return `${l}:${(t % 60).toString().padStart(2, "0")}`;
}
function e8(e) {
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
        for (let t of (l(), e0)) e.addEventListener(t, l);
        return () => {
            for (let t of e0) e.removeEventListener(t, l);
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
        className: eZ.ne,
        children: [
            (0, n.jsx)(D.m, {
                text: y,
                ariaHidden: !0,
                children: (0, n.jsx)(O.K, {
                    "aria-label": y,
                    icon: l ? ez.PauseIcon : eB.PlayIcon,
                    size: "sm",
                    variant: "overlay-secondary",
                    onClick: i,
                }),
            }),
            (0, n.jsxs)(r.E, {
                variant: "body-xs/medium",
                color: "text-overlay-light",
                className: eZ.kB,
                children: [e1(d), " / ", e1(m)],
            }),
            (0, n.jsx)(eW.A, {
                value: d,
                maxValue: Math.max(m, 1),
                disabled: 0 === m,
                onChange: b,
                hideTooltip: !0,
                "aria-label": v.intl.string(v.t["1c1np/"]),
                formatValue: (e) =>
                    v.intl.formatToPlainString(v.t.bnnNER, { elapsed: (0, eQ.Ar)(e), duration: (0, eQ.Ar)(m) }),
            }),
            (0, n.jsxs)("div", {
                className: eZ.pD,
                onMouseEnter: () => p(!0),
                onMouseLeave: () => p(!1),
                onFocus: () => E(!0),
                onBlur: N,
                children: [
                    (0, n.jsx)(O.K, {
                        "aria-label": w,
                        icon: a ? eY.VoiceXIcon : eq.VoiceNormalIcon,
                        size: "sm",
                        variant: "overlay-secondary",
                        onClick: C,
                    }),
                    (0, n.jsx)("div", {
                        className: R()(eZ.MQ, { [eZ.Jr]: I || j }),
                        children: (0, n.jsx)(eW.A, {
                            value: a ? 0 : Math.round(100 * x),
                            step: 10,
                            onChange: (e) => A(e / 100),
                            hideTooltip: !0,
                            "aria-label": v.intl.string(e$.default.XiLvuG),
                            formatValue: (e) => v.intl.formatToPlainString(e$.default["5L6uDs"], { percent: e }),
                        }),
                    }),
                ],
            }),
            (0, n.jsx)(D.m, {
                text: S,
                ariaHidden: !0,
                children: (0, n.jsx)(O.K, {
                    "aria-label": S,
                    icon: eJ.FullscreenEnterIcon,
                    size: "sm",
                    variant: "overlay-secondary",
                    onClick: o,
                }),
            }),
        ],
    });
}
var e5 = l(409626),
    e6 = l(692969),
    e2 = l(207803),
    e7 = l(485745),
    e3 = l(308766);
function e4(e) {
    let { gameId: t, game: l, userId: i, className: a } = e,
        r = (0, e7.A)(),
        o = (0, e6.A)({
            location: "WidgetClipGameIcon",
            applicationId: t,
            source: e5.GameProfileSources.UserProfile,
            sourceUserId: i,
        }),
        d = s.useCallback(
            (e) => {
                if (r) {
                    (e.preventDefault(), e.stopPropagation(), (0, e2.VQ)());
                    return;
                }
                o?.(e);
            },
            [r, o],
        ),
        u = l.name,
        m = (0, n.jsx)(eU.A, { game: l, size: eU.M.SMALL, allowUnknownGameIcon: !1, className: e3.K });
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
                      className: R()(e3.v, a),
                      "aria-label": v.intl.formatToPlainString(v.t["8QLQB+"], { gameName: u }),
                      onClick: d,
                      children: m,
                  }),
    });
}
var e9 = l(558285),
    te = l(608857),
    tt = l(818348),
    tl = l(716112);
let tn = [];
function ti(e) {
    let { canvas: t, className: l } = e,
        i = s.useRef(null);
    return (
        s.useLayoutEffect(() => (i.current?.appendChild(t), () => t.remove()), [t]),
        (0, n.jsx)("div", { ref: i, className: R()(tl.iU, l), "aria-hidden": !0 })
    );
}
function ta(e) {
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
function ts() {
    return (0, n.jsx)("div", {
        className: tl.p$,
        children: (0, n.jsx)(r.E, {
            variant: "body-xs/normal",
            color: "text-subtle",
            children: v.intl.format(v.t.FEcbkU, { maxClips: 4 }),
        }),
    });
}
function tr(e) {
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
        T = (0, te.A)(d),
        k =
            ((t = (0, i.yK)([X.Ay], () => Object.values(X.Ay.getClips()))),
            (r = (0, i.bG)([X.Ay], () => X.Ay.getSettings().showPovClipsInGallery)),
            (o = (0, i.yK)([es.A], () => t.map((e) => es.A.getGame(e.applicationId) ?? null), [t])),
            s.useMemo(() => {
                let e = new Set();
                for (let t of d.clips) null != t.localClipId && e.add(t.localClipId);
                return t
                    .filter((t, l) => !e.has(t.id) && !!(0, ed.A)(t, o[l] ?? null, r))
                    .sort((e, t) => {
                        let l = !0 === e.isFavorite;
                        return l !== (!0 === t.isFavorite) ? (l ? -1 : 1) : t.createdAt - e.createdAt;
                    })
                    .slice(0, 3);
            }, [t, o, r, d.clips])),
        [D, O] = s.useState(null),
        G = T.find((e) => e.key === D) ?? T[0],
        W = (0, U.sw)(),
        { trackUserProfileAction: Q, trackUserProfileEditAction: $ } = (0, z.NJ)(),
        Z = m && !0 !== g,
        ee = 0 === T.length,
        eg = T.length >= 4,
        ex = Z && W,
        eI = ex && !eg,
        ep = T.length > 1,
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
                : tn,
        [eI],
    );
    (0, V.x)(eb);
    let [ev, eA] = s.useState(() => k.length >= 3);
    !ev && k.length >= 3 && eA(!0);
    let [eC, eN] = s.useState(!1),
        ew = Y(d.type),
        eS = eI && !ew && ev && !eC && k.length > 0,
        [eT, ek] = s.useState(k);
    k.length > 0 && k !== eT && ek(k);
    let [eR, eP] = s.useState(eS),
        [eL, eG] = s.useState(!1);
    (eS !== eR && (eP(eS), eG(!eS && !b)),
        s.useEffect(() => {
            if (!eL) return;
            let e = window.setTimeout(() => eG(!1), 200);
            return () => window.clearTimeout(e);
        }, [eL]));
    let eM = s.useCallback(() => {
            (eN(!0), $({ action: "DISMISS_SUGGESTED_CLIPS", widgetEdited: P.x.CLIPS_GALLERY }));
        }, [$]),
        {
            outgoing: eF,
            outgoingFrame: eU,
            hasSwapped: eX,
            keepsGame: eH,
            captureFrame: eV,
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
        ez = s.useCallback(() => eV(A.current?.querySelector("video")), [eV, A]),
        eB = s.useCallback(
            (e) => {
                (e !== G?.key && ez(),
                    O(e),
                    w(!1),
                    e !== G?.key && Q({ action: "SELECT_CLIP", widgetType: P.x.CLIPS_GALLERY }));
            },
            [ez, G?.key, Q],
        ),
        eW = s.useMemo(() => (!0 === g ? [] : T.filter(te.K)), [T, g]),
        eY = null != G ? eW.findIndex((e) => e.key === G.key) : -1,
        eq = s.useCallback(() => {
            eY < 0 ||
                (Q({ action: "PRESS_PLAY_CLIP", widgetType: P.x.CLIPS_GALLERY }),
                (0, e9.A)({ clips: eW, startingIndex: eY }));
        }, [eW, eY, Q]),
        eJ = s.useCallback(
            (e) => {
                e !== j &&
                    (E(e),
                    Q({ action: e ? "MUTE_CLIP_PREVIEW" : "UNMUTE_CLIP_PREVIEW", widgetType: P.x.CLIPS_GALLERY }));
            },
            [j, Q],
        ),
        eQ = s.useRef(null),
        e$ = s.useCallback((e) => {
            null != eQ.current && (eQ.current.style.transform = `scaleX(${e})`);
        }, []),
        eZ = s.useCallback((e) => {
            (e?.style.removeProperty("transform"), (eQ.current = e));
        }, []),
        e0 = s.useCallback(() => {
            if (eY < 0) return;
            let e = eW[(eY + 1) % eW.length];
            null != e && (e.key !== G?.key && ez(), O(e.key));
        }, [ez, eW, eY, G?.key]),
        e1 = G?.status === "saved" || G?.status === "pending",
        e5 = e1 ? G.gameId : null,
        e6 = eF?.status === "saved" || eF?.status === "pending" ? eF : null,
        { gameRecord: e2 } = (0, K.Ay)(null != e6 ? e6.gameId : null),
        { gameId: e7, gameRecord: e3, isLoading: tr } = (0, K.Ay)(e5),
        tc = (0, i.bG)([a.A], () => null != e5 && a.A.isFetchingApplication(e5), [e5]),
        to = e1 && null != G.title && "" !== G.title.trim(),
        td = e1 && (Z || to || null != e3 || (null != e7 ? tr : tc)),
        tu = eY >= 0,
        tm = eY >= 0 && !b && I,
        tg = (tm || f) && !C && !y,
        tx = s.useCallback(() => A.current?.querySelector("video"), [A]),
        tf = s.useCallback(() => {
            tg ? w(!0) : (w(!1), tm || h(!0));
        }, [tm, tg]),
        [th, tI] = s.useState(!1),
        [tp, tj] = s.useState(!1),
        tE = s.useRef(void 0),
        tb = s.useRef(tg);
    s.useLayoutEffect(() => {
        tb.current = tg;
    }, [tg]);
    let tv = C || (th && !(tp && tg)),
        [tA, tC] = s.useState(!1);
    s.useEffect(() => {
        if (!I || tA) return;
        let e = window.setTimeout(() => tC(!0), 300);
        return () => window.clearTimeout(e);
    }, [tA, I]);
    let tN = G?.key,
        [ty, tw] = s.useState(tN),
        [tS, tT] = s.useState(tN),
        [tk, tR] = s.useState(!0);
    (tN !== tS && (tR(tv || (tA && ty === tS)), tT(tN), tw(tN)),
        s.useEffect(() => {
            if (!tA || null == tN || ty !== tN) return;
            let e = window.setTimeout(() => tw(void 0), 2500);
            return () => window.clearTimeout(e);
        }, [tA, tN, ty]));
    let t_ = tv || (tA && null != tN && ty === tN),
        tP = s.useCallback(() => {
            (window.clearTimeout(tE.current), tb.current && (tE.current = window.setTimeout(() => tj(!0), 3e3)));
        }, []),
        tL = s.useCallback(() => {
            (tI(!0), tj(!1), tP());
        }, [tP]);
    s.useEffect(
        () => (tg ? (tP(), () => window.clearTimeout(tE.current)) : void window.clearTimeout(tE.current)),
        [tg, tP],
    );
    let tD = s.useCallback(() => {
            (tI(!0),
                tj(!1),
                tP(),
                eY < 0 ||
                    tm ||
                    (S.current = window.setTimeout(() => {
                        (h(!0), Q({ action: "HOVER_PLAY_CLIP", widgetType: P.x.CLIPS_GALLERY }));
                    }, 150)));
        }, [tm, eY, tP, Q]),
        tO = s.useCallback(() => {
            (tI(!1), tj(!1), window.clearTimeout(tE.current), window.clearTimeout(S.current), h(!1));
        }, []);
    (s.useEffect(() => () => window.clearTimeout(S.current), []),
        s.useEffect(() => {
            (0, H.v)();
        }, []));
    let tG = s.useCallback(
            (e, t) => {
                let l = (function (e, t) {
                    let l;
                    if (null == e.applicationId)
                        return ((0, et.P0)({ text: v.intl.string(v.t.xcLXWy), variant: "critical" }), null);
                    if (!(0, ed.A)(e, es.A.getGame(e.applicationId) ?? null, X.Ay.getSettings().showPovClipsInGallery))
                        return ((0, et.P0)({ text: v.intl.string(v.t.iufib1), variant: "critical" }), null);
                    let n = (0, er.m)();
                    if (
                        !(0, B.$C)({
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
                        (0, eo.yf)(n, i),
                        (async function (e, t, l, n, i) {
                            let { analyticsLocations: a, source: s, trackEditAction: r } = i,
                                c = "exporting";
                            try {
                                let i = await (0, en.VO)(e, { analyticsLocations: a, watermark: !1 });
                                if (n.signal.aborted || !(0, B.iu)(t)) return;
                                ((c = "uploading"),
                                    (async function (e, t) {
                                        let l = URL.createObjectURL(t);
                                        try {
                                            let t = await (0, ei.m)(l, 0);
                                            (0, B.QN)(e, t);
                                        } catch (e) {
                                            em.GU.warn(
                                                `Clips gallery widget thumbnail refresh failed; keeping placeholder: ${e}`,
                                            );
                                        } finally {
                                            URL.revokeObjectURL(l);
                                        }
                                    })(t, i).catch(() => {}));
                                let o = new File([i], "clip.mp4", { type: "video/mp4" }),
                                    d = await ec.A.uploadWidgetClip(o, {
                                        onProgress: (e) => (0, eo.Fj)(t, e),
                                        signal: n.signal,
                                    });
                                if (!(0, B.WX)(t, d)) return;
                                r({
                                    action: s === eu.IE.PICKER ? "CLIP_ADDED_FROM_PICKER" : "CLIP_ADDED_FROM_SUGGESTED",
                                    widgetEdited: P.x.CLIPS_GALLERY,
                                    gameId: l,
                                });
                            } catch (i) {
                                if (n.signal.aborted) return;
                                ((0, B.mC)(t),
                                    em.GU.error("Failed to upload a clip for the clips gallery widget", i, {
                                        stage: c,
                                        clipType: e.type,
                                        crop: e.editMetadata?.crop,
                                        trackTypes: e.tracks?.map((e) => e.type),
                                    }),
                                    (0, et.P0)({ text: v.intl.string(v.t.iufib1), variant: "critical" }),
                                    r({
                                        action: "exporting" === c ? "CLIP_EXPORT_FAILED" : "CLIP_UPLOAD_FAILED",
                                        widgetEdited: P.x.CLIPS_GALLERY,
                                        gameId: l,
                                    }));
                            } finally {
                                (0, eo.cG)(t);
                            }
                        })(e, n, e.applicationId, i, t),
                        n
                    );
                })(e, { analyticsLocations: [F.A.USER_PROFILE_MODAL_V2], source: t, trackEditAction: $ });
                null != l && O(l);
            },
            [$],
        ),
        tM = s.useCallback((e) => tG(e, eu.IE.SUGGESTED), [tG]),
        tF = s.useCallback(() => {
            var e;
            ($({ action: "PRESS_ADD_CLIP", widgetEdited: P.x.CLIPS_GALLERY }),
                (e = (e) => tG(e, eu.IE.PICKER)),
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
                    { modalKey: em.nm },
                ));
        }, [tG, $]);
    return (0, n.jsx)(J.A, {
        userId: u.id,
        widget: d,
        allowEditing: m,
        disableInteraction: g,
        headerTitle: (0, B.L)(d),
        headerSubtitle: Z && !ee ? v.intl.format(v.t.pb2Was, { numClips: 4 }) : void 0,
        headerActionButtons: ex ? [(0, n.jsx)(ta, { onClick: tF, isFull: eg }, "clips-gallery-add-clip")] : void 0,
        trailingContent:
            (eS || eL) &&
            (0, n.jsx)("div", {
                className: R()(tl.MF, { [tl.IT]: eL }),
                inert: eL,
                children: (0, n.jsx)("div", {
                    className: tl.HH,
                    children: (0, n.jsx)("div", {
                        className: tl.$k,
                        children: (0, n.jsx)(eK, { clips: eT, onAddClip: tM, onDismiss: eM }),
                    }),
                }),
            }),
        ...x,
        children:
            null != G
                ? (0, n.jsxs)("div", {
                      className: tl.nV,
                      children: [
                          (0, n.jsxs)("div", {
                              ref: A,
                              className: tl.aM,
                              onMouseEnter: tD,
                              onMouseLeave: tO,
                              onPointerMove: tL,
                              onPointerDown: tL,
                              children: [
                                  (0, n.jsxs)("div", {
                                      className: tl.PP,
                                      children: [
                                          (0, n.jsx)(eh.A, {
                                              item: G,
                                              ringSize: "lg",
                                              isPlaying: tg,
                                              isMuted: j,
                                              modalKey: (0, q.n1)(u.id, x.guildId),
                                              onEnded: eW.length > 1 && !th ? e0 : void 0,
                                              onProgress: e$,
                                              className: tl.VH,
                                          }),
                                          null != eF &&
                                              (null != eU
                                                  ? (0, n.jsx)(
                                                        ti,
                                                        { canvas: eU, className: tl.zD },
                                                        `outgoing-${eF.key}`,
                                                    )
                                                  : (0, n.jsx)(
                                                        "div",
                                                        {
                                                            className: tl.zD,
                                                            "aria-hidden": !0,
                                                            children: (0, n.jsx)(eh.A, { item: eF, ringSize: "lg" }),
                                                        },
                                                        `outgoing-${eF.key}`,
                                                    )),
                                      ],
                                  }),
                                  eY >= 0 &&
                                      !C &&
                                      (0, n.jsx)(c.D, {
                                          className: tl.Hf,
                                          "aria-label": v.intl.string(tg ? v.t.ZcgDJX : v.t.RscU7I),
                                          onClick: tf,
                                          tabIndex: -1,
                                          "aria-hidden": !0,
                                      }),
                                  Z &&
                                      "uploading" === G.status &&
                                      (0, n.jsx)(ef, { widgetClipId: G.key, gameId: G.gameId, className: tl.MY }),
                                  td &&
                                      (0, n.jsx)(eO.A, {
                                          placement: "top",
                                          backdropClassName: R()(tl.Aq, { [tl.oo]: !t_ }),
                                          children: (0, n.jsxs)("div", {
                                              className: tl.mY,
                                              children: [
                                                  (0, n.jsxs)("div", {
                                                      className: tl.nh,
                                                      children: [
                                                          null != e6 &&
                                                              tk &&
                                                              (0, n.jsxs)(
                                                                  "div",
                                                                  {
                                                                      className: R()(tl.$, tl.RG),
                                                                      "aria-hidden": !0,
                                                                      inert: !0,
                                                                      children: [
                                                                          null != e2 &&
                                                                              (0, n.jsx)(e4, {
                                                                                  gameId: e6.gameId,
                                                                                  game: e2,
                                                                                  userId: u.id,
                                                                                  className: R()(tl.AT, {
                                                                                      [tl.lz]: eH,
                                                                                  }),
                                                                              }),
                                                                          (0, n.jsx)(ey, {
                                                                              clipId: e6.key,
                                                                              title: e6.title,
                                                                              gameName: e2?.name,
                                                                              allowEditing: Z,
                                                                              onEditingChange: tt.tE,
                                                                          }),
                                                                      ],
                                                                  },
                                                                  `outgoing-${e6.key}`,
                                                              ),
                                                          (0, n.jsxs)(
                                                              "div",
                                                              {
                                                                  className: R()(tl.$, { [tl.Wg]: eX, [tl.pu]: !t_ }),
                                                                  children: [
                                                                      null != e3 &&
                                                                          (0, n.jsx)(e4, {
                                                                              gameId: G.gameId,
                                                                              game: e3,
                                                                              userId: u.id,
                                                                              className: R()(tl.AT, { [tl.lz]: eH }),
                                                                          }),
                                                                      (0, n.jsx)(ey, {
                                                                          clipId: G.key,
                                                                          title: G.title,
                                                                          gameName: e3?.name,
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
                                                          className: R()(tl.Nv, tl.ME, { [tl.Om]: tv && !C }),
                                                          children: (0, n.jsx)(e_, {
                                                              widgetClipId: G.key,
                                                              gameId: G.gameId,
                                                          }),
                                                      }),
                                              ],
                                          }),
                                      }),
                                  tu &&
                                      (0, n.jsx)(eO.A, {
                                          className: R()(tl.ME, { [tl.Om]: tv }),
                                          children: (0, n.jsx)(e8, {
                                              getVideo: tx,
                                              isPlaying: tg,
                                              onTogglePlaying: tf,
                                              isMuted: j,
                                              onMutedChange: eJ,
                                              onFullscreen: eq,
                                          }),
                                      }),
                              ],
                          }),
                          ep &&
                              (0, n.jsx)(eD, {
                                  items: T,
                                  selectedKey: G.key,
                                  onSelect: eB,
                                  allowEditing: Z,
                                  progressBarRef: eZ,
                                  isSelectedProgressFull: eY < 0,
                                  animatesEntrance: ej && !b,
                              }),
                      ],
                  })
                : (0, n.jsx)(ts, {}),
    });
}
var tc = l(896170),
    to = l(265872),
    td = l(305866),
    tu = l(873200),
    tm = l(663341),
    tg = l(778747),
    tx = l(321108),
    tf = l(106191),
    th = l(404277),
    tI = l(939200),
    tp = l(813832),
    tj = l(67710);
function tE(e) {
    let { widgetType: t, widget: l, onAddGame: i, children: a, ...c } = e,
        o = s.useMemo(() => new Set(l.games.map((e) => e.gameId)), [l.games]),
        { trackUserProfileEditAction: d } = (0, z.NJ)(),
        [u, m] = s.useState(""),
        g = s.useRef(""),
        {
            options: x,
            matchSorterOptions: f,
            metadataByGameId: h,
            onSelect: I,
            endSession: p,
        } = (0, tI.R)({ surface: tg.K.PROFILE_WIDGET, query: u }),
        j = u.trim().length > 0,
        { gameIds: E, onAddGame: b } = (0, tp.S)(t),
        A = (0, tx.A)(E),
        C = s.useCallback(
            (e) => {
                (I(e),
                    (0, B.ew)({ widgetType: t, game: { gameId: e } }),
                    Q.O.announce(v.intl.string(v.t.q0U3DE)),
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
            let t = A.filter((e) => !o.has(e.id) && (0, B.XX)(e)).map((e) => ({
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
                    className: tj.mN,
                    children: [
                        null != t &&
                            (0, n.jsx)(tf.A, {
                                game: { id: t, icon: l?.icon },
                                iconClassName: tj.DG,
                                withBackground: !0,
                            }),
                        (0, n.jsx)(r.E, {
                            variant: "body-md/medium",
                            color: "currentColor",
                            lineClamp: 1,
                            className: tj.EF,
                            children: e.label,
                        }),
                        (0, n.jsx)(th.A, { platforms: l?.platformAvailability }),
                    ],
                });
            },
            [y],
        ),
        S = s.useCallback((e) => e, []),
        T = s.useMemo(() => ({ ...f, threshold: tc.Ht.rankings.CONTAINS, keys: ["label"] }), [f]),
        k = s.useCallback((e) => (j || "" === e.trim() ? N.length : (0, tc.Ht)(N, e, T).length), [j, N, T]),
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
    return (0, n.jsx)(to.Y, {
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
            return (0, n.jsx)(td.l, {
                className: tj.C2,
                "aria-label": v.intl.string(v.t.uqw8wK),
                children: (0, n.jsxs)(tu.iS, {
                    selectionMode: "single",
                    value: null,
                    onSelectionChange: (e) => {
                        null != e && (C(e), t(), p());
                    },
                    options: N,
                    matchSorterOptions: T,
                    customMatchSorter: j ? S : void 0,
                    children: [
                        (0, n.jsx)(tu.a3, {
                            label: v.intl.string(v.t["5h0QOP"]),
                            hideLabel: !0,
                            placeholder: v.intl.string(v.t["5h0QOP"]),
                            autoFocus: !0,
                            onQueryChange: R,
                        }),
                        (0, n.jsx)(tu.X2, { maxVisibleItems: 7, renderListItem: w }),
                    ],
                }),
            });
        },
        children: (e) => a(e),
    });
}
function tb(e) {
    let { disabled: t, ...l } = e,
        i = s.useRef(null);
    return (0, n.jsx)(tE, {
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
function tv(e) {
    let t = s.useRef(null);
    return (0, n.jsx)(tE, {
        targetElementRef: t,
        position: "right",
        align: "top",
        ...e,
        children: (e) =>
            (0, n.jsx)(c.D, {
                innerRef: t,
                className: tj.cV,
                "aria-label": v.intl.string(v.t.PYyENc),
                ...e,
                children: (0, n.jsx)(tm.PlusLargeIcon, { color: "currentColor" }),
            }),
    });
}
var tA = l(61881);
let tC = s.createContext(null);
function tN(e) {
    let { widgetType: t, children: l } = e,
        a = (0, i.bG)([tA.A], () => {
            let e = tA.A.getPendingWidgets();
            if (null == e) return !1;
            let l = e.find((e) => e.type === t);
            if (null == l) return !1;
            let n = (0, B.cv)(t);
            return l.games.length > n;
        }),
        [r, c] = s.useState(a),
        o = s.useMemo(() => ({ expanded: r, setExpanded: c }), [r]);
    return (0, n.jsx)(tC.Provider, { value: o, children: l });
}
function ty() {
    let e = s.useContext(tC);
    if (null == e)
        throw Error("useGameWidgetExpandCollapse must be used within a GameWidgetExpandCollapseContextProvider");
    return e;
}
var tw = l(67438);
function tS(e) {
    let { widget: t } = e,
        l = (0, B.cv)(t.type),
        i = 1 === l,
        a = i ? v.intl.string(v.t["3FdPBT"]) : v.intl.format(v.t.W8K2GH, { maxGames: l });
    return (0, n.jsxs)("div", {
        className: i ? tw.O : tw.k,
        children: [
            i && (0, n.jsx)(tv, { widget: t, widgetType: t.type }),
            (0, n.jsx)(r.E, { variant: "body-xs/normal", color: "text-subtle", children: a }),
        ],
    });
}
var tT = l(683071),
    tk = l(312252);
function tR(e) {
    let { widgetType: t, gameCount: l } = e,
        i = (0, B.cv)(t);
    return l <= i
        ? null
        : (0, n.jsx)("div", {
              className: tk.l,
              children: (0, n.jsx)(tT.w, {
                  type: "warning",
                  message: v.intl.formatToPlainString(v.t.Rv3wYq, { maxGames: i }),
                  role: "alert",
              }),
          });
}
var t_ = l(958479),
    tP = l(192),
    tL = l(954165);
function tD(e) {
    let { onClick: t, expanded: l } = e;
    return (0, n.jsx)(c.D, {
        onClick: t,
        className: tL.x,
        "aria-expanded": l,
        children: (0, n.jsx)(r.E, {
            variant: "body-sm/medium",
            color: "none",
            children: l ? v.intl.string(v.t["6MwJo/"]) : v.intl.string(v.t.lBeKY2),
        }),
    });
}
var tO = l(148420);
function tG(e) {
    let { games: t, user: l, widgetType: i, ...a } = e,
        { registerItemRef: s, manageFocusOnDelete: r } = (0, Z.r)();
    return (0, n.jsx)("ul", {
        className: tO.h,
        children: t.map((e, t) =>
            (0, n.jsx)(
                "li",
                {
                    children: (0, n.jsx)(t_.A, {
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
function tM(e) {
    let { widgetType: t, allowEditing: l, disableInteraction: i = !1, games: a } = e,
        { getManageButtonForWidget: s } = (0, tP.r)(),
        r = s(t),
        { expanded: c, setExpanded: o } = ty(),
        d = c ? a : a.slice(0, 2),
        u = a.length > 2,
        m = (0, n.jsxs)(n.Fragment, {
            children: [
                (0, n.jsx)(tG, { ...e, games: d }),
                u && (0, n.jsx)(tD, { expanded: c, onClick: () => o((e) => !e) }),
            ],
        });
    return l && !i
        ? (0, n.jsxs)(n.Fragment, {
              children: [
                  (0, n.jsx)(tR, { widgetType: t, gameCount: a.length }),
                  (0, n.jsx)(Z.B, { emptyListFallbackRef: r, children: m }),
              ],
          })
        : m;
}
function tF(e) {
    let { user: t, widget: l, guildId: i, channelId: a, allowEditing: s, disableInteraction: r, ...c } = e;
    return (0, n.jsx)(J.A, {
        userId: t.id,
        widget: l,
        allowEditing: s,
        disableInteraction: r,
        ...c,
        children:
            l.games.length > 0
                ? (0, n.jsx)(tM, {
                      user: t,
                      widgetType: l.type,
                      games: l.games,
                      guildId: i,
                      channelId: a,
                      allowEditing: s,
                      disableInteraction: r,
                  })
                : (0, n.jsx)(tS, { widget: l }),
    });
}
function tU(e) {
    let { user: t, widget: l, guildId: i, channelId: a, allowEditing: s, disableInteraction: r, ...c } = e,
        o = l.games[0];
    return (0, n.jsx)(J.A, {
        userId: t.id,
        widget: l,
        allowEditing: s,
        disableInteraction: r,
        ...c,
        children:
            null != o
                ? (0, n.jsx)(t_.A, {
                      user: t,
                      widgetType: l.type,
                      game: o,
                      guildId: i,
                      channelId: a,
                      allowEditing: s,
                      disableInteraction: r,
                  })
                : (0, n.jsx)(tS, { widget: l }),
    });
}
var tX = l(793693);
function tH(e) {
    let { games: t, renderGame: l } = e;
    return (0, n.jsx)("ul", {
        className: tX.V,
        children: t.map((e, t) => (0, n.jsx)("li", { children: l(e, t) }, e.gameId)),
    });
}
var tV = l(675816),
    tK = l(201438),
    tz = l(10974),
    tB = l(858808),
    tW = l(365611),
    tY = l(900850);
function tq(e) {
    let { index: t, widgetType: l, game: i, coverImageUrl: a, iconImageUrl: r, gameName: c, children: o } = e,
        { manageFocusOnReorder: d } = (0, Z.r)(),
        u = s.useRef(null);
    return (0, n.jsx)(eS.mG, {
        index: t,
        itemId: i.gameId,
        listType: l,
        itemType: "GAME_COVER",
        itemPreviewProps: { imageSrc: a, iconSrc: r, gameName: c, getWidth: () => u.current?.offsetWidth },
        "aria-label": v.intl.formatToPlainString(v.t["0dR3gw"], { positionNumber: t + 1 }),
        onReorder: (e, t) => (0, B.Un)(l, e, t),
        onEnd: () => d(i.gameId),
        className: tY.kL,
        dropBeforeClassName: tY.A,
        dropAfterClassName: tY.Ze,
        draggingClassName: tY.Id,
        children: (0, n.jsx)("div", { ref: u, className: tY.An, children: o }),
    });
}
function tJ(e) {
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
        { registerDragHandleRef: x } = (0, Z.r)(),
        f = a && !s,
        { isDragging: h } = (0, tV.V)((e) => ({ isDragging: e.isDragging() }));
    function I() {
        return (0, n.jsxs)(n.Fragment, {
            children: [
                (0, n.jsx)(tz.A, {
                    imageSrc: d,
                    iconSrc: u,
                    gameName: m,
                    gameId: t.gameId,
                    userId: l,
                    disableInteraction: s,
                    className: (null == d && null == u) || s ? void 0 : tW.iL,
                    hideTooltip: h,
                    coverRef: o,
                }),
                f && (0, n.jsx)(eS.jV, { buttonRef: x(t.gameId), className: tY.BU }),
                f && (0, n.jsx)(tB.A, { game: t, widgetType: i, className: tY.vS, onRemove: () => c?.(t.gameId) }),
            ],
        });
    }
    return g
        ? (0, n.jsx)("div", { className: tW.mD })
        : f
          ? (0, n.jsx)(tq, {
                widgetType: i,
                index: r ?? 0,
                game: t,
                coverImageUrl: d,
                iconImageUrl: u,
                gameName: m,
                children: I(),
            })
          : (0, n.jsx)("div", { className: tY.kL, children: I() });
}
function tQ(e) {
    let { games: t, userId: l, widgetType: i, allowEditing: a, disableInteraction: s } = e,
        { registerItemRef: r, manageFocusOnDelete: c } = (0, Z.r)();
    return (0, n.jsx)(tH, {
        games: t,
        renderGame: (e, t) =>
            (0, n.jsx)(tJ, {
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
function t$(e) {
    let { widgetType: t, allowEditing: l, disableInteraction: i = !1, games: a } = e,
        { getManageButtonForWidget: s } = (0, tP.r)(),
        r = s(t),
        { expanded: c, setExpanded: o } = ty(),
        d = c ? a : a.slice(0, 8),
        u = a.length > 8,
        m = (0, n.jsxs)(n.Fragment, {
            children: [
                (0, n.jsx)(tQ, { ...e, games: d }),
                u && (0, n.jsx)(tD, { expanded: c, onClick: () => o((e) => !e) }),
            ],
        });
    return l && !i
        ? (0, n.jsxs)(n.Fragment, {
              children: [
                  (0, n.jsx)(tR, { widgetType: t, gameCount: a.length }),
                  (0, n.jsx)(Z.B, { emptyListFallbackRef: r, children: m }),
              ],
          })
        : m;
}
function tZ(e) {
    let { user: t, widget: l, guildId: i, channelId: a, allowEditing: s, disableInteraction: r, ...c } = e;
    return (0, n.jsx)(J.A, {
        userId: t.id,
        widget: l,
        allowEditing: s,
        disableInteraction: r,
        ...c,
        children:
            l.games.length > 0
                ? (0, n.jsx)(t$, {
                      userId: t.id,
                      widgetType: l.type,
                      games: l.games,
                      guildId: i,
                      channelId: a,
                      allowEditing: s,
                      disableInteraction: r,
                  })
                : (0, n.jsx)(tS, { widget: l }),
    });
}
function t0(e) {
    let { user: t, widget: l, guildId: i, channelId: a, allowEditing: s, disableInteraction: r, ...c } = e;
    return (0, n.jsx)(J.A, {
        userId: t.id,
        widget: l,
        allowEditing: s,
        disableInteraction: r,
        ...c,
        children:
            l.games.length > 0
                ? (0, n.jsx)(t$, {
                      userId: t.id,
                      widgetType: l.type,
                      games: l.games,
                      guildId: i,
                      channelId: a,
                      allowEditing: s,
                      disableInteraction: r,
                  })
                : (0, n.jsx)(tS, { widget: l }),
    });
}
var t1 = l(646514),
    t8 = l(875620);
function t5(e) {
    let { gameId: t, userId: l, onClick: a } = e,
        { coverImageUrl: s, iconImageUrl: r, gameName: o, isLoading: d } = (0, tK.A)(t),
        u = (0, i.bG)([tA.A], () => tA.A.suggestedFetchIsLoading),
        m = v.intl.formatToPlainString(v.t["3mb1s5"], { game: o });
    return d || u
        ? (0, n.jsx)("div", { className: tW.mD })
        : (0, n.jsx)(D.m, {
              text: m,
              ariaHidden: !0,
              children: (0, n.jsxs)(c.D, {
                  className: t8.c9,
                  onClick: a,
                  "aria-label": m,
                  children: [
                      (0, n.jsx)(tz.A, {
                          className: t8.Iv,
                          imageSrc: s,
                          iconSrc: r,
                          gameName: o,
                          gameId: t,
                          userId: l,
                          disableInteraction: !0,
                      }),
                      (0, n.jsx)(tm.PlusLargeIcon, { size: "md", className: t8.Xv, color: t1.A.colors.WHITE }),
                  ],
              }),
          });
}
function t6(e) {
    let { userId: t, widgetType: l, ...i } = e,
        { games: a, onAddGame: r } = (0, tp.S)(l),
        { setExpanded: c } = ty(),
        { trackUserProfileEditAction: o } = (0, z.NJ)(),
        d = s.useCallback(
            (e) => {
                (r(e),
                    c(!0),
                    (0, B.ew)({ widgetType: l, game: { gameId: e } }),
                    o({ action: "GAME_ADDED", gameId: e, widgetEdited: l }));
            },
            [r, l, o, c],
        );
    return (0, n.jsx)(eX.A, {
        ...i,
        children: (0, n.jsx)("ul", {
            className: t8.Vg,
            children: a.map((e) => {
                let { gameId: l } = e;
                return (0, n.jsx)("li", { children: (0, n.jsx)(t5, { onClick: () => d(l), userId: t, gameId: l }) }, l);
            }),
        }),
    });
}
var t2 = l(870961);
function t7(e) {
    let { widget: t, ...l } = e;
    switch (t.type) {
        case P.x.FAVORITE_GAMES:
            return (0, n.jsx)(tU, { widget: t, ...l });
        case P.x.CURRENT_GAMES:
            return (0, n.jsx)(tF, { widget: t, ...l });
        case P.x.WANT_TO_PLAY_GAMES:
            return (0, n.jsx)(t0, { widget: t, ...l });
        case P.x.PLAYED_GAMES:
            return (0, n.jsx)(tZ, { widget: t, ...l });
        default:
            return null;
    }
}
function t3(e) {
    let { widget: t, user: l, allowEditing: i, disableInteraction: a, ...r } = e,
        { setExpanded: c } = ty(),
        { shouldShowSuggestions: o, handleDismissSuggestions: d } = (function (e) {
            let [t, l] = s.useState(!1),
                n = Y(e.type),
                i = (0, B.uA)(e);
            return {
                shouldShowSuggestions: !n && !t && !i,
                handleDismissSuggestions: s.useCallback(() => {
                    l(!0);
                }, []),
            };
        })(t),
        u = i && !a,
        m = u && o,
        g = (0, B.L)(t),
        x = (0, B.FM)(t, { showEditingControls: u }),
        f = (0, B.uA)(t),
        h = 1 === (0, B.cv)(t.type);
    return (0, n.jsx)(t7, {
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
                          tb,
                          { disabled: f, widgetType: t.type, widget: t, onAddGame: () => c(!0) },
                          `${t.type}-browse-games-popout`,
                      ),
                  ]
                : void 0,
        trailingContent: m && (0, n.jsx)(t6, { userId: l.id, widgetType: t.type, onDismiss: d, className: t2.r }),
        ...r,
    });
}
function t4(e) {
    let { widget: t, ...l } = e;
    return (0, n.jsx)(tN, { widgetType: t.type, children: (0, n.jsx)(t3, { widget: t, ...l }) });
}
function t9(e) {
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
function le(e) {
    let { widget: t, ...l } = e;
    return t instanceof y.R
        ? (0, n.jsx)(t9, { widget: t, ...l })
        : (0, S.fu)(t)
          ? (0, n.jsx)(t4, { widget: t, ...l })
          : t instanceof w.kM
            ? (0, n.jsx)(tr, { widget: t, ...l })
            : null;
}
