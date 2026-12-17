(r(323874), r(14289), r(35956), r(321073));
var n = r(582128),
    l = r(435558),
    a = r(736653);
let i = {
        gif: "image/gif",
        webp: "image/webp",
        apng: "image/apng",
        png: "image/png",
        jpg: "image/jpeg",
        jpeg: "image/jpeg",
        svg: "image/svg+xml",
        mp4: "video/mp4",
        webm: "video/webm",
        mov: "video/quicktime",
    },
    c = new Set(["video/mp4", "video/webm", "video/quicktime"]),
    s = [],
    u = new Map(),
    o = new Map();
function d(e, t) {
    if (null != e) return (0, l.isString)(e) ? e : "light" === t ? e.light : e.dark;
}
function h(e) {
    try {
        let t = new URL(e).pathname;
        return i[t.split(".").pop()?.toLowerCase() ?? ""];
    } catch {
        return i[e.split("?")[0].split(".").pop()?.toLowerCase() ?? ""];
    }
}
r.d(
    t,
    {},
    {
        A: function (e) {
            let t = (0, a.Ay)(),
                r = n.useMemo(() => {
                    var r;
                    return null == e
                        ? s
                        : ((r = Array.isArray(e) ? e : [e]),
                          r.flatMap((e) => {
                              if (null == e) return [];
                              if ("object" == typeof e && "src" in e) {
                                  let r = d(e.src, t);
                                  return null == r ? [] : [{ src: r, alt: e.alt, mimeType: h(r) }];
                              }
                              let r = d(e, t);
                              return null != r ? [{ src: r, mimeType: h(r) }] : [];
                          }));
                }, [e, t]),
                [l, i] = n.useState({}),
                [c, m] = n.useState(new Set());
            return (
                n.useEffect(() => {
                    if (0 === r.length) return;
                    let e = {},
                        t = [];
                    for (let { src: n, mimeType: l } of r) null == l && (u.has(n) ? (e[n] = u.get(n)) : t.push(n));
                    if (0 === Object.keys(e).length && 0 === t.length) return;
                    let n = !1;
                    return (
                        !(async function () {
                            let r =
                                t.length > 0
                                    ? await Promise.all(
                                          t.map(async (e) => [
                                              e,
                                              await (function (e) {
                                                  if (u.has(e))
                                                      return Promise.resolve({ mimeType: u.get(e), status: void 0 });
                                                  let t = o.get(e);
                                                  if (null != t) return t;
                                                  let r = fetch(e, { method: "HEAD" })
                                                      .then((t) => {
                                                          if (!t.ok) return { mimeType: void 0, status: t.status };
                                                          let r = (t.headers.get("Content-Type") ?? "")
                                                                  .split(";")[0]
                                                                  .trim(),
                                                              n = "" !== r ? r : void 0;
                                                          return (u.set(e, n), { mimeType: n, status: t.status });
                                                      })
                                                      .catch(() => ({ mimeType: void 0, status: void 0 }))
                                                      .finally(() => o.delete(e));
                                                  return (o.set(e, r), r);
                                              })(e),
                                          ]),
                                      )
                                    : [];
                            if (!n) {
                                let t = {},
                                    n = [];
                                for (let [e, l] of r)
                                    null != l.status && l.status >= 400 ? n.push(e) : (t[e] = l.mimeType);
                                (i((r) => ({ ...r, ...e, ...t })), n.length > 0 && m((e) => new Set([...e, ...n])));
                            }
                        })(),
                        () => {
                            n = !0;
                        }
                    );
                }, [r]),
                n.useMemo(() => {
                    if (0 === r.length) return null;
                    let e = r.map((e) => ({ ...e, mimeType: e.mimeType ?? l[e.src] }));
                    return e.find((e) => !c.has(e.src)) ?? e[0];
                }, [r, l, c])
            );
        },
        c: function (e) {
            return null != e && c.has(e);
        },
    },
);
