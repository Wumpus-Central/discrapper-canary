n.d(t, { kH: () => ed });
var i = n(477900),
    r = n(582128),
    a = n(314266),
    s = n(598748),
    l = n(908804),
    o = n(108089);
let d = r.createContext(null);
function u() {
    let e = r.useContext(d);
    if (null == e) throw Error("useLayoutRendererContext must be used within a LayoutRenderer");
    return e;
}
var c = n(503698),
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
            hideLabel: d = !1,
        } = e,
        { resolveFieldValue: c, numberFormat: A, renderText: I } = u(),
        g = (0, f.Hx)(t, c, A, a, d);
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
        { surfaceConfig: r } = u(),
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
        { surfaceConfig: n, resolveFieldValue: r } = u(),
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
    let { surfaceConfig: t, resolveFieldValue: n } = u(),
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
        { header: n, surfaceConfig: r, onClick: a } = u();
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
    let { surfaceConfig: e, resolveFieldValue: t } = u(),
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
    let { surfaceConfig: e, resolveFieldValue: t } = u(),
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
    let { resolveFieldValue: t } = u(),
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
    let { surfaceConfig: e } = u();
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
    let { layout: t, fields: n, slots: a } = e,
        { resolveFieldValue: s, numberFormat: o, renderText: d, renderItemLink: c, widgetName: A } = u(),
        h = t === l.U.WIDGET_BOTTOM_CONJURE_SINGLE_LINE_LIST,
        I = t === l.U.WIDGET_BOTTOM_CONJURE_GRID,
        m = s(n.url, [O.o.STRING])?.value,
        g = null != c && (0, W.CY)(m);
    function T(e) {
        let t = n[e],
            r = (I || h) && a.has(e);
        if (null == t && !r) return null;
        let l = "label" === e,
            u = _()(Y.Xp, { [Y.w2]: "left_label" === e, [Y.ZM]: "right_label" === e, [Y.L7]: I });
        return (0, i.jsx)("div", {
            className: u,
            dir: "auto",
            "aria-hidden": null == t,
            children: (0, i.jsx)(E.E, {
                variant: l ? "body-sm/normal" : "body-xs/normal",
                color: g ? "text-link" : l ? "text-default" : "text-subtle",
                lineClamp: 1,
                children: (function (e) {
                    if (null == e) return null;
                    let t = s(e, [O.o.STRING, O.o.NUMBER]);
                    if (null == t) return (0, i.jsx)(p, { variant: "body-sm/normal" });
                    let n = "number" == typeof t.value ? o.format(t.value) : t.value;
                    return null == d ? n : g ? d(n, { plain: !0 }) : d(n);
                })(t),
            }),
        });
    }
    let S = a.has("thumbnail") ? s(n.thumbnail, [O.o.MEDIA]) : null,
        N = s(n.current, [O.o.NUMBER]),
        C = s(n.max, [O.o.NUMBER]),
        R = null != N && Number.isFinite(N.value),
        y = r.useId(),
        L = null != n.label || null != n.sublabel,
        b = T("label"),
        D = T("sublabel"),
        v = h || null != b || null != D,
        P = _()(Y.AS, { [Y.ux]: I, [Y.J0]: h, [Y.gd]: !h && !I }),
        M = I && !L ? (m ?? A ?? "") : "",
        U = (0, i.jsxs)(i.Fragment, {
            children: [
                a.has("thumbnail") &&
                    (null == S
                        ? (0, i.jsx)("div", { className: Y.xn, "aria-hidden": "true" })
                        : (0, i.jsx)("img", { className: Y.xn, alt: M, src: S.media.url })),
                v || R
                    ? (0, i.jsxs)("div", {
                          className: Y.rv,
                          children: [
                              h && T("left_label"),
                              v && (0, i.jsxs)("div", { className: Y.WD, id: y, "aria-hidden": !L, children: [b, D] }),
                              h && T("right_label"),
                              R &&
                                  (0, i.jsx)("progress", {
                                      className: Y.qB,
                                      "aria-labelledby": L ? y : void 0,
                                      "aria-label": L ? void 0 : A,
                                      max: 100,
                                      value: null != C && Number.isFinite(C.value) && C.value > 0 ? (0, f.eq)(N, C) : 0,
                                  }),
                          ],
                      })
                    : null,
            ],
        });
    return g ? c({ href: m, className: P, children: U }) : (0, i.jsx)("div", { className: P, children: U });
}
function $() {
    let { surfaceConfig: e } = u(),
        { layout: t, components: n } = e,
        r = n.grid?.fields.items_per_row?.value,
        a = (0, W.i1)(n),
        s = (0, W.Hn)(a);
    return (0, i.jsx)("div", {
        className: _()(Y.Qs, { [Y.hu]: t === l.U.WIDGET_BOTTOM_CONJURE_SINGLE_LINE_LIST, [Y.E0]: s.has("current") }),
        "data-columns": r,
        children: a.map((e) => {
            let { key: n, fields: r } = e;
            return (0, i.jsx)(K, { layout: t, fields: r, slots: s }, n);
        }),
    });
}
var z = n(141255);
function X() {
    let { surfaceConfig: e, resolveFieldValue: t } = u(),
        n = r.useId(),
        a = t(e.components.objective?.fields.image, [O.o.MEDIA]),
        s = t(e.components.objective?.fields.name, [O.o.STRING]),
        l = (0, f.Mn)(e.components.objective, "description", t, !1),
        o = t(e.components.progress?.fields.current, [O.o.NUMBER]),
        d = t(e.components.progress?.fields.max, [O.o.NUMBER]),
        c = (0, f.eq)(o, d);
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
                        "aria-valuemax": d?.value ?? 1,
                        "aria-valuetext": null != d && null != o ? `${o.value} of ${d.value}` : void 0,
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
                                      children: null != d ? `${o.value}/${d.value}` : `${(0, f.rr)(o.value)}%`,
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
        { resolveFieldValue: r, numberFormat: a, durationFormat: s, renderText: l } = u(),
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
    let { surfaceConfig: e } = u();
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
    let { surfaceConfig: e, resolveFieldValue: t, numberFormat: n, renderText: r, widgetName: a } = u(),
        s = e.components.hero?.fields,
        l = s?.thumbnail_size?.value ?? "lg",
        o = s?.thumbnail_position?.value ?? "right";
    function d(e) {
        if (null == e) return null;
        let a = t(e, [O.o.STRING, O.o.NUMBER]);
        if (null == a) return (0, i.jsx)(p, { variant: "body-sm/normal" });
        let s = "number" == typeof a.value ? n.format(a.value) : a.value;
        return null != r ? r(s) : s;
    }
    let c = s?.thumbnail,
        _ = null != c ? t(c, [O.o.MEDIA]) : null,
        f = d(s?.title),
        A = d(s?.caption);
    return (0, i.jsxs)("div", {
        className: Y.ZK,
        "data-size": l,
        "data-position": "banner" === l ? void 0 : o,
        children: [
            null != c &&
                (null == _
                    ? (0, i.jsx)("div", { className: Y.xn, "aria-hidden": "true" })
                    : (0, i.jsx)("img", {
                          className: Y.xn,
                          alt: null == f && null == A ? (a ?? "") : "",
                          src: _.media.url,
                      })),
            null != f || null != A
                ? (0, i.jsxs)("div", {
                      className: Y.Cd,
                      dir: "auto",
                      children: [
                          null != f &&
                              (0, i.jsx)(ee.D, {
                                  variant: "heading-lg/medium",
                                  color: "text-default",
                                  lineClamp: 2,
                                  children: f,
                              }),
                          null != A &&
                              (0, i.jsx)("div", {
                                  dir: "auto",
                                  children: (0, i.jsx)(E.E, {
                                      variant: "body-sm/normal",
                                      color: "text-subtle",
                                      lineClamp: 2,
                                      children: A,
                                  }),
                              }),
                      ],
                  })
                : null,
        ],
    });
}
var en = n(892203);
function ei() {
    let { surfaceConfig: e } = u();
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
    let { surfaceConfig: e, resolveFieldValue: t, header: n } = u(),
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
    let { surfaceConfig: e, resolveFieldValue: t, header: n } = u(),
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
            header: u,
            onClick: c,
            renderText: _,
            renderItemLink: E,
            widgetName: f,
            layoutProps: A,
        } = e,
        h = r.useMemo(() => (0, o.e)(l), [l]),
        I = r.useMemo(() => new a.Y(l, { style: "narrow" }), [l]);
    if (null == n) return null;
    let p = eo[t]?.[n.layout];
    return null == p
        ? null
        : (0, i.jsx)(d.Provider, {
              value: {
                  surfaceConfig: n,
                  locale: l,
                  numberFormat: h,
                  durationFormat: I,
                  header: u,
                  onClick: c,
                  renderText: _,
                  renderItemLink: E,
                  widgetName: f,
                  resolutionContext: s,
                  resolveFieldValue: (0, O.J)(s),
              },
              children: p(A),
          });
}
