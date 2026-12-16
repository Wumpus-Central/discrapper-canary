n.d(l, { s: () => L, A: () => b });
var t = n(477900),
    r = n(582128),
    o = n(621466),
    i = n(855986),
    u = n(265872),
    a = n(834730),
    s = n(587895),
    d = n(421773),
    c = n(499466),
    p = n(537129),
    v = n(104299),
    m = n(400880),
    f = n(316980),
    g = n(43990),
    A = n(95264),
    h = n(533835),
    j = n(258576),
    x = n(146587);
function I(e) {
    let l,
        { remixProject: n, guildId: r, linkRemix: o, isLoading: i = !1, onClose: u } = e,
        { copyProject: a, copyTicket: s } =
            ((l = (0, h.A)(n)),
            null != o
                ? { ownerProject: null, copyProject: o.project, copyTicket: o.ticket ?? void 0 }
                : { ownerProject: null, copyProject: l ? n : null, copyTicket: void 0 });
    return (0, t.jsx)(g.$, {
        variant: "primary",
        size: "sm",
        text: x.intl.string(j.default.XWgAfc),
        disabled: i || null == a,
        onClick: () => {
            null != a && (u(), (0, A.A)(a, r, s));
        },
    });
}
var _ = n(827656),
    C = n(261493),
    E = n(41799);
function b(e) {
    let { applicationId: l, guildId: n, targetElementRef: i, disabled: u = !1, openOnFocus: a = !1, ...s } = e,
        { isHovered: p, setIsHovered: v, onMouseEnter: m, onMouseLeave: f, cancelTimers: g } = (0, d.A)(500, 150),
        [A, h] = r.useState(!1),
        [j, x] = r.useState(!1),
        I = r.useRef(null),
        _ = r.useRef({ targetHovered: !1, targetFocused: !1, cardHovered: !1 }),
        C = (0, c.m0)({ guildId: n ?? void 0, location: "ConjureAppHoverCard" }),
        E = r.useCallback(() => {
            ((_.current = { targetHovered: !1, targetFocused: !1, cardHovered: !1 }), g(), v(!1), x(!1));
        }, [g, v]),
        b = r.useCallback(
            (e, l) => {
                let n = _.current;
                ((n[e] = l),
                    x(n.targetHovered || n.targetFocused || n.cardHovered),
                    l ? m() : n.targetHovered || n.targetFocused || n.cardHovered || f());
            },
            [m, f],
        );
    r.useEffect(() => {
        let e = i.current;
        if (!u && null != e)
            return (
                e.addEventListener("mouseenter", l),
                e.addEventListener("mouseleave", n),
                e.addEventListener("mousedown", E),
                a && (e.addEventListener("focus", t), e.addEventListener("blur", r)),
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
            (h(!0), b("targetHovered", !0));
        }
        function n(e) {
            if ((0, o.vq)(e.relatedTarget, Node) && I.current?.contains(e.relatedTarget) === !0) {
                _.current.targetHovered = !1;
                return;
            }
            b("targetHovered", !1);
        }
        function t() {
            e?.matches(":focus-visible") === !0 && (h(!0), b("targetFocused", !0));
        }
        function r() {
            b("targetFocused", !1);
        }
    }, [u, a, i, b, E]);
    let P = r.useCallback(() => b("cardHovered", !0), [b]),
        L = r.useCallback(() => b("cardHovered", !1), [b]);
    return A
        ? (0, t.jsx)(N, {
              ...s,
              applicationId: l,
              guildId: n ?? null,
              canAccessConjure: C,
              targetElementRef: i,
              isHovered: p,
              isPointerOver: j,
              cardRef: I,
              onCardEnter: P,
              onCardLeave: L,
              onClose: E,
          })
        : null;
}
function N(e) {
    let {
            applicationId: l,
            guildId: n,
            canAccessConjure: o,
            targetElementRef: a,
            isHovered: d,
            isPointerOver: c,
            cardRef: v,
            onCardEnter: g,
            onCardLeave: A,
            onClose: h,
            position: j,
            spacing: x,
        } = e,
        I = (0, i.bG)([s.A], () => (null != l && s.A.isHydrated(l) ? s.A.getApplication(l) : null), [l]);
    r.useEffect(() => {
        (c || d) && (0, p.A)(l);
    }, [l, c, d]);
    let _ = I?.conjureProjectId != null ? I : null,
        C = null != _,
        { creator: E, project: b, remixProject: N, isSettled: P } = (0, f.A)(_, n, o && (c || d)),
        S = d && C;
    return (0, t.jsx)(u.Y, {
        targetElementRef: a,
        position: j,
        animationPosition: "top",
        spacing: x,
        shouldShow: S,
        onRequestClose: h,
        renderPopout: () =>
            null != _
                ? (0, t.jsx)(L, {
                      application: _,
                      creator: E,
                      remixProject: N,
                      showCreator: o && !(P && null == E),
                      showCopy: o,
                      isLoading: !P,
                      guildId: n,
                      openAppButton:
                          null != b ? (0, t.jsx)(m.A, { project: b, application: _, guildId: n, onClose: h }) : null,
                      inPopout: !0,
                      cardRef: v,
                      onMouseEnter: g,
                      onMouseLeave: A,
                      onClose: h,
                  })
                : null,
        children: () => null,
    });
}
function P(e) {
    e.stopPropagation();
}
function L(e) {
    let {
            application: l,
            creator: n,
            remixProject: r,
            showCreator: o,
            showCopy: i = !0,
            notice: u,
            isLoading: s,
            guildId: d,
            linkRemix: c,
            onPreview: p,
            openAppButton: m,
            inModal: f = !1,
            inPopout: g = !1,
            cardRef: A,
            onMouseEnter: h,
            onMouseLeave: j,
            onClose: x,
        } = e,
        b = l.getIconURL(96),
        N = l.description?.trim();
    return (0, t.jsx)(C.A, {
        projectId: l.conjureProjectId,
        coverURL: l.getCoverImageURL(640),
        preview: null == p ? void 0 : { name: l.name, open: p },
        coverAction: m,
        inModal: f,
        cardRef: A,
        onMouseEnter: h,
        onMouseLeave: j,
        onClick: g ? P : void 0,
        onMouseDown: g ? P : void 0,
        onContextMenu: g ? P : void 0,
        icon:
            null != b
                ? (0, t.jsx)("img", { alt: "", src: b, className: E.Dp })
                : (0, t.jsx)(v.A, { applicationId: l.id, name: l.name, glyphSize: 20, className: E.oL }),
        name: (0, t.jsx)(a.E, { variant: "body-md/medium", color: "text-strong", lineClamp: 1, children: l.name }),
        description:
            null != N && N.length > 0
                ? (0, t.jsx)(a.E, {
                      className: E.h_,
                      variant: "body-xs/normal",
                      color: "text-subtle",
                      lineClamp: 3,
                      children: N,
                  })
                : null,
        notice: u,
        footer:
            o || i
                ? (0, t.jsxs)(t.Fragment, {
                      children: [
                          (0, t.jsx)("div", {
                              className: E.al,
                              children: o ? (0, t.jsx)(_.A, { creator: n, guildId: d }) : null,
                          }),
                          i
                              ? (0, t.jsx)(I, { remixProject: r, guildId: d, linkRemix: c, isLoading: s, onClose: x })
                              : null,
                      ],
                  })
                : null,
    });
}
