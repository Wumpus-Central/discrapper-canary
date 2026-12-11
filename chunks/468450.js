n.d(t, { sv: () => T, eh: () => S, XD: () => g, sN: () => C, d3: () => O, rM: () => N });
var i = n(477900);
n(582128);
var r = n(317097),
    a = n(192308),
    s = n(16407),
    l = n(724165),
    o = n(61310),
    d = n(101058),
    c = n(486020),
    u = n(453771),
    _ = n(515718),
    E = n(427262),
    A = n(469054),
    f = n(601298),
    h = n(73153),
    I = n(478644),
    p = n(339984),
    m = n(146587);
function g(e) {
    let {
            uploadType: t,
            guildId: r,
            analyticsSource: c,
            filters: E,
            isTryItOut: g = !1,
            stackingBehavior: T,
            returnRef: S,
        } = e,
        N = (0, o.Y)(t, r),
        C = null;
    (0, a.mM)(
        async () => {
            let { default: e } = await Promise.all([
                n.e(191601),
                n.e(67702),
                n.e(1214),
                n.e(475006),
                n.e(863232),
                n.e(844695),
                n.e(50015),
                n.e(631644),
                n.e(790244),
                n.e(480436),
                n.e(229666),
                n.e(660953),
                n.e(647011),
                n.e(779149),
                n.e(90017),
                n.e(199150),
                n.e(774836),
            ]).then(n.bind(n, 685663));
            return (n) =>
                (0, i.jsx)(e, {
                    filters: E,
                    maxFileSizeBytes: I.j,
                    compressGIFsToFit: !0,
                    imageSpecifications: t === p.HL.BANNER ? m.intl.string(m.t.IhzZlo) : void 0,
                    onFileSelected: (e) => {
                        C = null != N ? l.A.fromBlob(N, e) : null;
                    },
                    onComplete: async (e) => {
                        var n, i;
                        let { assetOrigin: a, imageUri: o, staticImageUri: E, file: T, originalAsset: S } = e;
                        if (a !== A.E.ARCHIVED_ASSET) {
                            let e = (0, _.EW)(o);
                            if (e > I.j) {
                                return void ((i = e),
                                (0, s.openUploadError)({
                                    title: m.intl.string(m.t["/tGlcj"]),
                                    help: m.intl.formatToPlainString(m.t.q0rsrZ, {
                                        fileSize: (0, u.Hb)(i),
                                        maxSize: (0, u.Hb)(I.j),
                                    }),
                                }));
                            }
                        }
                        null == C && null != N && (C = l.A.fromBlob(N, T));
                        let O = (await C?.getOriginalMd5()) ?? null,
                            R = T.name.replace(/\.[^/.]+$/, ""),
                            y = { imageUri: o, staticImageUri: E, originalMd5: O };
                        ((n = {
                            ...(t === p.HL.AVATAR
                                ? {
                                      uploadType: t,
                                      pendingImage: (0, f.X)({
                                          ...y,
                                          assetOrigin: a,
                                          description: (0, d.Rh)({ filename: R, assetOrigin: a }),
                                          originalAsset: S,
                                      }),
                                  }
                                : {
                                      uploadType: t,
                                      pendingImage: (0, f.X)({
                                          ...y,
                                          assetOrigin: A.E.NEW_ASSET,
                                          description: "" !== R ? R : m.intl.string(m.t.yiRnNO),
                                          originalAsset: void 0,
                                      }),
                                  }),
                            file: T,
                            guildId: r,
                            analyticsSource: c,
                            isTryItOut: g,
                        }),
                            h.h.dispatch({ ...n, type: "PROFILE_CUSTOMIZATION_OPEN_PREVIEW_MODAL" }));
                    },
                    uploadType: t,
                    showUpsellHeader: !0,
                    returnRef: S,
                    ...n,
                });
        },
        { stackingBehavior: T },
    );
}
function T(e, t, n) {
    let i = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
    if (null != e) return e;
    let { size: r = 80, canAnimate: a = !0 } = i,
        s = null === e;
    return s && null == t
        ? c.Ay.getDefaultAvatarURL(n.id, n.discriminator)
        : s || t?.avatar == null
          ? n.getAvatarURL(void 0, r, a)
          : n.getAvatarURL(t?.guildId, r, a);
}
function S(e) {
    let { pendingNickname: t, pendingGlobalName: n, user: i, guildMember: r } = e,
        a = "" === t ? null : (t ?? r?.nick),
        s = "" === n ? i.username : n;
    return a ?? s ?? E.Ay.getName(i);
}
function N(e, t, n) {
    n(e ?? (null != t ? null : void 0));
}
function C(e) {
    return (null != e ? (0, r.OK)(e) : 1) > 0.25;
}
function O(e) {
    return null == e
        ? e
        : e.replace(/[0-9.,]+ ?kb/gi, (e) => {
              let t = 1024 * parseInt(e, 10);
              return isNaN(t) ? e : (0, u.Hb)(t);
          });
}
