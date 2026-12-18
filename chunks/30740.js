n.d(t, { kH: () => ei, r5: () => p });
var i = n(477900),
    r = n(582128),
    a = n(314266),
    s = n(598748),
    l = n(908804),
    o = n(108089);
let d = r.createContext(null);
function c() {
    let e = r.useContext(d);
    if (null == e) throw Error("useLayoutRendererContext must be used within a LayoutRenderer");
    return e;
}
var u = n(503698),
    _ = n.n(u),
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
        { resolveFieldValue: u, numberFormat: A, renderText: I } = c(),
        g = (0, f.Hx)(t, u, A, a, d);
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
        { surfaceConfig: r } = c(),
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
        { surfaceConfig: n, resolveFieldValue: r } = c(),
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
    let { surfaceConfig: t, resolveFieldValue: n } = c(),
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
        { header: n, surfaceConfig: r, onClick: a } = c();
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
    let { surfaceConfig: e, resolveFieldValue: t } = c(),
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
    let { surfaceConfig: e, resolveFieldValue: t } = c(),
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
    let { resolveFieldValue: t } = c(),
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
    let { surfaceConfig: e } = c();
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
var W = n(141255);
function Y() {
    let { surfaceConfig: e, resolveFieldValue: t } = c(),
        n = r.useId(),
        a = t(e.components.objective?.fields.image, [O.o.MEDIA]),
        s = t(e.components.objective?.fields.name, [O.o.STRING]),
        l = (0, f.Mn)(e.components.objective, "description", t, !1),
        o = t(e.components.progress?.fields.current, [O.o.NUMBER]),
        d = t(e.components.progress?.fields.max, [O.o.NUMBER]),
        u = (0, f.eq)(o, d);
    return (0, i.jsxs)("div", {
        className: W.zr,
        children: [
            null != a
                ? (0, i.jsx)("img", { src: a.media.url, className: W.Sl, alt: "" })
                : (0, i.jsx)(C, { className: W.Sl }),
            (0, i.jsxs)("div", {
                className: W.Qs,
                children: [
                    (0, i.jsx)("div", {
                        className: W.L$,
                        role: "progressbar",
                        "aria-labelledby": n,
                        "aria-valuenow": o?.value ?? 0,
                        "aria-valuemax": d?.value ?? 1,
                        "aria-valuetext": null != d && null != o ? `${o.value} of ${d.value}` : void 0,
                        children: (0, i.jsx)("div", { className: W.qB, style: { "--custom-progress": `${u}%` } }),
                    }),
                    (0, i.jsxs)("div", {
                        className: W.P_,
                        children: [
                            (0, i.jsxs)("div", {
                                className: W.n_,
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
                                      className: W.l_,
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
var K = n(620376);
function $(e) {
    let { component: t, required: n = !1 } = e,
        { resolveFieldValue: r, numberFormat: a, durationFormat: s, renderText: l } = c(),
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
              className: K.k,
              children: [
                  "value" === o.value.status
                      ? (0, i.jsxs)("div", {
                            className: K.U,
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
var z = n(374205);
function X() {
    let { surfaceConfig: e } = c();
    return (0, i.jsxs)("div", {
        className: z.w,
        children: [
            (0, i.jsx)($, { component: e.components.stat_1, required: !0 }),
            (0, i.jsx)($, { component: e.components.stat_2, required: !0 }),
            (0, i.jsx)($, { component: e.components.stat_3, required: !0 }),
            (0, i.jsx)($, { component: e.components.stat_4, required: !0 }),
            (0, i.jsx)($, { component: e.components.stat_5, required: !0 }),
            (0, i.jsx)($, { component: e.components.stat_6, required: !0 }),
        ],
    });
}
var q = n(892203);
function Q() {
    let { surfaceConfig: e } = c();
    return (0, i.jsxs)("div", {
        className: q.Q,
        children: [
            (0, i.jsx)(g, {
                component: e.components.title,
                variant: "body-lg/medium",
                lineClamp: 2,
                required: !0,
                className: q.D,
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
var J = n(828575);
function Z() {
    let { surfaceConfig: e, resolveFieldValue: t, header: n } = c(),
        r = t(e.components.contained_image?.fields.image, [O.o.MEDIA]);
    return (0, i.jsxs)("div", {
        className: J.zr,
        children: [
            null != n && (0, i.jsx)("div", { className: J.wx, children: n }),
            (0, i.jsx)(Q, {}),
            null != r
                ? (0, i.jsx)("img", { alt: "", src: r.media.url, className: J.Sl })
                : (0, i.jsx)(C, { className: J.h2 }),
        ],
    });
}
var ee = n(775176);
function et() {
    let { surfaceConfig: e, resolveFieldValue: t, header: n } = c(),
        r = t(e.components.hero_image?.fields.image, [O.o.MEDIA]);
    return (0, i.jsxs)("div", {
        className: ee.zr,
        children: [
            null != n && (0, i.jsx)("div", { className: ee.wx, children: n }),
            (0, i.jsx)("div", { className: ee.hQ, children: (0, i.jsx)(Q, {}) }),
            null != r
                ? (0, i.jsx)("div", {
                      className: ee._j,
                      children: (0, i.jsx)("div", {
                          className: ee.PX,
                          children: (0, i.jsx)("img", { alt: "", src: r.media.url, className: _()(ee.Sl, v.g) }),
                      }),
                  })
                : (0, i.jsx)(C, { className: ee.h2 }),
        ],
    });
}
let en = {
    [s.m.WIDGET_TOP]: {
        [l.U.WIDGET_TOP_HERO]: () => (0, i.jsx)(et, {}),
        [l.U.WIDGET_TOP_CONTAINED]: () => (0, i.jsx)(Z, {}),
    },
    [s.m.WIDGET_BOTTOM]: {
        [l.U.WIDGET_BOTTOM_STATS]: () => (0, i.jsx)(X, {}),
        [l.U.WIDGET_BOTTOM_PROGRESS]: () => (0, i.jsx)(Y, {}),
        [l.U.WIDGET_BOTTOM_COLLECTION]: () => (0, i.jsx)(j, {}),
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
function ei(e) {
    let {
            surface: t,
            surfaceConfig: n,
            resolutionContext: s,
            locale: l,
            header: c,
            onClick: u,
            renderText: _,
            layoutProps: E,
        } = e,
        f = r.useMemo(() => (0, o.e)(l), [l]),
        A = r.useMemo(() => new a.Y(l, { style: "narrow" }), [l]);
    if (null == n) return null;
    let h = en[t]?.[n.layout];
    return null == h
        ? null
        : (0, i.jsx)(d.Provider, {
              value: {
                  surfaceConfig: n,
                  locale: l,
                  numberFormat: f,
                  durationFormat: A,
                  header: c,
                  onClick: u,
                  renderText: _,
                  resolutionContext: s,
                  resolveFieldValue: (0, O.J)(s),
              },
              children: h(E),
          });
}
