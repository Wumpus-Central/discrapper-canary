n.d(l, { s: () => S, A: () => b });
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
    x = n(533835),
    f = n(43990),
    h = n(95264),
    j = n(215380),
    A = n(146587);
function C(e) {
    let { project: l, guildId: n, ticket: r, onClose: o } = e;
    return (0, t.jsx)(f.$, {
        variant: "primary",
        size: "sm",
        text: A.intl.string(j.default.XWgAfc),
        onClick: () => {
            (o(), (0, h.A)(l, n, r));
        },
    });
}
var I = n(827656),
    _ = n(261493),
    E = n(41799);
function b(e) {
    let { applicationId: l, guildId: n, targetElementRef: a, disabled: i = !1, openOnFocus: s = !1, ...u } = e,
        { isHovered: p, setIsHovered: v, onMouseEnter: m, onMouseLeave: g, cancelTimers: x } = (0, d.A)(500, 150),
        [f, h] = r.useState(!1),
        [j, A] = r.useState(!1),
        C = r.useRef(null),
        I = r.useRef({ targetHovered: !1, targetFocused: !1, cardHovered: !1 }),
        _ = (0, c.m0)({ guildId: n ?? void 0, location: "ConjureAppHoverCard" }),
        E = r.useCallback(() => {
            ((I.current = { targetHovered: !1, targetFocused: !1, cardHovered: !1 }), x(), v(!1), A(!1));
        }, [x, v]),
        b = r.useCallback(
            (e, l) => {
                let n = I.current;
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
            (h(!0), b("targetHovered", !0));
        }
        function n(e) {
            if ((0, o.vq)(e.relatedTarget, Node) && C.current?.contains(e.relatedTarget) === !0) {
                I.current.targetHovered = !1;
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
    }, [i, s, a, b, E]);
    let L = r.useCallback(() => b("cardHovered", !0), [b]),
        S = r.useCallback(() => b("cardHovered", !1), [b]);
    return f
        ? (0, t.jsx)(N, {
              ...u,
              applicationId: l,
              guildId: n ?? null,
              canAccessConjure: _,
              targetElementRef: a,
              isHovered: p,
              isPointerOver: j,
              cardRef: C,
              onCardEnter: L,
              onCardLeave: S,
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
            onCardEnter: x,
            onCardLeave: f,
            onClose: h,
            position: j,
            spacing: A,
        } = e,
        C = (0, a.bG)([u.A], () => (null != l && u.A.isHydrated(l) ? u.A.getApplication(l) : null), [l]);
    r.useEffect(() => {
        (c || d) && (0, p.A)(l);
    }, [l, c, d]);
    let I = C?.conjureProjectId != null ? C : null,
        _ = null != I,
        { creator: E, originalCreator: b, project: N, remixProject: L, isSettled: P } = (0, g.A)(I, n, o && (c || d)),
        R = d && _;
    return (0, t.jsx)(i.Y, {
        targetElementRef: s,
        position: j,
        animationPosition: "top",
        spacing: A,
        shouldShow: R,
        onRequestClose: h,
        renderPopout: () =>
            null != I
                ? (0, t.jsx)(S, {
                      application: I,
                      creator: o ? E : null,
                      originalCreator: o ? b : null,
                      isCreatorLoading: o && !P,
                      remixProject: o ? L : null,
                      guildId: n,
                      openAppButton:
                          null != N ? (0, t.jsx)(m.A, { project: N, application: I, guildId: n, onClose: h }) : null,
                      inPopout: !0,
                      cardRef: v,
                      onMouseEnter: x,
                      onMouseLeave: f,
                      onClose: h,
                  })
                : null,
        children: () => null,
    });
}
function L(e) {
    e.stopPropagation();
}
function S(e) {
    let l,
        {
            application: n,
            creator: r,
            originalCreator: o = null,
            isCreatorLoading: a = !1,
            remixProject: i,
            notice: u,
            guildId: d,
            linkRemix: c,
            onPreview: p,
            previewActionLabel: m,
            openAppButton: g,
            inModal: f = !1,
            inPopout: h = !1,
            cardRef: j,
            onMouseEnter: A,
            onMouseLeave: b,
            onClose: N,
        } = e,
        { copyProject: S, copyTicket: P } =
            ((l = (0, x.A)(i)),
            null != c
                ? { ownerProject: null, copyProject: c.project, copyTicket: c.ticket ?? void 0 }
                : { ownerProject: null, copyProject: l ? i : null, copyTicket: void 0 }),
        R = n.getIconURL(96),
        y = n.description?.trim();
    return (0, t.jsx)(_.A, {
        projectId: n.conjureProjectId,
        coverURL: n.getCoverImageURL(640),
        preview: null == p ? void 0 : { name: n.name, label: m, open: p },
        coverAction: g,
        inModal: f,
        cardRef: j,
        onMouseEnter: A,
        onMouseLeave: b,
        onClick: h ? L : void 0,
        onMouseDown: h ? L : void 0,
        onContextMenu: h ? L : void 0,
        icon:
            null != R
                ? (0, t.jsx)("img", { alt: "", src: R, className: E.Dp })
                : (0, t.jsx)(v.A, { applicationId: n.id, name: n.name, glyphSize: 20, className: E.oL }),
        name: (0, t.jsx)(s.E, { variant: "body-md/medium", color: "text-strong", lineClamp: 1, children: n.name }),
        description:
            (null != y && y.length > 0) || null != o
                ? (0, t.jsxs)(t.Fragment, {
                      children: [
                          null != y && y.length > 0
                              ? (0, t.jsx)(s.E, {
                                    className: E.h_,
                                    variant: "body-xs/normal",
                                    color: "text-subtle",
                                    lineClamp: 3,
                                    children: y,
                                })
                              : null,
                          null != o ? (0, t.jsx)(I.h, { originalCreator: o, guildId: d }) : null,
                      ],
                  })
                : null,
        notice: u,
        footer:
            a || null != r || null != S
                ? (0, t.jsxs)(t.Fragment, {
                      children: [
                          (0, t.jsx)("div", {
                              className: E.al,
                              "aria-hidden": null == r,
                              children:
                                  null != r ? (0, t.jsx)(I.A, { creator: r, isCopy: null != o, guildId: d }) : null,
                          }),
                          null != S ? (0, t.jsx)(C, { project: S, guildId: d, ticket: P, onClose: N }) : null,
                      ],
                  })
                : null,
    });
}
