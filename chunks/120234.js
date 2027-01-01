n(321073);
var r = n(582128),
    l = n(36491),
    s = n(998218);
let i = new Map(),
    a = new Set(),
    o = new Set([".", ",", ";", ":", "'", '"']),
    d = { ")": "(", "]": "[", "}": "{" };
function u(e) {
    return e.includes("http")
        ? [
              ...new Set(
                  (
                      e
                          .replace(/```[\s\S]*?```/g, " ")
                          .replace(/\\`|``[^`\n]*``|`[^`\n]*`/g, " ")
                          .replace(/[<>`]/g, " ")
                          .match(s.A.URL_REGEX) ?? []
                  )
                      .filter((e) => /^https?:\/\//i.test(e))
                      .map(c),
              ),
          ].slice(0, 4)
        : [];
}
function c(e) {
    let t = { "(": 0, ")": 0, "[": 0, "]": 0, "{": 0, "}": 0 };
    for (let n = 0; n < e.length; n++) {
        let r = e[n];
        r in t && t[r]++;
    }
    let n = e.length;
    for (; n > 0;) {
        let r = e[n - 1];
        if (o.has(r)) {
            n--;
            continue;
        }
        let l = d[r];
        if (null != l && t[r] > t[l]) {
            (t[r]--, n--);
            continue;
        }
        break;
    }
    return n === e.length ? e : e.slice(0, n);
}
n.d(
    t,
    {},
    {
        N$: function (e) {
            r.useEffect(() => {
                if (0 === u(e).length) return;
                let t = setTimeout(async () => {
                    await (async function (e) {
                        let t = u(e),
                            n = t.join(" ");
                        if (!(0 === t.length || i.has(n) || a.has(n))) {
                            a.add(n);
                            try {
                                let e = new Map();
                                for (let n of (await (0, l.L4)(t)).embeds ?? [])
                                    null != n.url && e.set(n.url, [...(e.get(n.url) ?? []), n]);
                                (i.size >= 100 && i.delete(i.keys().next().value ?? ""),
                                    i.set(
                                        n,
                                        [...e].flatMap((e) => {
                                            let [t, n] = e;
                                            return (
                                                (function (e, t) {
                                                    let [n] = t,
                                                        r = [];
                                                    for (let e of t.flatMap((e) => [e.image, e.thumbnail]))
                                                        e?.url == null ||
                                                            r.some((t) => t.url === e.url) ||
                                                            r.push(
                                                                null != e.proxy_url
                                                                    ? { url: e.url, proxy_url: e.proxy_url }
                                                                    : { url: e.url },
                                                            );
                                                    let l = { url: e },
                                                        s = n.provider?.name ?? n.footer?.text;
                                                    return (
                                                        null != n.title && (l.title = n.title),
                                                        null != n.description && (l.description = n.description),
                                                        null != s && (l.site = s),
                                                        n.author?.name != null && (l.author = n.author.name),
                                                        r.length > 0 && (l.images = r),
                                                        t.some((e) => null != e.video) && (l.video = !0),
                                                        null != l.title || null != l.description || null != l.images
                                                            ? l
                                                            : null
                                                    );
                                                })(t, n) ?? []
                                            );
                                        }),
                                    ));
                            } catch {
                            } finally {
                                a.delete(n);
                            }
                        }
                    })(e);
                }, 300);
                return () => clearTimeout(t);
            }, [e]);
        },
        aN: function (e) {
            let t = i.get(u(e).join(" "));
            return null != t && t.length > 0 ? t : void 0;
        },
    },
);
