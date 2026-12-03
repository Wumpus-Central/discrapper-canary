n.d(t, { kH: () => es });
var l,
    s = n(477900),
    a = n(582128),
    i = n(314266),
    r = n(598748),
    o =
        (((l = {}).WIDGET_TOP_HERO = "widget_top_hero"),
        (l.WIDGET_TOP_CONTAINED = "widget_top_contained"),
        (l.WIDGET_BOTTOM_STATS = "widget_bottom_stats"),
        (l.WIDGET_BOTTOM_PROGRESS = "widget_bottom_progress"),
        (l.WIDGET_BOTTOM_COLLECTION = "widget_bottom_collection"),
        (l.MINI_PROFILE_HERO_STAT = "mini_profile_hero_stat"),
        (l.MINI_PROFILE_CONTAINED_STAT = "mini_profile_contained_stat"),
        (l.ACTIVITY_ACCESSORY_STAT = "activity_accessory_stat"),
        (l.ADD_WIDGET_PREVIEW_HERO = "add_widget_preview_hero"),
        (l.ADD_WIDGET_PREVIEW_CONTAINED = "add_widget_preview_contained"),
        l),
    c = n(108089);
let u = a.createContext(null);
function d() {
    let e = a.useContext(u);
    if (null == e) throw Error("useLayoutRendererContext must be used within a LayoutRenderer");
    return e;
}
var m = n(503698),
    h = n.n(m),
    x = n(834730),
    p = n(779300),
    j = n(835792);
function f(e) {
    let { variant: t, media: n, alt: l } = e;
    return null != n
        ? (0, s.jsx)(x.E, {
              variant: t,
              children: (0, s.jsx)("img", {
                  src: n.url,
                  width: n.width,
                  height: n.height,
                  className: j.K,
                  alt: l ?? "",
              }),
          })
        : null;
}
var g = n(436385);
function v(e) {
    let { width: t, variant: n, className: l } = e;
    return (0, s.jsx)(x.E, {
        variant: n ?? "body-md/normal",
        children: (0, s.jsx)("div", {
            className: h()(g.z, l),
            style: null != t ? { "--skeleton-text-width": t } : void 0,
            children: (0, s.jsx)("div", { className: g.v }),
        }),
    });
}
var N = n(33683);
function I(e) {
    let {
            component: t,
            variant: n,
            color: l,
            required: a = !1,
            className: i,
            lineClamp: r,
            imagePosition: o = "right",
            hideLabel: c = !1,
        } = e,
        { resolveFieldValue: u, numberFormat: m, renderText: j } = d(),
        g = (0, p.Hx)(t, u, m, a, c);
    if ("hidden" === g.status) return null;
    if ("skeleton" === g.status) return (0, s.jsx)(v, { variant: n, className: i });
    let I = null != g.icon ? (0, s.jsx)(f, { media: g.icon, variant: n }) : null;
    return (0, s.jsxs)("div", {
        className: h()(N.k, i),
        children: [
            null != I && "left" === o ? I : null,
            (0, s.jsx)(x.E, { variant: n, color: l, lineClamp: r, children: j?.(g.text) ?? g.text }),
            null != I && "right" === o ? I : null,
        ],
    });
}
var b = n(640056);
function E(e) {
    let { variant: t = "default", textColor: n } = e,
        { surfaceConfig: l } = d(),
        a = "badge" === t;
    return (0, s.jsx)("div", {
        className: b.z,
        children: (0, s.jsx)(I, {
            component: l.components.stat,
            className: b.Q,
            variant: a ? "body-xs/normal" : "body-xs/semibold",
            color: n,
            hideLabel: a,
            required: !0,
            imagePosition: "left",
            lineClamp: 1,
        }),
    });
}
var A = n(835887);
function C(e) {
    let { className: t } = e;
    return (0, s.jsx)("div", { className: h()(A.z, t) });
}
var T = n(398251),
    _ = n(836032);
function y(e) {
    let { small: t = !1, image: n } = e;
    return (0, s.jsxs)("div", {
        className: h()(_.kL, { [_.PG]: t }),
        children: [
            (0, s.jsxs)("div", {
                className: _.Qs,
                children: [
                    (0, s.jsx)("div", { className: _.wx }),
                    (0, s.jsx)("div", { className: _.yF }),
                    (0, s.jsxs)("div", {
                        className: _.M1,
                        children: [
                            (0, s.jsx)("div", { className: _.dJ }),
                            (0, s.jsx)("div", { className: _.dJ }),
                            (0, s.jsx)("div", { className: _.dJ }),
                            (0, s.jsx)("div", { className: _.dJ }),
                            (0, s.jsx)("div", { className: _.dJ }),
                            (0, s.jsx)("div", { className: _.dJ }),
                        ],
                    }),
                ],
            }),
            n,
        ],
    });
}
var S = n(170118);
function O(e) {
    let { small: t = !1 } = e,
        { surfaceConfig: n, resolveFieldValue: l } = d(),
        a = l(n.components.contained_image?.fields.image, [T.o.MEDIA]);
    return (0, s.jsx)(y, {
        small: t,
        image: (0, s.jsx)("div", {
            className: S.ZS,
            children:
                null != a
                    ? (0, s.jsx)("img", { alt: "", src: a.media.url, className: S.Sl })
                    : (0, s.jsx)(C, { className: S.h2 }),
        }),
    });
}
function R(e) {
    let { media: t, ...n } = e;
    return (0, s.jsx)("img", {
        ...n,
        src: t.url,
        style: { ...e.style, width: "100%", aspectRatio: e.media.width / e.media.height },
        alt: e.alt ?? "",
    });
}
var G = n(506619),
    M = n(15555);
function D(e) {
    let { surfaceConfig: t, resolveFieldValue: n } = d(),
        l = n(t.components.hero_image?.fields.image, [T.o.MEDIA]);
    return (0, s.jsx)(y, {
        ...e,
        image: (0, s.jsx)("div", {
            className: M.ZS,
            children:
                null != l
                    ? (0, s.jsx)(R, { alt: "", media: l.media, className: h()(M.c8, G.g) })
                    : (0, s.jsx)(C, { className: M.pm }),
        }),
    });
}
var k = n(123292),
    P = n(402233);
function w(e) {
    let { image: t } = e,
        { header: n, surfaceConfig: l, onClick: a } = d();
    return (0, s.jsxs)("div", {
        className: P.zr,
        children: [
            (0, s.jsxs)("div", {
                className: P.rf,
                children: [
                    n,
                    (0, s.jsxs)("div", {
                        className: P.Qs,
                        children: [
                            (0, s.jsx)(I, {
                                component: l.components.stat,
                                variant: "heading-xs/semibold",
                                lineClamp: 1,
                                required: !0,
                            }),
                            (0, s.jsx)(k.Q, {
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
var L = n(425367);
function U() {
    let { surfaceConfig: e, resolveFieldValue: t } = d(),
        n = t(e.components.contained_image?.fields.image, [T.o.MEDIA]);
    return (0, s.jsx)(w, {
        image: (0, s.jsx)("div", {
            className: L.ZS,
            children:
                null != n
                    ? (0, s.jsx)("img", { alt: "", src: n.media.url, className: L.Sl })
                    : (0, s.jsx)(C, { className: L.h2 }),
        }),
    });
}
var B = n(853512);
function V() {
    let { surfaceConfig: e, resolveFieldValue: t } = d(),
        n = t(e.components.hero_image?.fields.image, [T.o.MEDIA]);
    return (0, s.jsx)(w, {
        image:
            null != n
                ? (0, s.jsx)("div", {
                      className: B.Xr,
                      children: (0, s.jsx)(R, { media: n.media, className: h()(B.c8, G.g) }),
                  })
                : (0, s.jsx)(C, { className: B.pm }),
    });
}
var z = n(193396);
function W(e) {
    let { resolveFieldValue: t } = d(),
        n = t(e.componentConfig?.fields.image, [T.o.MEDIA]),
        l = t(e.componentConfig?.fields.name, [T.o.STRING]),
        a = t(e.componentConfig?.fields.description, [T.o.STRING]);
    return (0, s.jsxs)("div", {
        className: z.E4,
        children: [
            null != n
                ? (0, s.jsx)("img", { src: n.media.url, className: z.bA, alt: "" })
                : (0, s.jsx)(C, { className: z.ET }),
            (0, s.jsxs)("div", {
                className: z.Vx,
                children: [
                    null != l
                        ? (0, s.jsx)(x.E, { variant: "body-sm/medium", lineClamp: 2, children: l.value })
                        : (0, s.jsx)(v, { variant: "body-sm/medium", width: "6ch" }),
                    null != a
                        ? (0, s.jsx)(x.E, {
                              variant: "body-xs/medium",
                              color: "text-subtle",
                              lineClamp: 2,
                              children: a.value,
                          })
                        : (0, s.jsx)(v, { variant: "body-xs/medium", width: "10ch" }),
                ],
            }),
        ],
    });
}
function F() {
    let { surfaceConfig: e } = d();
    return (0, s.jsxs)("div", {
        className: z.zr,
        children: [
            (0, s.jsx)(W, { componentConfig: e.components.item_1 }),
            (0, s.jsx)(W, { componentConfig: e.components.item_2 }),
            (0, s.jsx)(W, { componentConfig: e.components.item_3 }),
            (0, s.jsx)(W, { componentConfig: e.components.item_4 }),
        ],
    });
}
var H = n(141255);
function J() {
    let { surfaceConfig: e, resolveFieldValue: t } = d(),
        n = a.useId(),
        l = t(e.components.objective?.fields.image, [T.o.MEDIA]),
        i = t(e.components.objective?.fields.name, [T.o.STRING]),
        r = t(e.components.objective?.fields.description, [T.o.STRING]),
        o = t(e.components.progress?.fields.current, [T.o.NUMBER]),
        c = t(e.components.progress?.fields.max, [T.o.NUMBER]),
        u = (0, p.eq)(o, c);
    return (0, s.jsxs)("div", {
        className: H.zr,
        children: [
            null != l
                ? (0, s.jsx)("img", { src: l.media.url, className: H.Sl, alt: "" })
                : (0, s.jsx)(C, { className: H.Sl }),
            (0, s.jsxs)("div", {
                className: H.Qs,
                children: [
                    (0, s.jsx)("div", {
                        className: H.L$,
                        role: "progressbar",
                        "aria-labelledby": n,
                        "aria-valuenow": o?.value ?? 0,
                        "aria-valuemax": c?.value ?? 1,
                        "aria-valuetext": null != c && null != o ? `${o.value} of ${c.value}` : void 0,
                        children: (0, s.jsx)("div", { className: H.qB, style: { "--custom-progress": `${u}%` } }),
                    }),
                    (0, s.jsxs)("div", {
                        className: H.P_,
                        children: [
                            (0, s.jsxs)("div", {
                                className: H.n_,
                                children: [
                                    null != i
                                        ? (0, s.jsx)(x.E, {
                                              tag: "div",
                                              variant: "heading-xs/medium",
                                              id: n,
                                              lineClamp: 2,
                                              children: i.value,
                                          })
                                        : (0, s.jsx)(v, { variant: "heading-xs/medium" }),
                                    null != r
                                        ? (0, s.jsx)(x.E, {
                                              variant: "body-xs/medium",
                                              color: "text-subtle",
                                              lineClamp: 2,
                                              children: r.value,
                                          })
                                        : (0, s.jsx)(v, { variant: "body-xs/medium" }),
                                ],
                            }),
                            null != o
                                ? (0, s.jsx)(x.E, {
                                      variant: "body-sm/medium",
                                      lineClamp: 1,
                                      className: H.l_,
                                      children: null != c ? `${o.value}/${c.value}` : `${(0, p.rr)(o.value)}%`,
                                  })
                                : (0, s.jsx)(v, { variant: "body-sm/medium", width: "4ch" }),
                        ],
                    }),
                ],
            }),
        ],
    });
}
var K = n(620376);
function q(e) {
    let { component: t, required: n = !1 } = e,
        { resolveFieldValue: l, numberFormat: a, durationFormat: i, renderText: r } = d(),
        o = (0, p.CZ)(
            t,
            l,
            a,
            (e) => {
                let t, n;
                return i.format(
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
        : (0, s.jsxs)("div", {
              className: K.k,
              children: [
                  "value" === o.value.status
                      ? (0, s.jsxs)("div", {
                            className: K.U,
                            children: [
                                (0, s.jsx)(x.E, {
                                    variant: "body-sm/medium",
                                    lineClamp: 2,
                                    children: r?.(o.value.text) ?? o.value.text,
                                }),
                                null != o.value.icon &&
                                    (0, s.jsx)(f, { variant: "body-sm/medium", media: o.value.icon }),
                            ],
                        })
                      : (0, s.jsx)(v, { variant: "body-sm/medium", width: "8ch" }),
                  "value" === o.label.status
                      ? (0, s.jsx)(x.E, {
                            variant: "body-xs/normal",
                            color: "text-subtle",
                            lineClamp: 2,
                            children: o.label.text,
                        })
                      : "skeleton" === o.label.status
                        ? (0, s.jsx)(v, { variant: "body-xs/normal", width: "6ch" })
                        : null,
              ],
          });
}
var $ = n(374205);
function Y() {
    let { surfaceConfig: e } = d();
    return (0, s.jsxs)("div", {
        className: $.w,
        children: [
            (0, s.jsx)(q, { component: e.components.stat_1, required: !0 }),
            (0, s.jsx)(q, { component: e.components.stat_2, required: !0 }),
            (0, s.jsx)(q, { component: e.components.stat_3, required: !0 }),
            (0, s.jsx)(q, { component: e.components.stat_4, required: !0 }),
            (0, s.jsx)(q, { component: e.components.stat_5, required: !0 }),
            (0, s.jsx)(q, { component: e.components.stat_6, required: !0 }),
        ],
    });
}
var X = n(892203);
function Z() {
    let { surfaceConfig: e } = d();
    return (0, s.jsxs)("div", {
        className: X.Q,
        children: [
            (0, s.jsx)(I, {
                component: e.components.title,
                variant: "body-lg/medium",
                lineClamp: 2,
                required: !0,
                className: X.D,
            }),
            (0, s.jsx)(I, {
                component: e.components.subtitle_1,
                variant: "body-sm/normal",
                color: "text-subtle",
                lineClamp: 2,
            }),
            (0, s.jsx)(I, {
                component: e.components.subtitle_2,
                variant: "body-sm/normal",
                color: "text-subtle",
                lineClamp: 2,
            }),
            (0, s.jsx)(I, {
                component: e.components.subtitle_3,
                variant: "body-sm/normal",
                color: "text-subtle",
                lineClamp: 2,
            }),
        ],
    });
}
var Q = n(828575);
function ee() {
    let { surfaceConfig: e, resolveFieldValue: t, header: n } = d(),
        l = t(e.components.contained_image?.fields.image, [T.o.MEDIA]);
    return (0, s.jsxs)("div", {
        className: Q.zr,
        children: [
            null != n && (0, s.jsx)("div", { className: Q.wx, children: n }),
            (0, s.jsx)(Z, {}),
            null != l
                ? (0, s.jsx)("img", { alt: "", src: l.media.url, className: Q.Sl })
                : (0, s.jsx)(C, { className: Q.h2 }),
        ],
    });
}
var et = n(775176);
function en() {
    let { surfaceConfig: e, resolveFieldValue: t, header: n } = d(),
        l = t(e.components.hero_image?.fields.image, [T.o.MEDIA]);
    return (0, s.jsxs)("div", {
        className: et.zr,
        children: [
            null != n && (0, s.jsx)("div", { className: et.wx, children: n }),
            (0, s.jsx)("div", { className: et.hQ, children: (0, s.jsx)(Z, {}) }),
            null != l
                ? (0, s.jsx)("div", {
                      className: et._j,
                      children: (0, s.jsx)("div", {
                          className: et.PX,
                          children: (0, s.jsx)("img", { alt: "", src: l.media.url, className: h()(et.Sl, G.g) }),
                      }),
                  })
                : (0, s.jsx)(C, { className: et.h2 }),
        ],
    });
}
let el = {
    [r.m.WIDGET_TOP]: {
        [o.WIDGET_TOP_HERO]: () => (0, s.jsx)(en, {}),
        [o.WIDGET_TOP_CONTAINED]: () => (0, s.jsx)(ee, {}),
    },
    [r.m.WIDGET_BOTTOM]: {
        [o.WIDGET_BOTTOM_STATS]: () => (0, s.jsx)(Y, {}),
        [o.WIDGET_BOTTOM_PROGRESS]: () => (0, s.jsx)(J, {}),
        [o.WIDGET_BOTTOM_COLLECTION]: () => (0, s.jsx)(F, {}),
    },
    [r.m.MINI_PROFILE]: {
        [o.MINI_PROFILE_HERO_STAT]: () => (0, s.jsx)(V, {}),
        [o.MINI_PROFILE_CONTAINED_STAT]: () => (0, s.jsx)(U, {}),
    },
    [r.m.ACTIVITY_ACCESSORY]: { [o.ACTIVITY_ACCESSORY_STAT]: (e) => (0, s.jsx)(E, { ...e }) },
    [r.m.ADD_WIDGET_PREVIEW]: {
        [o.ADD_WIDGET_PREVIEW_HERO]: (e) => (0, s.jsx)(D, { ...e }),
        [o.ADD_WIDGET_PREVIEW_CONTAINED]: (e) => (0, s.jsx)(O, { ...e }),
    },
};
function es(e) {
    let {
            surface: t,
            surfaceConfig: n,
            resolutionContext: l,
            locale: r,
            header: o,
            onClick: d,
            renderText: m,
            layoutProps: h,
        } = e,
        x = a.useMemo(() => (0, c.e)(r), [r]),
        p = a.useMemo(() => new i.Y(r, { style: "narrow" }), [r]);
    if (null == n) return null;
    let j = el[t]?.[n.layout];
    return null == j
        ? null
        : (0, s.jsx)(u.Provider, {
              value: {
                  surfaceConfig: n,
                  locale: r,
                  numberFormat: x,
                  durationFormat: p,
                  header: o,
                  onClick: d,
                  renderText: m,
                  resolutionContext: l,
                  resolveFieldValue: (0, T.J)(l),
              },
              children: j(h),
          });
}
