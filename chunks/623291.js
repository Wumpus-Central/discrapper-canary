l.d(t, { u: () => tQ });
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
    v = l(587895),
    A = l(734066),
    C = l(419490),
    N = l(682176),
    y = l(454908),
    S = l(202163),
    w = l(403362),
    T = l(183555),
    k = l(735321),
    R = l(46653),
    _ = l(851767);
function P(e) {
    return (0, g.bG)(
        [R.default, _.A],
        () => (_.A.getUserProfile(R.default.getId())?.widgets ?? []).some((t) => t.type === e),
        [e],
    );
}
var L = l(403777),
    D = l(456999),
    O = l(765178),
    G = l(789645),
    M = l(823016);
function F(e) {
    let { widgetClipId: t, label: l, icon: i, onClick: a, className: s } = e,
        { manageFocusOnDelete: r } = (0, M.r)();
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
var U = l(858899),
    X = l(762555),
    H = l(415132),
    V = l(956050),
    K = l(132319),
    z = l(311043),
    B = l(195880),
    W = l(958805),
    Y = l(917148),
    q = l(219222),
    J = l(288366),
    Q = l(518477),
    $ = l(696016);
l(600253);
var Z = l(146587),
    ee = l(636107);
function et(e, t) {
    let { trackUserProfileEditAction: l } = (0, T.NJ)();
    return d.useCallback(() => {
        ((0, q._V)(e),
            (0, k.mC)(e),
            O.O.announce(Z.intl.string(ee.default.VCQXvr)),
            l({ action: "CLIP_UPLOAD_CANCELED", widgetEdited: m.x.CLIPS_GALLERY, gameId: t }));
    }, [t, l, e]);
}
function el(e) {
    let { widgetClipId: t, gameId: l, className: i } = e,
        a = et(t, l);
    return (0, n.jsx)(F, {
        widgetClipId: t,
        label: Z.intl.string(ee.default["4z6ldH"]),
        icon: G.XSmallIcon,
        onClick: a,
        className: i,
    });
}
function en(e) {
    let { widgetClipId: t, gameId: l, className: i } = e,
        a = et(t, l),
        s = Z.intl.string(ee.default["4z6ldH"]);
    return (0, n.jsx)("div", {
        className: i,
        children: (0, n.jsx)(f.m, {
            text: s,
            ariaHidden: !0,
            children: (0, n.jsx)(h.K, {
                "aria-label": s,
                icon: G.XSmallIcon,
                size: "sm",
                variant: "overlay-secondary",
                onClick: a,
            }),
        }),
    });
}
var ei = l(741934),
    ea = l(3026),
    es = l(34011),
    er = l(22231),
    ed = l(285796),
    ec = l(404760),
    eo = l(936026);
function eu(e) {
    let { value: t, isPlaceholder: l = !1 } = e;
    return (0, n.jsx)(p.E, {
        variant: "body-sm/medium",
        color: "text-overlay-light",
        className: o()(eo.Qw, { [eo.qf]: l }),
        children: (0, n.jsx)(ea.A, { children: t }),
    });
}
function em(e) {
    let { clipId: t, title: l, onEditingChange: i } = e,
        { trackUserProfileEditAction: a } = (0, T.NJ)(),
        s = d.useRef(null),
        [r, c] = d.useState(!1),
        [u, g] = d.useState(l),
        x = d.useCallback(
            (e) => {
                let n = e.trim();
                n !== l.trim() &&
                    ((0, k.mI)(t, n),
                    a({ action: "CLIP_TITLE_EDITED", widgetEdited: m.x.CLIPS_GALLERY, numCharacters: n.length }));
            },
            [t, l, a],
        ),
        f = Z.intl.string(ee.default["2gwc+H"]),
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
            className: o()(ec.kL, ec.oE, eo.ZZ),
            children: [
                (0, n.jsx)(es.w, {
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
                        className: o()(eo.$, eo.TG),
                        children: [
                            "" === l.trim()
                                ? (0, n.jsx)(eu, { value: f, isPlaceholder: !0 })
                                : (0, n.jsx)(eu, { value: l }),
                            (0, n.jsx)(er.PencilIcon, { size: "xxs", color: "currentColor", className: eo.wz }),
                        ],
                    }),
                    placeholder: f,
                    label: Z.intl.string(ee.default.PDnM11),
                    maxLength: 200,
                }),
                r &&
                    "" !== u &&
                    (0, n.jsx)(j.D, {
                        className: eo.mt,
                        "aria-label": Z.intl.string(Z.t.VkKicb),
                        tabIndex: -1,
                        onMouseDown: (e) => e.preventDefault(),
                        onClick: h,
                        children: (0, n.jsx)(ed.CircleXIcon, { size: "xs", color: "currentColor", "aria-hidden": !0 }),
                    }),
            ],
        })
    );
}
function eg(e) {
    let { title: t, gameName: l } = e,
        i = t?.trim() ?? "",
        a = "" !== i,
        s = a ? i : l;
    return null == s || "" === s
        ? null
        : (0, n.jsxs)("span", {
              className: eo.Vh,
              children: [
                  (0, n.jsx)("span", { className: eo.$, children: (0, n.jsx)(eu, { value: s }) }),
                  a &&
                      null != l &&
                      "" !== l &&
                      (0, n.jsx)(p.E, {
                          variant: "body-xs/medium",
                          color: "text-overlay-light",
                          className: eo.W$,
                          children: (0, n.jsx)(ea.A, { children: l }),
                      }),
              ],
          });
}
function ex(e) {
    let { clipId: t, title: l, gameName: i, allowEditing: a, onEditingChange: s } = e;
    return a
        ? (0, n.jsx)(em, { clipId: t, title: l ?? "", onEditingChange: s })
        : (0, n.jsx)(eg, { title: l, gameName: i });
}
var ef = l(621466),
    eh = l(451395),
    eI = l(241326);
function ep(e, t) {
    let { trackUserProfileEditAction: l } = (0, T.NJ)();
    return d.useCallback(() => {
        ((0, k.mC)(e),
            O.O.announce(Z.intl.string(ee.default.zyPNb3)),
            l({ action: "CLIP_REMOVED", widgetEdited: m.x.CLIPS_GALLERY, gameId: t }));
    }, [t, l, e]);
}
function ej(e) {
    let { widgetClipId: t, gameId: l, className: i } = e,
        a = ep(t, l);
    return (0, n.jsx)(F, {
        widgetClipId: t,
        label: Z.intl.string(ee.default.ib6Mgx),
        icon: eI.TrashIcon,
        onClick: a,
        className: i,
    });
}
function eE(e) {
    let { widgetClipId: t, gameId: l } = e,
        i = ep(t, l),
        a = Z.intl.string(ee.default.ib6Mgx);
    return (0, n.jsx)(f.m, {
        text: a,
        ariaHidden: !0,
        children: (0, n.jsx)(h.K, {
            "aria-label": a,
            icon: eI.TrashIcon,
            size: "sm",
            variant: "overlay-secondary",
            onClick: i,
        }),
    });
}
var eb = l(233002);
function ev(e) {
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
        { registerItemRef: g, registerDragHandleRef: x, manageFocusOnReorder: f } = (0, M.r)(),
        { trackUserProfileEditAction: h } = (0, T.NJ)(),
        I = d.useRef(null),
        p = d.useCallback(
            (e, t) => {
                e !== t && ((0, k.N5)(e, t), h({ action: "CLIP_REORDERED", widgetEdited: m.x.CLIPS_GALLERY }));
            },
            [h],
        ),
        E = s && ("saved" === t.status || "pending" === t.status),
        b = E && r,
        v = o()(eb.n_, { [eb.Gf]: i }),
        A = (0, n.jsxs)(n.Fragment, {
            children: [
                (0, n.jsxs)(j.D, {
                    innerRef: g(t.key),
                    className: o()(eb.Vs, { [eb.wH]: i }),
                    "aria-pressed": i,
                    "aria-label": Z.intl.formatToPlainString(ee.default.zrtAwA, { clipNumber: l + 1 }),
                    onClick: () => a(t.key),
                    children: [
                        (0, n.jsx)(ei.A, { item: t, ringSize: "sm", className: eb.nC }),
                        (0, n.jsx)("svg", {
                            className: eb.hN,
                            "aria-hidden": !0,
                            children: (0, n.jsx)("rect", { className: eb.nI }),
                        }),
                        "uploading" !== t.status &&
                            (0, n.jsx)("div", {
                                className: eb.sY,
                                "aria-hidden": !0,
                                children: (0, n.jsx)("div", {
                                    className: eb.DD,
                                    children: (0, n.jsx)("div", {
                                        ref: i && !u ? c : void 0,
                                        className: o()(eb.pP, { [eb.yn]: u }),
                                    }),
                                }),
                            }),
                    ],
                }),
                b && (0, n.jsx)(eh.jV, { buttonRef: x(t.key), className: eb.BU }),
            ],
        });
    return (0, n.jsxs)("li", {
        ref: I,
        className: eb.NI,
        children: [
            E
                ? (0, n.jsx)(eh.mG, {
                      index: l,
                      itemId: t.key,
                      listType: m.x.CLIPS_GALLERY,
                      itemType: "WIDGET_CLIP",
                      itemPreviewProps: { item: t, getWidth: () => I.current?.offsetWidth },
                      "aria-label": Z.intl.formatToPlainString(ee.default.P9nKjJ, { positionNumber: l + 1 }),
                      onReorder: p,
                      onEnd: () => f(t.key),
                      canDrag: b,
                      className: eb.oE,
                      dropBeforeClassName: eb.A,
                      dropAfterClassName: eb.Ze,
                      draggingClassName: eb.Id,
                      children: A,
                  })
                : A,
            s &&
                ("uploading" === t.status
                    ? (0, n.jsx)(el, { widgetClipId: t.key, gameId: t.gameId, className: v })
                    : (0, n.jsx)(ej, { widgetClipId: t.key, gameId: t.gameId, className: v })),
        ],
    });
}
function eA(e) {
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
            className: o()(eb.Xm, { [eb.Hu]: u }),
            style: { "--custom-clips-filmstrip-slots": 4 },
            onAnimationEnd: u
                ? function (e) {
                      ((0, ef.vq)(e.target) && e.target.classList.contains(eb.n_)) || m(!1);
                  }
                : void 0,
            children: t.map((e, t) =>
                (0, n.jsx)(
                    ev,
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
    return a ? (0, n.jsx)(M.B, { emptyListFallbackRef: null, children: x }) : x;
}
var eC = l(798108),
    eN = l(367974),
    ey = l(665039),
    eS = l(607470),
    ew = l(769015),
    eT = l(224360),
    ek = l(335978);
function eR(e) {
    let { clip: t, onAddClip: l } = e,
        i = Z.intl.formatToPlainString(ee.default["XMBaa+"], { clipName: t.name ?? t.applicationName }),
        [a, s] = d.useState(!1),
        [r, c] = d.useState(!1),
        [o, u] = d.useState(!1),
        m = (0, ey.j)(t),
        g = d.useRef(null),
        x = (a || r) && null != m;
    !x && o && u(!1);
    let h = t.editMetadata?.start ?? 0,
        I = t.editMetadata?.end,
        { gameRecord: p } = (0, S.Ay)(t.applicationId);
    d.useEffect(() => {
        if (!x) return;
        let e = g.current;
        if (null != e)
            return () => {
                (0, eN.A)(e);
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
        w = d.useCallback(() => u(!0), []);
    return (0, n.jsx)(f.m, {
        text: i,
        ariaHidden: !0,
        children: (0, n.jsxs)(j.D, {
            className: ek.Vs,
            "aria-label": i,
            onClick: E,
            onFocus: A,
            onBlur: C,
            onMouseEnter: b,
            onMouseLeave: v,
            children: [
                (0, n.jsx)("img", { src: t.thumbnail, alt: "", className: ek.xn, loading: "lazy" }),
                x
                    ? (0, n.jsx)(eS.A, {
                          ref: g,
                          src: m,
                          className: o ? ek.qL : ek.Ki,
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
                    (0, n.jsx)(ew.A, { game: p, size: ew.M.XSMALL, allowUnknownGameIcon: !1, className: ek.Gt }),
            ],
        }),
    });
}
function e_(e) {
    let { clips: t, onAddClip: l, ...i } = e;
    return (0, n.jsx)(eT.A, {
        heading: Z.intl.string(ee.default["6l8pR5"]),
        ...i,
        children: (0, n.jsx)("ul", {
            className: ek.p_,
            children: t.map((e) =>
                (0, n.jsx)("li", { className: ek.NI, children: (0, n.jsx)(eR, { clip: e, onAddClip: l }) }, e.id),
            ),
        }),
    });
}
var eP = l(113494),
    eL = l(782134),
    eD = l(893007),
    eO = l(358618),
    eG = l(983851),
    eM = l(729475),
    eF = l(853390),
    eU = l(230972),
    eX = l(575943);
let eH = ["timeupdate", "seeked", "durationchange"];
function eV(e) {
    let t = Number.isFinite(e) && e > 0 ? Math.floor(e) : 0,
        l = Math.floor(t / 60);
    return `${l}:${(t % 60).toString().padStart(2, "0")}`;
}
function eK(e) {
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
        for (let t of (l(), eH)) e.addEventListener(t, l);
        return () => {
            for (let t of eH) e.removeEventListener(t, l);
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
        w = Z.intl.string(l ? Z.t.ZcgDJX : Z.t.RscU7I),
        T = Z.intl.string(a ? Z.t.YqAjXy : Z.t.w4m945),
        k = Z.intl.string(Z.t.dcl9MQ);
    return (0, n.jsxs)("div", {
        className: eX.ne,
        children: [
            (0, n.jsx)(f.m, {
                text: w,
                ariaHidden: !0,
                children: (0, n.jsx)(h.K, {
                    "aria-label": w,
                    icon: l ? eP.PauseIcon : eL.PlayIcon,
                    size: "sm",
                    variant: "overlay-secondary",
                    onClick: i,
                }),
            }),
            (0, n.jsxs)(p.E, {
                variant: "body-xs/medium",
                color: "text-overlay-light",
                className: eX.kB,
                children: [eV(c), " / ", eV(m)],
            }),
            (0, n.jsx)(eD.A, {
                value: c,
                maxValue: Math.max(m, 1),
                disabled: 0 === m,
                onChange: C,
                hideTooltip: !0,
                "aria-label": Z.intl.string(ee.default["1c1np/"]),
                formatValue: (e) =>
                    Z.intl.formatToPlainString(Z.t.bnnNER, { elapsed: (0, eF.Ar)(e), duration: (0, eF.Ar)(m) }),
            }),
            (0, n.jsxs)("div", {
                className: eX.pD,
                onMouseEnter: () => b(!0),
                onMouseLeave: () => b(!1),
                onFocus: () => A(!0),
                onBlur: S,
                children: [
                    (0, n.jsx)(h.K, {
                        "aria-label": T,
                        icon: a ? eO.VoiceXIcon : eG.VoiceNormalIcon,
                        size: "sm",
                        variant: "overlay-secondary",
                        onClick: y,
                    }),
                    (0, n.jsx)("div", {
                        className: o()(eX.MQ, { [eX.Jr]: E || v }),
                        children: (0, n.jsx)(eD.A, {
                            value: a ? 0 : Math.round(100 * x),
                            step: 10,
                            onChange: (e) => N(e / 100),
                            hideTooltip: !0,
                            "aria-label": Z.intl.string(eU.default.XiLvuG),
                            formatValue: (e) => Z.intl.formatToPlainString(eU.default["5L6uDs"], { percent: e }),
                        }),
                    }),
                ],
            }),
            (0, n.jsx)(f.m, {
                text: k,
                ariaHidden: !0,
                children: (0, n.jsx)(h.K, {
                    "aria-label": k,
                    icon: eM.FullscreenEnterIcon,
                    size: "sm",
                    variant: "overlay-secondary",
                    onClick: r,
                }),
            }),
        ],
    });
}
var ez = l(409626),
    eB = l(692969),
    eW = l(207803),
    eY = l(485745),
    eq = l(308766);
function eJ(e) {
    let { gameId: t, game: l, userId: i, className: a } = e,
        s = (0, eY.A)(),
        r = (0, eB.A)({
            location: "WidgetClipGameIcon",
            applicationId: t,
            source: ez.GameProfileSources.UserProfile,
            sourceUserId: i,
        }),
        c = d.useCallback(
            (e) => {
                if (s) {
                    (e.preventDefault(), e.stopPropagation(), (0, eW.VQ)());
                    return;
                }
                r?.(e);
            },
            [s, r],
        ),
        u = l.name,
        m = (0, n.jsx)(ew.A, { game: l, size: ew.M.SMALL, allowUnknownGameIcon: !1, className: eq.K });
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
                      className: o()(eq.v, a),
                      "aria-label": Z.intl.formatToPlainString(Z.t["8QLQB+"], { gameName: u }),
                      onClick: c,
                      children: m,
                  }),
    });
}
var eQ = l(558285),
    e$ = l(608857),
    eZ = l(818348),
    e0 = l(716112);
let e1 = [];
function e8(e) {
    let { canvas: t, className: l } = e,
        i = d.useRef(null);
    return (
        d.useLayoutEffect(() => (i.current?.appendChild(t), () => t.remove()), [t]),
        (0, n.jsx)("div", { ref: i, className: o()(e0.iU, l), "aria-hidden": !0 })
    );
}
function e5(e) {
    let { onClick: t, isFull: l } = e,
        i = Z.intl.string(ee.default.rI0i0a);
    return (0, n.jsx)(f.m, {
        text: l ? Z.intl.formatToPlainString(ee.default["cO+v6F"], { maxClips: 4 }) : i,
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
function e6() {
    return (0, n.jsx)("div", {
        className: e0.p$,
        children: (0, n.jsx)(p.E, {
            variant: "body-xs/normal",
            color: "text-subtle",
            children: Z.intl.format(ee.default.FEcbkU, { maxClips: 4 }),
        }),
    });
}
function e2(e) {
    let t,
        i,
        a,
        { widget: s, user: r, allowEditing: c, disableInteraction: f, ...h } = e,
        [I, p] = d.useState(!1),
        [R, _] = d.useState(!1),
        [O, G] = d.useState(!0),
        M = (0, g.bG)([E.Ay], () => E.Ay.useReducedMotion),
        F = (0, u.K)(_, 0.5),
        [et, el] = d.useState(!1),
        [ea, es] = d.useState(!1),
        er = d.useRef(void 0),
        ed = (0, e$.Ay)(s),
        ec =
            ((t = (0, g.yK)([C.Ay], () => Object.values(C.Ay.getClips()))),
            (i = (0, g.bG)([C.Ay], () => C.Ay.getSettings().showPovClipsInGallery)),
            (a = (0, g.yK)([z.A], () => t.map((e) => z.A.getGame(e.applicationId) ?? null), [t])),
            d.useMemo(() => {
                let e = new Set();
                for (let t of s.clips) null != t.localClipId && e.add(t.localClipId);
                return t
                    .filter((t, l) => !e.has(t.id) && !!(0, J.A)(t, a[l] ?? null, i))
                    .sort((e, t) => {
                        let l = !0 === e.isFavorite;
                        return l !== (!0 === t.isFavorite) ? (l ? -1 : 1) : t.createdAt - e.createdAt;
                    })
                    .slice(0, 3);
            }, [t, a, i, s.clips])),
        [eo, eu] = d.useState(null),
        em = ed.find((e) => e.key === eo) ?? ed[0],
        eg = (0, A.sw)(),
        { trackUserProfileAction: ef, trackUserProfileEditAction: eh } = (0, T.NJ)(),
        eI = c && !0 !== f,
        ep = 0 === ed.length,
        ej = ed.length >= 4,
        eb = eI && eg,
        ev = eb && !ej,
        eN = ed.length > 1,
        [ey, eS] = d.useState(!eN);
    eN || ey || eS(!0);
    let ew = (0, g.yK)(
        [C.Ay],
        () =>
            ev
                ? (function (e) {
                      let t = new Set();
                      for (let l of Object.values(e)) null != l.applicationId && t.add(l.applicationId);
                      return [...t];
                  })(C.Ay.getClips())
                : e1,
        [ev],
    );
    (0, y.x)(ew);
    let [eT, ek] = d.useState(() => ec.length >= 3);
    !eT && ec.length >= 3 && ek(!0);
    let [eR, eP] = d.useState(!1),
        eL = P(s.type),
        eD = ev && !eL && eT && !eR && ec.length > 0,
        [eO, eG] = d.useState(ec);
    ec.length > 0 && ec !== eO && eG(ec);
    let [eM, eF] = d.useState(eD),
        [eU, eX] = d.useState(!1);
    (eD !== eM && (eF(eD), eX(!eD && !M)),
        d.useEffect(() => {
            if (!eU) return;
            let e = window.setTimeout(() => eX(!1), 200);
            return () => window.clearTimeout(e);
        }, [eU]));
    let eH = d.useCallback(() => {
            (eP(!0), eh({ action: "DISMISS_SUGGESTED_CLIPS", widgetEdited: m.x.CLIPS_GALLERY }));
        }, [eh]),
        {
            outgoing: eV,
            outgoingFrame: ez,
            hasSwapped: eB,
            keepsGame: eW,
            captureFrame: eY,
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
        })(em, M),
        eq = d.useCallback(() => eY(F.current?.querySelector("video")), [eY, F]),
        e2 = d.useCallback(
            (e) => {
                (e !== em?.key && eq(),
                    eu(e),
                    es(!1),
                    e !== em?.key && ef({ action: "SELECT_CLIP", widgetType: m.x.CLIPS_GALLERY }));
            },
            [eq, em?.key, ef],
        ),
        e3 = d.useMemo(() => (!0 === f ? [] : ed.map(e$.s).filter(w.Vq)), [ed, f]),
        e7 = null != em ? e3.findIndex((e) => e.key === em.key) : -1,
        e9 = d.useCallback(() => {
            e7 < 0 ||
                (ef({ action: "PRESS_PLAY_CLIP", widgetType: m.x.CLIPS_GALLERY }),
                (0, eQ.A)({ clips: e3, startingIndex: e7 }));
        }, [e3, e7, ef]),
        e4 = d.useCallback(
            (e) => {
                e !== O &&
                    (G(e),
                    ef({ action: e ? "MUTE_CLIP_PREVIEW" : "UNMUTE_CLIP_PREVIEW", widgetType: m.x.CLIPS_GALLERY }));
            },
            [O, ef],
        ),
        te = d.useRef(null),
        tt = d.useCallback((e) => {
            null != te.current && (te.current.style.transform = `scaleX(${e})`);
        }, []),
        tl = d.useCallback((e) => {
            (e?.style.removeProperty("transform"), (te.current = e));
        }, []),
        tn = d.useCallback(() => {
            if (e7 < 0) return;
            let e = e3[(e7 + 1) % e3.length];
            null != e && (e.key !== em?.key && eq(), eu(e.key));
        }, [eq, e3, e7, em?.key]),
        ti = em?.status === "saved" || em?.status === "pending",
        ta = ti ? em.gameId : null,
        ts = eV?.status === "saved" || eV?.status === "pending" ? eV : null,
        { gameRecord: tr } = (0, S.Ay)(null != ts ? ts.gameId : null),
        { gameId: td, gameRecord: tc, isLoading: to } = (0, S.Ay)(ta),
        tu = (0, g.bG)([v.A], () => null != ta && v.A.isFetchingApplication(ta), [ta]),
        tm = ti && null != em.title && "" !== em.title.trim(),
        tg = ti && (eI || tm || null != tc || (null != td ? to : tu)),
        tx = e7 >= 0,
        tf = e7 >= 0 && !M && R,
        th = (tf || I) && !et && !ea,
        tI = d.useCallback(() => F.current?.querySelector("video"), [F]),
        tp = d.useCallback(() => {
            th ? es(!0) : (es(!1), tf || p(!0));
        }, [tf, th]),
        [tj, tE] = d.useState(!1),
        [tb, tv] = d.useState(!1),
        tA = d.useRef(void 0),
        tC = d.useRef(th);
    d.useLayoutEffect(() => {
        tC.current = th;
    }, [th]);
    let tN = et || (tj && !(tb && th)),
        [ty, tS] = d.useState(!1);
    d.useEffect(() => {
        if (!R || ty) return;
        let e = window.setTimeout(() => tS(!0), 300);
        return () => window.clearTimeout(e);
    }, [ty, R]);
    let tw = em?.key,
        [tT, tk] = d.useState(tw),
        [tR, t_] = d.useState(tw),
        [tP, tL] = d.useState(!0);
    (tw !== tR && (tL(tN || (ty && tT === tR)), t_(tw), tk(tw)),
        d.useEffect(() => {
            if (!ty || null == tw || tT !== tw) return;
            let e = window.setTimeout(() => tk(void 0), 2500);
            return () => window.clearTimeout(e);
        }, [ty, tw, tT]));
    let tD = tN || (ty && null != tw && tT === tw),
        tO = d.useCallback(() => {
            (window.clearTimeout(tA.current), tC.current && (tA.current = window.setTimeout(() => tv(!0), 3e3)));
        }, []),
        tG = d.useCallback(() => {
            (tE(!0), tv(!1), tO());
        }, [tO]);
    d.useEffect(
        () => (th ? (tO(), () => window.clearTimeout(tA.current)) : void window.clearTimeout(tA.current)),
        [th, tO],
    );
    let tM = d.useCallback(() => {
            (tE(!0), tv(!1), tO());
        }, [tO]),
        tF = tj && e7 >= 0 && !tf;
    d.useEffect(() => {
        if (tF)
            return (
                (er.current = window.setTimeout(() => {
                    (p(!0), ef({ action: "HOVER_PLAY_CLIP", widgetType: m.x.CLIPS_GALLERY }));
                }, 150)),
                () => window.clearTimeout(er.current)
            );
    }, [tF, ef]);
    let tU = d.useCallback(() => {
        (tE(!1), tv(!1), window.clearTimeout(tA.current), window.clearTimeout(er.current), p(!1));
    }, []);
    d.useEffect(() => {
        (0, N.v)();
    }, []);
    let tX = d.useCallback(
            (e, t) => {
                let l = (function (e, t) {
                    let l;
                    if (null == e.applicationId)
                        return ((0, U.P0)({ text: Z.intl.string(ee.default.xcLXWy), variant: "critical" }), null);
                    if (!(0, J.A)(e, z.A.getGame(e.applicationId) ?? null, C.Ay.getSettings().showPovClipsInGallery))
                        return ((0, U.P0)({ text: Z.intl.string(Z.t.iufib1), variant: "critical" }), null);
                    let n = (0, B.m)();
                    if (
                        !(0, k.$C)({
                            status: "uploading",
                            id: n,
                            localClipId: e.id,
                            gameId: e.applicationId,
                            title: (0, K.l)(e),
                            thumbnail: e.thumbnail,
                            clipEventsTimeline:
                                (l = (0, X.lz)(e)?.filter((e) => null != e.game) ?? []).length > 0
                                    ? l.slice(0, 100)
                                    : void 0,
                        })
                    )
                        return null;
                    let i = new AbortController();
                    return (
                        (0, q.yf)(n, i),
                        (async function (e, t, l, n, i) {
                            let { analyticsLocations: a, source: s, trackEditAction: r } = i,
                                d = "exporting";
                            try {
                                let i = await (0, H.VO)(e, { analyticsLocations: a, watermark: !1 });
                                if (n.signal.aborted || !(0, k.iu)(t)) return;
                                ((d = "uploading"),
                                    (async function (e, t) {
                                        let l = URL.createObjectURL(t);
                                        try {
                                            let t = await (0, V.m)(l, 0);
                                            (0, k.QN)(e, t);
                                        } catch (e) {
                                            $.GU.warn(
                                                `Clips gallery widget thumbnail refresh failed; keeping placeholder: ${e}`,
                                            );
                                        } finally {
                                            URL.revokeObjectURL(l);
                                        }
                                    })(t, i).catch(() => {}));
                                let c = new File([i], "clip.mp4", { type: "video/mp4" }),
                                    o = await W.A.uploadWidgetClip(c, {
                                        onProgress: (e) => (0, q.Fj)(t, e),
                                        signal: n.signal,
                                    }),
                                    u = URL.createObjectURL(i);
                                if (!(0, k.WX)(t, o, u)) return void URL.revokeObjectURL(u);
                                ((0, Y.G9)(u),
                                    r({
                                        action:
                                            s === Q.IE.PICKER ? "CLIP_ADDED_FROM_PICKER" : "CLIP_ADDED_FROM_SUGGESTED",
                                        widgetEdited: m.x.CLIPS_GALLERY,
                                        gameId: l,
                                    }));
                            } catch (i) {
                                if (n.signal.aborted) return;
                                ((0, k.mC)(t),
                                    $.GU.error("Failed to upload a clip for the clips gallery widget", i, {
                                        stage: d,
                                        clipType: e.type,
                                        crop: e.editMetadata?.crop,
                                        trackTypes: e.tracks?.map((e) => e.type),
                                    }),
                                    (0, U.P0)({ text: Z.intl.string(Z.t.iufib1), variant: "critical" }),
                                    r({
                                        action: "exporting" === d ? "CLIP_EXPORT_FAILED" : "CLIP_UPLOAD_FAILED",
                                        widgetEdited: m.x.CLIPS_GALLERY,
                                        gameId: l,
                                    }));
                            } finally {
                                (0, q.cG)(t);
                            }
                        })(e, n, e.applicationId, i, t),
                        n
                    );
                })(e, { analyticsLocations: [b.A.USER_PROFILE_MODAL_V2], source: t, trackEditAction: eh });
                null != l && eu(l);
            },
            [eh],
        ),
        tH = d.useCallback((e) => tX(e, Q.IE.SUGGESTED), [tX]),
        tV = d.useCallback(() => {
            var e;
            (eh({ action: "PRESS_ADD_CLIP", widgetEdited: m.x.CLIPS_GALLERY }),
                (e = (e) => tX(e, Q.IE.PICKER)),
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
                    { modalKey: $.nm },
                ));
        }, [tX, eh]);
    return (0, n.jsx)(D.A, {
        userId: r.id,
        widget: s,
        allowEditing: c,
        disableInteraction: f,
        headerTitle: (0, k.L)(s),
        headerSubtitle: eI && !ep ? Z.intl.format(ee.default.pb2Was, { numClips: 4 }) : void 0,
        headerActionButtons: eb ? [(0, n.jsx)(e5, { onClick: tV, isFull: ej }, "clips-gallery-add-clip")] : void 0,
        trailingContent:
            (eD || eU) &&
            (0, n.jsx)("div", {
                className: o()(e0.MF, { [e0.IT]: eU }),
                inert: eU,
                children: (0, n.jsx)("div", {
                    className: e0.HH,
                    children: (0, n.jsx)("div", {
                        className: e0.$k,
                        children: (0, n.jsx)(e_, { clips: eO, onAddClip: tH, onDismiss: eH }),
                    }),
                }),
            }),
        ...h,
        children:
            null != em
                ? (0, n.jsxs)("div", {
                      className: e0.nV,
                      children: [
                          (0, n.jsxs)("div", {
                              ref: F,
                              className: e0.aM,
                              onMouseEnter: tM,
                              onMouseLeave: tU,
                              onPointerMove: tG,
                              onPointerDown: tG,
                              children: [
                                  (0, n.jsxs)("div", {
                                      className: e0.PP,
                                      children: [
                                          (0, n.jsx)(ei.A, {
                                              item: em,
                                              ringSize: "lg",
                                              isPlaying: th,
                                              isMuted: O,
                                              modalKey: (0, L.n1)(r.id, h.guildId),
                                              onEnded: e3.length > 1 && !tj ? tn : void 0,
                                              onProgress: tt,
                                              className: e0.VH,
                                          }),
                                          null != eV &&
                                              (null != ez
                                                  ? (0, n.jsx)(
                                                        e8,
                                                        { canvas: ez, className: e0.zD },
                                                        `outgoing-${eV.key}`,
                                                    )
                                                  : (0, n.jsx)(
                                                        "div",
                                                        {
                                                            className: e0.zD,
                                                            "aria-hidden": !0,
                                                            children: (0, n.jsx)(ei.A, { item: eV, ringSize: "lg" }),
                                                        },
                                                        `outgoing-${eV.key}`,
                                                    )),
                                      ],
                                  }),
                                  e7 >= 0 &&
                                      !et &&
                                      (0, n.jsx)(j.D, {
                                          className: e0.Hf,
                                          "aria-label": Z.intl.string(th ? Z.t.ZcgDJX : Z.t.RscU7I),
                                          onClick: tp,
                                          tabIndex: -1,
                                          "aria-hidden": !0,
                                      }),
                                  eI &&
                                      "uploading" === em.status &&
                                      (0, n.jsx)(en, { widgetClipId: em.key, gameId: em.gameId, className: e0.MY }),
                                  tg &&
                                      (0, n.jsx)(eC.A, {
                                          placement: "top",
                                          backdropClassName: o()(e0.Aq, { [e0.oo]: !tD }),
                                          children: (0, n.jsxs)("div", {
                                              className: e0.mY,
                                              children: [
                                                  (0, n.jsxs)("div", {
                                                      className: e0.nh,
                                                      children: [
                                                          null != ts &&
                                                              tP &&
                                                              (0, n.jsxs)(
                                                                  "div",
                                                                  {
                                                                      className: o()(e0.$, e0.RG),
                                                                      "aria-hidden": !0,
                                                                      inert: !0,
                                                                      children: [
                                                                          null != tr &&
                                                                              (0, n.jsx)(eJ, {
                                                                                  gameId: ts.gameId,
                                                                                  game: tr,
                                                                                  userId: r.id,
                                                                                  className: o()(e0.AT, {
                                                                                      [e0.lz]: eW,
                                                                                  }),
                                                                              }),
                                                                          (0, n.jsx)(ex, {
                                                                              clipId: ts.key,
                                                                              title: ts.title,
                                                                              gameName: tr?.name,
                                                                              allowEditing: eI,
                                                                              onEditingChange: eZ.tE,
                                                                          }),
                                                                      ],
                                                                  },
                                                                  `outgoing-${ts.key}`,
                                                              ),
                                                          (0, n.jsxs)(
                                                              "div",
                                                              {
                                                                  className: o()(e0.$, { [e0.Wg]: eB, [e0.pu]: !tD }),
                                                                  children: [
                                                                      null != tc &&
                                                                          (0, n.jsx)(eJ, {
                                                                              gameId: em.gameId,
                                                                              game: tc,
                                                                              userId: r.id,
                                                                              className: o()(e0.AT, { [e0.lz]: eW }),
                                                                          }),
                                                                      (0, n.jsx)(ex, {
                                                                          clipId: em.key,
                                                                          title: em.title,
                                                                          gameName: tc?.name,
                                                                          allowEditing: eI,
                                                                          onEditingChange: el,
                                                                      }),
                                                                  ],
                                                              },
                                                              em.key,
                                                          ),
                                                      ],
                                                  }),
                                                  eI &&
                                                      (0, n.jsx)("div", {
                                                          className: o()(e0.Nv, e0.ME, { [e0.Om]: tN && !et }),
                                                          children: (0, n.jsx)(eE, {
                                                              widgetClipId: em.key,
                                                              gameId: em.gameId,
                                                          }),
                                                      }),
                                              ],
                                          }),
                                      }),
                                  tx &&
                                      (0, n.jsx)(eC.A, {
                                          className: o()(e0.ME, { [e0.Om]: tN }),
                                          children: (0, n.jsx)(eK, {
                                              getVideo: tI,
                                              isPlaying: th,
                                              onTogglePlaying: tp,
                                              isMuted: O,
                                              onMutedChange: e4,
                                              onFullscreen: e9,
                                          }),
                                      }),
                              ],
                          }),
                          eN &&
                              (0, n.jsx)(eA, {
                                  items: ed,
                                  selectedKey: em.key,
                                  onSelect: e2,
                                  allowEditing: eI,
                                  progressBarRef: tl,
                                  isSelectedProgressFull: e7 < 0,
                                  animatesEntrance: ey && !M,
                              }),
                      ],
                  })
                : (0, n.jsx)(e6, {}),
    });
}
var e3 = l(896170),
    e7 = l(265872),
    e9 = l(305866),
    e4 = l(873200),
    te = l(663341),
    tt = l(778747),
    tl = l(321108),
    tn = l(106191),
    ti = l(404277),
    ta = l(939200),
    ts = l(813832),
    tr = l(67710);
function td(e) {
    let { widgetType: t, widget: l, onAddGame: i, children: a, ...s } = e,
        r = d.useMemo(() => new Set(l.games.map((e) => e.gameId)), [l.games]),
        { trackUserProfileEditAction: c } = (0, T.NJ)(),
        [o, u] = d.useState(""),
        m = d.useRef(""),
        {
            options: g,
            matchSorterOptions: x,
            metadataByGameId: f,
            onSelect: h,
            endSession: I,
        } = (0, ta.R)({ surface: tt.K.PROFILE_WIDGET, query: o }),
        j = o.trim().length > 0,
        { gameIds: E, onAddGame: b } = (0, ts.S)(t),
        v = (0, tl.A)(E),
        A = d.useCallback(
            (e) => {
                (h(e),
                    (0, k.ew)({ widgetType: t, game: { gameId: e } }),
                    O.O.announce(Z.intl.string(Z.t.q0U3DE)),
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
                    .filter((e) => !r.has(e.id) && (0, k.XX)(e))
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
                    className: tr.mN,
                    children: [
                        null != t &&
                            (0, n.jsx)(tn.A, {
                                game: { id: t, icon: l?.icon },
                                iconClassName: tr.DG,
                                withBackground: !0,
                            }),
                        (0, n.jsx)(p.E, {
                            variant: "body-md/medium",
                            color: "currentColor",
                            lineClamp: 1,
                            className: tr.EF,
                            children: e.label,
                        }),
                        (0, n.jsx)(ti.A, { platforms: l?.platformAvailability }),
                    ],
                });
            },
            [N],
        ),
        S = d.useCallback((e) => e, []),
        w = d.useMemo(() => ({ ...x, threshold: e3.Ht.rankings.CONTAINS, keys: ["label"] }), [x]),
        R = d.useCallback((e) => (j || "" === e.trim() ? C.length : (0, e3.Ht)(C, e, w).length), [j, C, w]),
        _ = d.useCallback(
            (e) => {
                let l = e.target.value;
                ("" === o.trim() &&
                    "" !== l.trim() &&
                    c({
                        action: "GAME_SEARCH_SESSION_STARTED",
                        widgetEdited: t,
                        numCharacters: l.trim().length,
                        numResults: R(l),
                    }),
                    u(l),
                    (m.current = l));
            },
            [o, c, t, R],
        );
    return (0, n.jsx)(e7.Y, {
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
                    numResults: R(m.current),
                }));
        },
        renderPopout: (e) => {
            let { closePopout: t } = e;
            return (0, n.jsx)(e9.l, {
                className: tr.C2,
                "aria-label": Z.intl.string(Z.t.uqw8wK),
                children: (0, n.jsxs)(e4.iS, {
                    selectionMode: "single",
                    value: null,
                    onSelectionChange: (e) => {
                        null != e && (A(e), t(), I());
                    },
                    options: C,
                    matchSorterOptions: w,
                    customMatchSorter: j ? S : void 0,
                    children: [
                        (0, n.jsx)(e4.a3, {
                            label: Z.intl.string(Z.t["5h0QOP"]),
                            hideLabel: !0,
                            placeholder: Z.intl.string(Z.t["5h0QOP"]),
                            autoFocus: !0,
                            onQueryChange: _,
                        }),
                        (0, n.jsx)(e4.X2, { maxVisibleItems: 7, renderListItem: y }),
                    ],
                }),
            });
        },
        children: (e) => a(e),
    });
}
function tc(e) {
    let { disabled: t, ...l } = e,
        i = d.useRef(null);
    return (0, n.jsx)(td, {
        targetElementRef: i,
        position: "bottom",
        align: "center",
        ...l,
        children: (e) =>
            (0, n.jsx)(f.m, {
                text: Z.intl.string(Z.t.PYyENc),
                asContainer: !0,
                ariaHidden: !0,
                children: (0, n.jsx)(h.K, {
                    buttonRef: i,
                    variant: "secondary",
                    size: "sm",
                    icon: I.PlusMediumIcon,
                    "aria-label": Z.intl.string(Z.t.PYyENc),
                    disabled: t,
                    ...e,
                }),
            }),
    });
}
function to(e) {
    let t = d.useRef(null);
    return (0, n.jsx)(td, {
        targetElementRef: t,
        position: "right",
        align: "top",
        ...e,
        children: (e) =>
            (0, n.jsx)(j.D, {
                innerRef: t,
                className: tr.cV,
                "aria-label": Z.intl.string(Z.t.PYyENc),
                ...e,
                children: (0, n.jsx)(te.PlusLargeIcon, { color: "currentColor" }),
            }),
    });
}
var tu = l(61881);
let tm = d.createContext(null);
function tg(e) {
    let { widgetType: t, children: l } = e,
        i = (0, g.bG)([tu.A], () => {
            let e = tu.A.getPendingWidgets();
            if (null == e) return !1;
            let l = e.find((e) => e.type === t);
            if (null == l) return !1;
            let n = (0, k.cv)(t);
            return l.games.length > n;
        }),
        [a, s] = d.useState(i),
        r = d.useMemo(() => ({ expanded: a, setExpanded: s }), [a]);
    return (0, n.jsx)(tm.Provider, { value: r, children: l });
}
function tx() {
    let e = d.useContext(tm);
    if (null == e)
        throw Error("useGameWidgetExpandCollapse must be used within a GameWidgetExpandCollapseContextProvider");
    return e;
}
var tf = l(67438);
function th(e) {
    let { widget: t } = e,
        l = (0, k.cv)(t.type),
        i = 1 === l,
        a = i ? Z.intl.string(Z.t["3FdPBT"]) : Z.intl.format(Z.t.W8K2GH, { maxGames: l });
    return (0, n.jsxs)("div", {
        className: i ? tf.O : tf.k,
        children: [
            i && (0, n.jsx)(to, { widget: t, widgetType: t.type }),
            (0, n.jsx)(p.E, { variant: "body-xs/normal", color: "text-subtle", children: a }),
        ],
    });
}
var tI = l(683071),
    tp = l(312252);
function tj(e) {
    let { widgetType: t, gameCount: l } = e,
        i = (0, k.cv)(t);
    return l <= i
        ? null
        : (0, n.jsx)("div", {
              className: tp.l,
              children: (0, n.jsx)(tI.w, {
                  type: "warning",
                  message: Z.intl.formatToPlainString(Z.t.Rv3wYq, { maxGames: i }),
                  role: "alert",
              }),
          });
}
var tE = l(958479),
    tb = l(192),
    tv = l(954165);
function tA(e) {
    let { onClick: t, expanded: l } = e;
    return (0, n.jsx)(j.D, {
        onClick: t,
        className: tv.x,
        "aria-expanded": l,
        children: (0, n.jsx)(p.E, {
            variant: "body-sm/medium",
            color: "none",
            children: l ? Z.intl.string(Z.t["6MwJo/"]) : Z.intl.string(Z.t.lBeKY2),
        }),
    });
}
var tC = l(148420);
function tN(e) {
    let { games: t, user: l, widgetType: i, ...a } = e,
        { registerItemRef: s, manageFocusOnDelete: r } = (0, M.r)();
    return (0, n.jsx)("ul", {
        className: tC.h,
        children: t.map((e, t) =>
            (0, n.jsx)(
                "li",
                {
                    children: (0, n.jsx)(tE.A, {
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
function ty(e) {
    let { widgetType: t, allowEditing: l, disableInteraction: i = !1, games: a } = e,
        { getManageButtonForWidget: s } = (0, tb.r)(),
        r = s(t),
        { expanded: d, setExpanded: c } = tx(),
        o = d ? a : a.slice(0, 2),
        u = a.length > 2,
        m = (0, n.jsxs)(n.Fragment, {
            children: [
                (0, n.jsx)(tN, { ...e, games: o }),
                u && (0, n.jsx)(tA, { expanded: d, onClick: () => c((e) => !e) }),
            ],
        });
    return l && !i
        ? (0, n.jsxs)(n.Fragment, {
              children: [
                  (0, n.jsx)(tj, { widgetType: t, gameCount: a.length }),
                  (0, n.jsx)(M.B, { emptyListFallbackRef: r, children: m }),
              ],
          })
        : m;
}
function tS(e) {
    let { user: t, widget: l, guildId: i, channelId: a, allowEditing: s, disableInteraction: r, ...d } = e;
    return (0, n.jsx)(D.A, {
        userId: t.id,
        widget: l,
        allowEditing: s,
        disableInteraction: r,
        ...d,
        children:
            l.games.length > 0
                ? (0, n.jsx)(ty, {
                      user: t,
                      widgetType: l.type,
                      games: l.games,
                      guildId: i,
                      channelId: a,
                      allowEditing: s,
                      disableInteraction: r,
                  })
                : (0, n.jsx)(th, { widget: l }),
    });
}
function tw(e) {
    let { user: t, widget: l, guildId: i, channelId: a, allowEditing: s, disableInteraction: r, ...d } = e,
        c = l.games[0];
    return (0, n.jsx)(D.A, {
        userId: t.id,
        widget: l,
        allowEditing: s,
        disableInteraction: r,
        ...d,
        children:
            null != c
                ? (0, n.jsx)(tE.A, {
                      user: t,
                      widgetType: l.type,
                      game: c,
                      guildId: i,
                      channelId: a,
                      allowEditing: s,
                      disableInteraction: r,
                  })
                : (0, n.jsx)(th, { widget: l }),
    });
}
var tT = l(793693);
function tk(e) {
    let { games: t, renderGame: l } = e;
    return (0, n.jsx)("ul", {
        className: tT.V,
        children: t.map((e, t) => (0, n.jsx)("li", { children: l(e, t) }, e.gameId)),
    });
}
var tR = l(675816),
    t_ = l(201438),
    tP = l(788593),
    tL = l(858808),
    tD = l(365611),
    tO = l(900850);
function tG(e) {
    let { index: t, widgetType: l, game: i, coverImageUrl: a, iconImageUrl: s, gameName: r, children: c } = e,
        { manageFocusOnReorder: o } = (0, M.r)(),
        u = d.useRef(null);
    return (0, n.jsx)(eh.mG, {
        index: t,
        itemId: i.gameId,
        listType: l,
        itemType: "GAME_COVER",
        itemPreviewProps: { imageSrc: a, iconSrc: s, gameName: r, getWidth: () => u.current?.offsetWidth },
        "aria-label": Z.intl.formatToPlainString(Z.t["0dR3gw"], { positionNumber: t + 1 }),
        onReorder: (e, t) => (0, k.Un)(l, e, t),
        onEnd: () => o(i.gameId),
        className: tO.kL,
        dropBeforeClassName: tO.A,
        dropAfterClassName: tO.Ze,
        draggingClassName: tO.Id,
        children: (0, n.jsx)("div", { ref: u, className: tO.An, children: c }),
    });
}
function tM(e) {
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
        { coverImageUrl: o, iconImageUrl: u, gameName: m, isLoading: g } = (0, t_.A)(t.gameId),
        { registerDragHandleRef: x } = (0, M.r)(),
        f = a && !s,
        { isDragging: h } = (0, tR.V)((e) => ({ isDragging: e.isDragging() }));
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
                    className: (null == o && null == u) || s ? void 0 : tD.iL,
                    hideTooltip: h,
                    coverRef: c,
                }),
                f && (0, n.jsx)(eh.jV, { buttonRef: x(t.gameId), className: tO.BU }),
                f && (0, n.jsx)(tL.A, { game: t, widgetType: i, className: tO.vS, onRemove: () => d?.(t.gameId) }),
            ],
        });
    }
    return g
        ? (0, n.jsx)("div", { className: tD.mD })
        : f
          ? (0, n.jsx)(tG, {
                widgetType: i,
                index: r ?? 0,
                game: t,
                coverImageUrl: o,
                iconImageUrl: u,
                gameName: m,
                children: I(),
            })
          : (0, n.jsx)("div", { className: tO.kL, children: I() });
}
function tF(e) {
    let { games: t, userId: l, widgetType: i, allowEditing: a, disableInteraction: s } = e,
        { registerItemRef: r, manageFocusOnDelete: d } = (0, M.r)();
    return (0, n.jsx)(tk, {
        games: t,
        renderGame: (e, t) =>
            (0, n.jsx)(tM, {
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
function tU(e) {
    let { widgetType: t, allowEditing: l, disableInteraction: i = !1, games: a } = e,
        { getManageButtonForWidget: s } = (0, tb.r)(),
        r = s(t),
        { expanded: d, setExpanded: c } = tx(),
        o = d ? a : a.slice(0, 8),
        u = a.length > 8,
        m = (0, n.jsxs)(n.Fragment, {
            children: [
                (0, n.jsx)(tF, { ...e, games: o }),
                u && (0, n.jsx)(tA, { expanded: d, onClick: () => c((e) => !e) }),
            ],
        });
    return l && !i
        ? (0, n.jsxs)(n.Fragment, {
              children: [
                  (0, n.jsx)(tj, { widgetType: t, gameCount: a.length }),
                  (0, n.jsx)(M.B, { emptyListFallbackRef: r, children: m }),
              ],
          })
        : m;
}
function tX(e) {
    let { user: t, widget: l, guildId: i, channelId: a, allowEditing: s, disableInteraction: r, ...d } = e;
    return (0, n.jsx)(D.A, {
        userId: t.id,
        widget: l,
        allowEditing: s,
        disableInteraction: r,
        ...d,
        children:
            l.games.length > 0
                ? (0, n.jsx)(tU, {
                      userId: t.id,
                      widgetType: l.type,
                      games: l.games,
                      guildId: i,
                      channelId: a,
                      allowEditing: s,
                      disableInteraction: r,
                  })
                : (0, n.jsx)(th, { widget: l }),
    });
}
function tH(e) {
    let { user: t, widget: l, guildId: i, channelId: a, allowEditing: s, disableInteraction: r, ...d } = e;
    return (0, n.jsx)(D.A, {
        userId: t.id,
        widget: l,
        allowEditing: s,
        disableInteraction: r,
        ...d,
        children:
            l.games.length > 0
                ? (0, n.jsx)(tU, {
                      userId: t.id,
                      widgetType: l.type,
                      games: l.games,
                      guildId: i,
                      channelId: a,
                      allowEditing: s,
                      disableInteraction: r,
                  })
                : (0, n.jsx)(th, { widget: l }),
    });
}
var tV = l(646514),
    tK = l(875620);
function tz(e) {
    let { gameId: t, userId: l, onClick: i } = e,
        { coverImageUrl: a, iconImageUrl: s, gameName: r, isLoading: d } = (0, t_.A)(t),
        c = (0, g.bG)([tu.A], () => tu.A.suggestedFetchIsLoading),
        o = Z.intl.formatToPlainString(Z.t["3mb1s5"], { game: r });
    return d || c
        ? (0, n.jsx)("div", { className: tD.mD })
        : (0, n.jsx)(f.m, {
              text: o,
              ariaHidden: !0,
              children: (0, n.jsxs)(j.D, {
                  className: tK.c9,
                  onClick: i,
                  "aria-label": o,
                  children: [
                      (0, n.jsx)(tP.A, {
                          className: tK.Iv,
                          imageSrc: a,
                          iconSrc: s,
                          gameName: r,
                          gameId: t,
                          userId: l,
                          disableInteraction: !0,
                      }),
                      (0, n.jsx)(te.PlusLargeIcon, { size: "md", className: tK.Xv, color: tV.A.colors.WHITE }),
                  ],
              }),
          });
}
function tB(e) {
    let { userId: t, widgetType: l, ...i } = e,
        { games: a, onAddGame: s } = (0, ts.S)(l),
        { setExpanded: r } = tx(),
        { trackUserProfileEditAction: c } = (0, T.NJ)(),
        o = d.useCallback(
            (e) => {
                (s(e),
                    r(!0),
                    (0, k.ew)({ widgetType: l, game: { gameId: e } }),
                    c({ action: "GAME_ADDED", gameId: e, widgetEdited: l }));
            },
            [s, l, c, r],
        );
    return (0, n.jsx)(eT.A, {
        ...i,
        children: (0, n.jsx)("ul", {
            className: tK.Vg,
            children: a.map((e) => {
                let { gameId: l } = e;
                return (0, n.jsx)("li", { children: (0, n.jsx)(tz, { onClick: () => o(l), userId: t, gameId: l }) }, l);
            }),
        }),
    });
}
var tW = l(870961);
function tY(e) {
    let { widget: t, ...l } = e;
    switch (t.type) {
        case m.x.FAVORITE_GAMES:
            return (0, n.jsx)(tw, { widget: t, ...l });
        case m.x.CURRENT_GAMES:
            return (0, n.jsx)(tS, { widget: t, ...l });
        case m.x.WANT_TO_PLAY_GAMES:
            return (0, n.jsx)(tH, { widget: t, ...l });
        case m.x.PLAYED_GAMES:
            return (0, n.jsx)(tX, { widget: t, ...l });
        default:
            return null;
    }
}
function tq(e) {
    let { widget: t, user: l, allowEditing: i, disableInteraction: a, ...s } = e,
        { setExpanded: r } = tx(),
        { shouldShowSuggestions: c, handleDismissSuggestions: o } = (function (e) {
            let [t, l] = d.useState(!1),
                n = P(e.type),
                i = (0, k.uA)(e);
            return {
                shouldShowSuggestions: !n && !t && !i,
                handleDismissSuggestions: d.useCallback(() => {
                    l(!0);
                }, []),
            };
        })(t),
        u = i && !a,
        m = u && c,
        g = (0, k.L)(t),
        x = (0, k.FM)(t, { showEditingControls: u }),
        f = (0, k.uA)(t),
        h = 1 === (0, k.cv)(t.type);
    return (0, n.jsx)(tY, {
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
                          tc,
                          { disabled: f, widgetType: t.type, widget: t, onAddGame: () => r(!0) },
                          `${t.type}-browse-games-popout`,
                      ),
                  ]
                : void 0,
        trailingContent: m && (0, n.jsx)(tB, { userId: l.id, widgetType: t.type, onDismiss: o, className: tW.r }),
        ...s,
    });
}
function tJ(e) {
    let { widget: t, ...l } = e;
    return (0, n.jsx)(tg, { widgetType: t.type, children: (0, n.jsx)(tq, { widget: t, ...l }) });
}
function tQ(e) {
    let { widget: t, ...l } = e;
    return t instanceof i.R
        ? (0, n.jsx)(r.A, { widget: t, ...l })
        : (0, s.fu)(t)
          ? (0, n.jsx)(tJ, { widget: t, ...l })
          : t instanceof a.kM
            ? (0, n.jsx)(e2, { widget: t, ...l })
            : null;
}
