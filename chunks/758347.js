n.d(l, { s: () => P, A: () => b });
var t = n(477900),
    r = n(582128),
    o = n(621466),
    i = n(855986),
    a = n(265872),
    s = n(834730),
    u = n(587895),
    d = n(421773),
    c = n(499466),
    p = n(537129),
    v = n(104299),
    m = n(400880),
    g = n(316980),
    h = n(43990),
    f = n(95264),
    A = n(533835),
    x = n(258576),
    j = n(146587);
function I(e) {
    let l,
        { remixProject: n, guildId: r, linkRemix: o, isLoading: i = !1, onClose: a } = e,
        { copyProject: s, copyTicket: u } =
            ((l = (0, A.A)(n)),
            null != o
                ? { ownerProject: null, copyProject: o.project, copyTicket: o.ticket ?? void 0 }
                : { ownerProject: null, copyProject: l ? n : null, copyTicket: void 0 });
    return (0, t.jsx)(h.$, {
        variant: "primary",
        size: "sm",
        text: j.intl.string(x.default.XWgAfc),
        disabled: i || null == s,
        onClick: () => {
            null != s && (a(), (0, f.A)(s, r, u));
        },
    });
}
var C = n(827656),
    _ = n(261493),
    E = n(41799);
function b(e) {
    let { applicationId: l, guildId: n, targetElementRef: i, disabled: a = !1, openOnFocus: s = !1, ...u } = e,
        { isHovered: p, setIsHovered: v, onMouseEnter: m, onMouseLeave: g, cancelTimers: h } = (0, d.A)(500, 150),
        [f, A] = r.useState(!1),
        [x, j] = r.useState(!1),
        I = r.useRef(null),
        C = r.useRef({ targetHovered: !1, targetFocused: !1, cardHovered: !1 }),
        _ = (0, c.m0)({ guildId: n ?? void 0, location: "ConjureAppHoverCard" }),
        E = r.useCallback(() => {
            ((C.current = { targetHovered: !1, targetFocused: !1, cardHovered: !1 }), h(), v(!1), j(!1));
        }, [h, v]),
        b = r.useCallback(
            (e, l) => {
                let n = C.current;
                ((n[e] = l),
                    j(n.targetHovered || n.targetFocused || n.cardHovered),
                    l ? m() : n.targetHovered || n.targetFocused || n.cardHovered || g());
            },
            [m, g],
        );
    r.useEffect(() => {
        let e = i.current;
        if (!a && null != e)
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
    }, [a, s, i, b, E]);
    let L = r.useCallback(() => b("cardHovered", !0), [b]),
        P = r.useCallback(() => b("cardHovered", !1), [b]);
    return f
        ? (0, t.jsx)(N, {
              ...u,
              applicationId: l,
              guildId: n ?? null,
              canAccessConjure: _,
              targetElementRef: i,
              isHovered: p,
              isPointerOver: x,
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
            position: x,
            spacing: j,
        } = e,
        I = (0, i.bG)([u.A], () => (null != l && u.A.isHydrated(l) ? u.A.getApplication(l) : null), [l]);
    r.useEffect(() => {
        (c || d) && (0, p.A)(l);
    }, [l, c, d]);
    let C = I?.conjureProjectId != null ? I : null,
        _ = null != C,
        { creator: E, project: b, remixProject: N, isSettled: L } = (0, g.A)(C, n, o && (c || d)),
        R = d && _;
    return (0, t.jsx)(a.Y, {
        targetElementRef: s,
        position: x,
        animationPosition: "top",
        spacing: j,
        shouldShow: R,
        onRequestClose: A,
        renderPopout: () =>
            null != C
                ? (0, t.jsx)(P, {
                      application: C,
                      creator: E,
                      remixProject: N,
                      showCreator: o && !(L && null == E),
                      showCopy: o,
                      isLoading: !L,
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
    let {
            application: l,
            creator: n,
            remixProject: r,
            showCreator: o,
            showCopy: i = !0,
            notice: a,
            isLoading: u,
            guildId: d,
            linkRemix: c,
            onPreview: p,
            openAppButton: m,
            inModal: g = !1,
            inPopout: h = !1,
            cardRef: f,
            onMouseEnter: A,
            onMouseLeave: x,
            onClose: j,
        } = e,
        b = l.getIconURL(96),
        N = l.description?.trim();
    return (0, t.jsx)(_.A, {
        projectId: l.conjureProjectId,
        coverURL: l.getCoverImageURL(640),
        preview: null == p ? void 0 : { name: l.name, open: p },
        coverAction: m,
        inModal: g,
        cardRef: f,
        onMouseEnter: A,
        onMouseLeave: x,
        onClick: h ? L : void 0,
        onMouseDown: h ? L : void 0,
        onContextMenu: h ? L : void 0,
        icon:
            null != b
                ? (0, t.jsx)("img", { alt: "", src: b, className: E.Dp })
                : (0, t.jsx)(v.A, { applicationId: l.id, name: l.name, glyphSize: 20, className: E.oL }),
        name: (0, t.jsx)(s.E, { variant: "body-md/medium", color: "text-strong", lineClamp: 1, children: l.name }),
        description:
            null != N && N.length > 0
                ? (0, t.jsx)(s.E, {
                      className: E.h_,
                      variant: "body-xs/normal",
                      color: "text-subtle",
                      lineClamp: 3,
                      children: N,
                  })
                : null,
        notice: a,
        footer:
            o || i
                ? (0, t.jsxs)(t.Fragment, {
                      children: [
                          (0, t.jsx)("div", {
                              className: E.al,
                              children: o ? (0, t.jsx)(C.A, { creator: n, guildId: d }) : null,
                          }),
                          i
                              ? (0, t.jsx)(I, { remixProject: r, guildId: d, linkRemix: c, isLoading: u, onClose: j })
                              : null,
                      ],
                  })
                : null,
    });
}
