l.d(n, { s: () => R, A: () => P });
var t = l(477900),
    r = l(582128),
    o = l(621466),
    a = l(855986),
    i = l(954040),
    s = l(834730),
    u = l(43990),
    c = l(152367),
    d = l(587895),
    p = l(421773),
    v = l(605106),
    m = l(499466),
    j = l(537129),
    g = l(104299),
    f = l(32639),
    x = l(400880),
    h = l(316980),
    C = l(533835),
    A = l(95264),
    _ = l(215380),
    I = l(146587);
function E(e) {
    let { project: n, guildId: l, ticket: r, onClose: o } = e;
    return (0, t.jsx)(u.$, {
        variant: "primary",
        size: "sm",
        text: I.intl.string(_.default.XWgAfc),
        onClick: () => {
            (o(), (0, A.A)(n, l, r));
        },
    });
}
var N = l(261493),
    b = l(995377),
    L = l(41799);
function P(e) {
    let { applicationId: n, guildId: l, targetElementRef: a, disabled: i = !1, openOnFocus: s = !1, ...u } = e,
        { isHovered: c, setIsHovered: d, onMouseEnter: v, onMouseLeave: j, cancelTimers: g } = (0, p.A)(500, 150),
        [f, x] = r.useState(!1),
        [h, C] = r.useState(!1),
        A = r.useRef(null),
        _ = r.useRef({ targetHovered: !1, targetFocused: !1, cardHovered: !1 }),
        I = (0, m.m0)({ guildId: l ?? void 0, location: "ConjureAppHoverCard" }),
        E = r.useCallback(() => {
            ((_.current = { targetHovered: !1, targetFocused: !1, cardHovered: !1 }), g(), d(!1), C(!1));
        }, [g, d]),
        N = r.useCallback(
            (e, n) => {
                let l = _.current;
                ((l[e] = n),
                    C(l.targetHovered || l.targetFocused || l.cardHovered),
                    n ? v() : l.targetHovered || l.targetFocused || l.cardHovered || j());
            },
            [v, j],
        );
    r.useEffect(() => {
        let e = a.current;
        if (!i && null != e)
            return (
                e.addEventListener("mouseenter", n),
                e.addEventListener("mouseleave", l),
                e.addEventListener("mousedown", E),
                s && (e.addEventListener("focus", t), e.addEventListener("blur", r)),
                () => {
                    (e.removeEventListener("mouseenter", n),
                        e.removeEventListener("mouseleave", l),
                        e.removeEventListener("mousedown", E),
                        e.removeEventListener("focus", t),
                        e.removeEventListener("blur", r),
                        E());
                }
            );
        function n() {
            (x(!0), N("targetHovered", !0));
        }
        function l(e) {
            if ((0, o.vq)(e.relatedTarget, Node) && A.current?.contains(e.relatedTarget) === !0) {
                _.current.targetHovered = !1;
                return;
            }
            N("targetHovered", !1);
        }
        function t() {
            e?.matches(":focus-visible") === !0 && (x(!0), N("targetFocused", !0));
        }
        function r() {
            N("targetFocused", !1);
        }
    }, [i, s, a, N, E]);
    let b = r.useCallback(() => N("cardHovered", !0), [N]),
        L = r.useCallback(() => N("cardHovered", !1), [N]);
    return f
        ? (0, t.jsx)(w, {
              ...u,
              applicationId: n,
              guildId: l ?? null,
              canAccessConjure: I,
              targetElementRef: a,
              isHovered: c,
              isPointerOver: h,
              cardRef: A,
              onCardEnter: b,
              onCardLeave: L,
              onClose: E,
          })
        : null;
}
function w(e) {
    let {
            applicationId: n,
            guildId: l,
            canAccessConjure: o,
            targetElementRef: s,
            isHovered: u,
            isPointerOver: c,
            cardRef: p,
            onCardEnter: v,
            onCardLeave: m,
            onClose: g,
            position: f,
            spacing: C,
        } = e,
        A = (0, a.bG)([d.A], () => (null != n && d.A.isHydrated(n) ? d.A.getApplication(n) : null), [n]);
    r.useEffect(() => {
        (c || u) && (0, j.A)(n);
    }, [n, c, u]);
    let _ = A?.conjureProjectId != null ? A : null,
        I = null != _,
        {
            creator: E,
            originalCreator: N,
            project: b,
            remixProject: L,
            editProject: P,
            isSettled: w,
        } = (0, h.A)(_, l, o && (c || u)),
        H = u && I;
    return (0, t.jsx)(i.Y, {
        targetElementRef: s,
        position: f,
        animationPosition: "top",
        spacing: C,
        shouldShow: H,
        onRequestClose: g,
        renderPopout: () =>
            null != _
                ? (0, t.jsx)(R, {
                      application: _,
                      project: o ? b : null,
                      creator: o ? E : null,
                      originalCreator: o ? N : null,
                      isCreatorLoading: o && !w,
                      remixProject: o ? L : null,
                      editProject: o ? P : null,
                      guildId: l,
                      openAppButton:
                          null != b ? (0, t.jsx)(x.A, { project: b, application: _, guildId: l, onClose: g }) : null,
                      inPopout: !0,
                      cardRef: p,
                      onMouseEnter: v,
                      onMouseLeave: m,
                      onClose: g,
                  })
                : null,
        children: () => null,
    });
}
function H(e) {
    e.stopPropagation();
}
function R(e) {
    let n,
        {
            application: l,
            project: r = null,
            creator: o,
            originalCreator: a = null,
            isCreatorLoading: i = !1,
            remixProject: d,
            editProject: p = null,
            notice: m,
            guildId: j,
            linkRemix: x,
            onPreview: h,
            previewActionLabel: A,
            openAppButton: _,
            inModal: P = !1,
            inPopout: w = !1,
            cardRef: R,
            onMouseEnter: k,
            onMouseLeave: T,
            onClose: M,
        } = e,
        {
            ownerProject: S,
            copyProject: y,
            copyTicket: O,
        } = ((n = (0, C.A)(d)),
        null != x
            ? { ownerProject: null, copyProject: x.project, copyTicket: x.ticket ?? void 0 }
            : { ownerProject: p, copyProject: n ? d : null, copyTicket: void 0 }),
        D = l.getIconURL(96),
        F = l.description?.trim();
    return (0, t.jsx)(N.A, {
        projectId: l.conjureProjectId,
        coverURL: l.getCoverImageURL(640),
        preview: null == h ? void 0 : { name: l.name, label: A, open: h },
        coverAction: _,
        inModal: P,
        cardRef: R,
        onMouseEnter: k,
        onMouseLeave: T,
        onClick: w ? H : void 0,
        onMouseDown: w ? H : void 0,
        onContextMenu: w ? H : void 0,
        icon:
            null != D
                ? (0, t.jsx)("img", { alt: "", src: D, className: L.Dp })
                : (0, t.jsx)(g.A, { applicationId: l.id, name: l.name, glyphSize: 20, className: L.oL }),
        name: (0, t.jsx)(s.E, { variant: "body-md/medium", color: "text-strong", lineClamp: 1, children: l.name }),
        description:
            (null != F && F.length > 0) || null != a
                ? (0, t.jsxs)(t.Fragment, {
                      children: [
                          null != F && F.length > 0
                              ? (0, t.jsx)(s.E, {
                                    className: L.h_,
                                    variant: "body-xs/normal",
                                    color: "text-subtle",
                                    lineClamp: 3,
                                    children: F,
                                })
                              : null,
                          null != a ? (0, t.jsx)(b.hx, { originalCreator: a, guildId: j }) : null,
                      ],
                  })
                : null,
        notice: m,
        footer:
            i || null != o || null != S || null != y
                ? (0, t.jsxs)(t.Fragment, {
                      children: [
                          (0, t.jsx)("div", {
                              className: L.al,
                              "aria-hidden": null == o,
                              children:
                                  null != o
                                      ? (0, t.jsx)(b.Ay, {
                                            creator: o,
                                            guildId: j,
                                            surface: (0, v.X)(r ?? p ?? d ?? x?.project, j),
                                            onBeforeOpenConjure: M,
                                        })
                                      : null,
                          }),
                          null != S
                              ? (0, t.jsx)(u.$, {
                                    variant: "secondary",
                                    size: "sm",
                                    icon: c.MagicWandIcon,
                                    text: I.intl.string(I.t.bt75uw),
                                    onClick: () => {
                                        (M(), (0, f.A)(S, l.id));
                                    },
                                })
                              : null != y
                                ? (0, t.jsx)(E, { project: y, guildId: j, ticket: O, onClose: M })
                                : null,
                      ],
                  })
                : null,
    });
}
