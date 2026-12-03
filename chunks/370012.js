n.d(t, { A: () => Z });
var l = n(477900),
    i = n(582128),
    r = n(855986),
    s = n(654107),
    a = n(652896),
    o = n(40056),
    u = n(623485),
    c = n(616356),
    d = n(495867),
    m = n(287809),
    p = n(174100),
    g = n(310685),
    f = n(721326),
    A = n(317097),
    h = n(22231),
    x = n(789645),
    v = n(265872),
    E = n(866665),
    C = n(408278),
    j = n(581925),
    I = n(79800),
    S = n(123292),
    b = n(43990),
    y = n(775602),
    _ = n(734057),
    N = n(562153),
    w = n(382730),
    R = n(466754),
    k = n(554146),
    T = n(43105),
    D = n(263775),
    L = n(461782),
    M = n(49999),
    O = n(461571),
    P = n(792996),
    G = n(507551);
let V = k.M.STREAM_DRAWING_VIEWER_EDUCATION_POPOVER,
    F = "stream-drawing-education";
function H(e) {
    let { streamKey: t, targetElementRef: n, disabled: s, children: o } = e,
        { ownerId: u } = (0, a.Iy)(t),
        d = (0, p.BC)(t),
        g = (0, r.bG)(
            [m.default, c.A, R.A],
            () => {
                let e = m.default.getCurrentUser()?.id;
                return null != e && e !== u && c.A.getViewerIds(t).includes(e) && R.A.isStreamDrawingAllowed(t);
            },
            [t, u],
        ),
        f = i.useContext(L.vG),
        { onPreventIdle: A, onAllowIdle: h } = i.useContext(L.k3),
        [x, v] = (0, D.kn)(d && g && !f && !s ? [V] : [], {
            groupName: M.m.MAIN_VIEW_TOOLTIPS,
            bypassAutoDismiss: !0,
            deduplicateImpressions: !0,
        }),
        E = x === V;
    return (
        i.useEffect(() => {
            if (E) return (A(F), () => h(F));
        }, [E, A, h]),
        i.useEffect(() => {
            let e = n.current;
            if (!E || null == e) return;
            let t = () => v(M.i.INDIRECT_ACTION);
            return (e.addEventListener("click", t, !0), () => e.removeEventListener("click", t, !0));
        }, [E, v, n]),
        (0, l.jsxs)(l.Fragment, {
            children: [
                o(E),
                E
                    ? (0, l.jsx)(T.A, {
                          targetElementRef: n,
                          position: "top",
                          alignmentStrategy: "trigger-center",
                          title: P.intl.string(O.default.SdXXOA),
                          body: P.intl.string(O.default.RIanNU),
                          badge: "new",
                          graphic: { type: "image", src: G.A },
                          onRequestClose: (e) => {
                              ("user:explicit" === e || "user:escape" === e) && v(M.i.USER_DISMISS);
                          },
                      })
                    : null,
            ],
        })
    );
}
var U = n(307731),
    z = n(269049);
let W = i.lazy(() => Promise.resolve().then(n.bind(n, 279548)));
function $(e) {
    return (0, l.jsxs)("span", {
        className: z.N$,
        children: [(0, l.jsx)(h.PencilIcon, { ...e }), (0, l.jsx)("span", { className: z.OE, "aria-hidden": !0 })],
    });
}
function B(e) {
    return (0, l.jsxs)("span", {
        className: z.u7,
        "aria-hidden": !0,
        children: [
            (0, l.jsx)("span", { className: z.kI, children: (0, l.jsx)(h.PencilIcon, { ...e }) }),
            (0, l.jsx)("span", { className: z.N_, children: (0, l.jsx)(x.XSmallIcon, { ...e }) }),
        ],
    });
}
function K(e) {
    let {
        buttonRef: t,
        icon: n,
        label: i,
        selected: r,
        disabled: s,
        expanded: a,
        pickerOpen: o,
        showTooltip: u,
        renderPopout: c,
        onRequestClose: d,
        onOpenPicker: m,
        onClick: p,
    } = e;
    return (0, l.jsx)(v.Y, {
        targetElementRef: t,
        shouldShow: o,
        onRequestClose: d,
        position: "top",
        align: "center",
        renderPopout: c,
        children: () =>
            (0, l.jsx)(E.m, {
                shouldShow: u,
                delay: 150,
                text: i,
                asContainer: !0,
                children: (0, l.jsx)(C.K, {
                    buttonRef: t,
                    icon: n,
                    size: "sm",
                    disabled: s,
                    tabIndex: a ? 0 : -1,
                    variant: r ? "overlay-primary" : "overlay-secondary",
                    "aria-pressed": r,
                    "aria-expanded": o,
                    "aria-haspopup": "dialog",
                    "aria-label": i,
                    onContextMenu: (e) => {
                        (e.preventDefault(), e.stopPropagation(), m());
                    },
                    onClick: p,
                }),
            }),
    });
}
function Y(e) {
    let { streamKey: t, connection: n, avatarColor: s, disabled: o = !1, zoomed: u = !1, disallowed: c = !1 } = e,
        d = (0, r.bG)([R.A], () => R.A.getActiveStreamKey() === t),
        {
            rootRef: p,
            entryRef: g,
            id: h,
            picker: x,
            setPicker: v,
            expanded: k,
            close: T,
            resetCollapse: D,
            onFocus: M,
            onBlur: G,
            onEscape: V,
            onEntryPointerDown: F,
            onEntryPointerCancel: Y,
            onEntryClick: X,
        } = (function (e) {
            let { pressed: t, disabled: n, onToggleMode: l } = e,
                [r, s] = i.useState(t),
                [a, o] = i.useState(t),
                [u, c] = i.useState(null),
                [d, m] = i.useState(!1),
                [p, g] = i.useState(!1),
                [f, A] = i.useReducer((e) => e + 1, 0);
            r !== t && (s(t), o(t), c(null));
            let h = i.useRef(null),
                x = i.useRef(null),
                v = i.useRef(y.Ay.keyboardModeEnabled),
                E = i.useRef(!1),
                C = i.useRef(!1),
                j = i.useId(),
                { onPreventIdle: I, onAllowIdle: S } = i.useContext(L.k3),
                b = t && (a || null != u) && !n,
                _ = d || p || null != u,
                N = i.useCallback(() => c(null), []);
            return (
                i.useEffect(() => {
                    if (!b || _) return;
                    let e = window.setTimeout(() => o(!1), 1500);
                    return () => window.clearTimeout(e);
                }, [b, _, f]),
                i.useEffect(() => {
                    let e = h.current;
                    if (null == e) return;
                    let l = e.ownerDocument,
                        i = l.defaultView;
                    function r(e) {
                        "touch" !== e.pointerType && (m(!0), t && !n && o(!0));
                    }
                    function s() {
                        m(!1);
                    }
                    function a(t) {
                        e.contains(t.target) || m(!1);
                    }
                    function u(e) {
                        ((v.current = !1), g(!1), a(e));
                    }
                    function c(t) {
                        !t.altKey &&
                            !t.ctrlKey &&
                            !t.metaKey &&
                            [
                                "Tab",
                                "ArrowLeft",
                                "ArrowRight",
                                "ArrowUp",
                                "ArrowDown",
                                "Home",
                                "End",
                                "Enter",
                                " ",
                                "Escape",
                            ].includes(t.key) &&
                            ((v.current = !0), g(e.contains(l.activeElement)));
                    }
                    function d() {
                        (m(!1), g(!1));
                    }
                    return (
                        e.addEventListener("pointerenter", r),
                        e.addEventListener("pointerleave", s),
                        l.addEventListener("pointerdown", u, !0),
                        l.addEventListener("keydown", c, !0),
                        l.addEventListener("pointerover", a, !0),
                        l.addEventListener("gotpointercapture", a, !0),
                        i?.addEventListener("blur", d),
                        () => {
                            (e.removeEventListener("pointerenter", r),
                                e.removeEventListener("pointerleave", s),
                                l.removeEventListener("pointerdown", u, !0),
                                l.removeEventListener("keydown", c, !0),
                                l.removeEventListener("pointerover", a, !0),
                                l.removeEventListener("gotpointercapture", a, !0),
                                i?.removeEventListener("blur", d));
                        }
                    );
                }, [t, n]),
                i.useEffect(() => {
                    if (!d) return;
                    let e = `stream-drawing-hover-${j}`;
                    return (I(e), () => S(e));
                }, [d, j, I, S]),
                i.useEffect(() => {
                    if (!b) return;
                    let e = `stream-drawing-${j}`;
                    return (I(e), () => S(e));
                }, [b, j, I, S]),
                {
                    rootRef: h,
                    entryRef: x,
                    id: j,
                    picker: u,
                    setPicker: c,
                    expanded: b,
                    close: N,
                    resetCollapse: A,
                    onFocus(e) {
                        let n = v.current && e.currentTarget.contains(e.target);
                        (g(n), n && t && !E.current && o(!0));
                    },
                    onBlur(e) {
                        g(v.current && e.currentTarget.contains(e.relatedTarget));
                    },
                    onEscape: (e) =>
                        "Escape" === e.key &&
                        !!t &&
                        (e.preventDefault(),
                        e.stopPropagation(),
                        null != u ? N() : (b || l(), o(!1), (E.current = !0), x.current?.focus(), (E.current = !1)),
                        !0),
                    onEntryPointerDown() {
                        C.current = t && !b;
                    },
                    onEntryPointerCancel() {
                        C.current = !1;
                    },
                    onEntryClick() {
                        N();
                        let e = C.current;
                        ((C.current = !1), t && (!b || e) ? (o(!0), A()) : (o(!t), l()));
                    },
                }
            );
        })({ pressed: d, disabled: o, onToggleMode: () => (0, f.WX)(t) }),
        Z = i.useRef(null),
        Q = i.useRef(null),
        { guildId: q, channelId: J, ownerId: ee } = (0, a.Iy)(t),
        et = (0, r.bG)([m.default], () => m.default.getUser(ee), [ee]),
        en = N.Ay.useName(q, J, et),
        el = (0, r.bG)([_.A], () => _.A.getChannel(J), [J]),
        ei = (0, r.bG)([R.A], () => R.A.getSelectedTool()),
        er = (0, r.bG)([R.A], () => R.A.getEmoji()),
        es = (0, r.bG)([R.A], () => R.A.getColor()),
        ea = null == es ? s : (0, A.Hl)(es),
        eo = O.default.SdXXOA;
    (d && (eo = O.default.InWDv7), k && (eo = O.default.EqYF6z));
    let eu = P.intl.string(eo),
        ec = eu;
    (o && (ec = P.intl.string(u ? O.default["98MNI1"] : O.default.vql1fM)),
        c && (ec = P.intl.formatToPlainString(O.default.MNzZ94, { username: en })));
    let ed = (0, r.bG)([y.Ay], () => y.Ay.useReducedMotion),
        em = P.intl.string(O.default.maGwHF),
        ep = P.intl.string(O.default["7haKYj"]),
        eg = i.useMemo(() => {
            let e = (0, w.W)(er, !ed);
            return null == e
                ? j.StampIcon
                : function () {
                      return (0, l.jsx)("img", { src: e, className: z.M7, alt: "" });
                  };
        }, [er, ed]);
    function ef(e, l) {
        d && !o && null != n && (0, f.cW)(t, { tool: e, ...(null == l ? {} : { emoji: l }) });
    }
    return (
        i.useLayoutEffect(() => {
            p.current?.style.setProperty("--custom-stream-drawing-stroke-color", ea);
        }, [p, ea]),
        (0, l.jsxs)("div", {
            ref: p,
            role: "toolbar",
            "aria-label": P.intl.string(O.default.SdXXOA),
            className: z.ne,
            "data-expanded": k,
            onFocus: M,
            onBlur: G,
            onClickCapture: D,
            onClick: (e) => e.stopPropagation(),
            onPointerDown: (e) => {
                0 === e.button && e.stopPropagation();
            },
            onPointerUp: (e) => e.stopPropagation(),
            onMouseDown: (e) => {
                0 === e.button && e.stopPropagation();
            },
            onMouseUp: (e) => {
                e.currentTarget.contains(e.target) && e.stopPropagation();
            },
            onDoubleClick: (e) => e.stopPropagation(),
            onKeyDown: (e) => {
                if (V(e)) return;
                let t = [Z.current, Q.current, g.current].filter((e) => null != e && !e.disabled && -1 !== e.tabIndex),
                    n = t.indexOf(e.target);
                if (n < 0) return;
                let l = 0;
                if (
                    ("ArrowLeft" === e.key && (l = -1),
                    "ArrowRight" === e.key && (l = 1),
                    0 === l && "Home" !== e.key && "End" !== e.key)
                )
                    return;
                (e.preventDefault(), e.stopPropagation());
                let i = (n + l + t.length) % t.length;
                ("Home" === e.key && (i = 0), "End" === e.key && (i = t.length - 1), t[i]?.focus());
            },
            children: [
                (0, l.jsxs)("div", {
                    id: `${h}-tools`,
                    className: z.Yl,
                    "data-expanded": k,
                    "aria-hidden": !k,
                    children: [
                        (0, l.jsx)(K, {
                            buttonRef: Z,
                            icon: $,
                            label: em,
                            selected: d && "pencil" === ei,
                            disabled: o || null == n,
                            expanded: k,
                            pickerOpen: "color" === x,
                            showTooltip: k && null == x,
                            onRequestClose: T,
                            onOpenPicker: () => {
                                (ef("pencil"), v("color"));
                            },
                            renderPopout: () =>
                                (0, l.jsx)(I.H7, {
                                    value: (0, A.LX)(ea),
                                    onChange: (e) => {
                                        null != n && (0, f.cW)(t, { color: e });
                                    },
                                    footer: (0, l.jsxs)("div", {
                                        className: z.XR,
                                        children: [
                                            (0, l.jsx)(S.Q, {
                                                text: P.intl.string(O.default.Fr1ZLG),
                                                onClick: (e) => {
                                                    (e.stopPropagation(), null != n && (0, f.cW)(t, { color: void 0 }));
                                                },
                                            }),
                                            (0, l.jsx)(b.$, {
                                                text: P.intl.string(O.default["3Kpyww"]),
                                                size: "sm",
                                                variant: "primary",
                                                onClick: (e) => {
                                                    (e.stopPropagation(), T());
                                                },
                                            }),
                                        ],
                                    }),
                                }),
                            onClick: (e) => {
                                (e.stopPropagation(),
                                    "pencil" !== ei ? (ef("pencil"), T()) : v("color" === x ? null : "color"));
                            },
                        }),
                        (0, l.jsx)(K, {
                            buttonRef: Q,
                            icon: eg,
                            label: ep,
                            selected: d && "stamp" === ei,
                            disabled: o || null == n,
                            expanded: k,
                            pickerOpen: "emoji" === x,
                            showTooltip: k && null == x,
                            onRequestClose: T,
                            onOpenPicker: () => {
                                (ef("stamp"), v("emoji"));
                            },
                            renderPopout: () =>
                                (0, l.jsx)(i.Suspense, {
                                    fallback: null,
                                    children: (0, l.jsx)(W, {
                                        channel: el,
                                        guildId: q ?? void 0,
                                        pickerIntention: U.EmojiIntention.CHAT,
                                        closePopout: T,
                                        onSelectEmoji: (e) => {
                                            let { emoji: t } = e;
                                            null != t &&
                                                (ef(
                                                    "stamp",
                                                    null != t.id
                                                        ? { id: t.id, animated: t.animated ?? !1 }
                                                        : { unicode: t.surrogates },
                                                ),
                                                T());
                                        },
                                    }),
                                }),
                            onClick: (e) => {
                                (e.stopPropagation(),
                                    null == er
                                        ? v("emoji" === x ? null : "emoji")
                                        : "stamp" !== ei
                                          ? (ef("stamp"), T())
                                          : v("emoji" === x ? null : "emoji"));
                            },
                        }),
                    ],
                }),
                (0, l.jsx)(H, {
                    streamKey: t,
                    targetElementRef: g,
                    disabled: o || null == n || null != x || d,
                    children: (e) =>
                        (0, l.jsx)(E.m, {
                            text: ec,
                            position: "top",
                            delay: 150,
                            shouldShow: null == x && !e,
                            ariaHidden: !o,
                            asContainer: !0,
                            children: (0, l.jsx)(C.K, {
                                buttonRef: g,
                                icon: B,
                                size: "sm",
                                variant: d ? "overlay-primary" : "overlay-secondary",
                                disabled: o,
                                "aria-pressed": d,
                                "aria-expanded": k,
                                "aria-controls": `${h}-tools`,
                                "aria-label": eu,
                                onPointerDown: F,
                                onPointerCancel: Y,
                                onClick: (e) => {
                                    (e.stopPropagation(), X());
                                },
                            }),
                        }),
                }),
            ],
        })
    );
}
var X = n(652215);
function Z(e) {
    let { streamKey: t } = e,
        { zoomLevel: n, minZoom: A } = i.useContext(o.e9),
        h = n > A,
        x = (0, g.TC)((0, a.Iy)(t).channelId, "FocusedStreamTile"),
        v = (0, p.BC)(t),
        E = (0, r.bG)([R.A], () => R.A.isStreamDrawingAllowed(t), [t]),
        C = x && v,
        j = (0, r.bG)(
            [c.A],
            () => {
                let e = c.A.getActiveStreamForStreamKey(t);
                return null != e && e.state !== X.XYD.ENDED && e.state !== X.XYD.FAILED;
            },
            [t],
        ),
        I = (0, r.bG)([u.A], () => null != u.A.getGuestStreamKey()),
        S = (0, r.bG)([d.A], () => d.A.getRTCConnection()),
        b = (0, r.bG)([m.default], () => m.default.getCurrentUser()),
        y = (0, s.Ay)(b?.getAvatarURL(null, 80), "#ffffff", !1);
    return (i.useEffect(() => {
        function e() {
            R.A.getActiveStreamKey() === t && (0, f.w3)(null);
        }
        return ((C && j && !h && E) || e(), e);
    }, [C, j, t, h, E]),
    C && j)
        ? (0, l.jsx)(
              Y,
              {
                  streamKey: t,
                  connection: S ?? null,
                  avatarColor: y,
                  disabled: I || h || !E,
                  zoomed: h,
                  disallowed: !E,
              },
              I || h || !E ? "disabled" : "enabled",
          )
        : null;
}
