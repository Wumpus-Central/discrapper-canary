var r = t(477900),
    o = t(582128),
    l = t(503698),
    a = t.n(l),
    i = t(621466),
    s = t(855986);
if (221552 == t.j) var d = t(265872);
var c = t(534514),
    u = t(834730),
    v = t(587895),
    m = t(421773),
    p = t(499466),
    g = t(537129),
    j = t(104299),
    x = t(416733),
    f = t(542464),
    h = t(827656),
    C = t(635100),
    A = t(41799);
function I(e) {
    let {
            applicationId: n,
            guildId: t,
            canAccessConjure: l,
            targetElementRef: a,
            isHovered: i,
            isPointerOver: c,
            cardRef: u,
            onCardEnter: m,
            onCardLeave: p,
            onClose: j,
            position: f,
            spacing: h,
        } = e,
        C = (0, s.bG)([v.A], () => (null != n && v.A.isHydrated(n) ? v.A.getApplication(n) : null), [n]);
    o.useEffect(() => {
        (c || i) && (0, g.A)(n);
    }, [n, c, i]);
    let A = C?.conjureProjectId != null ? C : null,
        { creator: I, remixProject: L, editProject: H, isSettled: b } = (0, x.A)(A, t, l && (c || i)),
        k = i && null != A;
    return (0, r.jsx)(d.Y, {
        targetElementRef: a,
        position: f,
        animationPosition: "top",
        spacing: h,
        shouldShow: k,
        onRequestClose: j,
        renderPopout: () =>
            null != A
                ? (0, r.jsx)(E, {
                      application: A,
                      creator: I,
                      remixProject: L,
                      editProject: H,
                      showFooter: l && !(b && null == I),
                      showActions: l,
                      isLoading: !b,
                      guildId: t,
                      cardRef: u,
                      onMouseEnter: m,
                      onMouseLeave: p,
                      onClose: j,
                  })
                : null,
        children: () => null,
    });
}
function L(e) {
    e.stopPropagation();
}
function E(e) {
    let {
            application: n,
            creator: t,
            remixProject: o,
            editProject: l,
            showFooter: i,
            showActions: s = !0,
            isLoading: d,
            guildId: v,
            linkRemix: m,
            openAppButton: p,
            inModal: g = !1,
            cardRef: x,
            onMouseEnter: I,
            onMouseLeave: E,
            onClose: H,
        } = e,
        b = n.getIconURL(96),
        k = n.description?.trim();
    return (0, r.jsx)(C.A, {
        projectId: n.conjureProjectId,
        coverURL: n.getCoverImageURL(720),
        inModal: g,
        cardRef: x,
        onMouseEnter: I,
        onMouseLeave: E,
        onClick: L,
        onMouseDown: L,
        onContextMenu: L,
        icon:
            null != b
                ? (0, r.jsx)("img", { alt: "", src: b, className: A.Dp })
                : (0, r.jsx)("div", {
                      className: a()(A.Kk, A.dO),
                      children: (0, r.jsx)(j.A, { applicationId: n.id, name: n.name, glyphSize: 20, className: A.Kk }),
                  }),
        name: (0, r.jsx)(c.D, { variant: "heading-lg/medium", color: "text-strong", lineClamp: 1, children: n.name }),
        description:
            null != k && k.length > 0
                ? (0, r.jsx)(u.E, {
                      className: A.h_,
                      variant: "body-sm/normal",
                      color: "text-subtle",
                      lineClamp: g ? void 0 : 3,
                      children: k,
                  })
                : null,
        actions: s
            ? (0, r.jsxs)(r.Fragment, {
                  children: [
                      p,
                      (0, r.jsx)(f.A, {
                          applicationId: n.id,
                          remixProject: o,
                          editProject: l,
                          guildId: v,
                          linkRemix: m,
                          isLoading: d,
                          onClose: H,
                      }),
                  ],
              })
            : null,
        footer: i ? (0, r.jsx)(h.A, { creator: t, guildId: v, onClose: H }) : null,
    });
}
t.d(
    n,
    {},
    {
        A: function (e) {
            let { applicationId: n, guildId: t, targetElementRef: l, disabled: a = !1, openOnFocus: s = !1, ...d } = e,
                {
                    isHovered: c,
                    setIsHovered: u,
                    onMouseEnter: v,
                    onMouseLeave: g,
                    cancelTimers: j,
                } = (0, m.A)(500, 150),
                [x, f] = o.useState(!1),
                [h, C] = o.useState(!1),
                A = o.useRef(null),
                L = o.useRef({ targetHovered: !1, targetFocused: !1, cardHovered: !1 }),
                E = (0, p.m0)({ guildId: t ?? void 0, location: "ConjureAppHoverCard" }),
                H = o.useCallback(() => {
                    ((L.current = { targetHovered: !1, targetFocused: !1, cardHovered: !1 }), j(), u(!1), C(!1));
                }, [j, u]),
                b = o.useCallback(
                    (e, n) => {
                        let t = L.current;
                        ((t[e] = n),
                            C(t.targetHovered || t.targetFocused || t.cardHovered),
                            n ? v() : t.targetHovered || t.targetFocused || t.cardHovered || g());
                    },
                    [v, g],
                );
            o.useEffect(() => {
                let e = l.current;
                if (!a && null != e)
                    return (
                        e.addEventListener("mouseenter", n),
                        e.addEventListener("mouseleave", t),
                        e.addEventListener("mousedown", H),
                        s && (e.addEventListener("focus", r), e.addEventListener("blur", o)),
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
                    (f(!0), b("targetHovered", !0));
                }
                function t(e) {
                    if ((0, i.vq)(e.relatedTarget, Node) && A.current?.contains(e.relatedTarget) === !0) {
                        L.current.targetHovered = !1;
                        return;
                    }
                    b("targetHovered", !1);
                }
                function r() {
                    e?.matches(":focus-visible") === !0 && (f(!0), b("targetFocused", !0));
                }
                function o() {
                    b("targetFocused", !1);
                }
            }, [a, s, l, b, H]);
            let k = o.useCallback(() => b("cardHovered", !0), [b]),
                R = o.useCallback(() => b("cardHovered", !1), [b]);
            return x
                ? (0, r.jsx)(I, {
                      ...d,
                      applicationId: n,
                      guildId: t ?? null,
                      canAccessConjure: E,
                      targetElementRef: l,
                      isHovered: c,
                      isPointerOver: h,
                      cardRef: A,
                      onCardEnter: k,
                      onCardLeave: R,
                      onClose: H,
                  })
                : null;
        },
        s: E,
    },
);
