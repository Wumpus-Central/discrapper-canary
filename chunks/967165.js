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
    x = t(147890),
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
                ? (0, r.jsx)(k, {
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
function k(e) {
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
            onMouseEnter: k,
            onMouseLeave: A,
            onClose: H,
        } = e,
        b = n.getIconURL(96),
        [N, P] = o.useState(null),
        R = n.getCoverImageURL(720),
        w = R !== N ? R : null,
        F = n.description?.trim();
    return (0, r.jsxs)("div", {
        ref: I,
        className: a()(E.Nr, { [E.nR]: f }),
        onMouseEnter: k,
        onMouseLeave: A,
        onClick: L,
        onMouseDown: L,
        onContextMenu: L,
        children: [
            null != w ? (0, r.jsx)("img", { alt: "", src: w, className: E.Iv, onError: () => P(w) }) : null,
            (0, r.jsx)(x.A, {
                projectId: n.conjureProjectId,
                size: "md",
                onCover: null != w,
                className: a()(E._A, { [E.AZ]: null != w }),
            }),
            (0, r.jsxs)("div", {
                className: a()(E.Qs, { [E.DU]: null != w }),
                children: [
                    null != b
                        ? (0, r.jsx)("img", { alt: "", src: b, className: a()(E.Kk, E.Dp) })
                        : (0, r.jsx)("div", {
                              className: a()(E.Kk, E.dO),
                              children: (0, r.jsx)(p.A, {
                                  applicationId: n.id,
                                  name: n.name,
                                  glyphSize: 20,
                                  className: E.Kk,
                              }),
                          }),
                    (0, r.jsxs)(d.B, {
                        gap: 8,
                        children: [
                            (0, r.jsx)(u.D, {
                                variant: "heading-lg/medium",
                                color: "text-strong",
                                lineClamp: 1,
                                children: n.name,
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
                              onClose: H,
                          })
                        : null,
                ],
            }),
            i ? (0, r.jsx)(C.A, { creator: t, guildId: g, onClose: H }) : null,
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
                k = o.useRef({ targetHovered: !1, targetFocused: !1, cardHovered: !1 }),
                A = (0, g.m0)({ guildId: t ?? void 0, location: "ConjureAppHoverCard" });
            o.useEffect(() => {
                A && (0, j.A)(n);
            }, [A, n]);
            let H = o.useCallback(() => {
                    ((k.current = { targetHovered: !1, targetFocused: !1, cardHovered: !1 }), x(), c(!1), E(!1));
                }, [x, c]),
                b = o.useCallback(
                    (e, n) => {
                        let t = k.current;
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
                        e.addEventListener("mousedown", H),
                        i && (e.addEventListener("focus", r), e.addEventListener("blur", o)),
                        () => {
                            (e.removeEventListener("mouseenter", n),
                                e.removeEventListener("mouseleave", t),
                                e.removeEventListener("mousedown", H),
                                e.removeEventListener("focus", r),
                                e.removeEventListener("blur", o),
                                H());
                        }
                    );
                function n() {
                    (h(!0), b("targetHovered", !0));
                }
                function t(e) {
                    if ((0, s.vq)(e.relatedTarget, Node) && L.current?.contains(e.relatedTarget) === !0) {
                        k.current.targetHovered = !1;
                        return;
                    }
                    b("targetHovered", !1);
                }
                function r() {
                    e?.matches(":focus-visible") === !0 && (h(!0), b("targetFocused", !0));
                }
                function o() {
                    b("targetFocused", !1);
                }
            }, [a, i, l, b, H]);
            let N = o.useCallback(() => b("cardHovered", !0), [b]),
                P = o.useCallback(() => b("cardHovered", !1), [b]);
            return f
                ? (0, r.jsx)(I, {
                      ...d,
                      applicationId: n,
                      guildId: t ?? null,
                      canAccessConjure: A,
                      targetElementRef: l,
                      isHovered: u,
                      isPointerOver: C,
                      cardRef: L,
                      onCardEnter: N,
                      onCardLeave: P,
                      onClose: H,
                  })
                : null;
        },
        s: k,
    },
);
