var t = l(477900),
    r = l(582128),
    o = l(503698),
    a = l.n(o),
    s = l(621466),
    u = l(265872),
    i = l(331322),
    d = l(534514),
    c = l(834730),
    v = l(627363),
    m = l(421773),
    f = l(499466),
    j = l(537129),
    g = l(104299),
    x = l(957084),
    p = l(316980),
    h = l(613756),
    C = l(827656),
    A = l(41799);
function E(e) {
    let {
            applicationId: n,
            guildId: l,
            targetElementRef: r,
            isHovered: o,
            isPointerOver: a,
            cardRef: s,
            onCardEnter: i,
            onCardLeave: d,
            onClose: c,
            position: m,
            spacing: f,
        } = e,
        j = (0, v.YY)(n).data,
        g = j?.conjureProjectId != null ? j : null,
        { creator: x, remixProject: h, editProject: C, isSettled: A } = (0, p.A)(g, l, a || o),
        E = o && null != g;
    return (0, t.jsx)(u.Y, {
        targetElementRef: r,
        position: m,
        animationPosition: "top",
        spacing: f,
        shouldShow: E,
        onRequestClose: c,
        renderPopout: () =>
            null != g
                ? (0, t.jsx)(b, {
                      application: g,
                      creator: x,
                      remixProject: h,
                      editProject: C,
                      showFooter: !(A && null == x),
                      guildId: l,
                      cardRef: s,
                      onMouseEnter: i,
                      onMouseLeave: d,
                      onClose: c,
                  })
                : null,
        children: () => null,
    });
}
function I(e) {
    e.stopPropagation();
}
function b(e) {
    let {
            application: n,
            creator: l,
            remixProject: o,
            editProject: s,
            showFooter: u,
            guildId: v,
            cardRef: m,
            onMouseEnter: f,
            onMouseLeave: j,
            onClose: p,
        } = e,
        E = n.getIconURL(96),
        [b, P] = r.useState(null),
        L = n.getCoverImageURL(720),
        k = L !== b ? L : null,
        H = n.description?.trim();
    return (0, t.jsxs)("div", {
        ref: m,
        className: A.Nr,
        onMouseEnter: f,
        onMouseLeave: j,
        onClick: I,
        onMouseDown: I,
        onContextMenu: I,
        children: [
            null != k ? (0, t.jsx)("img", { alt: "", src: k, className: A.Iv, onError: () => P(k) }) : null,
            (0, t.jsxs)("div", {
                className: a()(A.Qs, { [A.DU]: null != k }),
                children: [
                    null != E
                        ? (0, t.jsx)("img", { alt: "", src: E, className: a()(A.Kk, A.Dp) })
                        : (0, t.jsx)(g.A, { applicationId: n.id, name: n.name, glyphSize: 20, className: A.Kk }),
                    (0, t.jsxs)(i.B, {
                        gap: 8,
                        children: [
                            (0, t.jsx)(x.A, {
                                projectId: n.conjureProjectId,
                                children: (0, t.jsx)(d.D, {
                                    variant: "heading-lg/medium",
                                    color: "text-strong",
                                    lineClamp: 1,
                                    children: n.name,
                                }),
                            }),
                            null != H && H.length > 0
                                ? (0, t.jsx)(c.E, {
                                      variant: "body-sm/normal",
                                      color: "text-subtle",
                                      lineClamp: 3,
                                      children: H,
                                  })
                                : null,
                        ],
                    }),
                    (0, t.jsx)(h.A, { applicationId: n.id, remixProject: o, editProject: s, guildId: v, onClose: p }),
                ],
            }),
            u ? (0, t.jsx)(C.A, { creator: l, guildId: v, onClose: p }) : null,
        ],
    });
}
l.d(
    n,
    {},
    {
        A: function (e) {
            let { applicationId: n, guildId: l, targetElementRef: o, disabled: a = !1, openOnFocus: u = !1, ...i } = e,
                {
                    isHovered: d,
                    setIsHovered: c,
                    onMouseEnter: v,
                    onMouseLeave: g,
                    cancelTimers: x,
                } = (0, m.A)(500, 150),
                [p, h] = r.useState(!1),
                [C, A] = r.useState(!1),
                I = r.useRef(null),
                b = r.useRef({ targetHovered: !1, targetFocused: !1, cardHovered: !1 }),
                P = (0, f.m0)({ guildId: l ?? void 0, location: "ConjureAppHoverCard" });
            r.useEffect(() => {
                P && (0, j.A)(n);
            }, [P, n]);
            let L = r.useCallback(() => {
                    ((b.current = { targetHovered: !1, targetFocused: !1, cardHovered: !1 }), x(), c(!1), A(!1));
                }, [x, c]),
                k = r.useCallback(
                    (e, n) => {
                        let l = b.current;
                        ((l[e] = n),
                            A(l.targetHovered || l.targetFocused || l.cardHovered),
                            n ? v() : l.targetHovered || l.targetFocused || l.cardHovered || g());
                    },
                    [v, g],
                );
            r.useEffect(() => {
                let e = o.current;
                if (!a && null != e)
                    return (
                        e.addEventListener("mouseenter", n),
                        e.addEventListener("mouseleave", l),
                        e.addEventListener("mousedown", L),
                        u && (e.addEventListener("focus", t), e.addEventListener("blur", r)),
                        () => {
                            (e.removeEventListener("mouseenter", n),
                                e.removeEventListener("mouseleave", l),
                                e.removeEventListener("mousedown", L),
                                e.removeEventListener("focus", t),
                                e.removeEventListener("blur", r),
                                L());
                        }
                    );
                function n() {
                    (h(!0), k("targetHovered", !0));
                }
                function l(e) {
                    if ((0, s.vq)(e.relatedTarget, Node) && I.current?.contains(e.relatedTarget) === !0) {
                        b.current.targetHovered = !1;
                        return;
                    }
                    k("targetHovered", !1);
                }
                function t() {
                    e?.matches(":focus-visible") === !0 && (h(!0), k("targetFocused", !0));
                }
                function r() {
                    k("targetFocused", !1);
                }
            }, [a, u, o, k, L]);
            let H = r.useCallback(() => k("cardHovered", !0), [k]),
                y = r.useCallback(() => k("cardHovered", !1), [k]);
            return p
                ? (0, t.jsx)(E, {
                      ...i,
                      applicationId: n,
                      guildId: l ?? null,
                      targetElementRef: o,
                      isHovered: d,
                      isPointerOver: C,
                      cardRef: I,
                      onCardEnter: H,
                      onCardLeave: y,
                      onClose: L,
                  })
                : null;
        },
    },
);
