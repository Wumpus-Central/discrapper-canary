l.d(n, { s: () => S, A: () => P });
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
    v = l(499466),
    m = l(537129),
    g = l(104299),
    f = l(32639),
    j = l(400880),
    h = l(316980),
    x = l(533835),
    C = l(95264),
    A = l(215380),
    _ = l(146587);
function E(e) {
    let { project: n, guildId: l, ticket: r, onClose: o } = e;
    return (0, t.jsx)(u.$, {
        variant: "primary",
        size: "sm",
        text: _.intl.string(A.default.XWgAfc),
        onClick: () => {
            (o(), (0, C.A)(n, l, r));
        },
    });
}
var I = l(261493),
    b = l(995377),
    N = l(41799);
function P(e) {
    let { applicationId: n, guildId: l, targetElementRef: a, disabled: i = !1, openOnFocus: s = !1, ...u } = e,
        { isHovered: c, setIsHovered: d, onMouseEnter: m, onMouseLeave: g, cancelTimers: f } = (0, p.A)(500, 150),
        [j, h] = r.useState(!1),
        [x, C] = r.useState(!1),
        A = r.useRef(null),
        _ = r.useRef({ targetHovered: !1, targetFocused: !1, cardHovered: !1 }),
        E = (0, v.m0)({ guildId: l ?? void 0, location: "ConjureAppHoverCard" }),
        I = r.useCallback(() => {
            ((_.current = { targetHovered: !1, targetFocused: !1, cardHovered: !1 }), f(), d(!1), C(!1));
        }, [f, d]),
        b = r.useCallback(
            (e, n) => {
                let l = _.current;
                ((l[e] = n),
                    C(l.targetHovered || l.targetFocused || l.cardHovered),
                    n ? m() : l.targetHovered || l.targetFocused || l.cardHovered || g());
            },
            [m, g],
        );
    r.useEffect(() => {
        let e = a.current;
        if (!i && null != e)
            return (
                e.addEventListener("mouseenter", n),
                e.addEventListener("mouseleave", l),
                e.addEventListener("mousedown", I),
                s && (e.addEventListener("focus", t), e.addEventListener("blur", r)),
                () => {
                    (e.removeEventListener("mouseenter", n),
                        e.removeEventListener("mouseleave", l),
                        e.removeEventListener("mousedown", I),
                        e.removeEventListener("focus", t),
                        e.removeEventListener("blur", r),
                        I());
                }
            );
        function n() {
            (h(!0), b("targetHovered", !0));
        }
        function l(e) {
            if ((0, o.vq)(e.relatedTarget, Node) && A.current?.contains(e.relatedTarget) === !0) {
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
    }, [i, s, a, b, I]);
    let N = r.useCallback(() => b("cardHovered", !0), [b]),
        P = r.useCallback(() => b("cardHovered", !1), [b]);
    return j
        ? (0, t.jsx)(L, {
              ...u,
              applicationId: n,
              guildId: l ?? null,
              canAccessConjure: E,
              targetElementRef: a,
              isHovered: c,
              isPointerOver: x,
              cardRef: A,
              onCardEnter: N,
              onCardLeave: P,
              onClose: I,
          })
        : null;
}
function L(e) {
    let {
            applicationId: n,
            guildId: l,
            canAccessConjure: o,
            targetElementRef: s,
            isHovered: u,
            isPointerOver: c,
            cardRef: p,
            onCardEnter: v,
            onCardLeave: g,
            onClose: f,
            position: x,
            spacing: C,
        } = e,
        A = (0, a.bG)([d.A], () => (null != n && d.A.isHydrated(n) ? d.A.getApplication(n) : null), [n]);
    r.useEffect(() => {
        (c || u) && (0, m.A)(n);
    }, [n, c, u]);
    let _ = A?.conjureProjectId != null ? A : null,
        E = null != _,
        {
            creator: I,
            originalCreator: b,
            project: N,
            remixProject: P,
            editProject: L,
            isSettled: w,
        } = (0, h.A)(_, l, o && (c || u)),
        H = u && E;
    return (0, t.jsx)(i.Y, {
        targetElementRef: s,
        position: x,
        animationPosition: "top",
        spacing: C,
        shouldShow: H,
        onRequestClose: f,
        renderPopout: () =>
            null != _
                ? (0, t.jsx)(S, {
                      application: _,
                      creator: o ? I : null,
                      originalCreator: o ? b : null,
                      isCreatorLoading: o && !w,
                      remixProject: o ? P : null,
                      editProject: o ? L : null,
                      guildId: l,
                      openAppButton:
                          null != N ? (0, t.jsx)(j.A, { project: N, application: _, guildId: l, onClose: f }) : null,
                      inPopout: !0,
                      cardRef: p,
                      onMouseEnter: v,
                      onMouseLeave: g,
                      onClose: f,
                  })
                : null,
        children: () => null,
    });
}
function w(e) {
    e.stopPropagation();
}
function S(e) {
    let n,
        {
            application: l,
            creator: r,
            originalCreator: o = null,
            isCreatorLoading: a = !1,
            remixProject: i,
            editProject: d = null,
            notice: p,
            guildId: v,
            linkRemix: m,
            onPreview: j,
            previewActionLabel: h,
            openAppButton: C,
            inModal: A = !1,
            inPopout: P = !1,
            cardRef: L,
            onMouseEnter: S,
            onMouseLeave: H,
            onClose: R,
        } = e,
        {
            ownerProject: k,
            copyProject: T,
            copyTicket: M,
        } = ((n = (0, x.A)(i)),
        null != m
            ? { ownerProject: null, copyProject: m.project, copyTicket: m.ticket ?? void 0 }
            : { ownerProject: d, copyProject: n ? i : null, copyTicket: void 0 }),
        y = l.getIconURL(96),
        O = l.description?.trim();
    return (0, t.jsx)(I.A, {
        projectId: l.conjureProjectId,
        coverURL: l.getCoverImageURL(640),
        preview: null == j ? void 0 : { name: l.name, label: h, open: j },
        coverAction: C,
        inModal: A,
        cardRef: L,
        onMouseEnter: S,
        onMouseLeave: H,
        onClick: P ? w : void 0,
        onMouseDown: P ? w : void 0,
        onContextMenu: P ? w : void 0,
        icon:
            null != y
                ? (0, t.jsx)("img", { alt: "", src: y, className: N.Dp })
                : (0, t.jsx)(g.A, { applicationId: l.id, name: l.name, glyphSize: 20, className: N.oL }),
        name: (0, t.jsx)(s.E, { variant: "body-md/medium", color: "text-strong", lineClamp: 1, children: l.name }),
        description:
            (null != O && O.length > 0) || null != o
                ? (0, t.jsxs)(t.Fragment, {
                      children: [
                          null != O && O.length > 0
                              ? (0, t.jsx)(s.E, {
                                    className: N.h_,
                                    variant: "body-xs/normal",
                                    color: "text-subtle",
                                    lineClamp: 3,
                                    children: O,
                                })
                              : null,
                          null != o ? (0, t.jsx)(b.hx, { originalCreator: o, guildId: v }) : null,
                      ],
                  })
                : null,
        notice: p,
        footer:
            a || null != r || null != k || null != T
                ? (0, t.jsxs)(t.Fragment, {
                      children: [
                          (0, t.jsx)("div", {
                              className: N.al,
                              "aria-hidden": null == r,
                              children:
                                  null != r
                                      ? (0, t.jsx)(b.Ay, { creator: r, guildId: v, onBeforeOpenConjure: R })
                                      : null,
                          }),
                          null != k
                              ? (0, t.jsx)(u.$, {
                                    variant: "secondary",
                                    size: "sm",
                                    icon: c.MagicWandIcon,
                                    text: _.intl.string(_.t.bt75uw),
                                    onClick: () => {
                                        (R(), (0, f.A)(k, l.id));
                                    },
                                })
                              : null != T
                                ? (0, t.jsx)(E, { project: T, guildId: v, ticket: M, onClose: R })
                                : null,
                      ],
                  })
                : null,
    });
}
