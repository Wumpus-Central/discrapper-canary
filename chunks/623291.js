l.d(t, { u: () => t$ });
var n = l(477900),
    i = l(633075),
    a = l(424595),
    s = l(289173),
    r = l(268925),
    d = l(582128),
    c = l(503698),
    o = l.n(c),
    u = l(172218),
    m = l(540185),
    g = l(855986),
    x = l(192308),
    f = l(866665),
    h = l(408278),
    I = l(499373),
    p = l(834730),
    j = l(939249),
    E = l(775602),
    b = l(793574),
    v = l(688810),
    A = l(587895),
    C = l(734066),
    N = l(419490),
    y = l(682176),
    S = l(454908),
    w = l(202163),
    T = l(403362),
    k = l(183555),
    R = l(735321),
    _ = l(46653),
    L = l(851767);
function P(e) {
    return (0, g.bG)(
        [_.default, L.A],
        () => (L.A.getUserProfile(_.default.getId())?.widgets ?? []).some((t) => t.type === e),
        [e],
    );
}
var D = l(403777),
    O = l(456999),
    G = l(765178),
    M = l(789645),
    F = l(823016);
function U(e) {
    let { widgetClipId: t, label: l, icon: i, onClick: a, className: s } = e,
        { manageFocusOnDelete: r } = (0, F.r)();
    return (0, n.jsx)(f.m, {
        text: l,
        ariaHidden: !0,
        children: (0, n.jsx)(j.D, {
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
var X = l(858899),
    H = l(762555),
    V = l(415132),
    K = l(956050),
    z = l(132319),
    B = l(311043),
    W = l(195880),
    Y = l(958805),
    q = l(917148),
    J = l(219222),
    Q = l(288366),
    $ = l(518477),
    Z = l(696016);
l(600253);
var ee = l(146587),
    et = l(467597);
function el(e, t) {
    let { trackUserProfileEditAction: l } = (0, k.NJ)();
    return d.useCallback(() => {
        ((0, J._V)(e),
            (0, R.mC)(e),
            G.O.announce(ee.intl.string(et.default.VCQXvr)),
            l({ action: "CLIP_UPLOAD_CANCELED", widgetEdited: m.x.CLIPS_GALLERY, gameId: t }));
    }, [t, l, e]);
}
function en(e) {
    let { widgetClipId: t, gameId: l, className: i } = e,
        a = el(t, l);
    return (0, n.jsx)(U, {
        widgetClipId: t,
        label: ee.intl.string(et.default["4z6ldH"]),
        icon: M.XSmallIcon,
        onClick: a,
        className: i,
    });
}
function ei(e) {
    let { widgetClipId: t, gameId: l, className: i } = e,
        a = el(t, l),
        s = ee.intl.string(et.default["4z6ldH"]);
    return (0, n.jsx)("div", {
        className: i,
        children: (0, n.jsx)(f.m, {
            text: s,
            ariaHidden: !0,
            children: (0, n.jsx)(h.K, {
                "aria-label": s,
                icon: M.XSmallIcon,
                size: "sm",
                variant: "overlay-secondary",
                onClick: a,
            }),
        }),
    });
}
var ea = l(741934),
    es = l(3026),
    er = l(34011),
    ed = l(22231),
    ec = l(285796),
    eo = l(404760),
    eu = l(936026);
function em(e) {
    let { value: t, isPlaceholder: l = !1 } = e;
    return (0, n.jsx)(p.E, {
        variant: "body-sm/medium",
        color: "text-overlay-light",
        className: o()(eu.Qw, { [eu.qf]: l }),
        children: (0, n.jsx)(es.A, { children: t }),
    });
}
function eg(e) {
    let { clipId: t, title: l, onEditingChange: i } = e,
        { trackUserProfileEditAction: a } = (0, k.NJ)(),
        s = d.useRef(null),
        [r, c] = d.useState(!1),
        [u, g] = d.useState(l),
        x = d.useCallback(
            (e) => {
                let n = e.trim();
                n !== l.trim() &&
                    ((0, R.mI)(t, n),
                    a({ action: "CLIP_TITLE_EDITED", widgetEdited: m.x.CLIPS_GALLERY, numCharacters: n.length }));
            },
            [t, l, a],
        ),
        f = ee.intl.string(et.default["2gwc+H"]),
        h = d.useCallback(() => {
            let e = s.current;
            null != e &&
                (Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set?.call(e, ""),
                e.dispatchEvent(new Event("input", { bubbles: !0 })),
                e.focus());
        }, []);
    return (
        d.useEffect(() => (i(!1), () => i(!1)), [i]),
        (0, n.jsxs)("div", {
            className: o()(eo.kL, eo.oE, eu.ZZ),
            children: [
                (0, n.jsx)(er.w, {
                    inputRef: s,
                    value: l,
                    onCommit: x,
                    onChange: g,
                    onFocus: () => {
                        (g(l), c(!0), i(!0), requestAnimationFrame(() => s.current?.select()));
                    },
                    onBlur: () => {
                        (c(!1), i(!1));
                    },
                    autoComplete: "off",
                    defaultDirty: !0,
                    hideLabel: !0,
                    size: "sm",
                    scrollIntoViewOnFocus: !0,
                    preview: (0, n.jsxs)("span", {
                        className: o()(eu.$, eu.TG),
                        children: [
                            "" === l.trim()
                                ? (0, n.jsx)(em, { value: f, isPlaceholder: !0 })
                                : (0, n.jsx)(em, { value: l }),
                            (0, n.jsx)(ed.PencilIcon, { size: "xxs", color: "currentColor", className: eu.wz }),
                        ],
                    }),
                    placeholder: f,
                    label: ee.intl.string(et.default.PDnM11),
                    maxLength: 200,
                }),
                r &&
                    "" !== u &&
                    (0, n.jsx)(j.D, {
                        className: eu.mt,
                        "aria-label": ee.intl.string(ee.t.VkKicb),
                        tabIndex: -1,
                        onMouseDown: (e) => e.preventDefault(),
                        onClick: h,
                        children: (0, n.jsx)(ec.CircleXIcon, { size: "xs", color: "currentColor", "aria-hidden": !0 }),
                    }),
            ],
        })
    );
}
function ex(e) {
    let { title: t, gameName: l } = e,
        i = t?.trim() ?? "",
        a = "" !== i,
        s = a ? i : l;
    return null == s || "" === s
        ? null
        : (0, n.jsxs)("span", {
              className: eu.Vh,
              children: [
                  (0, n.jsx)("span", { className: eu.$, children: (0, n.jsx)(em, { value: s }) }),
                  a &&
                      null != l &&
                      "" !== l &&
                      (0, n.jsx)(p.E, {
                          variant: "body-xs/medium",
                          color: "text-overlay-light",
                          className: eu.W$,
                          children: (0, n.jsx)(es.A, { children: l }),
                      }),
              ],
          });
}
function ef(e) {
    let { clipId: t, title: l, gameName: i, allowEditing: a, onEditingChange: s } = e;
    return a
        ? (0, n.jsx)(eg, { clipId: t, title: l ?? "", onEditingChange: s })
        : (0, n.jsx)(ex, { title: l, gameName: i });
}
var eh = l(621466),
    eI = l(451395),
    ep = l(241326);
function ej(e, t) {
    let { trackUserProfileEditAction: l } = (0, k.NJ)();
    return d.useCallback(() => {
        ((0, R.mC)(e),
            G.O.announce(ee.intl.string(et.default.zyPNb3)),
            l({ action: "CLIP_REMOVED", widgetEdited: m.x.CLIPS_GALLERY, gameId: t }));
    }, [t, l, e]);
}
function eE(e) {
    let { widgetClipId: t, gameId: l, className: i } = e,
        a = ej(t, l);
    return (0, n.jsx)(U, {
        widgetClipId: t,
        label: ee.intl.string(et.default.ib6Mgx),
        icon: ep.TrashIcon,
        onClick: a,
        className: i,
    });
}
function eb(e) {
    let { widgetClipId: t, gameId: l } = e,
        i = ej(t, l),
        a = ee.intl.string(et.default.ib6Mgx);
    return (0, n.jsx)(f.m, {
        text: a,
        ariaHidden: !0,
        children: (0, n.jsx)(h.K, {
            "aria-label": a,
            icon: ep.TrashIcon,
            size: "sm",
            variant: "overlay-secondary",
            onClick: i,
        }),
    });
}
var ev = l(233002);
function eA(e) {
    let {
            item: t,
            index: l,
            isSelected: i,
            onSelect: a,
            allowEditing: s,
            canReorder: r,
            progressBarRef: c,
            isProgressFull: u,
        } = e,
        { registerItemRef: g, registerDragHandleRef: x, manageFocusOnReorder: f } = (0, F.r)(),
        { trackUserProfileEditAction: h } = (0, k.NJ)(),
        I = d.useRef(null),
        p = d.useCallback(
            (e, t) => {
                e !== t && ((0, R.N5)(e, t), h({ action: "CLIP_REORDERED", widgetEdited: m.x.CLIPS_GALLERY }));
            },
            [h],
        ),
        E = s && ("saved" === t.status || "pending" === t.status),
        b = E && r,
        v = o()(ev.n_, { [ev.Gf]: i }),
        A = (0, n.jsxs)(n.Fragment, {
            children: [
                (0, n.jsxs)(j.D, {
                    innerRef: g(t.key),
                    className: o()(ev.Vs, { [ev.wH]: i }),
                    "aria-pressed": i,
                    "aria-label": ee.intl.formatToPlainString(et.default.zrtAwA, { clipNumber: l + 1 }),
                    onClick: () => a(t.key),
                    children: [
                        (0, n.jsx)(ea.A, { item: t, ringSize: "sm", className: ev.nC }),
                        (0, n.jsx)("svg", {
                            className: ev.hN,
                            "aria-hidden": !0,
                            children: (0, n.jsx)("rect", { className: ev.nI }),
                        }),
                        "uploading" !== t.status &&
                            (0, n.jsx)("div", {
                                className: ev.sY,
                                "aria-hidden": !0,
                                children: (0, n.jsx)("div", {
                                    className: ev.DD,
                                    children: (0, n.jsx)("div", {
                                        ref: i && !u ? c : void 0,
                                        className: o()(ev.pP, { [ev.yn]: u }),
                                    }),
                                }),
                            }),
                    ],
                }),
                b && (0, n.jsx)(eI.jV, { buttonRef: x(t.key), className: ev.BU }),
            ],
        });
    return (0, n.jsxs)("li", {
        ref: I,
        className: ev.NI,
        children: [
            E
                ? (0, n.jsx)(eI.mG, {
                      index: l,
                      itemId: t.key,
                      listType: m.x.CLIPS_GALLERY,
                      itemType: "WIDGET_CLIP",
                      itemPreviewProps: { item: t, getWidth: () => I.current?.offsetWidth },
                      "aria-label": ee.intl.formatToPlainString(et.default.P9nKjJ, { positionNumber: l + 1 }),
                      onReorder: p,
                      onEnd: () => f(t.key),
                      canDrag: b,
                      className: ev.oE,
                      dropBeforeClassName: ev.A,
                      dropAfterClassName: ev.Ze,
                      draggingClassName: ev.Id,
                      children: A,
                  })
                : A,
            s &&
                ("uploading" === t.status
                    ? (0, n.jsx)(en, { widgetClipId: t.key, gameId: t.gameId, className: v })
                    : (0, n.jsx)(eE, { widgetClipId: t.key, gameId: t.gameId, className: v })),
        ],
    });
}
function eC(e) {
    let {
            items: t,
            selectedKey: l,
            onSelect: i,
            allowEditing: a = !1,
            animatesEntrance: s = !1,
            progressBarRef: r,
            isSelectedProgressFull: c = !1,
        } = e,
        [u, m] = d.useState(s),
        g = t.filter((e) => "uploading" !== e.status).length > 1,
        x = (0, n.jsx)("ul", {
            className: o()(ev.Xm, { [ev.Hu]: u }),
            style: { "--custom-clips-filmstrip-slots": 4 },
            onAnimationEnd: u
                ? function (e) {
                      ((0, eh.vq)(e.target) && e.target.classList.contains(ev.n_)) || m(!1);
                  }
                : void 0,
            children: t.map((e, t) =>
                (0, n.jsx)(
                    eA,
                    {
                        item: e,
                        index: t,
                        isSelected: e.key === l,
                        onSelect: i,
                        allowEditing: a,
                        canReorder: g,
                        progressBarRef: r,
                        isProgressFull: e.key === l && c,
                    },
                    e.key,
                ),
            ),
        });
    return a ? (0, n.jsx)(F.B, { emptyListFallbackRef: null, children: x }) : x;
}
var eN = l(798108),
    ey = l(367974),
    eS = l(665039),
    ew = l(607470),
    eT = l(769015),
    ek = l(224360),
    eR = l(335978);
function e_(e) {
    let { clip: t, onAddClip: l } = e,
        i = ee.intl.formatToPlainString(et.default["XMBaa+"], { clipName: t.name ?? t.applicationName }),
        [a, s] = d.useState(!1),
        [r, c] = d.useState(!1),
        [o, u] = d.useState(!1),
        m = (0, eS.j)(t),
        g = d.useRef(null),
        x = (a || r) && null != m;
    !x && o && u(!1);
    let h = t.editMetadata?.start ?? 0,
        I = t.editMetadata?.end,
        { gameRecord: p } = (0, w.Ay)(t.applicationId);
    d.useEffect(() => {
        if (!x) return;
        let e = g.current;
        if (null != e)
            return () => {
                (0, ey.A)(e);
            };
    }, [x]);
    let E = d.useCallback(() => l(t), [t, l]),
        b = d.useCallback(() => s(!0), []),
        v = d.useCallback(() => s(!1), []),
        A = d.useCallback(() => c(!0), []),
        C = d.useCallback(() => c(!1), []),
        N = d.useCallback(
            async (e) => {
                let t = e.currentTarget;
                t.currentTime = h;
                try {
                    await t.play();
                } catch {}
            },
            [h],
        ),
        y = d.useCallback(
            async (e) => {
                null != I && e.currentTarget.currentTime >= I && (await N(e));
            },
            [I, N],
        ),
        S = d.useCallback(() => u(!0), []);
    return (0, n.jsx)(f.m, {
        text: i,
        ariaHidden: !0,
        children: (0, n.jsxs)(j.D, {
            className: eR.Vs,
            "aria-label": i,
            onClick: E,
            onFocus: A,
            onBlur: C,
            onMouseEnter: b,
            onMouseLeave: v,
            children: [
                (0, n.jsx)("img", { src: t.thumbnail, alt: "", className: eR.xn, loading: "lazy" }),
                x
                    ? (0, n.jsx)(ew.A, {
                          ref: g,
                          src: m,
                          className: o ? eR.qL : eR.Ki,
                          muted: !0,
                          playsInline: !0,
                          disablePictureInPicture: !0,
                          onLoadedMetadata: N,
                          onTimeUpdate: y,
                          onEnded: N,
                          onPlaying: S,
                      })
                    : null,
                null != p &&
                    (0, n.jsx)(eT.A, { game: p, size: eT.M.XSMALL, allowUnknownGameIcon: !1, className: eR.Gt }),
            ],
        }),
    });
}
function eL(e) {
    let { clips: t, onAddClip: l, ...i } = e;
    return (0, n.jsx)(ek.A, {
        heading: ee.intl.string(et.default["6l8pR5"]),
        ...i,
        children: (0, n.jsx)("ul", {
            className: eR.p_,
            children: t.map((e) =>
                (0, n.jsx)("li", { className: eR.NI, children: (0, n.jsx)(e_, { clip: e, onAddClip: l }) }, e.id),
            ),
        }),
    });
}
var eP = l(113494),
    eD = l(782134),
    eO = l(893007),
    eG = l(358618),
    eM = l(983851),
    eF = l(729475),
    eU = l(853390),
    eX = l(528462),
    eH = l(575943);
let eV = ["timeupdate", "seeked", "durationchange"];
function eK(e) {
    let t = Number.isFinite(e) && e > 0 ? Math.floor(e) : 0,
        l = Math.floor(t / 60);
    return `${l}:${(t % 60).toString().padStart(2, "0")}`;
}
function ez(e) {
    let { getVideo: t, isPlaying: l, onTogglePlaying: i, isMuted: a, onMutedChange: s, onFullscreen: r } = e,
        [c, u] = d.useState(0),
        [m, g] = d.useState(0),
        [x, I] = d.useState(1),
        j = d.useRef(1),
        [E, b] = d.useState(!1),
        [v, A] = d.useState(!1);
    (d.useEffect(() => {
        let e = t();
        if (null == e) return;
        let l = () => {
            (u(e.currentTime), g(Number.isFinite(e.duration) && e.duration > 0 ? e.duration : 0));
        };
        for (let t of (l(), eV)) e.addEventListener(t, l);
        return () => {
            for (let t of eV) e.removeEventListener(t, l);
        };
    }, [t]),
        d.useEffect(() => {
            let e = t();
            null != e && (e.volume = x);
        }, [t, x]));
    let C = d.useCallback(
            (e) => {
                let l = t();
                null != l && ((l.currentTime = e), u(e));
            },
            [t],
        ),
        N = d.useCallback(
            (e) => {
                (I(e), e > 0 && (j.current = e), s(0 === e));
            },
            [s],
        ),
        y = d.useCallback(() => {
            a ? (0 === x && I(j.current > 0 ? j.current : 1), s(!1)) : s(!0);
        }, [a, s, x]),
        S = d.useCallback((e) => {
            e.currentTarget.contains(e.relatedTarget) || A(!1);
        }, []),
        w = ee.intl.string(l ? ee.t.ZcgDJX : ee.t.RscU7I),
        T = ee.intl.string(a ? ee.t.YqAjXy : ee.t.w4m945),
        k = ee.intl.string(ee.t.dcl9MQ);
    return (0, n.jsxs)("div", {
        className: eH.ne,
        children: [
            (0, n.jsx)(f.m, {
                text: w,
                ariaHidden: !0,
                children: (0, n.jsx)(h.K, {
                    "aria-label": w,
                    icon: l ? eP.PauseIcon : eD.PlayIcon,
                    size: "sm",
                    variant: "overlay-secondary",
                    onClick: i,
                }),
            }),
            (0, n.jsxs)(p.E, {
                variant: "body-xs/medium",
                color: "text-overlay-light",
                className: eH.kB,
                children: [eK(c), " / ", eK(m)],
            }),
            (0, n.jsx)(eO.A, {
                value: c,
                maxValue: Math.max(m, 1),
                disabled: 0 === m,
                onChange: C,
                hideTooltip: !0,
                "aria-label": ee.intl.string(et.default["1c1np/"]),
                formatValue: (e) =>
                    ee.intl.formatToPlainString(ee.t.bnnNER, { elapsed: (0, eU.Ar)(e), duration: (0, eU.Ar)(m) }),
            }),
            (0, n.jsxs)("div", {
                className: eH.pD,
                onMouseEnter: () => b(!0),
                onMouseLeave: () => b(!1),
                onFocus: () => A(!0),
                onBlur: S,
                children: [
                    (0, n.jsx)(h.K, {
                        "aria-label": T,
                        icon: a ? eG.VoiceXIcon : eM.VoiceNormalIcon,
                        size: "sm",
                        variant: "overlay-secondary",
                        onClick: y,
                    }),
                    (0, n.jsx)("div", {
                        className: o()(eH.MQ, { [eH.Jr]: E || v }),
                        children: (0, n.jsx)(eO.A, {
                            value: a ? 0 : Math.round(100 * x),
                            step: 10,
                            onChange: (e) => N(e / 100),
                            hideTooltip: !0,
                            "aria-label": ee.intl.string(eX.default.XiLvuG),
                            formatValue: (e) => ee.intl.formatToPlainString(eX.default["5L6uDs"], { percent: e }),
                        }),
                    }),
                ],
            }),
            (0, n.jsx)(f.m, {
                text: k,
                ariaHidden: !0,
                children: (0, n.jsx)(h.K, {
                    "aria-label": k,
                    icon: eF.FullscreenEnterIcon,
                    size: "sm",
                    variant: "overlay-secondary",
                    onClick: r,
                }),
            }),
        ],
    });
}
var eB = l(409626),
    eW = l(692969),
    eY = l(207803),
    eq = l(485745),
    eJ = l(308766);
function eQ(e) {
    let { gameId: t, game: l, userId: i, className: a } = e,
        s = (0, eq.A)(),
        r = (0, eW.A)({
            location: "WidgetClipGameIcon",
            applicationId: t,
            source: eB.GameProfileSources.UserProfile,
            sourceUserId: i,
        }),
        c = d.useCallback(
            (e) => {
                if (s) {
                    (e.preventDefault(), e.stopPropagation(), (0, eY.VQ)());
                    return;
                }
                r?.(e);
            },
            [s, r],
        ),
        u = l.name,
        m = (0, n.jsx)(eT.A, { game: l, size: eT.M.SMALL, allowUnknownGameIcon: !1, className: eJ.K });
    return (0, n.jsx)(f.m, {
        text: u,
        ariaHidden: !0,
        children:
            null == r
                ? (0, n.jsx)(f.m, {
                      text: u,
                      ariaHidden: !0,
                      children: (0, n.jsx)("div", { className: a, children: m }),
                  })
                : (0, n.jsx)(j.D, {
                      className: o()(eJ.v, a),
                      "aria-label": ee.intl.formatToPlainString(ee.t["8QLQB+"], { gameName: u }),
                      onClick: c,
                      children: m,
                  }),
    });
}
var e$ = l(558285),
    eZ = l(608857),
    e0 = l(818348),
    e1 = l(716112);
let e8 = [];
function e5(e) {
    let { canvas: t, className: l } = e,
        i = d.useRef(null);
    return (
        d.useLayoutEffect(() => (i.current?.appendChild(t), () => t.remove()), [t]),
        (0, n.jsx)("div", { ref: i, className: o()(e1.iU, l), "aria-hidden": !0 })
    );
}
function e6(e) {
    let { onClick: t, isFull: l } = e,
        i = ee.intl.string(et.default.rI0i0a);
    return (0, n.jsx)(f.m, {
        text: l ? ee.intl.formatToPlainString(et.default["cO+v6F"], { maxClips: 4 }) : i,
        asContainer: !0,
        ariaHidden: !l,
        children: (0, n.jsx)(h.K, {
            variant: "secondary",
            size: "sm",
            icon: I.PlusMediumIcon,
            "aria-label": i,
            disabled: l,
            onClick: t,
        }),
    });
}
function e2() {
    return (0, n.jsx)("div", {
        className: e1.p$,
        children: (0, n.jsx)(p.E, {
            variant: "body-xs/normal",
            color: "text-subtle",
            children: ee.intl.format(et.default.FEcbkU, { maxClips: 4 }),
        }),
    });
}
function e3(e) {
    let t,
        i,
        a,
        { widget: s, user: r, allowEditing: c, disableInteraction: f, ...h } = e,
        { analyticsLocations: I } = (0, v.Ay)(b.A.USER_PROFILE_CLIPS_GALLERY_WIDGET),
        [p, _] = d.useState(!1),
        [L, G] = d.useState(!1),
        [M, F] = d.useState(!0),
        U = (0, g.bG)([E.Ay], () => E.Ay.useReducedMotion),
        el = (0, u.K)(G, 0.5),
        [en, es] = d.useState(!1),
        [er, ed] = d.useState(!1),
        ec = d.useRef(void 0),
        eo = (0, eZ.Ay)(s),
        eu =
            ((t = (0, g.yK)([N.Ay], () => Object.values(N.Ay.getClips()))),
            (i = (0, g.bG)([N.Ay], () => N.Ay.getSettings().showPovClipsInGallery)),
            (a = (0, g.yK)([B.A], () => t.map((e) => B.A.getGame(e.applicationId) ?? null), [t])),
            d.useMemo(() => {
                let e = new Set();
                for (let t of s.clips) null != t.localClipId && e.add(t.localClipId);
                return t
                    .filter((t, l) => !e.has(t.id) && !!(0, Q.A)(t, a[l] ?? null, i))
                    .sort((e, t) => {
                        let l = !0 === e.isFavorite;
                        return l !== (!0 === t.isFavorite) ? (l ? -1 : 1) : t.createdAt - e.createdAt;
                    })
                    .slice(0, 3);
            }, [t, a, i, s.clips])),
        [em, eg] = d.useState(null),
        ex = eo.find((e) => e.key === em) ?? eo[0],
        eh = (0, C.sw)(),
        { trackUserProfileAction: eI, trackUserProfileEditAction: ep } = (0, k.NJ)(),
        ej = c && !0 !== f,
        eE = 0 === eo.length,
        ev = eo.length >= 4,
        eA = ej && eh,
        ey = eA && !ev,
        eS = eo.length > 1,
        [ew, eT] = d.useState(!eS);
    eS || ew || eT(!0);
    let ek = (0, g.yK)(
        [N.Ay],
        () =>
            ey
                ? (function (e) {
                      let t = new Set();
                      for (let l of Object.values(e)) null != l.applicationId && t.add(l.applicationId);
                      return [...t];
                  })(N.Ay.getClips())
                : e8,
        [ey],
    );
    (0, S.x)(ek);
    let [eR, e_] = d.useState(() => eu.length >= 3);
    !eR && eu.length >= 3 && e_(!0);
    let [eP, eD] = d.useState(!1),
        eO = P(s.type),
        eG = ey && !eO && eR && !eP && eu.length > 0,
        [eM, eF] = d.useState(eu);
    eu.length > 0 && eu !== eM && eF(eu);
    let [eU, eX] = d.useState(eG),
        [eH, eV] = d.useState(!1);
    (eG !== eU && (eX(eG), eV(!eG && !U)),
        d.useEffect(() => {
            if (!eH) return;
            let e = window.setTimeout(() => eV(!1), 200);
            return () => window.clearTimeout(e);
        }, [eH]));
    let eK = d.useCallback(() => {
            (eD(!0), ep({ action: "DISMISS_SUGGESTED_CLIPS", widgetEdited: m.x.CLIPS_GALLERY }));
        }, [ep]),
        {
            outgoing: eB,
            outgoingFrame: eW,
            hasSwapped: eY,
            keepsGame: eq,
            captureFrame: eJ,
        } = (function (e, t) {
            let [l, n] = d.useState(e),
                [i, a] = d.useState(null),
                [s, r] = d.useState(null),
                [c, o] = d.useState(!1),
                [u, m] = d.useState(!1);
            if (e !== l && (n(e), e?.key !== l?.key)) {
                let n = null != l && null != e && !t;
                (a(n ? l : null), n && o(!0), m(n && l.gameId === e.gameId));
            }
            d.useEffect(() => {
                if (null == i) return;
                let e = window.setTimeout(() => {
                    (a(null), r(null));
                }, 300);
                return () => window.clearTimeout(e);
            }, [i]);
            let g = e?.key,
                x = d.useCallback(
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
                        r(null != l ? { key: g, canvas: l } : null);
                    },
                    [g, t],
                ),
                f = null != i && s?.key === i.key ? s.canvas : null;
            return { outgoing: i, outgoingFrame: f, hasSwapped: c, keepsGame: u, captureFrame: x };
        })(ex, U),
        e3 = d.useCallback(() => eJ(el.current?.querySelector("video")), [eJ, el]),
        e7 = d.useCallback(
            (e) => {
                (e !== ex?.key && e3(),
                    eg(e),
                    ed(!1),
                    e !== ex?.key && eI({ action: "SELECT_CLIP", widgetType: m.x.CLIPS_GALLERY }));
            },
            [e3, ex?.key, eI],
        ),
        e4 = d.useMemo(() => (!0 === f ? [] : eo.map(eZ.s).filter(T.Vq)), [eo, f]),
        e9 = null != ex ? e4.findIndex((e) => e.key === ex.key) : -1,
        te = d.useCallback(() => {
            e9 < 0 ||
                (eI({ action: "PRESS_PLAY_CLIP", widgetType: m.x.CLIPS_GALLERY }),
                (0, e$.A)({ clips: e4, startingIndex: e9 }));
        }, [e4, e9, eI]),
        tt = d.useCallback(
            (e) => {
                e !== M &&
                    (F(e),
                    eI({ action: e ? "MUTE_CLIP_PREVIEW" : "UNMUTE_CLIP_PREVIEW", widgetType: m.x.CLIPS_GALLERY }));
            },
            [M, eI],
        ),
        tl = d.useRef(null),
        tn = d.useCallback((e) => {
            null != tl.current && (tl.current.style.transform = `scaleX(${e})`);
        }, []),
        ti = d.useCallback((e) => {
            (e?.style.removeProperty("transform"), (tl.current = e));
        }, []),
        ta = d.useCallback(() => {
            if (e9 < 0) return;
            let e = e4[(e9 + 1) % e4.length];
            null != e && (e.key !== ex?.key && e3(), eg(e.key));
        }, [e3, e4, e9, ex?.key]),
        ts = ex?.status === "saved" || ex?.status === "pending",
        tr = ts ? ex.gameId : null,
        td = eB?.status === "saved" || eB?.status === "pending" ? eB : null,
        { gameRecord: tc } = (0, w.Ay)(null != td ? td.gameId : null),
        { gameId: to, gameRecord: tu, isLoading: tm } = (0, w.Ay)(tr),
        tg = (0, g.bG)([A.A], () => null != tr && A.A.isFetchingApplication(tr), [tr]),
        tx = ts && null != ex.title && "" !== ex.title.trim(),
        tf = ts && (ej || tx || null != tu || (null != to ? tm : tg)),
        th = e9 >= 0,
        tI = e9 >= 0 && !U && L,
        tp = (tI || p) && !en && !er,
        tj = d.useCallback(() => el.current?.querySelector("video"), [el]),
        tE = d.useCallback(() => {
            tp ? ed(!0) : (ed(!1), tI || _(!0));
        }, [tI, tp]),
        [tb, tv] = d.useState(!1),
        [tA, tC] = d.useState(!1),
        tN = d.useRef(void 0),
        ty = d.useRef(tp);
    d.useLayoutEffect(() => {
        ty.current = tp;
    }, [tp]);
    let tS = en || (tb && !(tA && tp)),
        [tw, tT] = d.useState(!1);
    d.useEffect(() => {
        if (!L || tw) return;
        let e = window.setTimeout(() => tT(!0), 300);
        return () => window.clearTimeout(e);
    }, [tw, L]);
    let tk = ex?.key,
        [tR, t_] = d.useState(tk),
        [tL, tP] = d.useState(tk),
        [tD, tO] = d.useState(!0);
    (tk !== tL && (tO(tS || (tw && tR === tL)), tP(tk), t_(tk)),
        d.useEffect(() => {
            if (!tw || null == tk || tR !== tk) return;
            let e = window.setTimeout(() => t_(void 0), 2500);
            return () => window.clearTimeout(e);
        }, [tw, tk, tR]));
    let tG = tS || (tw && null != tk && tR === tk),
        tM = d.useCallback(() => {
            (window.clearTimeout(tN.current), ty.current && (tN.current = window.setTimeout(() => tC(!0), 3e3)));
        }, []),
        tF = d.useCallback(() => {
            (tv(!0), tC(!1), tM());
        }, [tM]);
    d.useEffect(
        () => (tp ? (tM(), () => window.clearTimeout(tN.current)) : void window.clearTimeout(tN.current)),
        [tp, tM],
    );
    let tU = d.useCallback(() => {
            (tv(!0), tC(!1), tM());
        }, [tM]),
        tX = tb && e9 >= 0 && !tI;
    d.useEffect(() => {
        if (tX)
            return (
                (ec.current = window.setTimeout(() => {
                    (_(!0), eI({ action: "HOVER_PLAY_CLIP", widgetType: m.x.CLIPS_GALLERY }));
                }, 150)),
                () => window.clearTimeout(ec.current)
            );
    }, [tX, eI]);
    let tH = d.useCallback(() => {
        (tv(!1), tC(!1), window.clearTimeout(tN.current), window.clearTimeout(ec.current), _(!1));
    }, []);
    d.useEffect(() => {
        (0, y.v)();
    }, []);
    let tV = d.useCallback(
            (e, t) => {
                let l = (function (e, t) {
                    let l;
                    if (null == e.applicationId)
                        return ((0, X.P0)({ text: ee.intl.string(et.default.xcLXWy), variant: "critical" }), null);
                    if (!(0, Q.A)(e, B.A.getGame(e.applicationId) ?? null, N.Ay.getSettings().showPovClipsInGallery))
                        return ((0, X.P0)({ text: ee.intl.string(ee.t.iufib1), variant: "critical" }), null);
                    let n = (0, W.m)();
                    if (
                        !(0, R.$C)({
                            status: "uploading",
                            id: n,
                            localClipId: e.id,
                            gameId: e.applicationId,
                            title: (0, z.l)(e),
                            thumbnail: e.thumbnail,
                            clipEventsTimeline:
                                (l = (0, H.lz)(e)?.filter((e) => null != e.game) ?? []).length > 0
                                    ? l.slice(0, 100)
                                    : void 0,
                        })
                    )
                        return null;
                    let i = new AbortController();
                    return (
                        (0, J.yf)(n, i),
                        (async function (e, t, l, n, i) {
                            let { analyticsLocations: a, source: s, trackEditAction: r } = i,
                                d = "exporting";
                            try {
                                let i = await (0, V.VO)(e, { analyticsLocations: a, watermark: !1 });
                                if (n.signal.aborted || !(0, R.iu)(t)) return;
                                ((d = "uploading"),
                                    (async function (e, t) {
                                        let l = URL.createObjectURL(t);
                                        try {
                                            let t = await (0, K.m)(l, 0);
                                            (0, R.QN)(e, t);
                                        } catch (e) {
                                            Z.GU.warn(
                                                `Clips gallery widget thumbnail refresh failed; keeping placeholder: ${e}`,
                                            );
                                        } finally {
                                            URL.revokeObjectURL(l);
                                        }
                                    })(t, i).catch(() => {}));
                                let c = new File([i], "clip.mp4", { type: "video/mp4" }),
                                    o = await Y.A.uploadWidgetClip(c, {
                                        onProgress: (e) => (0, J.Fj)(t, e),
                                        signal: n.signal,
                                    }),
                                    u = URL.createObjectURL(i);
                                if (!(0, R.WX)(t, o, u)) return void URL.revokeObjectURL(u);
                                ((0, q.G9)(u),
                                    r({
                                        action:
                                            s === $.IE.PICKER ? "CLIP_ADDED_FROM_PICKER" : "CLIP_ADDED_FROM_SUGGESTED",
                                        widgetEdited: m.x.CLIPS_GALLERY,
                                        gameId: l,
                                    }));
                            } catch (i) {
                                if (n.signal.aborted) return;
                                ((0, R.mC)(t),
                                    Z.GU.error("Failed to upload a clip for the clips gallery widget", i, {
                                        stage: d,
                                        clipType: e.type,
                                        crop: e.editMetadata?.crop,
                                        trackTypes: e.tracks?.map((e) => e.type),
                                    }),
                                    (0, X.P0)({ text: ee.intl.string(ee.t.iufib1), variant: "critical" }),
                                    r({
                                        action: "exporting" === d ? "CLIP_EXPORT_FAILED" : "CLIP_UPLOAD_FAILED",
                                        widgetEdited: m.x.CLIPS_GALLERY,
                                        gameId: l,
                                    }));
                            } finally {
                                (0, J.cG)(t);
                            }
                        })(e, n, e.applicationId, i, t),
                        n
                    );
                })(e, { analyticsLocations: [b.A.USER_PROFILE_MODAL_V2], source: t, trackEditAction: ep });
                null != l && eg(l);
            },
            [ep],
        ),
        tK = d.useCallback((e) => tV(e, $.IE.SUGGESTED), [tV]),
        tz = d.useCallback(() => {
            var e;
            (ep({ action: "PRESS_ADD_CLIP", widgetEdited: m.x.CLIPS_GALLERY }),
                (e = (e) => tV(e, $.IE.PICKER)),
                (0, x.mM)(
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
                            l.e(237834),
                            l.e(538887),
                            l.e(480436),
                            l.e(875842),
                            l.e(371482),
                            l.e(858337),
                            l.e(97210),
                            l.e(820683),
                            l.e(901922),
                            l.e(529570),
                            l.e(507406),
                            l.e(583518),
                            l.e(918024),
                            l.e(100126),
                            l.e(16954),
                            l.e(466147),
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
                        return (l) => (0, n.jsx)(t, { ...l, onPick: e, analyticsLocations: I });
                    },
                    { modalKey: Z.nm },
                ));
        }, [I, tV, ep]);
    return (0, n.jsx)(O.A, {
        userId: r.id,
        widget: s,
        allowEditing: c,
        disableInteraction: f,
        headerTitle: (0, R.L)(s),
        headerSubtitle: ej && !eE ? ee.intl.format(et.default.pb2Was, { numClips: 4 }) : void 0,
        headerActionButtons: eA ? [(0, n.jsx)(e6, { onClick: tz, isFull: ev }, "clips-gallery-add-clip")] : void 0,
        trailingContent:
            (eG || eH) &&
            (0, n.jsx)("div", {
                className: o()(e1.MF, { [e1.IT]: eH }),
                inert: eH,
                children: (0, n.jsx)("div", {
                    className: e1.HH,
                    children: (0, n.jsx)("div", {
                        className: e1.$k,
                        children: (0, n.jsx)(eL, { clips: eM, onAddClip: tK, onDismiss: eK }),
                    }),
                }),
            }),
        ...h,
        children:
            null != ex
                ? (0, n.jsxs)("div", {
                      className: e1.nV,
                      children: [
                          (0, n.jsxs)("div", {
                              ref: el,
                              className: e1.aM,
                              onMouseEnter: tU,
                              onMouseLeave: tH,
                              onPointerMove: tF,
                              onPointerDown: tF,
                              children: [
                                  (0, n.jsxs)("div", {
                                      className: e1.PP,
                                      children: [
                                          (0, n.jsx)(ea.A, {
                                              item: ex,
                                              ringSize: "lg",
                                              isPlaying: tp,
                                              isMuted: M,
                                              modalKey: (0, D.n1)(r.id, h.guildId),
                                              onEnded: e4.length > 1 && !tb ? ta : void 0,
                                              onProgress: tn,
                                              className: e1.VH,
                                          }),
                                          null != eB &&
                                              (null != eW
                                                  ? (0, n.jsx)(
                                                        e5,
                                                        { canvas: eW, className: e1.zD },
                                                        `outgoing-${eB.key}`,
                                                    )
                                                  : (0, n.jsx)(
                                                        "div",
                                                        {
                                                            className: e1.zD,
                                                            "aria-hidden": !0,
                                                            children: (0, n.jsx)(ea.A, { item: eB, ringSize: "lg" }),
                                                        },
                                                        `outgoing-${eB.key}`,
                                                    )),
                                      ],
                                  }),
                                  e9 >= 0 &&
                                      !en &&
                                      (0, n.jsx)(j.D, {
                                          className: e1.Hf,
                                          "aria-label": ee.intl.string(tp ? ee.t.ZcgDJX : ee.t.RscU7I),
                                          onClick: tE,
                                          tabIndex: -1,
                                          "aria-hidden": !0,
                                      }),
                                  ej &&
                                      "uploading" === ex.status &&
                                      (0, n.jsx)(ei, { widgetClipId: ex.key, gameId: ex.gameId, className: e1.MY }),
                                  tf &&
                                      (0, n.jsx)(eN.A, {
                                          placement: "top",
                                          backdropClassName: o()(e1.Aq, { [e1.oo]: !tG }),
                                          children: (0, n.jsxs)("div", {
                                              className: e1.mY,
                                              children: [
                                                  (0, n.jsxs)("div", {
                                                      className: e1.nh,
                                                      children: [
                                                          null != td &&
                                                              tD &&
                                                              (0, n.jsxs)(
                                                                  "div",
                                                                  {
                                                                      className: o()(e1.$, e1.RG),
                                                                      "aria-hidden": !0,
                                                                      inert: !0,
                                                                      children: [
                                                                          null != tc &&
                                                                              (0, n.jsx)(eQ, {
                                                                                  gameId: td.gameId,
                                                                                  game: tc,
                                                                                  userId: r.id,
                                                                                  className: o()(e1.AT, {
                                                                                      [e1.lz]: eq,
                                                                                  }),
                                                                              }),
                                                                          (0, n.jsx)(ef, {
                                                                              clipId: td.key,
                                                                              title: td.title,
                                                                              gameName: tc?.name,
                                                                              allowEditing: ej,
                                                                              onEditingChange: e0.tE,
                                                                          }),
                                                                      ],
                                                                  },
                                                                  `outgoing-${td.key}`,
                                                              ),
                                                          (0, n.jsxs)(
                                                              "div",
                                                              {
                                                                  className: o()(e1.$, { [e1.Wg]: eY, [e1.pu]: !tG }),
                                                                  children: [
                                                                      null != tu &&
                                                                          (0, n.jsx)(eQ, {
                                                                              gameId: ex.gameId,
                                                                              game: tu,
                                                                              userId: r.id,
                                                                              className: o()(e1.AT, { [e1.lz]: eq }),
                                                                          }),
                                                                      (0, n.jsx)(ef, {
                                                                          clipId: ex.key,
                                                                          title: ex.title,
                                                                          gameName: tu?.name,
                                                                          allowEditing: ej,
                                                                          onEditingChange: es,
                                                                      }),
                                                                  ],
                                                              },
                                                              ex.key,
                                                          ),
                                                      ],
                                                  }),
                                                  ej &&
                                                      (0, n.jsx)("div", {
                                                          className: o()(e1.Nv, e1.ME, { [e1.Om]: tS && !en }),
                                                          children: (0, n.jsx)(eb, {
                                                              widgetClipId: ex.key,
                                                              gameId: ex.gameId,
                                                          }),
                                                      }),
                                              ],
                                          }),
                                      }),
                                  th &&
                                      (0, n.jsx)(eN.A, {
                                          className: o()(e1.ME, { [e1.Om]: tS }),
                                          children: (0, n.jsx)(ez, {
                                              getVideo: tj,
                                              isPlaying: tp,
                                              onTogglePlaying: tE,
                                              isMuted: M,
                                              onMutedChange: tt,
                                              onFullscreen: te,
                                          }),
                                      }),
                              ],
                          }),
                          eS &&
                              (0, n.jsx)(eC, {
                                  items: eo,
                                  selectedKey: ex.key,
                                  onSelect: e7,
                                  allowEditing: ej,
                                  progressBarRef: ti,
                                  isSelectedProgressFull: e9 < 0,
                                  animatesEntrance: ew && !U,
                              }),
                      ],
                  })
                : (0, n.jsx)(e2, {}),
    });
}
var e7 = l(896170),
    e4 = l(265872),
    e9 = l(305866),
    te = l(873200),
    tt = l(663341),
    tl = l(778747),
    tn = l(321108),
    ti = l(106191),
    ta = l(404277),
    ts = l(939200),
    tr = l(813832),
    td = l(67710);
function tc(e) {
    let { widgetType: t, widget: l, onAddGame: i, children: a, ...s } = e,
        r = d.useMemo(() => new Set(l.games.map((e) => e.gameId)), [l.games]),
        { trackUserProfileEditAction: c } = (0, k.NJ)(),
        [o, u] = d.useState(""),
        m = d.useRef(""),
        {
            options: g,
            matchSorterOptions: x,
            metadataByGameId: f,
            onSelect: h,
            endSession: I,
        } = (0, ts.R)({ surface: tl.K.PROFILE_WIDGET, query: o }),
        j = o.trim().length > 0,
        { gameIds: E, onAddGame: b } = (0, tr.S)(t),
        v = (0, tn.A)(E),
        A = d.useCallback(
            (e) => {
                (h(e),
                    (0, R.ew)({ widgetType: t, game: { gameId: e } }),
                    G.O.announce(ee.intl.string(ee.t.q0U3DE)),
                    c({ action: "GAME_ADDED", gameId: e, widgetEdited: t }),
                    E.includes(e) && b(e),
                    i?.());
            },
            [t, c, i, E, b, h],
        ),
        C = d.useMemo(() => {
            let e = new Map(
                g.map((e) => [
                    String(e.value),
                    { id: String(e.value), value: String(e.value), label: e.label, disabled: r.has(e.value) },
                ]),
            );
            if (j) return [...e.values()];
            let t = v
                    .filter((e) => !r.has(e.id) && (0, R.XX)(e))
                    .map((e) => ({ id: String(e.id), value: String(e.id), label: e.name, disabled: !1 })),
                l = new Set(t.map((e) => e.id)),
                n = [...e.values()].filter((e) => !l.has(e.id));
            return [...t, ...n];
        }, [g, r, v, j]),
        N = d.useMemo(() => {
            let e = new Map(f);
            for (let t of v) e.set(t.id, { icon: t.media?.icon, platformAvailability: t.platformAvailability });
            return e;
        }, [f, v]),
        y = d.useCallback(
            (e) => {
                let t = e.value,
                    l = null != t ? N.get(t) : void 0;
                return (0, n.jsxs)("div", {
                    className: td.mN,
                    children: [
                        null != t &&
                            (0, n.jsx)(ti.A, {
                                game: { id: t, icon: l?.icon },
                                iconClassName: td.DG,
                                withBackground: !0,
                            }),
                        (0, n.jsx)(p.E, {
                            variant: "body-md/medium",
                            color: "currentColor",
                            lineClamp: 1,
                            className: td.EF,
                            children: e.label,
                        }),
                        (0, n.jsx)(ta.A, { platforms: l?.platformAvailability }),
                    ],
                });
            },
            [N],
        ),
        S = d.useCallback((e) => e, []),
        w = d.useMemo(() => ({ ...x, threshold: e7.Ht.rankings.CONTAINS, keys: ["label"] }), [x]),
        T = d.useCallback((e) => (j || "" === e.trim() ? C.length : (0, e7.Ht)(C, e, w).length), [j, C, w]),
        _ = d.useCallback(
            (e) => {
                let l = e.target.value;
                ("" === o.trim() &&
                    "" !== l.trim() &&
                    c({
                        action: "GAME_SEARCH_SESSION_STARTED",
                        widgetEdited: t,
                        numCharacters: l.trim().length,
                        numResults: T(l),
                    }),
                    u(l),
                    (m.current = l));
            },
            [o, c, t, T],
        );
    return (0, n.jsx)(e4.Y, {
        ...s,
        onRequestOpen: () => {
            (c({ action: "PRESS_ADD_GAME", widgetEdited: t }), u(""), (m.current = ""));
        },
        onRequestClose: () => {
            (I(),
                c({
                    action: "GAME_SEARCH_SESSION_ENDED",
                    widgetEdited: t,
                    numCharacters: m.current.trim().length,
                    numResults: T(m.current),
                }));
        },
        renderPopout: (e) => {
            let { closePopout: t } = e;
            return (0, n.jsx)(e9.l, {
                className: td.C2,
                "aria-label": ee.intl.string(ee.t.uqw8wK),
                children: (0, n.jsxs)(te.iS, {
                    selectionMode: "single",
                    value: null,
                    onSelectionChange: (e) => {
                        null != e && (A(e), t(), I());
                    },
                    options: C,
                    matchSorterOptions: w,
                    customMatchSorter: j ? S : void 0,
                    children: [
                        (0, n.jsx)(te.a3, {
                            label: ee.intl.string(ee.t["5h0QOP"]),
                            hideLabel: !0,
                            placeholder: ee.intl.string(ee.t["5h0QOP"]),
                            autoFocus: !0,
                            onQueryChange: _,
                        }),
                        (0, n.jsx)(te.X2, { maxVisibleItems: 7, renderListItem: y }),
                    ],
                }),
            });
        },
        children: (e) => a(e),
    });
}
function to(e) {
    let { disabled: t, ...l } = e,
        i = d.useRef(null);
    return (0, n.jsx)(tc, {
        targetElementRef: i,
        position: "bottom",
        align: "center",
        ...l,
        children: (e) =>
            (0, n.jsx)(f.m, {
                text: ee.intl.string(ee.t.PYyENc),
                asContainer: !0,
                ariaHidden: !0,
                children: (0, n.jsx)(h.K, {
                    buttonRef: i,
                    variant: "secondary",
                    size: "sm",
                    icon: I.PlusMediumIcon,
                    "aria-label": ee.intl.string(ee.t.PYyENc),
                    disabled: t,
                    ...e,
                }),
            }),
    });
}
function tu(e) {
    let t = d.useRef(null);
    return (0, n.jsx)(tc, {
        targetElementRef: t,
        position: "right",
        align: "top",
        ...e,
        children: (e) =>
            (0, n.jsx)(j.D, {
                innerRef: t,
                className: td.cV,
                "aria-label": ee.intl.string(ee.t.PYyENc),
                ...e,
                children: (0, n.jsx)(tt.PlusLargeIcon, { color: "currentColor" }),
            }),
    });
}
var tm = l(61881);
let tg = d.createContext(null);
function tx(e) {
    let { widgetType: t, children: l } = e,
        i = (0, g.bG)([tm.A], () => {
            let e = tm.A.getPendingWidgets();
            if (null == e) return !1;
            let l = e.find((e) => e.type === t);
            if (null == l) return !1;
            let n = (0, R.cv)(t);
            return l.games.length > n;
        }),
        [a, s] = d.useState(i),
        r = d.useMemo(() => ({ expanded: a, setExpanded: s }), [a]);
    return (0, n.jsx)(tg.Provider, { value: r, children: l });
}
function tf() {
    let e = d.useContext(tg);
    if (null == e)
        throw Error("useGameWidgetExpandCollapse must be used within a GameWidgetExpandCollapseContextProvider");
    return e;
}
var th = l(67438);
function tI(e) {
    let { widget: t } = e,
        l = (0, R.cv)(t.type),
        i = 1 === l,
        a = i ? ee.intl.string(ee.t["3FdPBT"]) : ee.intl.format(ee.t.W8K2GH, { maxGames: l });
    return (0, n.jsxs)("div", {
        className: i ? th.O : th.k,
        children: [
            i && (0, n.jsx)(tu, { widget: t, widgetType: t.type }),
            (0, n.jsx)(p.E, { variant: "body-xs/normal", color: "text-subtle", children: a }),
        ],
    });
}
var tp = l(683071),
    tj = l(312252);
function tE(e) {
    let { widgetType: t, gameCount: l } = e,
        i = (0, R.cv)(t);
    return l <= i
        ? null
        : (0, n.jsx)("div", {
              className: tj.l,
              children: (0, n.jsx)(tp.w, {
                  type: "warning",
                  message: ee.intl.formatToPlainString(ee.t.Rv3wYq, { maxGames: i }),
                  role: "alert",
              }),
          });
}
var tb = l(958479),
    tv = l(192),
    tA = l(954165);
function tC(e) {
    let { onClick: t, expanded: l } = e;
    return (0, n.jsx)(j.D, {
        onClick: t,
        className: tA.x,
        "aria-expanded": l,
        children: (0, n.jsx)(p.E, {
            variant: "body-sm/medium",
            color: "none",
            children: l ? ee.intl.string(ee.t["6MwJo/"]) : ee.intl.string(ee.t.lBeKY2),
        }),
    });
}
var tN = l(148420);
function ty(e) {
    let { games: t, user: l, widgetType: i, ...a } = e,
        { registerItemRef: s, manageFocusOnDelete: r } = (0, F.r)();
    return (0, n.jsx)("ul", {
        className: tN.h,
        children: t.map((e, t) =>
            (0, n.jsx)(
                "li",
                {
                    children: (0, n.jsx)(tb.A, {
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
function tS(e) {
    let { widgetType: t, allowEditing: l, disableInteraction: i = !1, games: a } = e,
        { getManageButtonForWidget: s } = (0, tv.r)(),
        r = s(t),
        { expanded: d, setExpanded: c } = tf(),
        o = d ? a : a.slice(0, 2),
        u = a.length > 2,
        m = (0, n.jsxs)(n.Fragment, {
            children: [
                (0, n.jsx)(ty, { ...e, games: o }),
                u && (0, n.jsx)(tC, { expanded: d, onClick: () => c((e) => !e) }),
            ],
        });
    return l && !i
        ? (0, n.jsxs)(n.Fragment, {
              children: [
                  (0, n.jsx)(tE, { widgetType: t, gameCount: a.length }),
                  (0, n.jsx)(F.B, { emptyListFallbackRef: r, children: m }),
              ],
          })
        : m;
}
function tw(e) {
    let { user: t, widget: l, guildId: i, channelId: a, allowEditing: s, disableInteraction: r, ...d } = e;
    return (0, n.jsx)(O.A, {
        userId: t.id,
        widget: l,
        allowEditing: s,
        disableInteraction: r,
        ...d,
        children:
            l.games.length > 0
                ? (0, n.jsx)(tS, {
                      user: t,
                      widgetType: l.type,
                      games: l.games,
                      guildId: i,
                      channelId: a,
                      allowEditing: s,
                      disableInteraction: r,
                  })
                : (0, n.jsx)(tI, { widget: l }),
    });
}
function tT(e) {
    let { user: t, widget: l, guildId: i, channelId: a, allowEditing: s, disableInteraction: r, ...d } = e,
        c = l.games[0];
    return (0, n.jsx)(O.A, {
        userId: t.id,
        widget: l,
        allowEditing: s,
        disableInteraction: r,
        ...d,
        children:
            null != c
                ? (0, n.jsx)(tb.A, {
                      user: t,
                      widgetType: l.type,
                      game: c,
                      guildId: i,
                      channelId: a,
                      allowEditing: s,
                      disableInteraction: r,
                  })
                : (0, n.jsx)(tI, { widget: l }),
    });
}
var tk = l(793693);
function tR(e) {
    let { games: t, renderGame: l } = e;
    return (0, n.jsx)("ul", {
        className: tk.V,
        children: t.map((e, t) => (0, n.jsx)("li", { children: l(e, t) }, e.gameId)),
    });
}
var t_ = l(675816),
    tL = l(201438),
    tP = l(788593),
    tD = l(858808),
    tO = l(365611),
    tG = l(900850);
function tM(e) {
    let { index: t, widgetType: l, game: i, coverImageUrl: a, iconImageUrl: s, gameName: r, children: c } = e,
        { manageFocusOnReorder: o } = (0, F.r)(),
        u = d.useRef(null);
    return (0, n.jsx)(eI.mG, {
        index: t,
        itemId: i.gameId,
        listType: l,
        itemType: "GAME_COVER",
        itemPreviewProps: { imageSrc: a, iconSrc: s, gameName: r, getWidth: () => u.current?.offsetWidth },
        "aria-label": ee.intl.formatToPlainString(ee.t["0dR3gw"], { positionNumber: t + 1 }),
        onReorder: (e, t) => (0, R.Un)(l, e, t),
        onEnd: () => o(i.gameId),
        className: tG.kL,
        dropBeforeClassName: tG.A,
        dropAfterClassName: tG.Ze,
        draggingClassName: tG.Id,
        children: (0, n.jsx)("div", { ref: u, className: tG.An, children: c }),
    });
}
function tF(e) {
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
        { coverImageUrl: o, iconImageUrl: u, gameName: m, isLoading: g } = (0, tL.A)(t.gameId),
        { registerDragHandleRef: x } = (0, F.r)(),
        f = a && !s,
        { isDragging: h } = (0, t_.V)((e) => ({ isDragging: e.isDragging() }));
    function I() {
        return (0, n.jsxs)(n.Fragment, {
            children: [
                (0, n.jsx)(tP.A, {
                    imageSrc: o,
                    iconSrc: u,
                    gameName: m,
                    gameId: t.gameId,
                    userId: l,
                    disableInteraction: s,
                    className: (null == o && null == u) || s ? void 0 : tO.iL,
                    hideTooltip: h,
                    coverRef: c,
                }),
                f && (0, n.jsx)(eI.jV, { buttonRef: x(t.gameId), className: tG.BU }),
                f && (0, n.jsx)(tD.A, { game: t, widgetType: i, className: tG.vS, onRemove: () => d?.(t.gameId) }),
            ],
        });
    }
    return g
        ? (0, n.jsx)("div", { className: tO.mD })
        : f
          ? (0, n.jsx)(tM, {
                widgetType: i,
                index: r ?? 0,
                game: t,
                coverImageUrl: o,
                iconImageUrl: u,
                gameName: m,
                children: I(),
            })
          : (0, n.jsx)("div", { className: tG.kL, children: I() });
}
function tU(e) {
    let { games: t, userId: l, widgetType: i, allowEditing: a, disableInteraction: s } = e,
        { registerItemRef: r, manageFocusOnDelete: d } = (0, F.r)();
    return (0, n.jsx)(tR, {
        games: t,
        renderGame: (e, t) =>
            (0, n.jsx)(tF, {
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
function tX(e) {
    let { widgetType: t, allowEditing: l, disableInteraction: i = !1, games: a } = e,
        { getManageButtonForWidget: s } = (0, tv.r)(),
        r = s(t),
        { expanded: d, setExpanded: c } = tf(),
        o = d ? a : a.slice(0, 8),
        u = a.length > 8,
        m = (0, n.jsxs)(n.Fragment, {
            children: [
                (0, n.jsx)(tU, { ...e, games: o }),
                u && (0, n.jsx)(tC, { expanded: d, onClick: () => c((e) => !e) }),
            ],
        });
    return l && !i
        ? (0, n.jsxs)(n.Fragment, {
              children: [
                  (0, n.jsx)(tE, { widgetType: t, gameCount: a.length }),
                  (0, n.jsx)(F.B, { emptyListFallbackRef: r, children: m }),
              ],
          })
        : m;
}
function tH(e) {
    let { user: t, widget: l, guildId: i, channelId: a, allowEditing: s, disableInteraction: r, ...d } = e;
    return (0, n.jsx)(O.A, {
        userId: t.id,
        widget: l,
        allowEditing: s,
        disableInteraction: r,
        ...d,
        children:
            l.games.length > 0
                ? (0, n.jsx)(tX, {
                      userId: t.id,
                      widgetType: l.type,
                      games: l.games,
                      guildId: i,
                      channelId: a,
                      allowEditing: s,
                      disableInteraction: r,
                  })
                : (0, n.jsx)(tI, { widget: l }),
    });
}
function tV(e) {
    let { user: t, widget: l, guildId: i, channelId: a, allowEditing: s, disableInteraction: r, ...d } = e;
    return (0, n.jsx)(O.A, {
        userId: t.id,
        widget: l,
        allowEditing: s,
        disableInteraction: r,
        ...d,
        children:
            l.games.length > 0
                ? (0, n.jsx)(tX, {
                      userId: t.id,
                      widgetType: l.type,
                      games: l.games,
                      guildId: i,
                      channelId: a,
                      allowEditing: s,
                      disableInteraction: r,
                  })
                : (0, n.jsx)(tI, { widget: l }),
    });
}
var tK = l(646514),
    tz = l(875620);
function tB(e) {
    let { gameId: t, userId: l, onClick: i } = e,
        { coverImageUrl: a, iconImageUrl: s, gameName: r, isLoading: d } = (0, tL.A)(t),
        c = (0, g.bG)([tm.A], () => tm.A.suggestedFetchIsLoading),
        o = ee.intl.formatToPlainString(ee.t["3mb1s5"], { game: r });
    return d || c
        ? (0, n.jsx)("div", { className: tO.mD })
        : (0, n.jsx)(f.m, {
              text: o,
              ariaHidden: !0,
              children: (0, n.jsxs)(j.D, {
                  className: tz.c9,
                  onClick: i,
                  "aria-label": o,
                  children: [
                      (0, n.jsx)(tP.A, {
                          className: tz.Iv,
                          imageSrc: a,
                          iconSrc: s,
                          gameName: r,
                          gameId: t,
                          userId: l,
                          disableInteraction: !0,
                      }),
                      (0, n.jsx)(tt.PlusLargeIcon, { size: "md", className: tz.Xv, color: tK.A.colors.WHITE }),
                  ],
              }),
          });
}
function tW(e) {
    let { userId: t, widgetType: l, ...i } = e,
        { games: a, onAddGame: s } = (0, tr.S)(l),
        { setExpanded: r } = tf(),
        { trackUserProfileEditAction: c } = (0, k.NJ)(),
        o = d.useCallback(
            (e) => {
                (s(e),
                    r(!0),
                    (0, R.ew)({ widgetType: l, game: { gameId: e } }),
                    c({ action: "GAME_ADDED", gameId: e, widgetEdited: l }));
            },
            [s, l, c, r],
        );
    return (0, n.jsx)(ek.A, {
        ...i,
        children: (0, n.jsx)("ul", {
            className: tz.Vg,
            children: a.map((e) => {
                let { gameId: l } = e;
                return (0, n.jsx)("li", { children: (0, n.jsx)(tB, { onClick: () => o(l), userId: t, gameId: l }) }, l);
            }),
        }),
    });
}
var tY = l(870961);
function tq(e) {
    let { widget: t, ...l } = e;
    switch (t.type) {
        case m.x.FAVORITE_GAMES:
            return (0, n.jsx)(tT, { widget: t, ...l });
        case m.x.CURRENT_GAMES:
            return (0, n.jsx)(tw, { widget: t, ...l });
        case m.x.WANT_TO_PLAY_GAMES:
            return (0, n.jsx)(tV, { widget: t, ...l });
        case m.x.PLAYED_GAMES:
            return (0, n.jsx)(tH, { widget: t, ...l });
        default:
            return null;
    }
}
function tJ(e) {
    let { widget: t, user: l, allowEditing: i, disableInteraction: a, ...s } = e,
        { setExpanded: r } = tf(),
        { shouldShowSuggestions: c, handleDismissSuggestions: o } = (function (e) {
            let [t, l] = d.useState(!1),
                n = P(e.type),
                i = (0, R.uA)(e);
            return {
                shouldShowSuggestions: !n && !t && !i,
                handleDismissSuggestions: d.useCallback(() => {
                    l(!0);
                }, []),
            };
        })(t),
        u = i && !a,
        m = u && c,
        g = (0, R.L)(t),
        x = (0, R.FM)(t, { showEditingControls: u }),
        f = (0, R.uA)(t),
        h = 1 === (0, R.cv)(t.type);
    return (0, n.jsx)(tq, {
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
                          to,
                          { disabled: f, widgetType: t.type, widget: t, onAddGame: () => r(!0) },
                          `${t.type}-browse-games-popout`,
                      ),
                  ]
                : void 0,
        trailingContent: m && (0, n.jsx)(tW, { userId: l.id, widgetType: t.type, onDismiss: o, className: tY.r }),
        ...s,
    });
}
function tQ(e) {
    let { widget: t, ...l } = e;
    return (0, n.jsx)(tx, { widgetType: t.type, children: (0, n.jsx)(tJ, { widget: t, ...l }) });
}
function t$(e) {
    let { widget: t, ...l } = e;
    return t instanceof i.R
        ? (0, n.jsx)(r.A, { widget: t, ...l })
        : (0, s.fu)(t)
          ? (0, n.jsx)(tQ, { widget: t, ...l })
          : t instanceof a.kM
            ? (0, n.jsx)(e3, { widget: t, ...l })
            : null;
}
