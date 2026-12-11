l.d(t, { u: () => tZ });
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
    A = l(258576),
    b = l(146587),
    v = l(870771);
let C = v.HL;
function N(e) {
    let { user: t, applicationId: l, guildId: a } = e,
        C = (0, i.bG)([g.default], () => g.default.getId() === t.id, [t.id]),
        N = (0, c.h)(l) ?? null,
        w = N?.conjureProjectId ?? null,
        S = (0, j.A)(null, "ConjureProfileWidgetAttribution", !C && null != w),
        { creator: T, isSettled: y } = (0, x.A)(S ? N : null, null, S),
        _ = (0, i.bG)(
            [h.Ay],
            () => {
                let e = S && null != w ? h.Ay.getProject(w) : null;
                return null != e && (0, h.H_)(e) ? e : null;
            },
            [S, w],
        ),
        k = s.useCallback(() => {
            null != T && ((0, u.M)(), (0, m.openUserProfileModal)({ userId: T.id, guildId: a }));
        }, [T, a]),
        R = s.useCallback(() => {
            null != _ && ((0, u.M)(), (0, I.A)(_, a));
        }, [_, a]),
        P = s.useCallback(() => {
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
                                      children: b.intl.string(A.default.BUJbp3),
                                  })
                                : null
                            : T.id === t.id
                              ? (0, n.jsx)("div", { className: v.RM, children: L })
                              : (0, n.jsx)(o.D, { className: v.Dw, onClick: k, children: L }),
                }),
            }),
            (0, n.jsxs)("div", {
                className: v.o1,
                children: [
                    null != _
                        ? (0, n.jsx)(d.$, {
                              variant: "primary",
                              size: "sm",
                              text: b.intl.string(A.default.XWgAfc),
                              onClick: R,
                          })
                        : null,
                    (0, n.jsx)(E.A, { text: b.intl.string(A.default.ewjRj6), variant: "secondary", onClick: P }),
                ],
            }),
        ],
    });
}
var w = l(633075),
    S = l(424595),
    T = l(289173),
    y = l(591410),
    _ = l(503698),
    k = l.n(_),
    R = l(172218),
    P = l(540185),
    L = l(192308),
    D = l(866665),
    O = l(408278),
    G = l(499373),
    M = l(775602),
    F = l(793574),
    U = l(734066),
    X = l(419490),
    V = l(682176),
    H = l(454908),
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
    $ = l(789645);
(l(323874), l(14289), l(35956));
var Z = l(858899),
    ee = l(762555),
    et = l(341923),
    el = l(627894),
    en = l(956050),
    ei = l(132319),
    ea = l(311043),
    es = l(195880),
    er = l(958805),
    eo = l(219222),
    ed = l(288366),
    ec = l(518477),
    eu = l(696016);
function em(e) {
    let { widgetClipId: t, gameId: l, className: i } = e,
        { trackUserProfileEditAction: a } = (0, B.NJ)(),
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
                onClick: function () {
                    ((0, eo._V)(t),
                        (0, W.mC)(t),
                        Q.O.announce(b.intl.string(b.t.VCQXvr)),
                        a({ action: "CLIP_UPLOAD_CANCELED", widgetEdited: P.x.CLIPS_GALLERY, gameId: l }));
                },
            }),
        }),
    });
}
l(600253);
var eg = l(741934),
    ex = l(3026),
    ef = l(34011),
    eh = l(22231),
    eI = l(404760),
    ep = l(936026);
function ej(e) {
    let { value: t, isPlaceholder: l = !1 } = e;
    return (0, n.jsx)(r.E, {
        variant: "body-sm/medium",
        color: "text-overlay-light",
        className: k()(ep.Qw, { [ep.qf]: l }),
        children: (0, n.jsx)(ex.A, { children: t }),
    });
}
function eE(e) {
    let { clipId: t, title: l, onEditingChange: i } = e,
        { trackUserProfileEditAction: a } = (0, B.NJ)(),
        r = s.useCallback(
            (e) => {
                let n = e.trim();
                n !== l.trim() &&
                    ((0, W.mI)(t, n),
                    a({ action: "CLIP_TITLE_EDITED", widgetEdited: P.x.CLIPS_GALLERY, numCharacters: n.length }));
            },
            [t, l, a],
        ),
        o = b.intl.string(b.t["2gwc+H"]);
    return (
        s.useEffect(() => (i(!1), () => i(!1)), [i]),
        (0, n.jsx)("div", {
            className: k()(eI.kL, eI.oE, ep.ZZ),
            children: (0, n.jsx)(ef.w, {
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
                    className: k()(ep.$, ep.TG),
                    children: [
                        (0, n.jsx)(eh.PencilIcon, { size: "xxs", color: "currentColor", className: ep.wz }),
                        "" === l.trim()
                            ? (0, n.jsx)(ej, { value: o, isPlaceholder: !0 })
                            : (0, n.jsx)(ej, { value: l }),
                    ],
                }),
                placeholder: o,
                label: b.intl.string(b.t.PDnM11),
                maxLength: 200,
            }),
        })
    );
}
function eA(e) {
    let { title: t, gameName: l } = e,
        i = t?.trim() ?? "",
        a = "" !== i,
        s = a ? i : l;
    return null == s || "" === s
        ? null
        : (0, n.jsxs)("span", {
              className: ep.Vh,
              children: [
                  (0, n.jsx)("span", { className: ep.$, children: (0, n.jsx)(ej, { value: s }) }),
                  a &&
                      null != l &&
                      "" !== l &&
                      (0, n.jsx)(r.E, {
                          variant: "body-xs/medium",
                          color: "text-overlay-light",
                          className: ep.W$,
                          children: (0, n.jsx)(ex.A, { children: l }),
                      }),
              ],
          });
}
function eb(e) {
    let { clipId: t, title: l, gameName: i, allowEditing: a, onEditingChange: s } = e;
    return a
        ? (0, n.jsx)(eE, { clipId: t, title: l ?? "", onEditingChange: s })
        : (0, n.jsx)(eA, { title: l, gameName: i });
}
var ev = l(451395),
    eC = l(823016),
    eN = l(233002);
function ew(e) {
    let { item: t, index: l, isSelected: i, onSelect: a, allowEditing: r, canReorder: d } = e,
        { registerDragHandleRef: c, manageFocusOnReorder: u } = (0, eC.r)(),
        { trackUserProfileEditAction: m } = (0, B.NJ)(),
        g = s.useRef(null),
        x = s.useCallback(
            (e, t) => {
                e !== t && ((0, W.N5)(e, t), m({ action: "CLIP_REORDERED", widgetEdited: P.x.CLIPS_GALLERY }));
            },
            [m],
        ),
        f = r && ("saved" === t.status || "pending" === t.status),
        h = f && d,
        I = (0, n.jsxs)(n.Fragment, {
            children: [
                (0, n.jsxs)(o.D, {
                    className: k()(eN.Vs, { [eN.wH]: i }),
                    "aria-pressed": i,
                    "aria-label": b.intl.formatToPlainString(b.t.zrtAwA, { clipNumber: l + 1 }),
                    onClick: () => a(t.key),
                    children: [
                        (0, n.jsx)(eg.A, { item: t, ringSize: "sm", className: eN.nC }),
                        (0, n.jsx)("svg", {
                            className: eN.hN,
                            "aria-hidden": !0,
                            children: (0, n.jsx)("rect", { className: eN.nI }),
                        }),
                    ],
                }),
                h && (0, n.jsx)(ev.jV, { buttonRef: c(t.key), className: eN.BU }),
            ],
        });
    return (0, n.jsx)("li", {
        ref: g,
        className: eN.NI,
        children: f
            ? (0, n.jsx)(ev.mG, {
                  index: l,
                  itemId: t.key,
                  listType: P.x.CLIPS_GALLERY,
                  itemType: "WIDGET_CLIP",
                  itemPreviewProps: { item: t, getWidth: () => g.current?.offsetWidth },
                  "aria-label": b.intl.formatToPlainString(b.t.P9nKjJ, { positionNumber: l + 1 }),
                  onReorder: x,
                  onEnd: () => u(t.key),
                  canDrag: h,
                  className: eN.oE,
                  dropBeforeClassName: eN.A,
                  dropAfterClassName: eN.Ze,
                  draggingClassName: eN.Id,
                  children: I,
              })
            : I,
    });
}
function eS(e) {
    let { items: t, selectedKey: l, onSelect: i, allowEditing: a = !1, animatesEntrance: r = !1 } = e,
        [o, d] = s.useState(r),
        c = t.filter((e) => "uploading" !== e.status).length > 1,
        u = (0, n.jsx)("ul", {
            className: k()(eN.Xm, { [eN.Hu]: o }),
            style: { "--custom-clips-filmstrip-slots": 4 },
            onAnimationEnd: o ? () => d(!1) : void 0,
            children: t.map((e, t) =>
                (0, n.jsx)(
                    ew,
                    { item: e, index: t, isSelected: e.key === l, onSelect: i, allowEditing: a, canReorder: c },
                    e.key,
                ),
            ),
        });
    return a ? (0, n.jsx)(eC.B, { emptyListFallbackRef: null, children: u }) : u;
}
var eT = l(798108),
    ey = l(241326);
function e_(e) {
    let { widgetClipId: t, gameId: l } = e,
        { trackUserProfileEditAction: i } = (0, B.NJ)(),
        a = b.intl.string(b.t.ib6Mgx);
    return (0, n.jsx)(D.m, {
        text: a,
        ariaHidden: !0,
        children: (0, n.jsx)(O.K, {
            "aria-label": a,
            icon: ey.TrashIcon,
            size: "sm",
            variant: "overlay-secondary",
            onClick: function () {
                ((0, W.mC)(t),
                    Q.O.announce(b.intl.string(b.t.zyPNb3)),
                    i({ action: "CLIP_REMOVED", widgetEdited: P.x.CLIPS_GALLERY, gameId: l }));
            },
        }),
    });
}
var ek = l(663341),
    eR = l(224360),
    eP = l(335978);
function eL(e) {
    let { clip: t, onAddClip: l } = e,
        i = b.intl.formatToPlainString(b.t.gPRdVj, { clipName: t.name ?? t.applicationName }),
        a = s.useCallback(() => l(t), [t, l]);
    return (0, n.jsx)(D.m, {
        text: i,
        ariaHidden: !0,
        children: (0, n.jsxs)(o.D, {
            className: eP.Vs,
            "aria-label": i,
            onClick: a,
            children: [
                (0, n.jsx)("img", { src: t.thumbnail, alt: "", className: eP.xn, loading: "lazy" }),
                (0, n.jsx)(ek.PlusLargeIcon, { size: "sm", color: "currentColor", className: eP.Xv }),
            ],
        }),
    });
}
function eD(e) {
    let { clips: t, onAddClip: l, ...i } = e;
    return (0, n.jsx)(eR.A, {
        ...i,
        children: (0, n.jsx)("ul", {
            className: eP.p_,
            children: t.map((e) =>
                (0, n.jsx)("li", { className: eP.NI, children: (0, n.jsx)(eL, { clip: e, onAddClip: l }) }, e.id),
            ),
        }),
    });
}
var eO = l(113494),
    eG = l(782134),
    eM = l(893007),
    eF = l(358618),
    eU = l(983851),
    eX = l(729475),
    eV = l(853390),
    eH = l(230972),
    eK = l(575943);
let eB = ["timeupdate", "seeked", "durationchange"];
function eW(e) {
    let t = Number.isFinite(e) && e > 0 ? Math.floor(e) : 0,
        l = Math.floor(t / 60);
    return `${l}:${(t % 60).toString().padStart(2, "0")}`;
}
function eY(e) {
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
        for (let t of (l(), eB)) e.addEventListener(t, l);
        return () => {
            for (let t of eB) e.removeEventListener(t, l);
        };
    }, [t]),
        s.useEffect(() => {
            let e = t();
            null != e && (e.volume = x);
        }, [t, x]));
    let A = s.useCallback(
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
        w = b.intl.string(l ? b.t.ZcgDJX : b.t.RscU7I),
        S = b.intl.string(a ? b.t.YqAjXy : b.t.w4m945),
        T = b.intl.string(b.t.dcl9MQ);
    return (0, n.jsxs)("div", {
        className: eK.ne,
        children: [
            (0, n.jsx)(D.m, {
                text: w,
                ariaHidden: !0,
                children: (0, n.jsx)(O.K, {
                    "aria-label": w,
                    icon: l ? eO.PauseIcon : eG.PlayIcon,
                    size: "sm",
                    variant: "overlay-secondary",
                    onClick: i,
                }),
            }),
            (0, n.jsxs)(r.E, {
                variant: "body-xs/medium",
                color: "text-overlay-light",
                className: eK.kB,
                children: [eW(c), " / ", eW(m)],
            }),
            (0, n.jsx)(eM.A, {
                value: c,
                maxValue: Math.max(m, 1),
                disabled: 0 === m,
                onChange: A,
                hideTooltip: !0,
                "aria-label": b.intl.string(b.t["1c1np/"]),
                formatValue: (e) =>
                    b.intl.formatToPlainString(b.t.bnnNER, { elapsed: (0, eV.Ar)(e), duration: (0, eV.Ar)(m) }),
            }),
            (0, n.jsxs)("div", {
                className: eK.pD,
                onMouseEnter: () => p(!0),
                onMouseLeave: () => p(!1),
                onFocus: () => E(!0),
                onBlur: N,
                children: [
                    (0, n.jsx)(O.K, {
                        "aria-label": S,
                        icon: a ? eF.VoiceXIcon : eU.VoiceNormalIcon,
                        size: "sm",
                        variant: "overlay-secondary",
                        onClick: C,
                    }),
                    (0, n.jsx)("div", {
                        className: k()(eK.MQ, { [eK.Jr]: I || j }),
                        children: (0, n.jsx)(eM.A, {
                            value: a ? 0 : Math.round(100 * x),
                            step: 10,
                            onChange: (e) => v(e / 100),
                            hideTooltip: !0,
                            "aria-label": b.intl.string(eH.default.XiLvuG),
                            formatValue: (e) => b.intl.formatToPlainString(eH.default["5L6uDs"], { percent: e }),
                        }),
                    }),
                ],
            }),
            (0, n.jsx)(D.m, {
                text: T,
                ariaHidden: !0,
                children: (0, n.jsx)(O.K, {
                    "aria-label": T,
                    icon: eX.FullscreenEnterIcon,
                    size: "sm",
                    variant: "overlay-secondary",
                    onClick: d,
                }),
            }),
        ],
    });
}
var ez = l(769015),
    eq = l(409626),
    eJ = l(692969),
    eQ = l(207803),
    e$ = l(485745),
    eZ = l(308766);
function e0(e) {
    let { gameId: t, game: l, userId: i, className: a } = e,
        r = (0, e$.A)(),
        d = (0, eJ.A)({
            location: "WidgetClipGameIcon",
            applicationId: t,
            source: eq.GameProfileSources.UserProfile,
            sourceUserId: i,
        }),
        c = s.useCallback(
            (e) => {
                if (r) {
                    (e.preventDefault(), e.stopPropagation(), (0, eQ.VQ)());
                    return;
                }
                d?.(e);
            },
            [r, d],
        ),
        u = l.name,
        m = (0, n.jsx)(ez.A, { game: l, size: ez.M.SMALL, allowUnknownGameIcon: !1, className: eZ.K });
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
                      className: k()(eZ.v, a),
                      "aria-label": b.intl.formatToPlainString(b.t["8QLQB+"], { gameName: u }),
                      onClick: c,
                      children: m,
                  }),
    });
}
var e1 = l(558285),
    e8 = l(608857),
    e5 = l(716112);
let e2 = [];
function e6(e) {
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
function e3() {
    return (0, n.jsx)("div", {
        className: e5.p$,
        children: (0, n.jsx)(r.E, {
            variant: "body-xs/normal",
            color: "text-subtle",
            children: b.intl.format(b.t.FEcbkU, { maxClips: 4 }),
        }),
    });
}
function e7(e) {
    let t,
        r,
        d,
        { widget: c, user: u, allowEditing: m, disableInteraction: g, ...x } = e,
        [f, h] = s.useState(!1),
        [I, p] = s.useState(!1),
        [j, E] = s.useState(!0),
        A = (0, i.bG)([M.Ay], () => M.Ay.useReducedMotion),
        v = (0, R.K)(p, 0.5),
        [C, N] = s.useState(!1),
        [w, S] = s.useState(!1),
        T = s.useRef(void 0),
        y = (0, e8.A)(c),
        _ =
            ((t = (0, i.yK)([X.Ay], () => Object.values(X.Ay.getClips()))),
            (r = (0, i.bG)([X.Ay], () => X.Ay.getSettings().showPovClipsInGallery)),
            (d = (0, i.yK)([ea.A], () => t.map((e) => ea.A.getGame(e.applicationId) ?? null), [t])),
            s.useMemo(() => {
                let e = new Set();
                for (let t of c.clips) null != t.localClipId && e.add(t.localClipId);
                return t
                    .filter((t, l) => !e.has(t.id) && !!(0, ed.A)(t, d[l] ?? null, r))
                    .sort((e, t) => {
                        let l = !0 === e.isFavorite;
                        return l !== (!0 === t.isFavorite) ? (l ? -1 : 1) : t.createdAt - e.createdAt;
                    })
                    .slice(0, 3);
            }, [t, d, r, c.clips])),
        [D, O] = s.useState(null),
        G = y.find((e) => e.key === D) ?? y[0],
        Y = (0, U.sw)(),
        { trackUserProfileAction: Q, trackUserProfileEditAction: $ } = (0, B.NJ)(),
        ex = m && !0 !== g,
        ef = 0 === y.length,
        eh = y.length >= 4,
        eI = ex && Y,
        ep = eI && !eh,
        ej = y.length > 1,
        [eE, eA] = s.useState(!ej);
    ej || eE || eA(!0);
    let ev = (0, i.yK)(
        [X.Ay],
        () =>
            ep
                ? (function (e) {
                      let t = new Set();
                      for (let l of Object.values(e)) null != l.applicationId && t.add(l.applicationId);
                      return [...t];
                  })(X.Ay.getClips())
                : e2,
        [ep],
    );
    (0, H.x)(ev);
    let [eC] = s.useState(() => _.length >= 3),
        [eN, ew] = s.useState(!1),
        ey = z(c.type),
        ek = ep && !ey && eC && !eN && _.length > 0,
        eR = s.useCallback(() => {
            (ew(!0), $({ action: "DISMISS_SUGGESTED_CLIPS", widgetEdited: P.x.CLIPS_GALLERY }));
        }, [$]),
        eP = s.useCallback(
            (e) => {
                (O(e), S(!1), e !== G?.key && Q({ action: "SELECT_CLIP", widgetType: P.x.CLIPS_GALLERY }));
            },
            [G?.key, Q],
        ),
        eL = s.useMemo(() => (!0 === g ? [] : y.filter(e8.K)), [y, g]),
        eO = null != G ? eL.findIndex((e) => e.key === G.key) : -1,
        eG = s.useCallback(() => {
            eO < 0 ||
                (Q({ action: "PRESS_PLAY_CLIP", widgetType: P.x.CLIPS_GALLERY }),
                (0, e1.A)({ clips: eL, startingIndex: eO }));
        }, [eL, eO, Q]),
        eM = s.useCallback(
            (e) => {
                e !== j &&
                    (E(e),
                    Q({ action: e ? "MUTE_CLIP_PREVIEW" : "UNMUTE_CLIP_PREVIEW", widgetType: P.x.CLIPS_GALLERY }));
            },
            [j, Q],
        ),
        eF = s.useCallback(() => {
            if (eO < 0) return;
            let e = eL[(eO + 1) % eL.length];
            null != e && O(e.key);
        }, [eL, eO]),
        eU = G?.status === "saved" || G?.status === "pending",
        eX = eU ? G.gameId : null,
        { gameId: eV, gameRecord: eH, isLoading: eK } = (0, K.Ay)(eX),
        eB = (0, i.bG)([a.A], () => null != eX && a.A.isFetchingApplication(eX), [eX]),
        eW = eU && null != G.title && "" !== G.title.trim(),
        ez = eU && (ex || eW || null != eH || (null != eV ? eK : eB)),
        eq = eO >= 0,
        eJ = eO >= 0 && !A && I,
        eQ = (eJ || f) && !C && !w,
        e$ = s.useCallback(() => v.current?.querySelector("video"), [v]),
        eZ = s.useCallback(() => {
            eQ ? S(!0) : (S(!1), eJ || h(!0));
        }, [eJ, eQ]),
        [e7, e9] = s.useState(!1),
        [e4, te] = s.useState(!1),
        tt = s.useRef(void 0),
        tl = s.useRef(eQ);
    s.useLayoutEffect(() => {
        tl.current = eQ;
    }, [eQ]);
    let tn = C || (e7 && !(e4 && eQ)),
        [ti, ta] = s.useState(!1);
    s.useEffect(() => {
        if (!I || ti) return;
        let e = window.setTimeout(() => ta(!0), 300);
        return () => window.clearTimeout(e);
    }, [ti, I]);
    let ts = G?.key,
        [tr, to] = s.useState(ts),
        [td, tc] = s.useState(ts);
    (ts !== td && (tc(ts), to(ts)),
        s.useEffect(() => {
            if (!ti || null == ts || tr !== ts) return;
            let e = window.setTimeout(() => to(void 0), 2500);
            return () => window.clearTimeout(e);
        }, [ti, ts, tr]));
    let tu = tn || (ti && null != ts && tr === ts),
        tm = s.useCallback(() => {
            (window.clearTimeout(tt.current), tl.current && (tt.current = window.setTimeout(() => te(!0), 3e3)));
        }, []),
        tg = s.useCallback(() => {
            (e9(!0), te(!1), tm());
        }, [tm]);
    s.useEffect(
        () => (eQ ? (tm(), () => window.clearTimeout(tt.current)) : void window.clearTimeout(tt.current)),
        [eQ, tm],
    );
    let tx = s.useCallback(() => {
            (e9(!0),
                te(!1),
                tm(),
                eO < 0 ||
                    eJ ||
                    (T.current = window.setTimeout(() => {
                        (h(!0), Q({ action: "HOVER_PLAY_CLIP", widgetType: P.x.CLIPS_GALLERY }));
                    }, 150)));
        }, [eJ, eO, tm, Q]),
        tf = s.useCallback(() => {
            (e9(!1), te(!1), window.clearTimeout(tt.current), window.clearTimeout(T.current), h(!1));
        }, []);
    (s.useEffect(() => () => window.clearTimeout(T.current), []),
        s.useEffect(() => {
            (0, V.v)();
        }, []));
    let th = s.useCallback(
            (e, t) => {
                let l = (function (e, t) {
                    let l;
                    if (null == e.applicationId)
                        return ((0, Z.P0)({ text: b.intl.string(b.t.xcLXWy), variant: "critical" }), null);
                    if (!(0, ed.A)(e, ea.A.getGame(e.applicationId) ?? null, X.Ay.getSettings().showPovClipsInGallery))
                        return ((0, Z.P0)({ text: b.intl.string(b.t.iufib1), variant: "critical" }), null);
                    let n = (0, es.m)();
                    if (
                        !(0, W.$C)({
                            status: "uploading",
                            id: n,
                            localClipId: e.id,
                            gameId: e.applicationId,
                            title: (0, ei.l)(e),
                            thumbnail: e.thumbnail,
                            clipEventsTimeline:
                                (l = (0, ee.lz)(e)?.filter((e) => null != e.game) ?? []).length > 0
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
                                o = "exporting";
                            try {
                                let i = await (0, el.VO)(e, { analyticsLocations: a, watermark: (0, et.s)() });
                                if (n.signal.aborted || !(0, W.iu)(t)) return;
                                ((o = "uploading"),
                                    (async function (e, t) {
                                        let l = URL.createObjectURL(t);
                                        try {
                                            let t = await (0, en.m)(l, 0);
                                            (0, W.QN)(e, t);
                                        } catch (e) {
                                            eu.GU.warn(
                                                `Clips gallery widget thumbnail refresh failed; keeping placeholder: ${e}`,
                                            );
                                        } finally {
                                            URL.revokeObjectURL(l);
                                        }
                                    })(t, i).catch(() => {}));
                                let d = new File([i], "clip.mp4", { type: "video/mp4" }),
                                    c = await er.A.uploadWidgetClip(d, {
                                        onProgress: (e) => (0, eo.Fj)(t, e),
                                        signal: n.signal,
                                    });
                                if (!(0, W.WX)(t, c)) return;
                                r({
                                    action: s === ec.IE.PICKER ? "CLIP_ADDED_FROM_PICKER" : "CLIP_ADDED_FROM_SUGGESTED",
                                    widgetEdited: P.x.CLIPS_GALLERY,
                                    gameId: l,
                                });
                            } catch (i) {
                                if (n.signal.aborted) return;
                                ((0, W.mC)(t),
                                    eu.GU.error("Failed to upload a clip for the clips gallery widget", i, {
                                        stage: o,
                                        clipType: e.type,
                                        crop: e.editMetadata?.crop,
                                        trackTypes: e.tracks?.map((e) => e.type),
                                    }),
                                    (0, Z.P0)({ text: b.intl.string(b.t.iufib1), variant: "critical" }),
                                    r({
                                        action: "exporting" === o ? "CLIP_EXPORT_FAILED" : "CLIP_UPLOAD_FAILED",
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
        tI = s.useCallback((e) => th(e, ec.IE.SUGGESTED), [th]),
        tp = s.useCallback(() => {
            var e;
            ($({ action: "PRESS_ADD_CLIP", widgetEdited: P.x.CLIPS_GALLERY }),
                (e = (e) => th(e, ec.IE.PICKER)),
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
                    { modalKey: eu.nm },
                ));
        }, [th, $]);
    return (0, n.jsx)(J.A, {
        userId: u.id,
        widget: c,
        allowEditing: m,
        disableInteraction: g,
        headerTitle: (0, W.L)(c),
        headerSubtitle: ex && !ef ? b.intl.format(b.t.pb2Was, { numClips: 4 }) : void 0,
        headerActionButtons: eI ? [(0, n.jsx)(e6, { onClick: tp, isFull: eh }, "clips-gallery-add-clip")] : void 0,
        trailingContent:
            ek &&
            (0, n.jsx)("div", {
                className: e5.$k,
                children: (0, n.jsx)(eD, { clips: _, onAddClip: tI, onDismiss: eR }),
            }),
        ...x,
        children:
            null != G
                ? (0, n.jsxs)("div", {
                      className: e5.nV,
                      children: [
                          (0, n.jsxs)("div", {
                              ref: v,
                              className: e5.aM,
                              onMouseEnter: tx,
                              onMouseLeave: tf,
                              onPointerMove: tg,
                              onPointerDown: tg,
                              children: [
                                  (0, n.jsx)("div", {
                                      className: e5.PP,
                                      children: (0, n.jsx)(eg.A, {
                                          item: G,
                                          ringSize: "lg",
                                          isPlaying: eQ,
                                          isMuted: j,
                                          modalKey: (0, q.n1)(u.id, x.guildId),
                                          onEnded: eL.length > 1 && !e7 ? eF : void 0,
                                          className: e5.VH,
                                      }),
                                  }),
                                  eO >= 0 &&
                                      !C &&
                                      (0, n.jsx)(o.D, {
                                          className: e5.Hf,
                                          "aria-label": b.intl.string(eQ ? b.t.ZcgDJX : b.t.RscU7I),
                                          onClick: eZ,
                                          tabIndex: -1,
                                          "aria-hidden": !0,
                                      }),
                                  ex &&
                                      "uploading" === G.status &&
                                      (0, n.jsx)(em, { widgetClipId: G.key, gameId: G.gameId, className: e5.MY }),
                                  ez &&
                                      (0, n.jsx)(eT.A, {
                                          placement: "top",
                                          backdropClassName: k()(e5.Aq, { [e5.oo]: !tu }),
                                          children: (0, n.jsxs)("div", {
                                              className: e5.mY,
                                              children: [
                                                  (0, n.jsxs)("div", {
                                                      className: k()(e5.nh, { [e5.pu]: !tu }),
                                                      children: [
                                                          null != eH &&
                                                              (0, n.jsx)(e0, {
                                                                  gameId: G.gameId,
                                                                  game: eH,
                                                                  userId: u.id,
                                                                  className: e5.AT,
                                                              }),
                                                          (0, n.jsx)(eb, {
                                                              clipId: G.key,
                                                              title: G.title,
                                                              gameName: eH?.name,
                                                              allowEditing: ex,
                                                              onEditingChange: N,
                                                          }),
                                                      ],
                                                  }),
                                                  ex &&
                                                      (0, n.jsx)("div", {
                                                          className: k()(e5.Nv, e5.ME, { [e5.Om]: tn }),
                                                          children: (0, n.jsx)(e_, {
                                                              widgetClipId: G.key,
                                                              gameId: G.gameId,
                                                          }),
                                                      }),
                                              ],
                                          }),
                                      }),
                                  eq &&
                                      (0, n.jsx)(eT.A, {
                                          className: k()(e5.ME, { [e5.Om]: tn }),
                                          children: (0, n.jsx)(eY, {
                                              getVideo: e$,
                                              isPlaying: eQ,
                                              onTogglePlaying: eZ,
                                              isMuted: j,
                                              onMutedChange: eM,
                                              onFullscreen: eG,
                                          }),
                                      }),
                              ],
                          }),
                          ej &&
                              (0, n.jsx)(eS, {
                                  items: y,
                                  selectedKey: G.key,
                                  onSelect: eP,
                                  allowEditing: ex,
                                  animatesEntrance: eE && !A,
                              }),
                      ],
                  })
                : (0, n.jsx)(e3, {}),
    });
}
var e9 = l(896170),
    e4 = l(265872),
    te = l(305866),
    tt = l(873200),
    tl = l(778747),
    tn = l(321108),
    ti = l(106191),
    ta = l(404277),
    ts = l(939200),
    tr = l(813832),
    to = l(67710);
function td(e) {
    let { widgetType: t, widget: l, onAddGame: i, children: a, ...o } = e,
        d = s.useMemo(() => new Set(l.games.map((e) => e.gameId)), [l.games]),
        { trackUserProfileEditAction: c } = (0, B.NJ)(),
        [u, m] = s.useState(""),
        g = s.useRef(""),
        {
            options: x,
            matchSorterOptions: f,
            metadataByGameId: h,
            onSelect: I,
            endSession: p,
        } = (0, ts.R)({ surface: tl.K.PROFILE_WIDGET, query: u }),
        j = u.trim().length > 0,
        { gameIds: E, onAddGame: A } = (0, tr.S)(t),
        v = (0, tn.A)(E),
        C = s.useCallback(
            (e) => {
                (I(e),
                    (0, W.ew)({ widgetType: t, game: { gameId: e } }),
                    Q.O.announce(b.intl.string(b.t.q0U3DE)),
                    c({ action: "GAME_ADDED", gameId: e, widgetEdited: t }),
                    E.includes(e) && A(e),
                    i?.());
            },
            [t, c, i, E, A, I],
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
                    className: to.mN,
                    children: [
                        null != t &&
                            (0, n.jsx)(ti.A, {
                                game: { id: t, icon: l?.icon },
                                iconClassName: to.DG,
                                withBackground: !0,
                            }),
                        (0, n.jsx)(r.E, {
                            variant: "body-md/medium",
                            color: "currentColor",
                            lineClamp: 1,
                            className: to.EF,
                            children: e.label,
                        }),
                        (0, n.jsx)(ta.A, { platforms: l?.platformAvailability }),
                    ],
                });
            },
            [w],
        ),
        T = s.useCallback((e) => e, []),
        y = s.useMemo(() => ({ ...f, threshold: e9.Ht.rankings.CONTAINS, keys: ["label"] }), [f]),
        _ = s.useCallback((e) => (j || "" === e.trim() ? N.length : (0, e9.Ht)(N, e, y).length), [j, N, y]),
        k = s.useCallback(
            (e) => {
                let l = e.target.value;
                ("" === u.trim() &&
                    "" !== l.trim() &&
                    c({
                        action: "GAME_SEARCH_SESSION_STARTED",
                        widgetEdited: t,
                        numCharacters: l.trim().length,
                        numResults: _(l),
                    }),
                    m(l),
                    (g.current = l));
            },
            [u, c, t, _],
        );
    return (0, n.jsx)(e4.Y, {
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
                    numResults: _(g.current),
                }));
        },
        renderPopout: (e) => {
            let { closePopout: t } = e;
            return (0, n.jsx)(te.l, {
                className: to.C2,
                "aria-label": b.intl.string(b.t.uqw8wK),
                children: (0, n.jsxs)(tt.iS, {
                    selectionMode: "single",
                    value: null,
                    onSelectionChange: (e) => {
                        null != e && (C(e), t(), p());
                    },
                    options: N,
                    matchSorterOptions: y,
                    customMatchSorter: j ? T : void 0,
                    children: [
                        (0, n.jsx)(tt.a3, {
                            label: b.intl.string(b.t["5h0QOP"]),
                            hideLabel: !0,
                            placeholder: b.intl.string(b.t["5h0QOP"]),
                            autoFocus: !0,
                            onQueryChange: k,
                        }),
                        (0, n.jsx)(tt.X2, { maxVisibleItems: 7, renderListItem: S }),
                    ],
                }),
            });
        },
        children: (e) => a(e),
    });
}
function tc(e) {
    let { disabled: t, ...l } = e,
        i = s.useRef(null);
    return (0, n.jsx)(td, {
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
function tu(e) {
    let t = s.useRef(null);
    return (0, n.jsx)(td, {
        targetElementRef: t,
        position: "right",
        align: "top",
        ...e,
        children: (e) =>
            (0, n.jsx)(o.D, {
                innerRef: t,
                className: to.cV,
                "aria-label": b.intl.string(b.t.PYyENc),
                ...e,
                children: (0, n.jsx)(ek.PlusLargeIcon, { color: "currentColor" }),
            }),
    });
}
var tm = l(61881);
let tg = s.createContext(null);
function tx(e) {
    let { widgetType: t, children: l } = e,
        a = (0, i.bG)([tm.A], () => {
            let e = tm.A.getPendingWidgets();
            if (null == e) return !1;
            let l = e.find((e) => e.type === t);
            if (null == l) return !1;
            let n = (0, W.cv)(t);
            return l.games.length > n;
        }),
        [r, o] = s.useState(a),
        d = s.useMemo(() => ({ expanded: r, setExpanded: o }), [r]);
    return (0, n.jsx)(tg.Provider, { value: d, children: l });
}
function tf() {
    let e = s.useContext(tg);
    if (null == e)
        throw Error("useGameWidgetExpandCollapse must be used within a GameWidgetExpandCollapseContextProvider");
    return e;
}
var th = l(67438);
function tI(e) {
    let { widget: t } = e,
        l = (0, W.cv)(t.type),
        i = 1 === l,
        a = i ? b.intl.string(b.t["3FdPBT"]) : b.intl.format(b.t.W8K2GH, { maxGames: l });
    return (0, n.jsxs)("div", {
        className: i ? th.O : th.k,
        children: [
            i && (0, n.jsx)(tu, { widget: t, widgetType: t.type }),
            (0, n.jsx)(r.E, { variant: "body-xs/normal", color: "text-subtle", children: a }),
        ],
    });
}
var tp = l(683071),
    tj = l(312252);
function tE(e) {
    let { widgetType: t, gameCount: l } = e,
        i = (0, W.cv)(t);
    return l <= i
        ? null
        : (0, n.jsx)("div", {
              className: tj.l,
              children: (0, n.jsx)(tp.w, {
                  type: "warning",
                  message: b.intl.formatToPlainString(b.t.Rv3wYq, { maxGames: i }),
                  role: "alert",
              }),
          });
}
var tA = l(958479),
    tb = l(192),
    tv = l(954165);
function tC(e) {
    let { onClick: t, expanded: l } = e;
    return (0, n.jsx)(o.D, {
        onClick: t,
        className: tv.x,
        "aria-expanded": l,
        children: (0, n.jsx)(r.E, {
            variant: "body-sm/medium",
            color: "none",
            children: l ? b.intl.string(b.t["6MwJo/"]) : b.intl.string(b.t.lBeKY2),
        }),
    });
}
var tN = l(148420);
function tw(e) {
    let { games: t, user: l, widgetType: i, ...a } = e,
        { registerItemRef: s, manageFocusOnDelete: r } = (0, eC.r)();
    return (0, n.jsx)("ul", {
        className: tN.h,
        children: t.map((e, t) =>
            (0, n.jsx)(
                "li",
                {
                    children: (0, n.jsx)(tA.A, {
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
        { getManageButtonForWidget: s } = (0, tb.r)(),
        r = s(t),
        { expanded: o, setExpanded: d } = tf(),
        c = o ? a : a.slice(0, 2),
        u = a.length > 2,
        m = (0, n.jsxs)(n.Fragment, {
            children: [
                (0, n.jsx)(tw, { ...e, games: c }),
                u && (0, n.jsx)(tC, { expanded: o, onClick: () => d((e) => !e) }),
            ],
        });
    return l && !i
        ? (0, n.jsxs)(n.Fragment, {
              children: [
                  (0, n.jsx)(tE, { widgetType: t, gameCount: a.length }),
                  (0, n.jsx)(eC.B, { emptyListFallbackRef: r, children: m }),
              ],
          })
        : m;
}
function tT(e) {
    let { user: t, widget: l, guildId: i, channelId: a, allowEditing: s, disableInteraction: r, ...o } = e;
    return (0, n.jsx)(J.A, {
        userId: t.id,
        widget: l,
        allowEditing: s,
        disableInteraction: r,
        ...o,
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
function ty(e) {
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
                ? (0, n.jsx)(tA.A, {
                      user: t,
                      widgetType: l.type,
                      game: d,
                      guildId: i,
                      channelId: a,
                      allowEditing: s,
                      disableInteraction: r,
                  })
                : (0, n.jsx)(tI, { widget: l }),
    });
}
var t_ = l(793693);
function tk(e) {
    let { games: t, renderGame: l } = e;
    return (0, n.jsx)("ul", {
        className: t_.V,
        children: t.map((e, t) => (0, n.jsx)("li", { children: l(e, t) }, e.gameId)),
    });
}
var tR = l(675816),
    tP = l(201438),
    tL = l(10974),
    tD = l(858808),
    tO = l(365611),
    tG = l(900850);
function tM(e) {
    let { index: t, widgetType: l, game: i, coverImageUrl: a, iconImageUrl: r, gameName: o, children: d } = e,
        { manageFocusOnReorder: c } = (0, eC.r)(),
        u = s.useRef(null);
    return (0, n.jsx)(ev.mG, {
        index: t,
        itemId: i.gameId,
        listType: l,
        itemType: "GAME_COVER",
        itemPreviewProps: { imageSrc: a, iconSrc: r, gameName: o, getWidth: () => u.current?.offsetWidth },
        "aria-label": b.intl.formatToPlainString(b.t["0dR3gw"], { positionNumber: t + 1 }),
        onReorder: (e, t) => (0, W.Un)(l, e, t),
        onEnd: () => c(i.gameId),
        className: tG.kL,
        dropBeforeClassName: tG.A,
        dropAfterClassName: tG.Ze,
        draggingClassName: tG.Id,
        children: (0, n.jsx)("div", { ref: u, className: tG.An, children: d }),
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
            onRemoveGame: o,
            coverRef: d,
        } = e,
        { coverImageUrl: c, iconImageUrl: u, gameName: m, isLoading: g } = (0, tP.A)(t.gameId),
        { registerDragHandleRef: x } = (0, eC.r)(),
        f = a && !s,
        { isDragging: h } = (0, tR.V)((e) => ({ isDragging: e.isDragging() }));
    function I() {
        return (0, n.jsxs)(n.Fragment, {
            children: [
                (0, n.jsx)(tL.A, {
                    imageSrc: c,
                    iconSrc: u,
                    gameName: m,
                    gameId: t.gameId,
                    userId: l,
                    disableInteraction: s,
                    className: (null == c && null == u) || s ? void 0 : tO.iL,
                    hideTooltip: h,
                    coverRef: d,
                }),
                f && (0, n.jsx)(ev.jV, { buttonRef: x(t.gameId), className: tG.BU }),
                f && (0, n.jsx)(tD.A, { game: t, widgetType: i, className: tG.vS, onRemove: () => o?.(t.gameId) }),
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
                coverImageUrl: c,
                iconImageUrl: u,
                gameName: m,
                children: I(),
            })
          : (0, n.jsx)("div", { className: tG.kL, children: I() });
}
function tU(e) {
    let { games: t, userId: l, widgetType: i, allowEditing: a, disableInteraction: s } = e,
        { registerItemRef: r, manageFocusOnDelete: o } = (0, eC.r)();
    return (0, n.jsx)(tk, {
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
                onRemoveGame: o,
            }),
    });
}
function tX(e) {
    let { widgetType: t, allowEditing: l, disableInteraction: i = !1, games: a } = e,
        { getManageButtonForWidget: s } = (0, tb.r)(),
        r = s(t),
        { expanded: o, setExpanded: d } = tf(),
        c = o ? a : a.slice(0, 8),
        u = a.length > 8,
        m = (0, n.jsxs)(n.Fragment, {
            children: [
                (0, n.jsx)(tU, { ...e, games: c }),
                u && (0, n.jsx)(tC, { expanded: o, onClick: () => d((e) => !e) }),
            ],
        });
    return l && !i
        ? (0, n.jsxs)(n.Fragment, {
              children: [
                  (0, n.jsx)(tE, { widgetType: t, gameCount: a.length }),
                  (0, n.jsx)(eC.B, { emptyListFallbackRef: r, children: m }),
              ],
          })
        : m;
}
function tV(e) {
    let { user: t, widget: l, guildId: i, channelId: a, allowEditing: s, disableInteraction: r, ...o } = e;
    return (0, n.jsx)(J.A, {
        userId: t.id,
        widget: l,
        allowEditing: s,
        disableInteraction: r,
        ...o,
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
function tH(e) {
    let { user: t, widget: l, guildId: i, channelId: a, allowEditing: s, disableInteraction: r, ...o } = e;
    return (0, n.jsx)(J.A, {
        userId: t.id,
        widget: l,
        allowEditing: s,
        disableInteraction: r,
        ...o,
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
    tB = l(875620);
function tW(e) {
    let { gameId: t, userId: l, onClick: a } = e,
        { coverImageUrl: s, iconImageUrl: r, gameName: d, isLoading: c } = (0, tP.A)(t),
        u = (0, i.bG)([tm.A], () => tm.A.suggestedFetchIsLoading),
        m = b.intl.formatToPlainString(b.t["3mb1s5"], { game: d });
    return c || u
        ? (0, n.jsx)("div", { className: tO.mD })
        : (0, n.jsx)(D.m, {
              text: m,
              ariaHidden: !0,
              children: (0, n.jsxs)(o.D, {
                  className: tB.c9,
                  onClick: a,
                  "aria-label": m,
                  children: [
                      (0, n.jsx)(tL.A, {
                          className: tB.Iv,
                          imageSrc: s,
                          iconSrc: r,
                          gameName: d,
                          gameId: t,
                          userId: l,
                          disableInteraction: !0,
                      }),
                      (0, n.jsx)(ek.PlusLargeIcon, { size: "md", className: tB.Xv, color: tK.A.colors.WHITE }),
                  ],
              }),
          });
}
function tY(e) {
    let { userId: t, widgetType: l, ...i } = e,
        { games: a, onAddGame: r } = (0, tr.S)(l),
        { setExpanded: o } = tf(),
        { trackUserProfileEditAction: d } = (0, B.NJ)(),
        c = s.useCallback(
            (e) => {
                (r(e),
                    o(!0),
                    (0, W.ew)({ widgetType: l, game: { gameId: e } }),
                    d({ action: "GAME_ADDED", gameId: e, widgetEdited: l }));
            },
            [r, l, d, o],
        );
    return (0, n.jsx)(eR.A, {
        ...i,
        children: (0, n.jsx)("ul", {
            className: tB.Vg,
            children: a.map((e) => {
                let { gameId: l } = e;
                return (0, n.jsx)("li", { children: (0, n.jsx)(tW, { onClick: () => c(l), userId: t, gameId: l }) }, l);
            }),
        }),
    });
}
var tz = l(870961);
function tq(e) {
    let { widget: t, ...l } = e;
    switch (t.type) {
        case P.x.FAVORITE_GAMES:
            return (0, n.jsx)(ty, { widget: t, ...l });
        case P.x.CURRENT_GAMES:
            return (0, n.jsx)(tT, { widget: t, ...l });
        case P.x.WANT_TO_PLAY_GAMES:
            return (0, n.jsx)(tH, { widget: t, ...l });
        case P.x.PLAYED_GAMES:
            return (0, n.jsx)(tV, { widget: t, ...l });
        default:
            return null;
    }
}
function tJ(e) {
    let { widget: t, user: l, allowEditing: i, disableInteraction: a, ...r } = e,
        { setExpanded: o } = tf(),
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
                          tc,
                          { disabled: f, widgetType: t.type, widget: t, onAddGame: () => o(!0) },
                          `${t.type}-browse-games-popout`,
                      ),
                  ]
                : void 0,
        trailingContent: m && (0, n.jsx)(tY, { userId: l.id, widgetType: t.type, onDismiss: c, className: tz.r }),
        ...r,
    });
}
function tQ(e) {
    let { widget: t, ...l } = e;
    return (0, n.jsx)(tx, { widgetType: t.type, children: (0, n.jsx)(tJ, { widget: t, ...l }) });
}
function t$(e) {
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
function tZ(e) {
    let { widget: t, ...l } = e;
    return t instanceof w.R
        ? (0, n.jsx)(t$, { widget: t, ...l })
        : (0, T.fu)(t)
          ? (0, n.jsx)(tQ, { widget: t, ...l })
          : t instanceof S.kM
            ? (0, n.jsx)(e7, { widget: t, ...l })
            : null;
}
