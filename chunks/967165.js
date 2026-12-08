var r = n(477900),
    o = n(582128),
    a = n(503698),
    l = n.n(a),
    i = n(621466);
if (221552 == n.j) var s = n(265872);
var d = n(534514),
    c = n(834730),
    u = n(627363),
    v = n(421773),
    m = n(499466),
    g = n(537129),
    p = n(104299),
    j = n(416733),
    f = n(542464),
    x = n(827656),
    C = n(635100),
    h = n(41799);
function L(e) {
    let {
            applicationId: t,
            guildId: n,
            canAccessConjure: o,
            targetElementRef: a,
            isHovered: l,
            isPointerOver: i,
            cardRef: d,
            onCardEnter: c,
            onCardLeave: v,
            onClose: m,
            position: g,
            spacing: p,
        } = e,
        f = (0, u.YY)(t).data,
        x = f?.conjureProjectId != null ? f : null,
        { creator: C, remixProject: h, editProject: L, isSettled: E } = (0, j.A)(x, n, o && (i || l)),
        H = l && null != x;
    return (0, r.jsx)(s.Y, {
        targetElementRef: a,
        position: g,
        animationPosition: "top",
        spacing: p,
        shouldShow: H,
        onRequestClose: m,
        renderPopout: () =>
            null != x
                ? (0, r.jsx)(I, {
                      application: x,
                      creator: C,
                      remixProject: h,
                      editProject: L,
                      showFooter: o && !(E && null == C),
                      showActions: o,
                      isLoading: !E,
                      guildId: n,
                      cardRef: d,
                      onMouseEnter: c,
                      onMouseLeave: v,
                      onClose: m,
                  })
                : null,
        children: () => null,
    });
}
function E(e) {
    e.stopPropagation();
}
function I(e) {
    let {
            application: t,
            creator: n,
            remixProject: o,
            editProject: a,
            showFooter: i,
            showActions: s = !0,
            isLoading: u,
            guildId: v,
            linkRemix: m,
            inModal: g = !1,
            cardRef: j,
            onMouseEnter: L,
            onMouseLeave: I,
            onClose: H,
        } = e,
        k = t.getIconURL(96),
        R = t.description?.trim();
    return (0, r.jsx)(C.A, {
        projectId: t.conjureProjectId,
        coverURL: t.getCoverImageURL(720),
        inModal: g,
        cardRef: j,
        onMouseEnter: L,
        onMouseLeave: I,
        onClick: E,
        onMouseDown: E,
        onContextMenu: E,
        icon:
            null != k
                ? (0, r.jsx)("img", { alt: "", src: k, className: h.Dp })
                : (0, r.jsx)("div", {
                      className: l()(h.Kk, h.dO),
                      children: (0, r.jsx)(p.A, { applicationId: t.id, name: t.name, glyphSize: 20, className: h.Kk }),
                  }),
        name: (0, r.jsx)(d.D, { variant: "heading-lg/medium", color: "text-strong", lineClamp: 1, children: t.name }),
        description:
            null != R && R.length > 0
                ? (0, r.jsx)(c.E, {
                      className: h.h_,
                      variant: "body-sm/normal",
                      color: "text-subtle",
                      lineClamp: g ? void 0 : 3,
                      children: R,
                  })
                : null,
        actions: s
            ? (0, r.jsx)(f.A, {
                  applicationId: t.id,
                  remixProject: o,
                  editProject: a,
                  guildId: v,
                  linkRemix: m,
                  isLoading: u,
                  onClose: H,
              })
            : null,
        footer: i ? (0, r.jsx)(x.A, { creator: n, guildId: v, onClose: H }) : null,
    });
}
n.d(
    t,
    {},
    {
        A: function (e) {
            let { applicationId: t, guildId: n, targetElementRef: a, disabled: l = !1, openOnFocus: s = !1, ...d } = e,
                {
                    isHovered: c,
                    setIsHovered: u,
                    onMouseEnter: p,
                    onMouseLeave: j,
                    cancelTimers: f,
                } = (0, v.A)(500, 150),
                [x, C] = o.useState(!1),
                [h, E] = o.useState(!1),
                I = o.useRef(null),
                H = o.useRef({ targetHovered: !1, targetFocused: !1, cardHovered: !1 }),
                k = (0, m.m0)({ guildId: n ?? void 0, location: "ConjureAppHoverCard" });
            o.useEffect(() => {
                k && (0, g.A)(t);
            }, [k, t]);
            let R = o.useCallback(() => {
                    ((H.current = { targetHovered: !1, targetFocused: !1, cardHovered: !1 }), f(), u(!1), E(!1));
                }, [f, u]),
                b = o.useCallback(
                    (e, t) => {
                        let n = H.current;
                        ((n[e] = t),
                            E(n.targetHovered || n.targetFocused || n.cardHovered),
                            t ? p() : n.targetHovered || n.targetFocused || n.cardHovered || j());
                    },
                    [p, j],
                );
            o.useEffect(() => {
                let e = a.current;
                if (!l && null != e)
                    return (
                        e.addEventListener("mouseenter", t),
                        e.addEventListener("mouseleave", n),
                        e.addEventListener("mousedown", R),
                        s && (e.addEventListener("focus", r), e.addEventListener("blur", o)),
                        () => {
                            (e.removeEventListener("mouseenter", t),
                                e.removeEventListener("mouseleave", n),
                                e.removeEventListener("mousedown", R),
                                e.removeEventListener("focus", r),
                                e.removeEventListener("blur", o),
                                R());
                        }
                    );
                function t() {
                    (C(!0), b("targetHovered", !0));
                }
                function n(e) {
                    if ((0, i.vq)(e.relatedTarget, Node) && I.current?.contains(e.relatedTarget) === !0) {
                        H.current.targetHovered = !1;
                        return;
                    }
                    b("targetHovered", !1);
                }
                function r() {
                    e?.matches(":focus-visible") === !0 && (C(!0), b("targetFocused", !0));
                }
                function o() {
                    b("targetFocused", !1);
                }
            }, [l, s, a, b, R]);
            let A = o.useCallback(() => b("cardHovered", !0), [b]),
                P = o.useCallback(() => b("cardHovered", !1), [b]);
            return x
                ? (0, r.jsx)(L, {
                      ...d,
                      applicationId: t,
                      guildId: n ?? null,
                      canAccessConjure: k,
                      targetElementRef: a,
                      isHovered: c,
                      isPointerOver: h,
                      cardRef: I,
                      onCardEnter: A,
                      onCardLeave: P,
                      onClose: R,
                  })
                : null;
        },
        s: I,
    },
);
