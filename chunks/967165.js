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
            canAccessConjure: o,
            targetElementRef: l,
            isHovered: a,
            isPointerOver: s,
            cardRef: d,
            onCardEnter: u,
            onCardLeave: c,
            onClose: m,
            position: g,
            spacing: j,
        } = e,
        p = (0, v.YY)(n).data,
        x = p?.conjureProjectId != null ? p : null,
        { creator: h, remixProject: C, editProject: E, isSettled: I } = (0, f.A)(x, t, o && (s || a)),
        L = a && null != x;
    return (0, r.jsx)(i.Y, {
        targetElementRef: l,
        position: g,
        animationPosition: "top",
        spacing: j,
        shouldShow: L,
        onRequestClose: m,
        renderPopout: () =>
            null != x
                ? (0, r.jsx)(H, {
                      application: x,
                      creator: h,
                      remixProject: C,
                      editProject: E,
                      showFooter: o && !(I && null == h),
                      showActions: o,
                      isLoading: !I,
                      guildId: t,
                      cardRef: d,
                      onMouseEnter: u,
                      onMouseLeave: c,
                      onClose: m,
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
            showActions: v = !0,
            isLoading: m,
            guildId: g,
            linkRemix: j,
            inModal: f = !1,
            cardRef: I,
            onMouseEnter: H,
            onMouseLeave: k,
            onClose: b,
        } = e,
        A = n.getIconURL(96),
        [P, R] = o.useState(null),
        N = n.getCoverImageURL(720),
        w = N !== P ? N : null,
        F = n.description?.trim();
    return (0, r.jsxs)("div", {
        ref: I,
        className: a()(E.Nr, { [E.nR]: f }),
        onMouseEnter: H,
        onMouseLeave: k,
        onClick: L,
        onMouseDown: L,
        onContextMenu: L,
        children: [
            null != w ? (0, r.jsx)("img", { alt: "", src: w, className: E.Iv, onError: () => R(w) }) : null,
            (0, r.jsxs)("div", {
                className: a()(E.Qs, { [E.DU]: null != w }),
                children: [
                    null != A
                        ? (0, r.jsx)("img", { alt: "", src: A, className: a()(E.Kk, E.Dp) })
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
                            null != F && F.length > 0
                                ? (0, r.jsx)(c.E, {
                                      className: E.h_,
                                      variant: "body-sm/normal",
                                      color: "text-subtle",
                                      lineClamp: f ? void 0 : 3,
                                      children: F,
                                  })
                                : null,
                        ],
                    }),
                    v
                        ? (0, r.jsx)(h.A, {
                              applicationId: n.id,
                              remixProject: l,
                              editProject: s,
                              guildId: g,
                              linkRemix: j,
                              isLoading: m,
                              onClose: b,
                          })
                        : null,
                ],
            }),
            i ? (0, r.jsx)(C.A, { creator: t, guildId: g, onClose: b }) : null,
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
                A = o.useCallback(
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
                    (h(!0), A("targetHovered", !0));
                }
                function t(e) {
                    if ((0, s.vq)(e.relatedTarget, Node) && L.current?.contains(e.relatedTarget) === !0) {
                        H.current.targetHovered = !1;
                        return;
                    }
                    A("targetHovered", !1);
                }
                function r() {
                    e?.matches(":focus-visible") === !0 && (h(!0), A("targetFocused", !0));
                }
                function o() {
                    A("targetFocused", !1);
                }
            }, [a, i, l, A, b]);
            let P = o.useCallback(() => A("cardHovered", !0), [A]),
                R = o.useCallback(() => A("cardHovered", !1), [A]);
            return f
                ? (0, r.jsx)(I, {
                      ...d,
                      applicationId: n,
                      guildId: t ?? null,
                      canAccessConjure: k,
                      targetElementRef: l,
                      isHovered: u,
                      isPointerOver: C,
                      cardRef: L,
                      onCardEnter: P,
                      onCardLeave: R,
                      onClose: b,
                  })
                : null;
        },
        s: H,
    },
);
