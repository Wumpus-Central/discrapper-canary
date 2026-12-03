var r = t(477900),
    o = t(582128),
    l = t(503698),
    a = t.n(l),
    s = t(621466);
if (221552 == t.j) var i = t(265872);
var d = t(331322),
    u = t(534514),
    c = t(834730),
    v = t(627363),
    m = t(421773),
    g = t(499466),
    j = t(537129),
    p = t(104299),
    x = t(957084),
    f = t(416733),
    h = t(542464),
    C = t(827656),
    E = t(41799);
function I(e) {
    let {
            applicationId: n,
            guildId: t,
            targetElementRef: o,
            isHovered: l,
            isPointerOver: a,
            cardRef: s,
            onCardEnter: d,
            onCardLeave: u,
            onClose: c,
            position: m,
            spacing: g,
        } = e,
        j = (0, v.YY)(n).data,
        p = j?.conjureProjectId != null ? j : null,
        { creator: x, remixProject: h, editProject: C, isSettled: E } = (0, f.A)(p, t, a || l),
        I = l && null != p;
    return (0, r.jsx)(i.Y, {
        targetElementRef: o,
        position: m,
        animationPosition: "top",
        spacing: g,
        shouldShow: I,
        onRequestClose: c,
        renderPopout: () =>
            null != p
                ? (0, r.jsx)(H, {
                      application: p,
                      creator: x,
                      remixProject: h,
                      editProject: C,
                      showFooter: !(E && null == x),
                      isLoading: !E,
                      guildId: t,
                      cardRef: s,
                      onMouseEnter: d,
                      onMouseLeave: u,
                      onClose: c,
                  })
                : null,
        children: () => null,
    });
}
function L(e) {
    e.stopPropagation();
}
function H(e) {
    let {
            application: n,
            creator: t,
            remixProject: l,
            editProject: s,
            showFooter: i,
            isLoading: v,
            guildId: m,
            linkRemix: g,
            inModal: j = !1,
            cardRef: f,
            onMouseEnter: I,
            onMouseLeave: H,
            onClose: k,
        } = e,
        b = n.getIconURL(96),
        [P, R] = o.useState(null),
        A = n.getCoverImageURL(720),
        N = A !== P ? A : null,
        w = n.description?.trim();
    return (0, r.jsxs)("div", {
        ref: f,
        className: a()(E.Nr, { [E.nR]: j }),
        onMouseEnter: I,
        onMouseLeave: H,
        onClick: L,
        onMouseDown: L,
        onContextMenu: L,
        children: [
            null != N ? (0, r.jsx)("img", { alt: "", src: N, className: E.Iv, onError: () => R(N) }) : null,
            (0, r.jsxs)("div", {
                className: a()(E.Qs, { [E.DU]: null != N }),
                children: [
                    null != b
                        ? (0, r.jsx)("img", { alt: "", src: b, className: a()(E.Kk, E.Dp) })
                        : (0, r.jsx)(p.A, { applicationId: n.id, name: n.name, glyphSize: 20, className: E.Kk }),
                    (0, r.jsxs)(d.B, {
                        gap: 8,
                        children: [
                            (0, r.jsx)(x.A, {
                                projectId: n.conjureProjectId,
                                children: (0, r.jsx)(u.D, {
                                    variant: "heading-lg/medium",
                                    color: "text-strong",
                                    lineClamp: 1,
                                    children: n.name,
                                }),
                            }),
                            null != w && w.length > 0
                                ? (0, r.jsx)(c.E, {
                                      className: E.h_,
                                      variant: "body-sm/normal",
                                      color: "text-subtle",
                                      lineClamp: j ? void 0 : 3,
                                      children: w,
                                  })
                                : null,
                        ],
                    }),
                    (0, r.jsx)(h.A, {
                        applicationId: n.id,
                        remixProject: l,
                        editProject: s,
                        guildId: m,
                        linkRemix: g,
                        isLoading: v,
                        onClose: k,
                    }),
                ],
            }),
            i ? (0, r.jsx)(C.A, { creator: t, guildId: m, onClose: k }) : null,
        ],
    });
}
t.d(
    n,
    {},
    {
        A: function (e) {
            let { applicationId: n, guildId: t, targetElementRef: l, disabled: a = !1, openOnFocus: i = !1, ...d } = e,
                {
                    isHovered: u,
                    setIsHovered: c,
                    onMouseEnter: v,
                    onMouseLeave: p,
                    cancelTimers: x,
                } = (0, m.A)(500, 150),
                [f, h] = o.useState(!1),
                [C, E] = o.useState(!1),
                L = o.useRef(null),
                H = o.useRef({ targetHovered: !1, targetFocused: !1, cardHovered: !1 }),
                k = (0, g.m0)({ guildId: t ?? void 0, location: "ConjureAppHoverCard" });
            o.useEffect(() => {
                k && (0, j.A)(n);
            }, [k, n]);
            let b = o.useCallback(() => {
                    ((H.current = { targetHovered: !1, targetFocused: !1, cardHovered: !1 }), x(), c(!1), E(!1));
                }, [x, c]),
                P = o.useCallback(
                    (e, n) => {
                        let t = H.current;
                        ((t[e] = n),
                            E(t.targetHovered || t.targetFocused || t.cardHovered),
                            n ? v() : t.targetHovered || t.targetFocused || t.cardHovered || p());
                    },
                    [v, p],
                );
            o.useEffect(() => {
                let e = l.current;
                if (!a && null != e)
                    return (
                        e.addEventListener("mouseenter", n),
                        e.addEventListener("mouseleave", t),
                        e.addEventListener("mousedown", b),
                        i && (e.addEventListener("focus", r), e.addEventListener("blur", o)),
                        () => {
                            (e.removeEventListener("mouseenter", n),
                                e.removeEventListener("mouseleave", t),
                                e.removeEventListener("mousedown", b),
                                e.removeEventListener("focus", r),
                                e.removeEventListener("blur", o),
                                b());
                        }
                    );
                function n() {
                    (h(!0), P("targetHovered", !0));
                }
                function t(e) {
                    if ((0, s.vq)(e.relatedTarget, Node) && L.current?.contains(e.relatedTarget) === !0) {
                        H.current.targetHovered = !1;
                        return;
                    }
                    P("targetHovered", !1);
                }
                function r() {
                    e?.matches(":focus-visible") === !0 && (h(!0), P("targetFocused", !0));
                }
                function o() {
                    P("targetFocused", !1);
                }
            }, [a, i, l, P, b]);
            let R = o.useCallback(() => P("cardHovered", !0), [P]),
                A = o.useCallback(() => P("cardHovered", !1), [P]);
            return f
                ? (0, r.jsx)(I, {
                      ...d,
                      applicationId: n,
                      guildId: t ?? null,
                      targetElementRef: l,
                      isHovered: u,
                      isPointerOver: C,
                      cardRef: L,
                      onCardEnter: R,
                      onCardLeave: A,
                      onClose: b,
                  })
                : null;
        },
        s: H,
    },
);
