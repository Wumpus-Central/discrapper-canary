t(938796);
var l,
    r = t(582128);
t(317097);
var i = t(665260),
    s = t(155718),
    u = t(257249),
    a = t(373570),
    o = t(731068),
    c = t(273185),
    d = t(456874),
    f = t(253932),
    m = t(734057),
    g = t(596344),
    p = t(287809),
    h = t(403362),
    I = t(661191),
    A = t(998218),
    S = t(652215);
function M(e) {
    if (null == e) return !1;
    let { filename: n, height: t, width: l } = e;
    return (0, c.u)(n) && null != t && t > 0 && null != l && l > 0;
}
function V(e) {
    return null != e && null != e && (0, c.AE)(e.filename) && null != e.proxy_url;
}
function E(e) {
    return M(e) || V(e);
}
var L = (((l = {}).EMBED = "embed"), (l.ATTACHMENT = "attachment"), (l.COMPONENT = "component"), l);
function _(e) {
    return (function (e) {
        let n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : f.X6.getSetting();
        if (!n) return [];
        let t =
            e?.messageSnapshots[0]?.moderatorReport != null
                ? e?.messageSnapshots[0]?.message.attachments
                : e?.attachments;
        return null == e || null == t
            ? []
            : t
                  .filter(E)
                  .map((e, n) => {
                      let {
                          proxy_url: t,
                          url: l,
                          description: r,
                          flags: s,
                          width: u,
                          height: a,
                          filename: o,
                          content_scan_version: d,
                      } = e;
                      if (null == u || null == a) return null;
                      let f = (0, c.AE)(o),
                          m = null != e.flags && (0, i.Lt)(e.flags, S.sbO.IS_THUMBNAIL),
                          g = t ?? l;
                      if (f) {
                          let e = A.A.toURLSafe(t);
                          if (null == e) return null;
                          (e.searchParams.append("format", "webp"), (g = e.toString()));
                      }
                      return {
                          type: "attachment",
                          src: g,
                          width: u,
                          height: a,
                          spoiler: (0, i.Lt)(s ?? 0, S.sbO.IS_SPOILER),
                          flags: s,
                          contentScanVersion: d,
                          alt: r,
                          isVideo: f,
                          isThumbnail: m,
                          attachmentId: e.id,
                          mediaIndex: n,
                          srcIsAnimated: (0, i.Lt)(e.flags ?? 0, S.sbO.IS_ANIMATED),
                      };
                  })
                  .filter(h.Vq);
    })(e, f.X6.useSetting());
}
function b(e, n) {
    let t = f.hD.useSetting(),
        l = f.rs.useSetting();
    if (null == e) return [];
    let r = e.messageSnapshots[0]?.moderatorReport != null ? e.messageSnapshots[0]?.message.embeds : e.embeds;
    return t && l && null != r
        ? r
              .map((e, t) => {
                  let l = e.image ?? e.thumbnail;
                  if ((null == l && null != e.images && (l = e.images[0]), null != l && null != l.url)) {
                      let { height: r, proxyURL: s, url: u, width: a, flags: o } = l,
                          d = null != s && (0, c.r1)(s);
                      return {
                          type: "embed",
                          src: null != s && "" !== s ? s : u,
                          height: r,
                          width: a,
                          spoiler: n,
                          flags: e.flags,
                          contentScanVersion: e.contentScanVersion,
                          isVideo: d,
                          mediaIndex: t,
                          srcIsAnimated: (0, i.Lt)(o ?? 0, S.qNw.IS_ANIMATED),
                      };
                  }
              })
              .filter(h.Vq)
        : [];
}
function y(e) {
    let n = f.hD.useSetting();
    if (null == e) return [];
    let t = e.components;
    return n && null != t
        ? Array.from((0, u.p4)(t).values())
              .flatMap((e) => {
                  switch (e.type) {
                      case s.I5.THUMBNAIL:
                          return C(e.media, e.spoiler ?? !1);
                      case s.I5.MEDIA_GALLERY:
                          return e.items.map((e) => C(e.media, e.spoiler ?? !1));
                  }
                  return null;
              })
              .filter(h.Vq)
        : [];
}
function C(e, n) {
    let t = (0, o.FE)(e);
    return "INVALID" === t
        ? null
        : {
              type: "component",
              src: e.proxyUrl,
              height: e.height ?? 0,
              width: e.width ?? 0,
              spoiler: n,
              contentScanVersion: e.contentScanMetadata?.version,
              flags: 0,
              srcIsAnimated: (0, i.Lt)(e.flags, o.e5.IS_ANIMATED),
              isVideo: "VIDEO" === t,
              mediaIndex: 0,
              srcUnfurledMediaItem: e,
          };
}
function N(e, n) {
    let t = _(e),
        l = b(e, n),
        r = y(e);
    return [...t, ...l, ...r];
}
t.d(
    n,
    {},
    {
        $2: function (e) {
            return e.reduce(
                (e, n) => ({
                    containsVideo: e.containsVideo || n.isVideo,
                    containsGif: e.containsGif || (0, a.yt)(n.src, n.srcIsAnimated),
                }),
                { containsVideo: !1, containsGif: !1 },
            );
        },
        Ky: function (e, n) {
            let t = _(e),
                l = b(e, n),
                r = y(e);
            return t[0] ?? l[0] ?? r[0] ?? null;
        },
        L_: function (e, n) {
            let t = _(e),
                l = b(e, n),
                r = y(e);
            return null == t[0] && null == r[0] && null != l[0];
        },
        no: function (e, n) {
            let t = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
                l = N(e, t);
            return r.useMemo(() => {
                if (null == n) return [];
                if (!n.isMediaChannel()) return l;
                {
                    let e = l.find((e) => e.isThumbnail);
                    return null != e ? [e] : l;
                }
            }, [n, l]);
        },
        vV: L,
        xz: function (e, n) {
            let t = m.A.getChannel(n);
            if (null == t) return !1;
            let l = g.A.getMessage(t.id, I.default.castChannelIdAsMessageId(t.id));
            return (
                null != l &&
                e.length > 0 &&
                null != e.find((e) => e.isImage || e.isVideo) &&
                t.isForumPost() &&
                t.ownerId === p.default.getCurrentUser()?.id &&
                0 === d.A.getCount(t.id) &&
                (0 === l.attachments.length || null == l.attachments.find((e) => M(e) || V(e)))
            );
        },
        yC: N,
    },
);
