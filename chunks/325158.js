l.d(e, { C4: () => L, XN: () => C, nO: () => O, D8: () => $ });
var a = l(582128),
    n = l(855986),
    i = l(573648),
    r = l(541806),
    s = l(141639),
    o = l(61330),
    c = l(587895),
    u = l(429913),
    g = l(189117),
    m = l(462887),
    d = l(736653),
    f = l(646514),
    A = l(895253);
function I(t) {
    let e = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><mask id="wand"><rect x="2" y="2" width="20" height="20" rx="3" fill="#fff"/><g transform="translate(6 6) scale(0.5)" fill="#000"><path d="${A.fy}"/><path d="${A.tW}"/><path d="${A.tE}"/></g></mask><rect x="2" y="2" width="20" height="20" rx="3" fill="${t}" mask="url(#wand)"/></svg>`;
    return `data:image/svg+xml,${encodeURIComponent(e)}`;
}
let x = {
    light: I(f.A.unsafe_rawColors.BLACK.resolve({ saturation: 1 }).hex()),
    dark: I(f.A.unsafe_rawColors.WHITE.resolve({ saturation: 1 }).hex()),
};
var p = l(454908),
    h = l(82149),
    N = l(129230),
    v = l(913659),
    T = l(486020),
    y = l(20805),
    _ = l(327098),
    E = l(652215),
    S = l(487887),
    G = l(146587);
function L(t) {
    let e = t?.getIconURL(S.iu.LARGE),
        l = t?.name;
    if (null != e)
        return {
            src: e,
            alt:
                null == l
                    ? G.intl.string(G.t["2B/phM"])
                    : G.intl.formatToPlainString(G.t.tiKyYg, { applicationName: l }),
        };
}
function O(t) {
    let e,
        { entry: l, showCoverImage: a = !0, trackingSource: n } = t,
        { activity: i, activityApplication: r, fallbackApplication: s } = (0, _.A)(l),
        o = s ?? r,
        { largeImage: c, smallImage: u } = $(i, r),
        { largeImage: g } = j(i, o),
        m = o?.getCanonicalGameId(),
        { data: d } = (0, p.I)(m),
        f = d?.getCoverURL(),
        A =
            (0, y.Tq)(l) && l.extra.entries.length > 0
                ? { src: l.extra.entries[0].media.image_url }
                : (0, y.Lf)(l)
                  ? {
                        src: (0, v.uD)(l.extra.application_id, l.extra.media_assets_large_image, S.iu.LARGE),
                        alt: l.extra.media_title,
                    }
                  : (0, y.p6)(l)
                    ? { src: l.extra.media.image_url }
                    : void 0;
    return (
        (e =
            null != c
                ? { largeImage: c, smallImage: u }
                : null != A
                  ? { largeImage: A, smallImage: void 0 }
                  : null != f && a
                    ? { largeImage: { src: f }, smallImage: void 0 }
                    : { largeImage: g, smallImage: void 0 }),
        M({ activity: i, application: s ?? r, largeImageSrc: e.largeImage?.src, trackingSource: n }),
        e
    );
}
function j(t, e) {
    let { largeImage: l, smallImage: a } = $(t, e);
    return (function (t) {
        let { activity: e, application: l, largeImage: a, smallImage: n, conjureImage: r } = t;
        if (null != a) return { largeImage: a, smallImage: n };
        if ((0, h.Cy)(e)) {
            let t = (0, h.UW)(e),
                l =
                    null != t
                        ? T.Ay.getGuildIconURL({ id: t.guildId, icon: e?.assets?.small_image, size: S.iu.SMALL })
                        : void 0;
            return { largeImage: null != l ? { src: l } : void 0, smallImage: void 0 };
        }
        if ((0, o.A)(e))
            return {
                largeImage: { src: i.A.get(E.fg2.XBOX).icon.customPNG, alt: G.intl.string(G.t.Nfvo72) },
                smallImage: void 0,
            };
        if (null == n && (0, s.A)(e))
            return {
                largeImage: { src: i.A.get(E.fg2.PLAYSTATION).icon.lightPNG, alt: G.intl.string(G.t.fFl4jo) },
                smallImage: void 0,
            };
        if ((0, g.$_)(e)) return { largeImage: { src: r, alt: e?.name }, smallImage: void 0 };
        let c = L(l);
        return null != c ? { largeImage: c, smallImage: n } : { largeImage: n, smallImage: void 0 };
    })({
        activity: t,
        application: e,
        largeImage: l,
        smallImage: a,
        conjureImage: (0, m.M)((0, d.Ay)()) ? x.dark : x.light,
    });
}
function C(t, e, l) {
    let a = j(t, e);
    return (M({ activity: t, application: e, largeImageSrc: a.largeImage?.src, trackingSource: l }), a);
}
function M(t) {
    let { activity: e, application: l, largeImageSrc: i, trackingSource: r } = t,
        s = e?.application_id,
        o = (0, u.h)(s),
        g = (0, n.bG)([c.A], () => null != s && c.A.didFetchingApplicationFail(s)),
        m = null == s || null != o || g,
        d = null != o || null != l,
        f = null == i,
        A = e?.name,
        I = e?.type,
        x = e?.session_id,
        p = e?.assets?.large_image != null || e?.assets?.small_image != null,
        h = null != e;
    (0, a.useEffect)(() => {
        h &&
            m &&
            f &&
            N.default.track(E.HAw.ACTIVITY_DEFAULT_ICON_SHOWN, {
                source: r,
                application_id: s,
                activity_name: A,
                activity_type: I,
                activity_session_id: x,
                application_found: d,
                has_rich_assets: p,
            });
    }, [r, h, m, f, s, A, I, x, d, p]);
}
function $(t, e) {
    let l = (0, u.h)(t?.application_id),
        a = e ?? l,
        { data: n } = (0, p.I)(a?.getCanonicalGameId());
    if (null == t) return { largeImage: void 0, smallImage: void 0 };
    let i = t?.assets?.large_image,
        s =
            null != i
                ? {
                      src: (0, v.uD)(t.application_id, i, [S.iu.LARGE, S.iu.LARGE]),
                      text: t.assets?.large_text?.trim(),
                      url: t.assets?.large_url,
                  }
                : void 0,
        o = (0, r.A)(t) ? void 0 : t?.assets?.small_image,
        c =
            null != o
                ? {
                      src: (0, v.uD)(t.application_id, o, [S.iu.LARGE, S.iu.LARGE]),
                      text: t.assets?.small_text?.trim(),
                      url: t.assets?.small_url,
                  }
                : void 0;
    return {
        largeImage:
            s ??
            (function (t) {
                let e = t?.getIconURL(S.iu.LARGE);
                if (null != t && null != e)
                    return { src: e, alt: G.intl.formatToPlainString(G.t.tiKyYg, { applicationName: t.name }) };
            })(n) ??
            L(a),
        smallImage: c,
    };
}
