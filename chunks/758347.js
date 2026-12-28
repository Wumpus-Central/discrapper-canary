n.d(l, { s: () => L, A: () => b });
var t = n(477900),
    r = n(582128),
    o = n(621466),
    a = n(855986),
    i = n(954040),
    s = n(834730),
    u = n(587895),
    d = n(421773),
    c = n(499466),
    p = n(537129),
    v = n(104299),
    m = n(400880),
    g = n(316980),
    f = n(533835),
    h = n(43990),
    j = n(95264),
    x = n(215380),
    A = n(146587);
function C(e) {
    let { project: l, guildId: n, ticket: r, onClose: o } = e;
    return (0, t.jsx)(h.$, {
        variant: "primary",
        size: "sm",
        text: A.intl.string(x.default.XWgAfc),
        onClick: () => {
            (o(), (0, j.A)(l, n, r));
        },
    });
}
var _ = n(827656),
    E = n(261493),
    I = n(41799);
function b(e) {
    let { applicationId: l, guildId: n, targetElementRef: a, disabled: i = !1, openOnFocus: s = !1, ...u } = e,
        { isHovered: p, setIsHovered: v, onMouseEnter: m, onMouseLeave: g, cancelTimers: f } = (0, d.A)(500, 150),
        [h, j] = r.useState(!1),
        [x, A] = r.useState(!1),
        C = r.useRef(null),
        _ = r.useRef({ targetHovered: !1, targetFocused: !1, cardHovered: !1 }),
        E = (0, c.m0)({ guildId: n ?? void 0, location: "ConjureAppHoverCard" }),
        I = r.useCallback(() => {
            ((_.current = { targetHovered: !1, targetFocused: !1, cardHovered: !1 }), f(), v(!1), A(!1));
        }, [f, v]),
        b = r.useCallback(
            (e, l) => {
                let n = _.current;
                ((n[e] = l),
                    A(n.targetHovered || n.targetFocused || n.cardHovered),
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
                e.addEventListener("mousedown", I),
                s && (e.addEventListener("focus", t), e.addEventListener("blur", r)),
                () => {
                    (e.removeEventListener("mouseenter", l),
                        e.removeEventListener("mouseleave", n),
                        e.removeEventListener("mousedown", I),
                        e.removeEventListener("focus", t),
                        e.removeEventListener("blur", r),
                        I());
                }
            );
        function l() {
            (j(!0), b("targetHovered", !0));
        }
        function n(e) {
            if ((0, o.vq)(e.relatedTarget, Node) && C.current?.contains(e.relatedTarget) === !0) {
                _.current.targetHovered = !1;
                return;
            }
            b("targetHovered", !1);
        }
        function t() {
            e?.matches(":focus-visible") === !0 && (j(!0), b("targetFocused", !0));
        }
        function r() {
            b("targetFocused", !1);
        }
    }, [i, s, a, b, I]);
    let S = r.useCallback(() => b("cardHovered", !0), [b]),
        L = r.useCallback(() => b("cardHovered", !1), [b]);
    return h
        ? (0, t.jsx)(N, {
              ...u,
              applicationId: l,
              guildId: n ?? null,
              canAccessConjure: E,
              targetElementRef: a,
              isHovered: p,
              isPointerOver: x,
              cardRef: C,
              onCardEnter: S,
              onCardLeave: L,
              onClose: I,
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
            onCardEnter: f,
            onCardLeave: h,
            onClose: j,
            position: x,
            spacing: A,
        } = e,
        C = (0, a.bG)([u.A], () => (null != l && u.A.isHydrated(l) ? u.A.getApplication(l) : null), [l]);
    r.useEffect(() => {
        (c || d) && (0, p.A)(l);
    }, [l, c, d]);
    let _ = C?.conjureProjectId != null ? C : null,
        E = null != _,
        { creator: I, project: b, remixProject: N, isSettled: S } = (0, g.A)(_, n, o && (c || d)),
        P = d && E;
    return (0, t.jsx)(i.Y, {
        targetElementRef: s,
        position: x,
        animationPosition: "top",
        spacing: A,
        shouldShow: P,
        onRequestClose: j,
        renderPopout: () =>
            null != _
                ? (0, t.jsx)(L, {
                      application: _,
                      creator: o ? I : null,
                      isCreatorLoading: o && !S,
                      remixProject: o ? N : null,
                      guildId: n,
                      openAppButton:
                          null != b ? (0, t.jsx)(m.A, { project: b, application: _, guildId: n, onClose: j }) : null,
                      inPopout: !0,
                      cardRef: v,
                      onMouseEnter: f,
                      onMouseLeave: h,
                      onClose: j,
                  })
                : null,
        children: () => null,
    });
}
function S(e) {
    e.stopPropagation();
}
function L(e) {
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
            previewActionLabel: p,
            openAppButton: m,
            inModal: g = !1,
            inPopout: h = !1,
            cardRef: j,
            onMouseEnter: x,
            onMouseLeave: A,
            onClose: b,
        } = e,
        { copyProject: N, copyTicket: L } =
            ((l = (0, f.A)(a)),
            null != d
                ? { ownerProject: null, copyProject: d.project, copyTicket: d.ticket ?? void 0 }
                : { ownerProject: null, copyProject: l ? a : null, copyTicket: void 0 }),
        P = n.getIconURL(96),
        R = n.description?.trim();
    return (0, t.jsx)(E.A, {
        projectId: n.conjureProjectId,
        coverURL: n.getCoverImageURL(640),
        preview: null == c ? void 0 : { name: n.name, label: p, open: c },
        coverAction: m,
        inModal: g,
        cardRef: j,
        onMouseEnter: x,
        onMouseLeave: A,
        onClick: h ? S : void 0,
        onMouseDown: h ? S : void 0,
        onContextMenu: h ? S : void 0,
        icon:
            null != P
                ? (0, t.jsx)("img", { alt: "", src: P, className: I.Dp })
                : (0, t.jsx)(v.A, { applicationId: n.id, name: n.name, glyphSize: 20, className: I.oL }),
        name: (0, t.jsx)(s.E, { variant: "body-md/medium", color: "text-strong", lineClamp: 1, children: n.name }),
        description:
            null != R && R.length > 0
                ? (0, t.jsx)(s.E, {
                      className: I.h_,
                      variant: "body-xs/normal",
                      color: "text-subtle",
                      lineClamp: 3,
                      children: R,
                  })
                : null,
        notice: i,
        footer:
            o || null != r || null != N
                ? (0, t.jsxs)(t.Fragment, {
                      children: [
                          (0, t.jsx)("div", {
                              className: I.al,
                              "aria-hidden": null == r,
                              children: null != r ? (0, t.jsx)(_.A, { creator: r, guildId: u }) : null,
                          }),
                          null != N ? (0, t.jsx)(C, { project: N, guildId: u, ticket: L, onClose: b }) : null,
                      ],
                  })
                : null,
    });
}
