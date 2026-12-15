var r = n(477900),
    o = n(582128),
    l = n(621466),
    s = n(855986),
    a = n(265872),
    i = n(834730),
    d = n(587895),
    u = n(421773),
    c = n(499466),
    v = n(537129),
    p = n(104299),
    m = n(400880),
    g = n(416733),
    C = n(70966),
    E = n(827656),
    f = n(464680),
    h = n(41799);
function A(e) {
    let {
            applicationId: t,
            guildId: n,
            canAccessConjure: l,
            targetElementRef: i,
            isHovered: u,
            isPointerOver: c,
            cardRef: p,
            onCardEnter: C,
            onCardLeave: E,
            onClose: f,
            position: h,
            spacing: A,
        } = e,
        _ = (0, s.bG)([d.A], () => (null != t && d.A.isHydrated(t) ? d.A.getApplication(t) : null), [t]);
    o.useEffect(() => {
        (c || u) && (0, v.A)(t);
    }, [t, c, u]);
    let L = _?.conjureProjectId != null ? _ : null,
        x = null != L,
        { creator: I, project: H, remixProject: R, isSettled: S } = (0, g.A)(L, n, l && (c || u)),
        b = u && x;
    return (0, r.jsx)(a.Y, {
        targetElementRef: i,
        position: h,
        animationPosition: "top",
        spacing: A,
        shouldShow: b,
        onRequestClose: f,
        renderPopout: () =>
            null != L
                ? (0, r.jsx)(j, {
                      application: L,
                      creator: I,
                      remixProject: R,
                      showCreator: l && !(S && null == I),
                      showCopy: l,
                      isLoading: !S,
                      guildId: n,
                      openAppButton:
                          null != H ? (0, r.jsx)(m.A, { project: H, application: L, guildId: n, onClose: f }) : null,
                      inPopout: !0,
                      cardRef: p,
                      onMouseEnter: C,
                      onMouseLeave: E,
                      onClose: f,
                  })
                : null,
        children: () => null,
    });
}
function _(e) {
    e.stopPropagation();
}
function j(e) {
    let {
            application: t,
            creator: n,
            remixProject: o,
            showCreator: l,
            showCopy: s = !0,
            notice: a,
            isLoading: d,
            guildId: u,
            linkRemix: c,
            openAppButton: v,
            inModal: m = !1,
            inPopout: g = !1,
            cardRef: A,
            onMouseEnter: j,
            onMouseLeave: L,
            onClose: x,
        } = e,
        I = t.getIconURL(96),
        H = t.description?.trim();
    return (0, r.jsx)(f.A, {
        projectId: t.conjureProjectId,
        coverURL: t.getCoverImageURL(640),
        coverAction: v,
        inModal: m,
        cardRef: A,
        onMouseEnter: j,
        onMouseLeave: L,
        onClick: g ? _ : void 0,
        onMouseDown: g ? _ : void 0,
        onContextMenu: g ? _ : void 0,
        icon:
            null != I
                ? (0, r.jsx)("img", { alt: "", src: I, className: h.Dp })
                : (0, r.jsx)(p.A, { applicationId: t.id, name: t.name, glyphSize: 20, className: h.oL }),
        name: (0, r.jsx)(i.E, { variant: "body-md/medium", color: "text-strong", lineClamp: 1, children: t.name }),
        description:
            null != H && H.length > 0
                ? (0, r.jsx)(i.E, {
                      className: h.h_,
                      variant: "body-xs/normal",
                      color: "text-subtle",
                      lineClamp: 3,
                      children: H,
                  })
                : null,
        notice: a,
        footer:
            l || s
                ? (0, r.jsxs)(r.Fragment, {
                      children: [
                          (0, r.jsx)("div", {
                              className: h.al,
                              children: l ? (0, r.jsx)(E.A, { creator: n, guildId: u }) : null,
                          }),
                          s
                              ? (0, r.jsx)(C.A, { remixProject: o, guildId: u, linkRemix: c, isLoading: d, onClose: x })
                              : null,
                      ],
                  })
                : null,
    });
}
n.d(
    t,
    {},
    {
        A: function (e) {
            let { applicationId: t, guildId: n, targetElementRef: s, disabled: a = !1, openOnFocus: i = !1, ...d } = e,
                {
                    isHovered: v,
                    setIsHovered: p,
                    onMouseEnter: m,
                    onMouseLeave: g,
                    cancelTimers: C,
                } = (0, u.A)(500, 150),
                [E, f] = o.useState(!1),
                [h, _] = o.useState(!1),
                j = o.useRef(null),
                L = o.useRef({ targetHovered: !1, targetFocused: !1, cardHovered: !1 }),
                x = (0, c.m0)({ guildId: n ?? void 0, location: "ConjureAppHoverCard" }),
                I = o.useCallback(() => {
                    ((L.current = { targetHovered: !1, targetFocused: !1, cardHovered: !1 }), C(), p(!1), _(!1));
                }, [C, p]),
                H = o.useCallback(
                    (e, t) => {
                        let n = L.current;
                        ((n[e] = t),
                            _(n.targetHovered || n.targetFocused || n.cardHovered),
                            t ? m() : n.targetHovered || n.targetFocused || n.cardHovered || g());
                    },
                    [m, g],
                );
            o.useEffect(() => {
                let e = s.current;
                if (!a && null != e)
                    return (
                        e.addEventListener("mouseenter", t),
                        e.addEventListener("mouseleave", n),
                        e.addEventListener("mousedown", I),
                        i && (e.addEventListener("focus", r), e.addEventListener("blur", o)),
                        () => {
                            (e.removeEventListener("mouseenter", t),
                                e.removeEventListener("mouseleave", n),
                                e.removeEventListener("mousedown", I),
                                e.removeEventListener("focus", r),
                                e.removeEventListener("blur", o),
                                I());
                        }
                    );
                function t() {
                    (f(!0), H("targetHovered", !0));
                }
                function n(e) {
                    if ((0, l.vq)(e.relatedTarget, Node) && j.current?.contains(e.relatedTarget) === !0) {
                        L.current.targetHovered = !1;
                        return;
                    }
                    H("targetHovered", !1);
                }
                function r() {
                    e?.matches(":focus-visible") === !0 && (f(!0), H("targetFocused", !0));
                }
                function o() {
                    H("targetFocused", !1);
                }
            }, [a, i, s, H, I]);
            let R = o.useCallback(() => H("cardHovered", !0), [H]),
                S = o.useCallback(() => H("cardHovered", !1), [H]);
            return E
                ? (0, r.jsx)(A, {
                      ...d,
                      applicationId: t,
                      guildId: n ?? null,
                      canAccessConjure: x,
                      targetElementRef: s,
                      isHovered: v,
                      isPointerOver: h,
                      cardRef: j,
                      onCardEnter: R,
                      onCardLeave: S,
                      onClose: I,
                  })
                : null;
        },
        s: j,
    },
);
