var l = n(284009),
    s = n.n(l),
    r = n(984827);
(r.x.PORTRAIT, r.x.PORTRAIT);
let a = { preferred: r.x.LANDSCAPE, supported: [r.x.LANDSCAPE, r.x.PORTRAIT] },
    i = { [r.x.PORTRAIT]: 9 / 16, [r.x.LANDSCAPE]: 16 / 9 };
function o(e, t) {
    let n = e[t];
    return null == n || "" === n ? null : { url: n, aspectRatio: t };
}
n.d(
    t,
    {},
    {
        IW: function (e, t) {
            let n = e.videoPreviewRenditions?.[t];
            return null != n && "" !== n
                ? n
                : null != e.videoPreviewRenditions && Object.keys(e.videoPreviewRenditions).length > 0
                  ? void 0
                  : (e.videoPreview ?? void 0);
        },
        Ke: a,
        U9: function (e, t) {
            let n =
                null != e.videoRenditions
                    ? (function (e, t) {
                          let { preferred: n, supported: l } = t;
                          s()(l.includes(n), "Preferred aspect ratio must be in supported renditions list");
                          let r = o(e, n);
                          if (null != r) return r;
                          let a = i[n],
                              u = null,
                              c = 1 / 0;
                          for (let t of l) {
                              if (t === n) continue;
                              let l = o(e, t);
                              if (null == l) continue;
                              let s = Math.abs(i[t] - a);
                              s < c && ((c = s), (u = l));
                          }
                          return u;
                      })(e.videoRenditions, t)
                    : null;
            return null != n
                ? n
                : t.supported.includes(r.x.PORTRAIT)
                  ? { url: e.videoHls, aspectRatio: r.x.PORTRAIT }
                  : null;
        },
    },
);
