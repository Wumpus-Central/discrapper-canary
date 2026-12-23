n.d(t, { kH: () => ed });
var i = n(477900),
    r = n(582128),
    a = n(314266),
    s = n(598748),
    l = n(908804);
let o = r.createContext(null);
function d() {
    let e = r.useContext(o);
    if (null == e) throw Error("useLayoutRendererContext must be used within a LayoutRenderer");
    return e;
}
var u = n(108089),
    c = n(503698),
    _ = n.n(c),
    E = n(834730),
    f = n(779300),
    A = n(835792);
function h(e) {
    let { variant: t, media: n, alt: r } = e;
    return null != n
        ? (0, i.jsx)(E.E, {
              variant: t,
              children: (0, i.jsx)("img", {
                  src: n.url,
                  width: n.width,
                  height: n.height,
                  className: A.K,
                  alt: r ?? "",
              }),
          })
        : null;
}
var I = n(436385);
function p(e) {
    let { width: t, variant: n, className: r } = e;
    return (0, i.jsx)(E.E, {
        variant: n ?? "body-md/normal",
        children: (0, i.jsx)("div", {
            className: _()(I.z, r),
            style: null != t ? { "--skeleton-text-width": t } : void 0,
            children: (0, i.jsx)("div", { className: I.v }),
        }),
    });
}
var m = n(33683);
function g(e) {
    let {
            component: t,
            variant: n,
            color: r,
            required: a = !1,
            className: s,
            lineClamp: l,
            imagePosition: o = "right",
            hideLabel: u = !1,
        } = e,
        { resolveFieldValue: c, numberFormat: A, renderText: I } = d(),
        g = (0, f.Hx)(t, c, A, a, u);
    if ("hidden" === g.status) return null;
    if ("skeleton" === g.status) return (0, i.jsx)(p, { variant: n, className: s });
    let T = null != g.icon ? (0, i.jsx)(h, { media: g.icon, variant: n }) : null;
    return (0, i.jsxs)("div", {
        className: _()(m.k, s),
        children: [
            null != T && "left" === o ? T : null,
            (0, i.jsx)(E.E, { variant: n, color: r, lineClamp: l, children: I?.(g.text) ?? g.text }),
            null != T && "right" === o ? T : null,
        ],
    });
}
var T = n(640056);
function S(e) {
    let { variant: t = "default", textColor: n } = e,
        { surfaceConfig: r } = d(),
        a = "badge" === t;
    return (0, i.jsx)("div", {
        className: T.z,
        children: (0, i.jsx)(g, {
            component: r.components.stat,
            className: T.Q,
            variant: a ? "body-xs/normal" : "body-xs/semibold",
            color: n,
            hideLabel: a,
            required: !0,
            imagePosition: "left",
            lineClamp: 1,
        }),
    });
}
var N = n(835887);
function C(e) {
    let { className: t } = e;
    return (0, i.jsx)("div", { className: _()(N.z, t) });
}
var O = n(398251),
    R = n(836032);
function y(e) {
    let { small: t = !1, image: n } = e;
    return (0, i.jsxs)("div", {
        className: _()(R.kL, { [R.PG]: t }),
        children: [
            (0, i.jsxs)("div", {
                className: R.Qs,
                children: [
                    (0, i.jsx)("div", { className: R.wx }),
                    (0, i.jsx)("div", { className: R.yF }),
                    (0, i.jsxs)("div", {
                        className: R.M1,
                        children: [
                            (0, i.jsx)("div", { className: R.dJ }),
                            (0, i.jsx)("div", { className: R.dJ }),
                            (0, i.jsx)("div", { className: R.dJ }),
                            (0, i.jsx)("div", { className: R.dJ }),
                            (0, i.jsx)("div", { className: R.dJ }),
                            (0, i.jsx)("div", { className: R.dJ }),
                        ],
                    }),
                ],
            }),
            n,
        ],
    });
}
var L = n(170118);
function b(e) {
    let { small: t = !1 } = e,
        { surfaceConfig: n, resolveFieldValue: r } = d(),
        a = r(n.components.contained_image?.fields.image, [O.o.MEDIA]);
    return (0, i.jsx)(y, {
        small: t,
        image: (0, i.jsx)("div", {
            className: L.ZS,
            children:
                null != a
                    ? (0, i.jsx)("img", { alt: "", src: a.media.url, className: L.Sl })
                    : (0, i.jsx)(C, { className: L.h2 }),
        }),
    });
}
function D(e) {
    let { media: t, ...n } = e;
    return (0, i.jsx)("img", {
        ...n,
        src: t.url,
        style: { ...e.style, width: "100%", aspectRatio: e.media.width / e.media.height },
        alt: e.alt ?? "",
    });
}
var v = n(506619),
    P = n(15555);
function M(e) {
    let { surfaceConfig: t, resolveFieldValue: n } = d(),
        r = n(t.components.hero_image?.fields.image, [O.o.MEDIA]);
    return (0, i.jsx)(y, {
        ...e,
        image: (0, i.jsx)("div", {
            className: P.ZS,
            children:
                null != r
                    ? (0, i.jsx)(D, { alt: "", media: r.media, className: _()(P.c8, v.g) })
                    : (0, i.jsx)(C, { className: P.pm }),
        }),
    });
}
var U = n(123292),
    w = n(402233);
function G(e) {
    let { image: t } = e,
        { header: n, surfaceConfig: r, onClick: a } = d();
    return (0, i.jsxs)("div", {
        className: w.zr,
        children: [
            (0, i.jsxs)("div", {
                className: w.rf,
                children: [
                    n,
                    (0, i.jsxs)("div", {
                        className: w.Qs,
                        children: [
                            (0, i.jsx)(g, {
                                component: r.components.stat,
                                variant: "heading-xs/semibold",
                                lineClamp: 1,
                                required: !0,
                            }),
                            (0, i.jsx)(U.Q, {
                                textVariant: "body-xs/normal",
                                variant: "secondary",
                                text: "View All Stats",
                                onClick: a,
                            }),
                        ],
                    }),
                ],
            }),
            t,
        ],
    });
}
var x = n(425367);
function k() {
    let { surfaceConfig: e, resolveFieldValue: t } = d(),
        n = t(e.components.contained_image?.fields.image, [O.o.MEDIA]);
    return (0, i.jsx)(G, {
        image: (0, i.jsx)("div", {
            className: x.ZS,
            children:
                null != n
                    ? (0, i.jsx)("img", { alt: "", src: n.media.url, className: x.Sl })
                    : (0, i.jsx)(C, { className: x.h2 }),
        }),
    });
}
var F = n(853512);
function B() {
    let { surfaceConfig: e, resolveFieldValue: t } = d(),
        n = t(e.components.hero_image?.fields.image, [O.o.MEDIA]);
    return (0, i.jsx)(G, {
        image:
            null != n
                ? (0, i.jsx)("div", {
                      className: F.Xr,
                      children: (0, i.jsx)(D, { media: n.media, className: _()(F.c8, v.g) }),
                  })
                : (0, i.jsx)(C, { className: F.pm }),
    });
}
var V = n(193396);
function H(e) {
    let { resolveFieldValue: t } = d(),
        n = t(e.componentConfig?.fields.image, [O.o.MEDIA]),
        r = t(e.componentConfig?.fields.name, [O.o.STRING]),
        a = (0, f.Mn)(e.componentConfig, "description", t, !1);
    return (0, i.jsxs)("div", {
        className: V.E4,
        children: [
            null != n
                ? (0, i.jsx)("img", { src: n.media.url, className: V.bA, alt: "" })
                : (0, i.jsx)(C, { className: V.ET }),
            (0, i.jsxs)("div", {
                className: V.Vx,
                children: [
                    null != r
                        ? (0, i.jsx)(E.E, { variant: "body-sm/medium", lineClamp: 2, children: r.value })
                        : (0, i.jsx)(p, { variant: "body-sm/medium", width: "6ch" }),
                    "value" === a.status
                        ? (0, i.jsx)(E.E, {
                              variant: "body-xs/medium",
                              color: "text-subtle",
                              lineClamp: 2,
                              children: a.text,
                          })
                        : "skeleton" === a.status
                          ? (0, i.jsx)(p, { variant: "body-xs/medium", width: "10ch" })
                          : null,
                ],
            }),
        ],
    });
}
function j() {
    let { surfaceConfig: e } = d();
    return (0, i.jsxs)("div", {
        className: V.zr,
        children: [
            (0, i.jsx)(H, { componentConfig: e.components.item_1 }),
            (0, i.jsx)(H, { componentConfig: e.components.item_2 }),
            (0, i.jsx)(H, { componentConfig: e.components.item_3 }),
            (0, i.jsx)(H, { componentConfig: e.components.item_4 }),
        ],
    });
}
var W = n(465453),
    Y = n(163944);
function K(e) {
    let { layout: t, fields: n, slots: a, showSkeletons: s } = e,
        { resolveFieldValue: o, numberFormat: u, renderText: c, renderItemLink: A, widgetName: h } = d(),
        I = t === l.U.WIDGET_BOTTOM_CONJURE_SINGLE_LINE_LIST,
        m = t === l.U.WIDGET_BOTTOM_CONJURE_GRID,
        g = o(n.url, [O.o.STRING])?.value,
        T = null != A && (0, W.CY)(g);
    function S(e) {
        let t = n[e],
            r = "label" === e,
            l = r ? "body-sm/normal" : "body-xs/normal",
            d = (function (e, t) {
                if (null == e) return null;
                let n = (0, W._x)(e, o);
                if (null == n) return s ? (0, i.jsx)(p, { variant: t }) : null;
                let r = "number" == typeof n.value ? u.format(n.value) : n.value;
                return null == c ? r : T ? c(r, { plain: !0 }) : c(r);
            })(t, l),
            f = (m || I) && a.has(e);
        if (null == d && !f) return { node: null, hasContent: !1 };
        let A = _()(Y.Xp, { [Y.w2]: "left_label" === e, [Y.ZM]: "right_label" === e, [Y.L7]: m });
        return {
            hasContent: null != d,
            node: (0, i.jsx)("div", {
                className: A,
                dir: "auto",
                "aria-hidden": null == d,
                children: (0, i.jsx)(E.E, {
                    variant: l,
                    color: T ? "text-link" : r ? "text-default" : "text-subtle",
                    lineClamp: 1,
                    children: d,
                }),
            }),
        };
    }
    let N = a.has("thumbnail") ? o(n.thumbnail, [O.o.MEDIA]) : null,
        C = a.has("thumbnail") && (null != N || s),
        R = m && a.has("thumbnail") && null == N && !s,
        y = o(n.current, [O.o.NUMBER]),
        L = o(n.max, [O.o.NUMBER]),
        b = null != y && Number.isFinite(y.value),
        D = r.useId(),
        v = S("label"),
        P = S("sublabel"),
        M = I ? S("left_label") : { node: null, hasContent: !1 },
        U = I ? S("right_label") : { node: null, hasContent: !1 },
        w = v.hasContent || P.hasContent,
        G = I || null != v.node || null != P.node,
        x = _()(Y.AS, { [Y.ux]: m, [Y.J0]: I, [Y.gd]: !I && !m }),
        k = m && !w ? (g ?? h ?? "") : "",
        F = (0, i.jsxs)(i.Fragment, {
            children: [
                C
                    ? null == N
                        ? (0, i.jsx)("div", { className: Y.xn, "aria-hidden": "true" })
                        : (0, i.jsx)("img", { className: Y.xn, alt: k, src: N.media.url })
                    : R
                      ? (0, i.jsx)("div", { className: Y.nQ, "aria-hidden": "true" })
                      : null,
                G || b
                    ? (0, i.jsxs)("div", {
                          className: Y.rv,
                          children: [
                              M.node,
                              G &&
                                  (0, i.jsxs)("div", {
                                      className: Y.WD,
                                      id: D,
                                      "aria-hidden": !w,
                                      children: [v.node, P.node],
                                  }),
                              U.node,
                              b &&
                                  (0, i.jsx)("progress", {
                                      className: Y.qB,
                                      "aria-labelledby": w ? D : void 0,
                                      "aria-label": w ? void 0 : h,
                                      max: 100,
                                      value: null != L && Number.isFinite(L.value) && L.value > 0 ? (0, f.eq)(y, L) : 0,
                                  }),
                          ],
                      })
                    : null,
            ],
        });
    return T ? A({ href: g, className: x, children: F }) : (0, i.jsx)("div", { className: x, children: F });
}
function $() {
    let { surfaceConfig: e, resolutionContext: t, resolveFieldValue: n, showSkeletons: r } = d(),
        a = r ?? !(0, W.iQ)(e, t),
        { layout: s, components: o } = e,
        u = o.grid?.fields.items_per_row?.value,
        c = (0, W.lU)(o, n, a);
    if (0 === c.length) return null;
    let E = (0, W.RS)(c, n, a);
    return (0, i.jsx)("div", {
        className: _()(Y.Qs, { [Y.hu]: s === l.U.WIDGET_BOTTOM_CONJURE_SINGLE_LINE_LIST, [Y.E0]: E.has("current") }),
        "data-columns": u,
        children: c.map((e) => {
            let { key: t, fields: n } = e;
            return (0, i.jsx)(K, { layout: s, fields: n, slots: E, showSkeletons: a }, t);
        }),
    });
}
var z = n(141255);
function X() {
    let { surfaceConfig: e, resolveFieldValue: t } = d(),
        n = r.useId(),
        a = t(e.components.objective?.fields.image, [O.o.MEDIA]),
        s = t(e.components.objective?.fields.name, [O.o.STRING]),
        l = (0, f.Mn)(e.components.objective, "description", t, !1),
        o = t(e.components.progress?.fields.current, [O.o.NUMBER]),
        u = t(e.components.progress?.fields.max, [O.o.NUMBER]),
        c = (0, f.eq)(o, u);
    return (0, i.jsxs)("div", {
        className: z.zr,
        children: [
            null != a
                ? (0, i.jsx)("img", { src: a.media.url, className: z.Sl, alt: "" })
                : (0, i.jsx)(C, { className: z.Sl }),
            (0, i.jsxs)("div", {
                className: z.Qs,
                children: [
                    (0, i.jsx)("div", {
                        className: z.L$,
                        role: "progressbar",
                        "aria-labelledby": n,
                        "aria-valuenow": o?.value ?? 0,
                        "aria-valuemax": u?.value ?? 1,
                        "aria-valuetext": null != u && null != o ? `${o.value} of ${u.value}` : void 0,
                        children: (0, i.jsx)("div", { className: z.qB, style: { "--custom-progress": `${c}%` } }),
                    }),
                    (0, i.jsxs)("div", {
                        className: z.P_,
                        children: [
                            (0, i.jsxs)("div", {
                                className: z.n_,
                                children: [
                                    null != s
                                        ? (0, i.jsx)(E.E, {
                                              tag: "div",
                                              variant: "heading-xs/medium",
                                              id: n,
                                              lineClamp: 2,
                                              children: s.value,
                                          })
                                        : (0, i.jsx)(p, { variant: "heading-xs/medium" }),
                                    "value" === l.status
                                        ? (0, i.jsx)(E.E, {
                                              variant: "body-xs/medium",
                                              color: "text-subtle",
                                              lineClamp: 2,
                                              children: l.text,
                                          })
                                        : "skeleton" === l.status
                                          ? (0, i.jsx)(p, { variant: "body-xs/medium" })
                                          : null,
                                ],
                            }),
                            null != o
                                ? (0, i.jsx)(E.E, {
                                      variant: "body-sm/medium",
                                      lineClamp: 1,
                                      className: z.l_,
                                      children: null != u ? `${o.value}/${u.value}` : `${(0, f.rr)(o.value)}%`,
                                  })
                                : (0, i.jsx)(p, { variant: "body-sm/medium", width: "4ch" }),
                        ],
                    }),
                ],
            }),
        ],
    });
}
var q = n(620376);
function Q(e) {
    let { component: t, required: n = !1 } = e,
        { resolveFieldValue: r, numberFormat: a, durationFormat: s, renderText: l } = d(),
        o = (0, f.CZ)(
            t,
            r,
            a,
            (e) => {
                let t, n;
                return s.format(
                    ((n = Math.floor((t = Number.isFinite(e) ? Math.max(0, Math.floor(e)) : 0) / 36e5)),
                    {
                        hours: n,
                        minutes: Math.floor(t / 6e4) % 60,
                        seconds: Math.floor(t / 1e3) % 60,
                        milliseconds: t % 1e3,
                    }),
                );
            },
            n,
        );
    return null == o
        ? null
        : (0, i.jsxs)("div", {
              className: q.k,
              children: [
                  "value" === o.value.status
                      ? (0, i.jsxs)("div", {
                            className: q.U,
                            children: [
                                (0, i.jsx)(E.E, {
                                    variant: "body-sm/medium",
                                    lineClamp: 2,
                                    children: l?.(o.value.text) ?? o.value.text,
                                }),
                                null != o.value.icon &&
                                    (0, i.jsx)(h, { variant: "body-sm/medium", media: o.value.icon }),
                            ],
                        })
                      : (0, i.jsx)(p, { variant: "body-sm/medium", width: "8ch" }),
                  "value" === o.label.status
                      ? (0, i.jsx)(E.E, {
                            variant: "body-xs/normal",
                            color: "text-subtle",
                            lineClamp: 2,
                            children: o.label.text,
                        })
                      : "skeleton" === o.label.status
                        ? (0, i.jsx)(p, { variant: "body-xs/normal", width: "6ch" })
                        : null,
              ],
          });
}
var J = n(374205);
function Z() {
    let { surfaceConfig: e } = d();
    return (0, i.jsxs)("div", {
        className: J.w,
        children: [
            (0, i.jsx)(Q, { component: e.components.stat_1, required: !0 }),
            (0, i.jsx)(Q, { component: e.components.stat_2, required: !0 }),
            (0, i.jsx)(Q, { component: e.components.stat_3, required: !0 }),
            (0, i.jsx)(Q, { component: e.components.stat_4, required: !0 }),
            (0, i.jsx)(Q, { component: e.components.stat_5, required: !0 }),
            (0, i.jsx)(Q, { component: e.components.stat_6, required: !0 }),
        ],
    });
}
var ee = n(534514);
function et() {
    let {
            surfaceConfig: e,
            resolutionContext: t,
            resolveFieldValue: n,
            numberFormat: r,
            renderText: a,
            widgetName: s,
            showSkeletons: l,
        } = d(),
        o = l ?? !(0, W.iQ)(e, t),
        u = e.components.hero?.fields,
        c = u?.thumbnail_size?.value ?? "lg",
        _ = u?.thumbnail_position?.value ?? "right";
    function f(e, t) {
        if (null == e) return null;
        let s = (0, W._x)(e, n);
        if (null == s) return o ? (0, i.jsx)(p, { variant: t }) : null;
        let l = "number" == typeof s.value ? r.format(s.value) : s.value;
        return null != a ? a(l) : l;
    }
    let A = u?.thumbnail,
        h = null != A ? n(A, [O.o.MEDIA]) : null,
        I = null != A && (null != h || o),
        m = f(u?.title, "heading-lg/medium"),
        g = f(u?.caption, "body-sm/normal");
    return I || null != m || null != g
        ? (0, i.jsxs)("div", {
              className: Y.ZK,
              "data-size": c,
              "data-position": "banner" === c ? void 0 : _,
              children: [
                  I &&
                      (null == h
                          ? (0, i.jsx)("div", { className: Y.xn, "aria-hidden": "true" })
                          : (0, i.jsx)("img", {
                                className: Y.xn,
                                alt: null == m && null == g ? (s ?? "") : "",
                                src: h.media.url,
                            })),
                  null != m || null != g
                      ? (0, i.jsxs)("div", {
                            className: Y.Cd,
                            dir: "auto",
                            children: [
                                null != m &&
                                    (0, i.jsx)(ee.D, {
                                        variant: "heading-lg/medium",
                                        color: "text-default",
                                        lineClamp: 2,
                                        children: m,
                                    }),
                                null != g &&
                                    (0, i.jsx)("div", {
                                        dir: "auto",
                                        children: (0, i.jsx)(E.E, {
                                            variant: "body-sm/normal",
                                            color: "text-subtle",
                                            lineClamp: 2,
                                            children: g,
                                        }),
                                    }),
                            ],
                        })
                      : null,
              ],
          })
        : null;
}
var en = n(892203);
function ei() {
    let { surfaceConfig: e } = d();
    return (0, i.jsxs)("div", {
        className: en.Q,
        children: [
            (0, i.jsx)(g, {
                component: e.components.title,
                variant: "body-lg/medium",
                lineClamp: 2,
                required: !0,
                className: en.D,
            }),
            (0, i.jsx)(g, {
                component: e.components.subtitle_1,
                variant: "body-sm/normal",
                color: "text-subtle",
                lineClamp: 2,
            }),
            (0, i.jsx)(g, {
                component: e.components.subtitle_2,
                variant: "body-sm/normal",
                color: "text-subtle",
                lineClamp: 2,
            }),
            (0, i.jsx)(g, {
                component: e.components.subtitle_3,
                variant: "body-sm/normal",
                color: "text-subtle",
                lineClamp: 2,
            }),
        ],
    });
}
var er = n(828575);
function ea() {
    let { surfaceConfig: e, resolveFieldValue: t, header: n } = d(),
        r = t(e.components.contained_image?.fields.image, [O.o.MEDIA]);
    return (0, i.jsxs)("div", {
        className: er.zr,
        children: [
            null != n && (0, i.jsx)("div", { className: er.wx, children: n }),
            (0, i.jsx)(ei, {}),
            null != r
                ? (0, i.jsx)("img", { alt: "", src: r.media.url, className: er.Sl })
                : (0, i.jsx)(C, { className: er.h2 }),
        ],
    });
}
var es = n(775176);
function el() {
    let { surfaceConfig: e, resolveFieldValue: t, header: n } = d(),
        r = t(e.components.hero_image?.fields.image, [O.o.MEDIA]);
    return (0, i.jsxs)("div", {
        className: es.zr,
        children: [
            null != n && (0, i.jsx)("div", { className: es.wx, children: n }),
            (0, i.jsx)("div", { className: es.hQ, children: (0, i.jsx)(ei, {}) }),
            null != r
                ? (0, i.jsx)("div", {
                      className: es._j,
                      children: (0, i.jsx)("div", {
                          className: es.PX,
                          children: (0, i.jsx)("img", { alt: "", src: r.media.url, className: _()(es.Sl, v.g) }),
                      }),
                  })
                : (0, i.jsx)(C, { className: es.h2 }),
        ],
    });
}
let eo = {
    [s.m.WIDGET_TOP]: {
        [l.U.WIDGET_TOP_HERO]: () => (0, i.jsx)(el, {}),
        [l.U.WIDGET_TOP_CONTAINED]: () => (0, i.jsx)(ea, {}),
        [l.U.WIDGET_TOP_CONJURE_HERO]: () => (0, i.jsx)(et, {}),
    },
    [s.m.WIDGET_BOTTOM]: {
        [l.U.WIDGET_BOTTOM_STATS]: () => (0, i.jsx)(Z, {}),
        [l.U.WIDGET_BOTTOM_PROGRESS]: () => (0, i.jsx)(X, {}),
        [l.U.WIDGET_BOTTOM_COLLECTION]: () => (0, i.jsx)(j, {}),
        [l.U.WIDGET_BOTTOM_CONJURE_GRID]: () => (0, i.jsx)($, {}),
        [l.U.WIDGET_BOTTOM_CONJURE_DOUBLE_LINE_LIST]: () => (0, i.jsx)($, {}),
        [l.U.WIDGET_BOTTOM_CONJURE_SINGLE_LINE_LIST]: () => (0, i.jsx)($, {}),
    },
    [s.m.MINI_PROFILE]: {
        [l.U.MINI_PROFILE_HERO_STAT]: () => (0, i.jsx)(B, {}),
        [l.U.MINI_PROFILE_CONTAINED_STAT]: () => (0, i.jsx)(k, {}),
    },
    [s.m.ACTIVITY_ACCESSORY]: { [l.U.ACTIVITY_ACCESSORY_STAT]: (e) => (0, i.jsx)(S, { ...e }) },
    [s.m.ADD_WIDGET_PREVIEW]: {
        [l.U.ADD_WIDGET_PREVIEW_HERO]: (e) => (0, i.jsx)(M, { ...e }),
        [l.U.ADD_WIDGET_PREVIEW_CONTAINED]: (e) => (0, i.jsx)(b, { ...e }),
    },
};
function ed(e) {
    let {
            surface: t,
            surfaceConfig: n,
            resolutionContext: s,
            locale: l,
            header: d,
            onClick: c,
            renderText: _,
            renderItemLink: E,
            widgetName: f,
            showSkeletons: A,
            layoutProps: h,
        } = e,
        I = r.useMemo(() => (0, u.e)(l), [l]),
        p = r.useMemo(() => new a.Y(l, { style: "narrow" }), [l]);
    if (null == n) return null;
    let m = eo[t]?.[n.layout];
    return null == m
        ? null
        : (0, i.jsx)(o.Provider, {
              value: {
                  surfaceConfig: n,
                  locale: l,
                  numberFormat: I,
                  durationFormat: p,
                  header: d,
                  onClick: c,
                  renderText: _,
                  renderItemLink: E,
                  widgetName: f,
                  showSkeletons: A,
                  resolutionContext: s,
                  resolveFieldValue: (0, O.J)(s),
              },
              children: m(h),
          });
}
