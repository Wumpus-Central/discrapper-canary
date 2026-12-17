var i = n(582128),
    l = n(435582),
    a = n(283488),
    r = n(735991),
    o = n(486020),
    s = n(572211);
n.d(
    t,
    {},
    {
        f: function (e) {
            let { bot: t } = e,
                n = (0, r.Z$)(e),
                { url: c } = (0, a.A)({ applicationId: n ? e.id : void 0, size: 600, names: ["embedded_cover"] });
            return i.useMemo(() => {
                let i,
                    a,
                    d = s.u.BOT;
                if (null != t) {
                    let { banner: e } = t;
                    ((i = (0, o.z)({ id: t.id, banner: e, size: 512, canAnimate: !1 })),
                        (0, o.VI)(e) &&
                            null == c &&
                            (a = (0, o.z)({ id: t.id, banner: e, size: 512, canAnimate: !0 })));
                }
                if (n) {
                    let t = (0, r.Cx)(e);
                    null != c && ((i = c), (d = s.u.ACTIVITY));
                    let n = t?.activity_preview_video_asset_id;
                    null != n && ((a = (0, l.A)(e.id, n)), (d = s.u.ACTIVITY));
                }
                return { staticBannerSrc: i, videoBannerSrc: a, bannerAspectRatio: d };
            }, [c, t, n, e]);
        },
    },
);
