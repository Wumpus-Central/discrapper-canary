n.d(t, { u: () => tZ });
var l = n(477900),
    i = n(855986),
    a = n(587895),
    s = n(582128),
    r = n(834730),
    d = n(939249),
    o = n(43990),
    c = n(429913),
    u = n(38145),
    g = n(100663),
    m = n(46653),
    x = n(416733),
    f = n(881116),
    h = n(260498),
    I = n(95264),
    p = n(872587),
    j = n(325137),
    E = n(964349),
    A = n(258576),
    b = n(792996),
    v = n(870771);
let C = v.HL;
function N(e) {
    let { user: t, applicationId: n, guildId: a } = e,
        C = (0, i.bG)([m.default], () => m.default.getId() === t.id, [t.id]),
        N = (0, c.h)(n) ?? null,
        w = N?.conjureProjectId ?? null,
        S = (0, j.A)(null, "ConjureProfileWidgetAttribution", !C && null != w),
        { creator: R, isSettled: T } = (0, x.A)(S ? N : null, null, S),
        _ = (0, i.bG)(
            [h.Ay],
            () => {
                let e = S && null != w ? h.Ay.getProject(w) : null;
                return null != e && (0, h.H_)(e) ? e : null;
            },
            [S, w],
        ),
        y = s.useCallback(() => {
            null != R && ((0, u.M)(), (0, g.openUserProfileModal)({ userId: R.id, guildId: a }));
        }, [R, a]),
        k = s.useCallback(() => {
            null != _ && ((0, u.M)(), (0, I.A)(_, a));
        }, [_, a]),
        P = s.useCallback(() => {
            (0, u.H)(() => (0, p.A)(null));
        }, []);
    if (!S) return null;
    let L = null != R ? (0, l.jsx)(f.A, { creator: R, guildId: a, color: "text-subtle" }) : null;
    return (0, l.jsxs)("div", {
        className: v.qr,
        children: [
            (0, l.jsx)("div", {
                className: v.V2,
                children: (0, l.jsx)("div", {
                    className: v.xL,
                    children:
                        null == R
                            ? T
                                ? (0, l.jsx)(r.E, {
                                      variant: "body-sm/normal",
                                      color: "text-subtle",
                                      lineClamp: 1,
                                      children: b.intl.string(A.default.BUJbp3),
                                  })
                                : null
                            : R.id === t.id
                              ? (0, l.jsx)("div", { className: v.RM, children: L })
                              : (0, l.jsx)(d.D, { className: v.Dw, onClick: y, children: L }),
                }),
            }),
            (0, l.jsxs)("div", {
                className: v.o1,
                children: [
                    null != _
                        ? (0, l.jsx)(o.$, {
                              variant: "primary",
                              size: "sm",
                              text: b.intl.string(A.default.XWgAfc),
                              onClick: k,
                          })
                        : null,
                    (0, l.jsx)(E.A, { text: b.intl.string(A.default.ewjRj6), variant: "secondary", onClick: P }),
                ],
            }),
        ],
    });
}
var w = n(633075),
    S = n(424595),
    R = n(289173),
    T = n(591410),
    _ = n(172218),
    y = n(540185),
    k = n(192308),
    P = n(866665),
    L = n(408278),
    D = n(499373),
    O = n(775602),
    G = n(793574),
    M = n(734066),
    F = n(419490),
    U = n(682176),
    X = n(454908),
    H = n(183555),
    K = n(735321),
    W = n(851767);
function V(e) {
    return (0, i.bG)(
        [m.default, W.A],
        () => (W.A.getUserProfile(m.default.getId())?.widgets ?? []).some((t) => t.type === e),
        [e],
    );
}
var B = n(403777),
    Y = n(40989),
    z = n(765178),
    q = n(789645);
(n(323874), n(14289), n(35956));
var Q = n(858899),
    J = n(762555),
    $ = n(341923),
    Z = n(627894),
    ee = n(956050),
    et = n(132319),
    en = n(311043),
    el = n(195880),
    ei = n(958805),
    ea = n(219222),
    es = n(288366),
    er = n(518477),
    ed = n(696016);
function eo(e) {
    let { widgetClipId: t, gameId: n, className: i } = e,
        { trackUserProfileEditAction: a } = (0, H.NJ)(),
        s = b.intl.string(b.t["4z6ldH"]);
    return (0, l.jsx)("div", {
        className: i,
        children: (0, l.jsx)(P.m, {
            text: s,
            ariaHidden: !0,
            children: (0, l.jsx)(L.K, {
                "aria-label": s,
                icon: q.XSmallIcon,
                size: "sm",
                variant: "overlay-secondary",
                onClick: function () {
                    ((0, ea._V)(t),
                        (0, K.mC)(t),
                        z.O.announce(b.intl.string(b.t.VCQXvr)),
                        a({ action: "CLIP_UPLOAD_CANCELED", widgetEdited: y.x.CLIPS_GALLERY, gameId: n }));
                },
            }),
        }),
    });
}
n(600253);
var ec = n(741934);
n(926675);
var eu = n(265872),
    eg = n(305866),
    em = n(770178),
    ex = n(55999),
    ef = n(229087),
    eh = n(394245),
    eI = n(382701),
    ep = n(408519);
function ej(e) {
    let { clipId: t, tags: n, allowEditing: i, disableInteraction: a = !1, onEditingChange: d } = e,
        o = i && !a,
        c = s.useMemo(() => n?.filter((e) => null != (0, eh.W)(e)) ?? [], [n]),
        u = c.length > 0,
        g = o && c.length < 20,
        { trackUserProfileEditAction: m } = (0, H.NJ)(),
        x = s.useRef(null),
        f = s.useRef(new Map()),
        h = s.useRef(null),
        I = s.useRef(null),
        p = s.useRef(null),
        [j, E] = s.useState(c.length),
        [A, v] = s.useState(!1),
        [C, N] = s.useState(!1),
        w = A || C;
    (s.useEffect(() => {
        d(w);
    }, [w, d]),
        s.useEffect(() => () => d(!1), [d]));
    let S = s.useCallback(
            (e, n) => {
                ((0, K.$6)(t, e),
                    m({ action: "added" === n ? "TAG_ADDED" : "TAG_REMOVED", widgetEdited: y.x.CLIPS_GALLERY }));
            },
            [t, m],
        ),
        R = s.useCallback(() => {
            (N(!0), m({ action: "PRESS_ADD_TAG", widgetEdited: y.x.CLIPS_GALLERY }));
        }, [m]),
        T = s.useCallback(() => N(!1), []),
        _ = s.useCallback(
            (e) => {
                ((0, K.Fo)(t, e), m({ action: "TAG_REMOVED", widgetEdited: y.x.CLIPS_GALLERY }));
            },
            [t, m],
        ),
        k = s.useCallback(() => {
            if (A) return;
            let e = x.current?.getBoundingClientRect().width ?? 0;
            if (0 === e || 0 === c.length) return void E(c.length);
            let t = p.current?.getBoundingClientRect().width ?? 0,
                n = h.current?.getBoundingClientRect().width ?? 0,
                l = e - (t > 0 ? t + 4 : 0),
                i = c.map((e) => f.current.get(e)?.offsetWidth ?? 0);
            function a(e, t) {
                let n = 0;
                for (let t = 0; t < e; t++) n += i[t] + 4 * (t > 0);
                return n <= t;
            }
            if (a(c.length, l)) return void E(c.length);
            let s = l - (n + 4),
                r = 0;
            for (; r < c.length && a(r + 1, s);) r++;
            E(r);
        }, [c, A]);
    (0, em.g)(x, k);
    let P = c.length - j,
        L = P > 0,
        D = s.useCallback(
            (e) => {
                (1 === P && v(!1), _(e));
            },
            [_, P],
        );
    return u || g
        ? (0, l.jsxs)("div", {
              className: ep.kL,
              ref: x,
              children: [
                  (0, l.jsxs)("ul", {
                      className: ep.xP,
                      "aria-hidden": !0,
                      children: [
                          c.map((e) =>
                              (0, l.jsx)(
                                  ef.A,
                                  {
                                      tag: e,
                                      variant: "filled",
                                      onRemove: o ? () => {} : void 0,
                                      ref: (t) => {
                                          null != t && f.current.set(e, t);
                                      },
                                  },
                                  e,
                              ),
                          ),
                          (0, l.jsx)("li", {
                              className: ep.lv,
                              ref: h,
                              children: (0, l.jsx)(r.E, {
                                  variant: "footnote/medium",
                                  color: "none",
                                  children: `+${c.length}`,
                              }),
                          }),
                      ],
                  }),
                  u &&
                      (0, l.jsx)("ul", {
                          className: ep.nM,
                          "aria-label": b.intl.string(b.t["4Rq3a7"]),
                          children: c
                              .slice(0, j)
                              .map((e) =>
                                  (0, l.jsx)(ef.A, { tag: e, variant: "filled", onRemove: o ? () => _(e) : void 0 }, e),
                              ),
                      }),
                  L &&
                      (0, l.jsx)(eE, {
                          buttonRef: I,
                          numHidden: P,
                          isOpen: A,
                          onOpenChange: v,
                          disableInteraction: a,
                          children: c.map((e) =>
                              (0, l.jsx)(ef.A, { tag: e, className: ep.Hl, onRemove: o ? () => D(e) : void 0 }, e),
                          ),
                      }),
                  g && (0, l.jsx)(ex.A, { tags: c, onTagsChange: S, onOpen: R, onClose: T, variant: "filled", ref: p }),
              ],
          })
        : null;
}
function eE(e) {
    let { buttonRef: t, numHidden: n, isOpen: i, onOpenChange: a, disableInteraction: s, children: o } = e,
        c = b.intl.string(b.t.pWHvBI);
    return s
        ? (0, l.jsx)("div", {
              className: `${ep.lv} ${eI.r9}`,
              ref: t,
              children: (0, l.jsx)(r.E, { variant: "footnote/medium", color: "none", children: `+${n}` }),
          })
        : (0, l.jsx)(eu.Y, {
              targetElementRef: t,
              position: "top",
              align: "left",
              shouldShow: i,
              onRequestOpen: () => a(!0),
              onRequestClose: () => a(!1),
              renderPopout: () =>
                  (0, l.jsx)(eg.l, {
                      className: ep.Kt,
                      "aria-label": c,
                      returnRef: t,
                      children: (0, l.jsx)("ul", { className: ep.ns, children: o }),
                  }),
              children: (e) =>
                  (0, l.jsx)(P.m, {
                      text: c,
                      ariaHidden: !0,
                      children: (0, l.jsx)(d.D, {
                          ...e,
                          innerRef: t,
                          "aria-label": c,
                          "aria-expanded": i,
                          className: ep.lv,
                          children: (0, l.jsx)(r.E, { variant: "footnote/medium", color: "none", children: `+${n}` }),
                      }),
                  }),
          });
}
var eA = n(503698),
    eb = n.n(eA),
    ev = n(3026),
    eC = n(34011),
    eN = n(22231),
    ew = n(404760),
    eS = n(936026);
function eR(e) {
    let { value: t, isPlaceholder: n = !1 } = e;
    return (0, l.jsx)(r.E, {
        variant: "body-sm/medium",
        color: "text-overlay-light",
        className: eb()(eS.Qw, { [eS.qf]: n }),
        children: (0, l.jsx)(ev.A, { children: t }),
    });
}
function eT(e) {
    let { clipId: t, title: n, onEditingChange: i } = e,
        { trackUserProfileEditAction: a } = (0, H.NJ)(),
        r = s.useCallback(
            (e) => {
                let l = e.trim();
                l !== n.trim() &&
                    ((0, K.mI)(t, l),
                    a({ action: "CLIP_TITLE_EDITED", widgetEdited: y.x.CLIPS_GALLERY, numCharacters: l.length }));
            },
            [t, n, a],
        ),
        d = b.intl.string(b.t["2gwc+H"]);
    return (
        s.useEffect(() => (i(!1), () => i(!1)), [i]),
        (0, l.jsx)("div", {
            className: eb()(ew.kL, ew.oE, eS.ZZ),
            children: (0, l.jsx)(eC.w, {
                value: n,
                onCommit: r,
                onFocus: () => i(!0),
                onBlur: () => i(!1),
                autoComplete: "off",
                defaultDirty: !0,
                hideLabel: !0,
                paddingBlock: "md",
                paddingInline: "sm",
                scrollIntoViewOnFocus: !0,
                preview: (0, l.jsxs)("span", {
                    className: eb()(eS.$, eS.TG),
                    children: [
                        (0, l.jsx)(eN.PencilIcon, { size: "xxs", color: "currentColor", className: eS.wz }),
                        "" === n.trim()
                            ? (0, l.jsx)(eR, { value: d, isPlaceholder: !0 })
                            : (0, l.jsx)(eR, { value: n }),
                    ],
                }),
                placeholder: d,
                label: b.intl.string(b.t.PDnM11),
                maxLength: 200,
            }),
        })
    );
}
function e_(e) {
    let { clipId: t, title: n, allowEditing: i, onEditingChange: a } = e,
        s = null != n && "" !== n.trim();
    return i || s
        ? i
            ? (0, l.jsx)(eT, { clipId: t, title: n ?? "", onEditingChange: a })
            : (0, l.jsx)("span", { className: eS.$, children: (0, l.jsx)(eR, { value: n ?? "" }) })
        : null;
}
var ey = n(663341),
    ek = n(451395),
    eP = n(823016),
    eL = n(241326);
function eD(e) {
    let { widgetClipId: t, gameId: n, className: i } = e,
        { trackUserProfileEditAction: a } = (0, H.NJ)(),
        s = b.intl.string(b.t.ib6Mgx);
    return (0, l.jsx)("div", {
        className: i,
        children: (0, l.jsx)(P.m, {
            text: s,
            ariaHidden: !0,
            children: (0, l.jsx)(L.K, {
                "aria-label": s,
                icon: eL.TrashIcon,
                size: "sm",
                variant: "overlay-secondary",
                onClick: function () {
                    ((0, K.mC)(t),
                        z.O.announce(b.intl.string(b.t.zyPNb3)),
                        a({ action: "CLIP_REMOVED", widgetEdited: y.x.CLIPS_GALLERY, gameId: n }));
                },
            }),
        }),
    });
}
var eO = n(233002);
function eG(e) {
    let { item: t, index: n, isSelected: i, onSelect: a, allowEditing: r } = e,
        { registerDragHandleRef: o, manageFocusOnReorder: c } = (0, eP.r)(),
        { trackUserProfileEditAction: u } = (0, H.NJ)(),
        g = s.useRef(null),
        m = s.useCallback(
            (e, t) => {
                e !== t && ((0, K.N5)(e, t), u({ action: "CLIP_REORDERED", widgetEdited: y.x.CLIPS_GALLERY }));
            },
            [u],
        ),
        x = r && ("saved" === t.status || "pending" === t.status),
        f = r && "uploading" === t.status,
        h = (0, l.jsxs)(l.Fragment, {
            children: [
                (0, l.jsx)(d.D, {
                    className: eb()(eO.Vs, { [eO.wH]: i }),
                    "aria-pressed": i,
                    "aria-label": b.intl.formatToPlainString(b.t.zrtAwA, { clipNumber: n + 1 }),
                    onClick: () => a(t.key),
                    children: (0, l.jsx)(ec.A, { item: t, ringSize: "sm", className: eO.nC }),
                }),
                x &&
                    (0, l.jsxs)(l.Fragment, {
                        children: [
                            (0, l.jsx)(ek.jV, { buttonRef: o(t.key), className: eO.BU }),
                            (0, l.jsx)(eD, { widgetClipId: t.key, gameId: t.gameId, className: eO.nM }),
                        ],
                    }),
                f && (0, l.jsx)(eo, { widgetClipId: t.key, gameId: t.gameId, className: eO.nM }),
            ],
        });
    return (0, l.jsx)("li", {
        ref: g,
        className: eO.NI,
        children: x
            ? (0, l.jsx)(ek.mG, {
                  index: n,
                  itemId: t.key,
                  listType: y.x.CLIPS_GALLERY,
                  itemType: "WIDGET_CLIP",
                  itemPreviewProps: { item: t, getWidth: () => g.current?.offsetWidth },
                  "aria-label": b.intl.formatToPlainString(b.t.P9nKjJ, { positionNumber: n + 1 }),
                  onReorder: m,
                  onEnd: () => c(t.key),
                  className: eO.oE,
                  dropBeforeClassName: eO.A,
                  dropAfterClassName: eO.Ze,
                  draggingClassName: eO.Id,
                  children: h,
              })
            : h,
    });
}
function eM(e) {
    let { items: t, selectedKey: n, onSelect: i, onAddClip: a, allowEditing: s = !1 } = e,
        r = Math.max(0, 4 - t.length),
        o = (0, l.jsxs)("ul", {
            className: eO.Xm,
            style: { "--custom-clips-filmstrip-slots": 4 },
            children: [
                t.map((e, t) =>
                    (0, l.jsx)(eG, { item: e, index: t, isSelected: e.key === n, onSelect: i, allowEditing: s }, e.key),
                ),
                null != a &&
                    Array.from({ length: r }, (e, t) =>
                        (0, l.jsx)(
                            "li",
                            {
                                className: eO.NI,
                                children: (0, l.jsx)(d.D, {
                                    className: eO.Yn,
                                    "aria-label": b.intl.string(b.t.rI0i0a),
                                    onClick: a,
                                    children: (0, l.jsx)(ey.PlusLargeIcon, { size: "sm", color: "currentColor" }),
                                }),
                            },
                            `empty-${t}`,
                        ),
                    ),
            ],
        });
    return s ? (0, l.jsx)(eP.B, { emptyListFallbackRef: null, children: o }) : o;
}
var eF = n(729475),
    eU = n(358618),
    eX = n(983851);
function eH(e) {
    let { isMuted: t, onToggleMuted: n, onFullscreen: i } = e,
        a = b.intl.string(b.t.dcl9MQ),
        s = b.intl.string(t ? b.t.YqAjXy : b.t.w4m945);
    return (0, l.jsxs)(l.Fragment, {
        children: [
            (0, l.jsx)(P.m, {
                text: a,
                ariaHidden: !0,
                children: (0, l.jsx)(L.K, {
                    "aria-label": a,
                    icon: eF.FullscreenEnterIcon,
                    size: "sm",
                    variant: "overlay-secondary",
                    onClick: i,
                }),
            }),
            (0, l.jsx)(P.m, {
                text: s,
                ariaHidden: !0,
                children: (0, l.jsx)(L.K, {
                    "aria-label": s,
                    icon: t ? eU.VoiceXIcon : eX.VoiceNormalIcon,
                    size: "sm",
                    variant: "overlay-secondary",
                    onClick: n,
                }),
            }),
        ],
    });
}
var eK = n(798108),
    eW = n(224360),
    eV = n(335978);
function eB(e) {
    let { clip: t, onAddClip: n } = e,
        i = b.intl.formatToPlainString(b.t.gPRdVj, { clipName: t.name ?? t.applicationName }),
        a = s.useCallback(() => n(t), [t, n]);
    return (0, l.jsx)(P.m, {
        text: i,
        ariaHidden: !0,
        children: (0, l.jsxs)(d.D, {
            className: eV.Vs,
            "aria-label": i,
            onClick: a,
            children: [
                (0, l.jsx)("img", { src: t.thumbnail, alt: "", className: eV.xn, loading: "lazy" }),
                (0, l.jsx)(ey.PlusLargeIcon, { size: "sm", color: "currentColor", className: eV.Xv }),
            ],
        }),
    });
}
function eY(e) {
    let { clips: t, onAddClip: n, ...i } = e;
    return (0, l.jsx)(eW.A, {
        ...i,
        children: (0, l.jsx)("ul", {
            className: eV.p_,
            children: t.map((e) =>
                (0, l.jsx)("li", { className: eV.NI, children: (0, l.jsx)(eB, { clip: e, onAddClip: n }) }, e.id),
            ),
        }),
    });
}
var ez = n(769015),
    eq = n(409626),
    eQ = n(692969),
    eJ = n(202163),
    e$ = n(207803),
    eZ = n(485745),
    e0 = n(308766);
function e1(e) {
    let { gameId: t, userId: n, className: i } = e,
        { gameRecord: a } = (0, eJ.Ay)(t),
        r = (0, eZ.A)(),
        o = (0, eQ.A)({
            location: "WidgetClipGameIcon",
            applicationId: t,
            source: eq.GameProfileSources.UserProfile,
            sourceUserId: n,
        }),
        c = s.useCallback(
            (e) => {
                if (r) {
                    (e.preventDefault(), e.stopPropagation(), (0, e$.VQ)());
                    return;
                }
                o?.(e);
            },
            [r, o],
        ),
        u = a?.name;
    if (null == u) return null;
    let g = (0, l.jsx)(ez.A, { game: a, size: ez.M.XSMALL, allowUnknownGameIcon: !1 });
    return (0, l.jsx)(P.m, {
        text: u,
        ariaHidden: !0,
        children:
            null == o
                ? (0, l.jsx)(P.m, {
                      text: u,
                      ariaHidden: !0,
                      children: (0, l.jsx)("div", { className: i, children: g }),
                  })
                : (0, l.jsx)(d.D, {
                      className: eb()(e0.v, i),
                      "aria-label": b.intl.formatToPlainString(b.t["8QLQB+"], { gameName: u }),
                      onClick: c,
                      children: g,
                  }),
    });
}
var e2 = n(558285),
    e8 = n(608857),
    e9 = n(409067),
    e6 = n(716112);
let e5 = [];
function e7(e) {
    let { onClick: t } = e,
        n = b.intl.string(b.t.rI0i0a);
    return (0, l.jsx)(P.m, {
        text: n,
        asContainer: !0,
        ariaHidden: !0,
        children: (0, l.jsx)(L.K, {
            variant: "secondary",
            size: "sm",
            icon: D.PlusMediumIcon,
            "aria-label": n,
            onClick: t,
        }),
    });
}
function e3() {
    return (0, l.jsx)("div", {
        className: e6.p$,
        children: (0, l.jsx)(r.E, {
            variant: "body-xs/normal",
            color: "text-subtle",
            children: b.intl.format(b.t.FEcbkU, { maxClips: 4 }),
        }),
    });
}
function e4(e) {
    let t,
        a,
        r,
        { widget: o, user: c, allowEditing: u, disableInteraction: g, ...m } = e,
        [x, f] = s.useState(!1),
        [h, I] = s.useState(!1),
        [p, j] = s.useState(!0),
        E = (0, i.bG)([O.Ay], () => O.Ay.useReducedMotion),
        A = (0, _.K)(I, 0.5),
        [v, C] = s.useState(!1),
        [N, w] = s.useState(!1),
        S = s.useRef(void 0),
        R = (0, e8.A)(o),
        T =
            ((t = (0, i.yK)([F.Ay], () => Object.values(F.Ay.getClips()))),
            (a = (0, i.bG)([F.Ay], () => F.Ay.getSettings().showPovClipsInGallery)),
            (r = (0, i.yK)([en.A], () => t.map((e) => en.A.getGame(e.applicationId) ?? null), [t])),
            s.useMemo(() => {
                let e = new Set();
                for (let t of o.clips) null != t.localClipId && e.add(t.localClipId);
                return t
                    .filter((t, n) => !(e.has(t.id) || !(0, es.A)(t, r[n] ?? null) || (!a && (0, e9.kD)(t))))
                    .sort((e, t) => {
                        let n = !0 === e.isFavorite;
                        return n !== (!0 === t.isFavorite) ? (n ? -1 : 1) : t.createdAt - e.createdAt;
                    })
                    .slice(0, 3);
            }, [t, r, a, o.clips])),
        [P, L] = s.useState(null),
        D = R.find((e) => e.key === P) ?? R[0],
        W = (0, M.sw)(),
        { trackUserProfileAction: z, trackUserProfileEditAction: q } = (0, H.NJ)(),
        eu = u && !0 !== g,
        eg = 0 === R.length,
        em = R.length >= 4,
        ex = eu && W && !em,
        ef = eu || R.length > 1,
        eh = (0, i.yK)(
            [F.Ay],
            () =>
                ex
                    ? (function (e) {
                          let t = new Set();
                          for (let n of Object.values(e)) null != n.applicationId && t.add(n.applicationId);
                          return [...t];
                      })(F.Ay.getClips())
                    : e5,
            [ex],
        );
    (0, X.x)(eh);
    let [eI] = s.useState(() => T.length >= 3),
        [ep, eE] = s.useState(!1),
        eA = V(o.type),
        eb = ex && !eA && eI && !ep && T.length > 0,
        ev = s.useCallback(() => {
            (eE(!0), q({ action: "DISMISS_SUGGESTED_CLIPS", widgetEdited: y.x.CLIPS_GALLERY }));
        }, [q]),
        eC = s.useCallback(
            (e) => {
                (L(e), e !== D?.key && z({ action: "SELECT_CLIP", widgetType: y.x.CLIPS_GALLERY }));
            },
            [D?.key, z],
        ),
        eN = s.useMemo(() => (!0 === g ? [] : R.filter(e8.K)), [R, g]),
        ew = null != D ? eN.findIndex((e) => e.key === D.key) : -1,
        eS = s.useCallback(() => {
            ew < 0 ||
                (z({ action: "PRESS_PLAY_CLIP", widgetType: y.x.CLIPS_GALLERY }),
                (0, e2.A)({ clips: eN, startingIndex: ew }));
        }, [eN, ew, z]),
        eR = s.useCallback(() => {
            let e = !p;
            (j(e), z({ action: e ? "MUTE_CLIP_PREVIEW" : "UNMUTE_CLIP_PREVIEW", widgetType: y.x.CLIPS_GALLERY }));
        }, [p, z]),
        eT = s.useCallback(() => {
            if (ew < 0) return;
            let e = eN[(ew + 1) % eN.length];
            null != e && L(e.key);
        }, [eN, ew]),
        ey = ew >= 0 && !E && h,
        ek = (ey || x) && !v && !N,
        eP = s.useCallback(() => {
            ew < 0 ||
                ey ||
                (S.current = window.setTimeout(() => {
                    (f(!0), z({ action: "HOVER_PLAY_CLIP", widgetType: y.x.CLIPS_GALLERY }));
                }, 150));
        }, [ey, ew, z]),
        eL = s.useCallback(() => {
            (window.clearTimeout(S.current), f(!1));
        }, []);
    (s.useEffect(() => () => window.clearTimeout(S.current), []),
        s.useEffect(() => {
            (0, U.v)();
        }, []));
    let eO = s.useCallback(
            (e, t) => {
                let n = (function (e, t) {
                    let n;
                    if (null == e.applicationId)
                        return ((0, Q.P0)({ text: b.intl.string(b.t.xcLXWy), variant: "critical" }), null);
                    if (!(0, es.A)(e, en.A.getGame(e.applicationId) ?? null))
                        return ((0, Q.P0)({ text: b.intl.string(b.t.iufib1), variant: "critical" }), null);
                    let l = (0, el.m)();
                    if (
                        !(0, K.$C)({
                            status: "uploading",
                            id: l,
                            localClipId: e.id,
                            gameId: e.applicationId,
                            title: (0, et.l)(e),
                            thumbnail: e.thumbnail,
                            clipEventsTimeline:
                                (n = (0, J.lz)(e)?.filter((e) => null != e.game) ?? []).length > 0
                                    ? n.slice(0, 100)
                                    : void 0,
                        })
                    )
                        return null;
                    let i = new AbortController();
                    return (
                        (0, ea.yf)(l, i),
                        (async function (e, t, n, l, i) {
                            let { analyticsLocations: a, source: s, trackEditAction: r } = i,
                                d = "exporting";
                            try {
                                let i = await (0, Z.VO)(e, { analyticsLocations: a, watermark: (0, $.s)() });
                                if (l.signal.aborted || !(0, K.iu)(t)) return;
                                ((d = "uploading"),
                                    (async function (e, t) {
                                        let n = URL.createObjectURL(t);
                                        try {
                                            let t = await (0, ee.m)(n, 0);
                                            (0, K.QN)(e, t);
                                        } catch (e) {
                                            ed.GU.warn(
                                                `Clips gallery widget thumbnail refresh failed; keeping placeholder: ${e}`,
                                            );
                                        } finally {
                                            URL.revokeObjectURL(n);
                                        }
                                    })(t, i).catch(() => {}));
                                let o = new File([i], "clip.mp4", { type: "video/mp4" }),
                                    c = await ei.A.uploadWidgetClip(o, {
                                        onProgress: (e) => (0, ea.Fj)(t, e),
                                        signal: l.signal,
                                    });
                                if (!(0, K.WX)(t, c)) return;
                                r({
                                    action: s === er.IE.PICKER ? "CLIP_ADDED_FROM_PICKER" : "CLIP_ADDED_FROM_SUGGESTED",
                                    widgetEdited: y.x.CLIPS_GALLERY,
                                    gameId: n,
                                });
                            } catch (i) {
                                if (l.signal.aborted) return;
                                ((0, K.mC)(t),
                                    ed.GU.error("Failed to upload a clip for the clips gallery widget", i, {
                                        stage: d,
                                        clipType: e.type,
                                        crop: e.editMetadata?.crop,
                                        trackTypes: e.tracks?.map((e) => e.type),
                                    }),
                                    (0, Q.P0)({ text: b.intl.string(b.t.iufib1), variant: "critical" }),
                                    r({
                                        action: "exporting" === d ? "CLIP_EXPORT_FAILED" : "CLIP_UPLOAD_FAILED",
                                        widgetEdited: y.x.CLIPS_GALLERY,
                                        gameId: n,
                                    }));
                            } finally {
                                (0, ea.cG)(t);
                            }
                        })(e, l, e.applicationId, i, t),
                        l
                    );
                })(e, { analyticsLocations: [G.A.USER_PROFILE_MODAL_V2], source: t, trackEditAction: q });
                null != n && L(n);
            },
            [q],
        ),
        eG = s.useCallback((e) => eO(e, er.IE.SUGGESTED), [eO]),
        eF = s.useCallback(() => {
            var e;
            (q({ action: "PRESS_ADD_CLIP", widgetEdited: y.x.CLIPS_GALLERY }),
                (e = (e) => eO(e, er.IE.PICKER)),
                (0, k.mM)(
                    async () => {
                        let { default: t } = await Promise.all([
                            n.e(277162),
                            n.e(648715),
                            n.e(922095),
                            n.e(224529),
                            n.e(19385),
                            n.e(718955),
                            n.e(685611),
                            n.e(553829),
                            n.e(925044),
                            n.e(684439),
                            n.e(865257),
                            n.e(228767),
                            n.e(323079),
                            n.e(906887),
                            n.e(351598),
                            n.e(818499),
                            n.e(225084),
                            n.e(970846),
                            n.e(795807),
                            n.e(838090),
                            n.e(203930),
                            n.e(599201),
                            n.e(317225),
                            n.e(146733),
                            n.e(124060),
                            n.e(146566),
                            n.e(538887),
                            n.e(32661),
                            n.e(696123),
                            n.e(371482),
                            n.e(237834),
                            n.e(480436),
                            n.e(875842),
                            n.e(858337),
                            n.e(97210),
                            n.e(820683),
                            n.e(901922),
                            n.e(583518),
                            n.e(918024),
                            n.e(529570),
                            n.e(507406),
                            n.e(877745),
                            n.e(472627),
                            n.e(466147),
                            n.e(16954),
                            n.e(501962),
                            n.e(350681),
                            n.e(280559),
                            n.e(156132),
                            n.e(974049),
                            n.e(237715),
                            n.e(895008),
                            n.e(231782),
                            n.e(377683),
                            n.e(698101),
                            n.e(746623),
                            n.e(306270),
                            n.e(159776),
                            n.e(626750),
                            n.e(689160),
                            n.e(827037),
                            n.e(520342),
                            n.e(270933),
                            n.e(562434),
                        ]).then(n.bind(n, 219161));
                        return (n) => (0, l.jsx)(t, { ...n, onPick: e });
                    },
                    { modalKey: ed.nm },
                ));
        }, [eO, q]);
    return (0, l.jsx)(Y.A, {
        userId: c.id,
        widget: o,
        allowEditing: u,
        disableInteraction: g,
        headerTitle: (0, K.L)(o),
        headerSubtitle: eu && !eg ? b.intl.format(b.t.pb2Was, { numClips: 4 }) : void 0,
        headerActionButtons: ex && eg ? [(0, l.jsx)(e7, { onClick: eF }, "clips-gallery-add-clip")] : void 0,
        trailingContent:
            eb &&
            (0, l.jsx)("div", {
                className: e6.$k,
                children: (0, l.jsx)(eY, { clips: T, onAddClip: eG, onDismiss: ev }),
            }),
        ...m,
        children:
            null != D
                ? (0, l.jsxs)("div", {
                      className: e6.nV,
                      children: [
                          (0, l.jsxs)("div", {
                              ref: A,
                              className: e6.aM,
                              onMouseEnter: eP,
                              onMouseLeave: eL,
                              children: [
                                  (0, l.jsx)(ec.A, {
                                      item: D,
                                      ringSize: "lg",
                                      isPlaying: ek,
                                      isMuted: p,
                                      modalKey: (0, B.n1)(c.id, m.guildId),
                                      fit: "contain",
                                      onEnded: eN.length > 1 ? eT : void 0,
                                      className: e6.VH,
                                  }),
                                  ew >= 0 &&
                                      !v &&
                                      !N &&
                                      (0, l.jsx)(d.D, {
                                          className: e6.Hf,
                                          "aria-label": b.intl.string(b.t.CscLHM),
                                          onClick: eS,
                                      }),
                                  ("saved" === D.status || "pending" === D.status) &&
                                      (0, l.jsx)(e1, { gameId: D.gameId, userId: c.id, className: e6.AT }),
                                  eu &&
                                      "uploading" === D.status &&
                                      (0, l.jsx)(eo, { widgetClipId: D.key, gameId: D.gameId, className: e6.MY }),
                                  eu
                                      ? ("saved" === D.status || "pending" === D.status) &&
                                        (0, l.jsx)("div", {
                                            className: e6.nP,
                                            children: (0, l.jsx)(eD, { widgetClipId: D.key, gameId: D.gameId }),
                                        })
                                      : ew >= 0 &&
                                        (0, l.jsx)("div", {
                                            className: e6.nP,
                                            children: (0, l.jsx)(eH, {
                                                isMuted: p,
                                                onToggleMuted: eR,
                                                onFullscreen: eS,
                                            }),
                                        }),
                                  (0, l.jsx)(eK.A, {
                                      children:
                                          ("saved" === D.status || "pending" === D.status) &&
                                          (0, l.jsxs)(l.Fragment, {
                                              children: [
                                                  (0, l.jsx)(e_, {
                                                      clipId: D.key,
                                                      title: D.title,
                                                      allowEditing: eu,
                                                      onEditingChange: C,
                                                  }),
                                                  (0, l.jsx)(ej, {
                                                      clipId: D.key,
                                                      tags: D.tags,
                                                      allowEditing: u,
                                                      disableInteraction: g,
                                                      onEditingChange: w,
                                                  }),
                                              ],
                                          }),
                                  }),
                              ],
                          }),
                          ef &&
                              (0, l.jsx)(eM, {
                                  items: R,
                                  selectedKey: D.key,
                                  onSelect: eC,
                                  onAddClip: ex ? eF : void 0,
                                  allowEditing: eu,
                              }),
                      ],
                  })
                : (0, l.jsx)(e3, {}),
    });
}
var te = n(896170),
    tt = n(873200),
    tn = n(778747),
    tl = n(321108),
    ti = n(106191),
    ta = n(404277),
    ts = n(939200),
    tr = n(813832),
    td = n(67710);
function to(e) {
    let { widgetType: t, widget: n, onAddGame: i, children: a, ...d } = e,
        o = s.useMemo(() => new Set(n.games.map((e) => e.gameId)), [n.games]),
        { trackUserProfileEditAction: c } = (0, H.NJ)(),
        [u, g] = s.useState(""),
        m = s.useRef(""),
        {
            options: x,
            matchSorterOptions: f,
            metadataByGameId: h,
            onSelect: I,
            endSession: p,
        } = (0, ts.R)({ surface: tn.K.PROFILE_WIDGET, query: u }),
        j = u.trim().length > 0,
        { gameIds: E, onAddGame: A } = (0, tr.S)(t),
        v = (0, tl.A)(E),
        C = s.useCallback(
            (e) => {
                (I(e),
                    (0, K.ew)({ widgetType: t, game: { gameId: e } }),
                    z.O.announce(b.intl.string(b.t.q0U3DE)),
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
                    { id: String(e.value), value: String(e.value), label: e.label, disabled: o.has(e.value) },
                ]),
            );
            if (j) return [...e.values()];
            let t = v
                    .filter((e) => !o.has(e.id) && (0, K.XX)(e))
                    .map((e) => ({ id: String(e.id), value: String(e.id), label: e.name, disabled: !1 })),
                n = new Set(t.map((e) => e.id)),
                l = [...e.values()].filter((e) => !n.has(e.id));
            return [...t, ...l];
        }, [x, o, v, j]),
        w = s.useMemo(() => {
            let e = new Map(h);
            for (let t of v) e.set(t.id, { icon: t.media?.icon, platformAvailability: t.platformAvailability });
            return e;
        }, [h, v]),
        S = s.useCallback(
            (e) => {
                let t = e.value,
                    n = null != t ? w.get(t) : void 0;
                return (0, l.jsxs)("div", {
                    className: td.mN,
                    children: [
                        null != t &&
                            (0, l.jsx)(ti.A, {
                                game: { id: t, icon: n?.icon },
                                iconClassName: td.DG,
                                withBackground: !0,
                            }),
                        (0, l.jsx)(r.E, {
                            variant: "body-md/medium",
                            color: "currentColor",
                            lineClamp: 1,
                            className: td.EF,
                            children: e.label,
                        }),
                        (0, l.jsx)(ta.A, { platforms: n?.platformAvailability }),
                    ],
                });
            },
            [w],
        ),
        R = s.useCallback((e) => e, []),
        T = s.useMemo(() => ({ ...f, threshold: te.Ht.rankings.CONTAINS, keys: ["label"] }), [f]),
        _ = s.useCallback((e) => (j || "" === e.trim() ? N.length : (0, te.Ht)(N, e, T).length), [j, N, T]),
        y = s.useCallback(
            (e) => {
                let n = e.target.value;
                ("" === u.trim() &&
                    "" !== n.trim() &&
                    c({
                        action: "GAME_SEARCH_SESSION_STARTED",
                        widgetEdited: t,
                        numCharacters: n.trim().length,
                        numResults: _(n),
                    }),
                    g(n),
                    (m.current = n));
            },
            [u, c, t, _],
        );
    return (0, l.jsx)(eu.Y, {
        ...d,
        onRequestOpen: () => {
            (c({ action: "PRESS_ADD_GAME", widgetEdited: t }), g(""), (m.current = ""));
        },
        onRequestClose: () => {
            (p(),
                c({
                    action: "GAME_SEARCH_SESSION_ENDED",
                    widgetEdited: t,
                    numCharacters: m.current.trim().length,
                    numResults: _(m.current),
                }));
        },
        renderPopout: (e) => {
            let { closePopout: t } = e;
            return (0, l.jsx)(eg.l, {
                className: td.C2,
                "aria-label": b.intl.string(b.t.uqw8wK),
                children: (0, l.jsxs)(tt.iS, {
                    selectionMode: "single",
                    value: null,
                    onSelectionChange: (e) => {
                        null != e && (C(e), t(), p());
                    },
                    options: N,
                    matchSorterOptions: T,
                    customMatchSorter: j ? R : void 0,
                    children: [
                        (0, l.jsx)(tt.a3, {
                            label: b.intl.string(b.t["5h0QOP"]),
                            hideLabel: !0,
                            placeholder: b.intl.string(b.t["5h0QOP"]),
                            autoFocus: !0,
                            onQueryChange: y,
                        }),
                        (0, l.jsx)(tt.X2, { maxVisibleItems: 7, renderListItem: S }),
                    ],
                }),
            });
        },
        children: (e) => a(e),
    });
}
function tc(e) {
    let { disabled: t, ...n } = e,
        i = s.useRef(null);
    return (0, l.jsx)(to, {
        targetElementRef: i,
        position: "bottom",
        align: "center",
        ...n,
        children: (e) =>
            (0, l.jsx)(P.m, {
                text: b.intl.string(b.t.PYyENc),
                asContainer: !0,
                ariaHidden: !0,
                children: (0, l.jsx)(L.K, {
                    buttonRef: i,
                    variant: "secondary",
                    size: "sm",
                    icon: D.PlusMediumIcon,
                    "aria-label": b.intl.string(b.t.PYyENc),
                    disabled: t,
                    ...e,
                }),
            }),
    });
}
function tu(e) {
    let t = s.useRef(null);
    return (0, l.jsx)(to, {
        targetElementRef: t,
        position: "right",
        align: "top",
        ...e,
        children: (e) =>
            (0, l.jsx)(d.D, {
                innerRef: t,
                className: td.cV,
                "aria-label": b.intl.string(b.t.PYyENc),
                ...e,
                children: (0, l.jsx)(ey.PlusLargeIcon, { color: "currentColor" }),
            }),
    });
}
var tg = n(61881);
let tm = s.createContext(null);
function tx(e) {
    let { widgetType: t, children: n } = e,
        a = (0, i.bG)([tg.A], () => {
            let e = tg.A.getPendingWidgets();
            if (null == e) return !1;
            let n = e.find((e) => e.type === t);
            if (null == n) return !1;
            let l = (0, K.cv)(t);
            return n.games.length > l;
        }),
        [r, d] = s.useState(a),
        o = s.useMemo(() => ({ expanded: r, setExpanded: d }), [r]);
    return (0, l.jsx)(tm.Provider, { value: o, children: n });
}
function tf() {
    let e = s.useContext(tm);
    if (null == e)
        throw Error("useGameWidgetExpandCollapse must be used within a GameWidgetExpandCollapseContextProvider");
    return e;
}
var th = n(67438);
function tI(e) {
    let { widget: t } = e,
        n = (0, K.cv)(t.type),
        i = 1 === n,
        a = i ? b.intl.string(b.t["3FdPBT"]) : b.intl.format(b.t.W8K2GH, { maxGames: n });
    return (0, l.jsxs)("div", {
        className: i ? th.O : th.k,
        children: [
            i && (0, l.jsx)(tu, { widget: t, widgetType: t.type }),
            (0, l.jsx)(r.E, { variant: "body-xs/normal", color: "text-subtle", children: a }),
        ],
    });
}
var tp = n(683071),
    tj = n(312252);
function tE(e) {
    let { widgetType: t, gameCount: n } = e,
        i = (0, K.cv)(t);
    return n <= i
        ? null
        : (0, l.jsx)("div", {
              className: tj.l,
              children: (0, l.jsx)(tp.w, {
                  type: "warning",
                  message: b.intl.formatToPlainString(b.t.Rv3wYq, { maxGames: i }),
                  role: "alert",
              }),
          });
}
var tA = n(132085),
    tb = n(192),
    tv = n(954165);
function tC(e) {
    let { onClick: t, expanded: n } = e;
    return (0, l.jsx)(d.D, {
        onClick: t,
        className: tv.x,
        "aria-expanded": n,
        children: (0, l.jsx)(r.E, {
            variant: "body-sm/medium",
            color: "none",
            children: n ? b.intl.string(b.t["6MwJo/"]) : b.intl.string(b.t.lBeKY2),
        }),
    });
}
var tN = n(148420);
function tw(e) {
    let { games: t, user: n, widgetType: i, ...a } = e,
        { registerItemRef: s, manageFocusOnDelete: r } = (0, eP.r)();
    return (0, l.jsx)("ul", {
        className: tN.h,
        children: t.map((e, t) =>
            (0, l.jsx)(
                "li",
                {
                    children: (0, l.jsx)(tA.A, {
                        index: t,
                        user: n,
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
    let { widgetType: t, allowEditing: n, disableInteraction: i = !1, games: a } = e,
        { getManageButtonForWidget: s } = (0, tb.r)(),
        r = s(t),
        { expanded: d, setExpanded: o } = tf(),
        c = d ? a : a.slice(0, 2),
        u = a.length > 2,
        g = (0, l.jsxs)(l.Fragment, {
            children: [
                (0, l.jsx)(tw, { ...e, games: c }),
                u && (0, l.jsx)(tC, { expanded: d, onClick: () => o((e) => !e) }),
            ],
        });
    return n && !i
        ? (0, l.jsxs)(l.Fragment, {
              children: [
                  (0, l.jsx)(tE, { widgetType: t, gameCount: a.length }),
                  (0, l.jsx)(eP.B, { emptyListFallbackRef: r, children: g }),
              ],
          })
        : g;
}
function tR(e) {
    let { user: t, widget: n, guildId: i, channelId: a, allowEditing: s, disableInteraction: r, ...d } = e;
    return (0, l.jsx)(Y.A, {
        userId: t.id,
        widget: n,
        allowEditing: s,
        disableInteraction: r,
        ...d,
        children:
            n.games.length > 0
                ? (0, l.jsx)(tS, {
                      user: t,
                      widgetType: n.type,
                      games: n.games,
                      guildId: i,
                      channelId: a,
                      allowEditing: s,
                      disableInteraction: r,
                  })
                : (0, l.jsx)(tI, { widget: n }),
    });
}
function tT(e) {
    let { user: t, widget: n, guildId: i, channelId: a, allowEditing: s, disableInteraction: r, ...d } = e,
        o = n.games[0];
    return (0, l.jsx)(Y.A, {
        userId: t.id,
        widget: n,
        allowEditing: s,
        disableInteraction: r,
        ...d,
        children:
            null != o
                ? (0, l.jsx)(tA.A, {
                      user: t,
                      widgetType: n.type,
                      game: o,
                      guildId: i,
                      channelId: a,
                      allowEditing: s,
                      disableInteraction: r,
                  })
                : (0, l.jsx)(tI, { widget: n }),
    });
}
var t_ = n(793693);
function ty(e) {
    let { games: t, renderGame: n } = e;
    return (0, l.jsx)("ul", {
        className: t_.V,
        children: t.map((e, t) => (0, l.jsx)("li", { children: n(e, t) }, e.gameId)),
    });
}
var tk = n(675816),
    tP = n(201438),
    tL = n(10974),
    tD = n(858808),
    tO = n(365611),
    tG = n(900850);
function tM(e) {
    let { index: t, widgetType: n, game: i, coverImageUrl: a, iconImageUrl: r, gameName: d, children: o } = e,
        { manageFocusOnReorder: c } = (0, eP.r)(),
        u = s.useRef(null);
    return (0, l.jsx)(ek.mG, {
        index: t,
        itemId: i.gameId,
        listType: n,
        itemType: "GAME_COVER",
        itemPreviewProps: { imageSrc: a, iconSrc: r, gameName: d, getWidth: () => u.current?.offsetWidth },
        "aria-label": b.intl.formatToPlainString(b.t["0dR3gw"], { positionNumber: t + 1 }),
        onReorder: (e, t) => (0, K.Un)(n, e, t),
        onEnd: () => c(i.gameId),
        className: tG.kL,
        dropBeforeClassName: tG.A,
        dropAfterClassName: tG.Ze,
        draggingClassName: tG.Id,
        children: (0, l.jsx)("div", { ref: u, className: tG.An, children: o }),
    });
}
function tF(e) {
    let {
            game: t,
            userId: n,
            widgetType: i,
            allowEditing: a,
            disableInteraction: s = !1,
            index: r,
            onRemoveGame: d,
            coverRef: o,
        } = e,
        { coverImageUrl: c, iconImageUrl: u, gameName: g, isLoading: m } = (0, tP.A)(t.gameId),
        { registerDragHandleRef: x } = (0, eP.r)(),
        f = a && !s,
        { isDragging: h } = (0, tk.V)((e) => ({ isDragging: e.isDragging() }));
    function I() {
        return (0, l.jsxs)(l.Fragment, {
            children: [
                (0, l.jsx)(tL.A, {
                    imageSrc: c,
                    iconSrc: u,
                    gameName: g,
                    gameId: t.gameId,
                    userId: n,
                    disableInteraction: s,
                    className: (null == c && null == u) || s ? void 0 : tO.iL,
                    hideTooltip: h,
                    coverRef: o,
                }),
                f && (0, l.jsx)(ek.jV, { buttonRef: x(t.gameId), className: tG.BU }),
                f && (0, l.jsx)(tD.A, { game: t, widgetType: i, className: tG.vS, onRemove: () => d?.(t.gameId) }),
            ],
        });
    }
    return m
        ? (0, l.jsx)("div", { className: tO.mD })
        : f
          ? (0, l.jsx)(tM, {
                widgetType: i,
                index: r ?? 0,
                game: t,
                coverImageUrl: c,
                iconImageUrl: u,
                gameName: g,
                children: I(),
            })
          : (0, l.jsx)("div", { className: tG.kL, children: I() });
}
function tU(e) {
    let { games: t, userId: n, widgetType: i, allowEditing: a, disableInteraction: s } = e,
        { registerItemRef: r, manageFocusOnDelete: d } = (0, eP.r)();
    return (0, l.jsx)(ty, {
        games: t,
        renderGame: (e, t) =>
            (0, l.jsx)(tF, {
                index: t,
                game: e,
                userId: n,
                widgetType: i,
                allowEditing: a,
                disableInteraction: s,
                coverRef: r(e.gameId),
                onRemoveGame: d,
            }),
    });
}
function tX(e) {
    let { widgetType: t, allowEditing: n, disableInteraction: i = !1, games: a } = e,
        { getManageButtonForWidget: s } = (0, tb.r)(),
        r = s(t),
        { expanded: d, setExpanded: o } = tf(),
        c = d ? a : a.slice(0, 8),
        u = a.length > 8,
        g = (0, l.jsxs)(l.Fragment, {
            children: [
                (0, l.jsx)(tU, { ...e, games: c }),
                u && (0, l.jsx)(tC, { expanded: d, onClick: () => o((e) => !e) }),
            ],
        });
    return n && !i
        ? (0, l.jsxs)(l.Fragment, {
              children: [
                  (0, l.jsx)(tE, { widgetType: t, gameCount: a.length }),
                  (0, l.jsx)(eP.B, { emptyListFallbackRef: r, children: g }),
              ],
          })
        : g;
}
function tH(e) {
    let { user: t, widget: n, guildId: i, channelId: a, allowEditing: s, disableInteraction: r, ...d } = e;
    return (0, l.jsx)(Y.A, {
        userId: t.id,
        widget: n,
        allowEditing: s,
        disableInteraction: r,
        ...d,
        children:
            n.games.length > 0
                ? (0, l.jsx)(tX, {
                      userId: t.id,
                      widgetType: n.type,
                      games: n.games,
                      guildId: i,
                      channelId: a,
                      allowEditing: s,
                      disableInteraction: r,
                  })
                : (0, l.jsx)(tI, { widget: n }),
    });
}
function tK(e) {
    let { user: t, widget: n, guildId: i, channelId: a, allowEditing: s, disableInteraction: r, ...d } = e;
    return (0, l.jsx)(Y.A, {
        userId: t.id,
        widget: n,
        allowEditing: s,
        disableInteraction: r,
        ...d,
        children:
            n.games.length > 0
                ? (0, l.jsx)(tX, {
                      userId: t.id,
                      widgetType: n.type,
                      games: n.games,
                      guildId: i,
                      channelId: a,
                      allowEditing: s,
                      disableInteraction: r,
                  })
                : (0, l.jsx)(tI, { widget: n }),
    });
}
var tW = n(646514),
    tV = n(875620);
function tB(e) {
    let { gameId: t, userId: n, onClick: a } = e,
        { coverImageUrl: s, iconImageUrl: r, gameName: o, isLoading: c } = (0, tP.A)(t),
        u = (0, i.bG)([tg.A], () => tg.A.suggestedFetchIsLoading),
        g = b.intl.formatToPlainString(b.t["3mb1s5"], { game: o });
    return c || u
        ? (0, l.jsx)("div", { className: tO.mD })
        : (0, l.jsx)(P.m, {
              text: g,
              ariaHidden: !0,
              children: (0, l.jsxs)(d.D, {
                  className: tV.c9,
                  onClick: a,
                  "aria-label": g,
                  children: [
                      (0, l.jsx)(tL.A, {
                          className: tV.Iv,
                          imageSrc: s,
                          iconSrc: r,
                          gameName: o,
                          gameId: t,
                          userId: n,
                          disableInteraction: !0,
                      }),
                      (0, l.jsx)(ey.PlusLargeIcon, { size: "md", className: tV.Xv, color: tW.A.colors.WHITE }),
                  ],
              }),
          });
}
function tY(e) {
    let { userId: t, widgetType: n, ...i } = e,
        { games: a, onAddGame: r } = (0, tr.S)(n),
        { setExpanded: d } = tf(),
        { trackUserProfileEditAction: o } = (0, H.NJ)(),
        c = s.useCallback(
            (e) => {
                (r(e),
                    d(!0),
                    (0, K.ew)({ widgetType: n, game: { gameId: e } }),
                    o({ action: "GAME_ADDED", gameId: e, widgetEdited: n }));
            },
            [r, n, o, d],
        );
    return (0, l.jsx)(eW.A, {
        ...i,
        children: (0, l.jsx)("ul", {
            className: tV.Vg,
            children: a.map((e) => {
                let { gameId: n } = e;
                return (0, l.jsx)("li", { children: (0, l.jsx)(tB, { onClick: () => c(n), userId: t, gameId: n }) }, n);
            }),
        }),
    });
}
var tz = n(870961);
function tq(e) {
    let { widget: t, ...n } = e;
    switch (t.type) {
        case y.x.FAVORITE_GAMES:
            return (0, l.jsx)(tT, { widget: t, ...n });
        case y.x.CURRENT_GAMES:
            return (0, l.jsx)(tR, { widget: t, ...n });
        case y.x.WANT_TO_PLAY_GAMES:
            return (0, l.jsx)(tK, { widget: t, ...n });
        case y.x.PLAYED_GAMES:
            return (0, l.jsx)(tH, { widget: t, ...n });
        default:
            return null;
    }
}
function tQ(e) {
    let { widget: t, user: n, allowEditing: i, disableInteraction: a, ...r } = e,
        { setExpanded: d } = tf(),
        { shouldShowSuggestions: o, handleDismissSuggestions: c } = (function (e) {
            let [t, n] = s.useState(!1),
                l = V(e.type),
                i = (0, K.uA)(e);
            return {
                shouldShowSuggestions: !l && !t && !i,
                handleDismissSuggestions: s.useCallback(() => {
                    n(!0);
                }, []),
            };
        })(t),
        u = i && !a,
        g = u && o,
        m = (0, K.L)(t),
        x = (0, K.FM)(t, { showEditingControls: u }),
        f = (0, K.uA)(t),
        h = 1 === (0, K.cv)(t.type);
    return (0, l.jsx)(tq, {
        widget: t,
        user: n,
        allowEditing: i,
        disableInteraction: a,
        headerTitle: m,
        headerSubtitle: x,
        headerActionButtons:
            u && !h
                ? [
                      (0, l.jsx)(
                          tc,
                          { disabled: f, widgetType: t.type, widget: t, onAddGame: () => d(!0) },
                          `${t.type}-browse-games-popout`,
                      ),
                  ]
                : void 0,
        trailingContent: g && (0, l.jsx)(tY, { userId: n.id, widgetType: t.type, onDismiss: c, className: tz.r }),
        ...r,
    });
}
function tJ(e) {
    let { widget: t, ...n } = e;
    return (0, l.jsx)(tx, { widgetType: t.type, children: (0, l.jsx)(tQ, { widget: t, ...n }) });
}
function t$(e) {
    let { widget: t, ...n } = e;
    return (0, i.bG)([a.A], () => a.A.getApplication(t.applicationId)?.conjureProjectId != null, [t.applicationId]) &&
        !0 !== n.disableInteraction
        ? (0, l.jsx)(T.A, {
              widget: t,
              ...n,
              className: C,
              trailingContent: (0, l.jsx)(N, {
                  user: n.user,
                  applicationId: t.applicationId,
                  guildId: n.guildId ?? null,
              }),
          })
        : (0, l.jsx)(T.A, { widget: t, ...n });
}
function tZ(e) {
    let { widget: t, ...n } = e;
    return t instanceof w.R
        ? (0, l.jsx)(t$, { widget: t, ...n })
        : (0, R.fu)(t)
          ? (0, l.jsx)(tJ, { widget: t, ...n })
          : t instanceof S.kM
            ? (0, l.jsx)(e4, { widget: t, ...n })
            : null;
}
