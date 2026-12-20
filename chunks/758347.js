n.d(l, { s: () => P, A: () => b });
var t = n(477900),
    r = n(582128),
    o = n(621466),
    a = n(855986),
    i = n(265872),
    s = n(834730),
    u = n(587895),
    d = n(421773),
    c = n(499466),
    p = n(537129),
    v = n(104299),
    m = n(400880),
    g = n(316980),
    h = n(533835),
    f = n(43990),
    A = n(95264),
    j = n(334414),
    x = n(146587);
function I(e) {
    let { project: l, guildId: n, ticket: r, onClose: o } = e;
    return (0, t.jsx)(f.$, {
        variant: "primary",
        size: "sm",
        text: x.intl.string(j.default.XWgAfc),
        onClick: () => {
            (o(), (0, A.A)(l, n, r));
        },
    });
}
var C = n(827656),
    _ = n(261493),
    E = n(41799);
function b(e) {
    let { applicationId: l, guildId: n, targetElementRef: a, disabled: i = !1, openOnFocus: s = !1, ...u } = e,
        { isHovered: p, setIsHovered: v, onMouseEnter: m, onMouseLeave: g, cancelTimers: h } = (0, d.A)(500, 150),
        [f, A] = r.useState(!1),
        [j, x] = r.useState(!1),
        I = r.useRef(null),
        C = r.useRef({ targetHovered: !1, targetFocused: !1, cardHovered: !1 }),
        _ = (0, c.m0)({ guildId: n ?? void 0, location: "ConjureAppHoverCard" }),
        E = r.useCallback(() => {
            ((C.current = { targetHovered: !1, targetFocused: !1, cardHovered: !1 }), h(), v(!1), x(!1));
        }, [h, v]),
        b = r.useCallback(
            (e, l) => {
                let n = C.current;
                ((n[e] = l),
                    x(n.targetHovered || n.targetFocused || n.cardHovered),
                    l ? m() : n.targetHovered || n.targetFocused || n.cardHovered || g());
            },
            [m, g],
        );
    r.useEffect(() => {
        let e = a.current;
        if (!i && null != e)
            return (
                e.addEventListener("mouseenter", l),
                e.addEventListener("mouseleave", n),
                e.addEventListener("mousedown", E),
                s && (e.addEventListener("focus", t), e.addEventListener("blur", r)),
                () => {
                    (e.removeEventListener("mouseenter", l),
                        e.removeEventListener("mouseleave", n),
                        e.removeEventListener("mousedown", E),
                        e.removeEventListener("focus", t),
                        e.removeEventListener("blur", r),
                        E());
                }
            );
        function l() {
            (A(!0), b("targetHovered", !0));
        }
        function n(e) {
            if ((0, o.vq)(e.relatedTarget, Node) && I.current?.contains(e.relatedTarget) === !0) {
                C.current.targetHovered = !1;
                return;
            }
            b("targetHovered", !1);
        }
        function t() {
            e?.matches(":focus-visible") === !0 && (A(!0), b("targetFocused", !0));
        }
        function r() {
            b("targetFocused", !1);
        }
    }, [i, s, a, b, E]);
    let L = r.useCallback(() => b("cardHovered", !0), [b]),
        P = r.useCallback(() => b("cardHovered", !1), [b]);
    return f
        ? (0, t.jsx)(N, {
              ...u,
              applicationId: l,
              guildId: n ?? null,
              canAccessConjure: _,
              targetElementRef: a,
              isHovered: p,
              isPointerOver: j,
              cardRef: I,
              onCardEnter: L,
              onCardLeave: P,
              onClose: E,
          })
        : null;
}
function N(e) {
    let {
            applicationId: l,
            guildId: n,
            canAccessConjure: o,
            targetElementRef: s,
            isHovered: d,
            isPointerOver: c,
            cardRef: v,
            onCardEnter: h,
            onCardLeave: f,
            onClose: A,
            position: j,
            spacing: x,
        } = e,
        I = (0, a.bG)([u.A], () => (null != l && u.A.isHydrated(l) ? u.A.getApplication(l) : null), [l]);
    r.useEffect(() => {
        (c || d) && (0, p.A)(l);
    }, [l, c, d]);
    let C = I?.conjureProjectId != null ? I : null,
        _ = null != C,
        { creator: E, project: b, remixProject: N, isSettled: L } = (0, g.A)(C, n, o && (c || d)),
        R = d && _;
    return (0, t.jsx)(i.Y, {
        targetElementRef: s,
        position: j,
        animationPosition: "top",
        spacing: x,
        shouldShow: R,
        onRequestClose: A,
        renderPopout: () =>
            null != C
                ? (0, t.jsx)(P, {
                      application: C,
                      creator: o ? E : null,
                      isCreatorLoading: o && !L,
                      remixProject: o ? N : null,
                      guildId: n,
                      openAppButton:
                          null != b ? (0, t.jsx)(m.A, { project: b, application: C, guildId: n, onClose: A }) : null,
                      inPopout: !0,
                      cardRef: v,
                      onMouseEnter: h,
                      onMouseLeave: f,
                      onClose: A,
                  })
                : null,
        children: () => null,
    });
}
function L(e) {
    e.stopPropagation();
}
function P(e) {
    let l,
        {
            application: n,
            creator: r,
            isCreatorLoading: o = !1,
            remixProject: a,
            notice: i,
            guildId: u,
            linkRemix: d,
            onPreview: c,
            openAppButton: p,
            inModal: m = !1,
            inPopout: g = !1,
            cardRef: f,
            onMouseEnter: A,
            onMouseLeave: j,
            onClose: x,
        } = e,
        { copyProject: b, copyTicket: N } =
            ((l = (0, h.A)(a)),
            null != d
                ? { ownerProject: null, copyProject: d.project, copyTicket: d.ticket ?? void 0 }
                : { ownerProject: null, copyProject: l ? a : null, copyTicket: void 0 }),
        P = n.getIconURL(96),
        R = n.description?.trim();
    return (0, t.jsx)(_.A, {
        projectId: n.conjureProjectId,
        coverURL: n.getCoverImageURL(640),
        preview: null == c ? void 0 : { name: n.name, open: c },
        coverAction: p,
        inModal: m,
        cardRef: f,
        onMouseEnter: A,
        onMouseLeave: j,
        onClick: g ? L : void 0,
        onMouseDown: g ? L : void 0,
        onContextMenu: g ? L : void 0,
        icon:
            null != P
                ? (0, t.jsx)("img", { alt: "", src: P, className: E.Dp })
                : (0, t.jsx)(v.A, { applicationId: n.id, name: n.name, glyphSize: 20, className: E.oL }),
        name: (0, t.jsx)(s.E, { variant: "body-md/medium", color: "text-strong", lineClamp: 1, children: n.name }),
        description:
            null != R && R.length > 0
                ? (0, t.jsx)(s.E, {
                      className: E.h_,
                      variant: "body-xs/normal",
                      color: "text-subtle",
                      lineClamp: 3,
                      children: R,
                  })
                : null,
        notice: i,
        footer:
            o || null != r || null != b
                ? (0, t.jsxs)(t.Fragment, {
                      children: [
                          (0, t.jsx)("div", {
                              className: E.al,
                              "aria-hidden": null == r,
                              children: null != r ? (0, t.jsx)(C.A, { creator: r, guildId: u }) : null,
                          }),
                          null != b ? (0, t.jsx)(I, { project: b, guildId: u, ticket: N, onClose: x }) : null,
                      ],
                  })
                : null,
    });
}
