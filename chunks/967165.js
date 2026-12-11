var r = n(477900),
    o = n(582128),
    l = n(503698),
    a = n.n(l),
    i = n(621466),
    s = n(855986);
if (221552 == n.j) var d = n(265872);
var c = n(534514),
    u = n(834730),
    v = n(587895),
    m = n(421773),
    g = n(499466),
    p = n(537129),
    j = n(104299),
    f = n(416733),
    x = n(542464),
    C = n(827656),
    h = n(635100),
    L = n(41799);
function E(e) {
    let {
            applicationId: t,
            guildId: n,
            canAccessConjure: l,
            targetElementRef: a,
            isHovered: i,
            isPointerOver: c,
            cardRef: u,
            onCardEnter: m,
            onCardLeave: g,
            onClose: j,
            position: x,
            spacing: C,
        } = e,
        h = (0, s.bG)([v.A], () => (null != t && v.A.isHydrated(t) ? v.A.getApplication(t) : null), [t]);
    o.useEffect(() => {
        (c || i) && (0, p.A)(t);
    }, [t, c, i]);
    let L = h?.conjureProjectId != null ? h : null,
        { creator: E, remixProject: A, editProject: H, isSettled: b } = (0, f.A)(L, n, l && (c || i)),
        k = i && null != L;
    return (0, r.jsx)(d.Y, {
        targetElementRef: a,
        position: x,
        animationPosition: "top",
        spacing: C,
        shouldShow: k,
        onRequestClose: j,
        renderPopout: () =>
            null != L
                ? (0, r.jsx)(I, {
                      application: L,
                      creator: E,
                      remixProject: A,
                      editProject: H,
                      showFooter: l && !(b && null == E),
                      showActions: l,
                      isLoading: !b,
                      guildId: n,
                      cardRef: u,
                      onMouseEnter: m,
                      onMouseLeave: g,
                      onClose: j,
                  })
                : null,
        children: () => null,
    });
}
function A(e) {
    e.stopPropagation();
}
function I(e) {
    let {
            application: t,
            creator: n,
            remixProject: o,
            editProject: l,
            showFooter: i,
            showActions: s = !0,
            isLoading: d,
            guildId: v,
            linkRemix: m,
            inModal: g = !1,
            cardRef: p,
            onMouseEnter: f,
            onMouseLeave: E,
            onClose: I,
        } = e,
        H = t.getIconURL(96),
        b = t.description?.trim();
    return (0, r.jsx)(h.A, {
        projectId: t.conjureProjectId,
        coverURL: t.getCoverImageURL(720),
        inModal: g,
        cardRef: p,
        onMouseEnter: f,
        onMouseLeave: E,
        onClick: A,
        onMouseDown: A,
        onContextMenu: A,
        icon:
            null != H
                ? (0, r.jsx)("img", { alt: "", src: H, className: L.Dp })
                : (0, r.jsx)("div", {
                      className: a()(L.Kk, L.dO),
                      children: (0, r.jsx)(j.A, { applicationId: t.id, name: t.name, glyphSize: 20, className: L.Kk }),
                  }),
        name: (0, r.jsx)(c.D, { variant: "heading-lg/medium", color: "text-strong", lineClamp: 1, children: t.name }),
        description:
            null != b && b.length > 0
                ? (0, r.jsx)(u.E, {
                      className: L.h_,
                      variant: "body-sm/normal",
                      color: "text-subtle",
                      lineClamp: g ? void 0 : 3,
                      children: b,
                  })
                : null,
        actions: s
            ? (0, r.jsx)(x.A, {
                  applicationId: t.id,
                  remixProject: o,
                  editProject: l,
                  guildId: v,
                  linkRemix: m,
                  isLoading: d,
                  onClose: I,
              })
            : null,
        footer: i ? (0, r.jsx)(C.A, { creator: n, guildId: v, onClose: I }) : null,
    });
}
n.d(
    t,
    {},
    {
        A: function (e) {
            let { applicationId: t, guildId: n, targetElementRef: l, disabled: a = !1, openOnFocus: s = !1, ...d } = e,
                {
                    isHovered: c,
                    setIsHovered: u,
                    onMouseEnter: v,
                    onMouseLeave: p,
                    cancelTimers: j,
                } = (0, m.A)(500, 150),
                [f, x] = o.useState(!1),
                [C, h] = o.useState(!1),
                L = o.useRef(null),
                A = o.useRef({ targetHovered: !1, targetFocused: !1, cardHovered: !1 }),
                I = (0, g.m0)({ guildId: n ?? void 0, location: "ConjureAppHoverCard" }),
                H = o.useCallback(() => {
                    ((A.current = { targetHovered: !1, targetFocused: !1, cardHovered: !1 }), j(), u(!1), h(!1));
                }, [j, u]),
                b = o.useCallback(
                    (e, t) => {
                        let n = A.current;
                        ((n[e] = t),
                            h(n.targetHovered || n.targetFocused || n.cardHovered),
                            t ? v() : n.targetHovered || n.targetFocused || n.cardHovered || p());
                    },
                    [v, p],
                );
            o.useEffect(() => {
                let e = l.current;
                if (!a && null != e)
                    return (
                        e.addEventListener("mouseenter", t),
                        e.addEventListener("mouseleave", n),
                        e.addEventListener("mousedown", H),
                        s && (e.addEventListener("focus", r), e.addEventListener("blur", o)),
                        () => {
                            (e.removeEventListener("mouseenter", t),
                                e.removeEventListener("mouseleave", n),
                                e.removeEventListener("mousedown", H),
                                e.removeEventListener("focus", r),
                                e.removeEventListener("blur", o),
                                H());
                        }
                    );
                function t() {
                    (x(!0), b("targetHovered", !0));
                }
                function n(e) {
                    if ((0, i.vq)(e.relatedTarget, Node) && L.current?.contains(e.relatedTarget) === !0) {
                        A.current.targetHovered = !1;
                        return;
                    }
                    b("targetHovered", !1);
                }
                function r() {
                    e?.matches(":focus-visible") === !0 && (x(!0), b("targetFocused", !0));
                }
                function o() {
                    b("targetFocused", !1);
                }
            }, [a, s, l, b, H]);
            let k = o.useCallback(() => b("cardHovered", !0), [b]),
                R = o.useCallback(() => b("cardHovered", !1), [b]);
            return f
                ? (0, r.jsx)(E, {
                      ...d,
                      applicationId: t,
                      guildId: n ?? null,
                      canAccessConjure: I,
                      targetElementRef: l,
                      isHovered: c,
                      isPointerOver: C,
                      cardRef: L,
                      onCardEnter: k,
                      onCardLeave: R,
                      onClose: H,
                  })
                : null;
        },
        s: I,
    },
);
